"""Small independent smoke experiments on all five original datasets (not solutions)."""
import argparse
import hashlib
import json
from pathlib import Path

import numpy as np
import sklearn
import catboost
import pandas as pd
from catboost import CatBoostClassifier
from sklearn.cluster import KMeans
from sklearn.compose import ColumnTransformer
from sklearn.datasets import make_regression
from sklearn.decomposition import PCA
from sklearn.dummy import DummyClassifier, DummyRegressor
from sklearn.ensemble import RandomForestClassifier
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LinearRegression, LogisticRegression, Ridge, Lasso
from sklearn.metrics import (adjusted_rand_score, average_precision_score, confusion_matrix,
                             mean_absolute_error, roc_auc_score, silhouette_score)
from sklearn.model_selection import GroupShuffleSplit, GridSearchCV, TimeSeriesSplit, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.tree import DecisionTreeClassifier

SEED = 42

def read_hashes(path):
    manifest = json.loads((path / "checksums.json").read_text())
    for name, digest in manifest["files"].items():
        assert hashlib.sha256((path / name).read_bytes()).hexdigest() == digest

def prep(x):
    nums = x.select_dtypes(include="number").columns.tolist()
    cats = [col for col in x if col not in nums]
    return ColumnTransformer([
        ("numeric", make_pipeline(SimpleImputer(strategy="median"), StandardScaler()), nums),
        ("categorical", make_pipeline(SimpleImputer(strategy="constant", fill_value="missing"),
                                     OneHotEncoder(handle_unknown="ignore")), cats),
    ])

def split(x, y):
    train, te = train_test_split(np.arange(len(y)), test_size=.2, stratify=y, random_state=SEED)
    tr, va = train_test_split(train, test_size=.25, stratify=y.iloc[train], random_state=SEED)
    return tr, va, te

def metrics(y, score):
    assert set(np.unique(y)) == {0, 1}
    return float(average_precision_score(y, score)), float(roc_auc_score(y, score))

def math_smoke():
    x, y = make_regression(n_samples=80, n_features=3, random_state=SEED)
    w = np.zeros(3)
    y = (y - y.mean()) / y.std()
    start = np.mean(y**2)
    for _ in range(100):
        w -= .05 * (2 / len(y)) * x.T @ (x @ w - y)
    assert np.mean((x @ w - y)**2) < start

def wine(path):
    df = pd.read_csv(path / "winequality-white.csv", sep=";")
    assert df.shape == (4898, 12)
    x, y = df.drop(columns="quality"), df.quality
    groups = pd.util.hash_pandas_object(x, index=False).to_numpy()
    train, test = next(GroupShuffleSplit(n_splits=1, test_size=.2, random_state=SEED).split(x, y, groups))
    a, b = next(GroupShuffleSplit(n_splits=1, test_size=.25, random_state=SEED).split(x.iloc[train], y.iloc[train], groups[train]))
    tr, va = train[a], train[b]
    assert not set(groups[tr]) & set(groups[va]) and not set(groups[train]) & set(groups[test])
    fitted = []
    for model in [DummyRegressor(), LinearRegression(), Ridge(alpha=1), Lasso(alpha=.05)]:
        pipeline = make_pipeline(StandardScaler(), model).fit(x.iloc[tr], y.iloc[tr])
        fitted.append((mean_absolute_error(y.iloc[va], pipeline.predict(x.iloc[va])), pipeline))
    val, champion = min(fitted, key=lambda a: a[0])
    print("wine validation MAE:", val, "frozen test MAE:", mean_absolute_error(y.iloc[test], champion.predict(x.iloc[test])))

def german(path):
    names = [f"a{i}" for i in range(1, 21)] + ["target"]
    df = pd.read_csv(path / "german.data", sep=r"\s+", names=names, dtype=str)
    assert df.shape == (1000, 21) and set(df.target) == {"1", "2"}
    y = df.target.eq("2").astype(int)
    x = df.drop(columns=["target", "a9", "a13", "a20"]).copy()
    for col in ["a2", "a5", "a8", "a11", "a16", "a18"]:
        x[col] = pd.to_numeric(x[col])
    tr, va, te = split(x, y)
    model = make_pipeline(prep(x), LogisticRegression(max_iter=1000)).fit(x.iloc[tr], y.iloc[tr])
    val = model.predict_proba(x.iloc[va])[:, 1]
    def cost(target, s, threshold):
        _, fp, fn, _ = confusion_matrix(target, s >= threshold, labels=[0, 1]).ravel()
        return int(fp + 5 * fn)
    threshold = min(np.linspace(0, 1, 21), key=lambda t: cost(y.iloc[va], val, t))
    print("german validation AP/ROC:", metrics(y.iloc[va], val),
          "frozen test cost:", cost(y.iloc[te], model.predict_proba(x.iloc[te])[:, 1], threshold))

def adult(path):
    names = ["age","workclass","fnlwgt","education","education-num","marital-status","occupation",
             "relationship","race","sex","capital-gain","capital-loss","hours-per-week","native-country","income"]
    def read(name, skip=0):
        df = pd.read_csv(path / name, names=names, skiprows=skip, skipinitialspace=True, na_values="?")
        y = df.pop("income").str.strip().str.rstrip(".").eq(">50K").astype(int)
        return df.drop(columns=["age","race","sex","fnlwgt"]), y
    x, y = read("adult.data")
    test, yt = read("adult.test", 1)
    assert len(x) == 32561 and len(test) == 16281
    tr, va = train_test_split(np.arange(len(y)), test_size=.2, stratify=y, random_state=SEED)
    models = [DummyClassifier(strategy="prior"), DecisionTreeClassifier(max_depth=5, random_state=SEED),
              RandomForestClassifier(n_estimators=25, max_depth=8, random_state=SEED, n_jobs=2),
              LogisticRegression(max_iter=1000)]
    candidates = []
    for estimator in models:
        m = make_pipeline(prep(x), estimator).fit(x.iloc[tr], y.iloc[tr])
        candidates.append((metrics(y.iloc[va], m.predict_proba(x.iloc[va])[:, 1])[0], m, False))
    cats = x.select_dtypes(exclude="number").columns.tolist()
    xx, tt = x.copy(), test.copy()
    for col in cats:
        xx[col], tt[col] = xx[col].fillna("missing").astype(str), tt[col].fillna("missing").astype(str)
    cat = CatBoostClassifier(iterations=60, depth=4, thread_count=2, random_seed=SEED,
                             verbose=False, allow_writing_files=False)
    cat.fit(xx.iloc[tr], y.iloc[tr], cat_features=cats, eval_set=(xx.iloc[va], y.iloc[va]),
            early_stopping_rounds=10)
    candidates.append((metrics(y.iloc[va], cat.predict_proba(xx.iloc[va])[:, 1])[0], cat, True))
    score, model, native = max(candidates, key=lambda a: a[0])
    print("adult validation AP:", score, "frozen test AP/ROC:", metrics(yt, model.predict_proba(tt if native else test)[:, 1]))

def har(path):
    tr, te = path / "train", path / "test"
    x, t = np.loadtxt(tr / "X_train.txt"), np.loadtxt(te / "X_test.txt")
    assert x.shape == (7352, 561) and t.shape == (2947, 561)
    assert not set(np.loadtxt(tr / "subject_train.txt")) & set(np.loadtxt(te / "subject_test.txt"))
    projection = make_pipeline(StandardScaler(), PCA(n_components=10, random_state=SEED))
    z = projection.fit_transform(x)
    model = KMeans(n_clusters=6, n_init=10, random_state=SEED).fit(z)
    zz = projection.transform(t)
    pred = model.predict(zz)
    score = silhouette_score(zz, pred, sample_size=500, random_state=SEED)
    ari = adjusted_rand_score(np.loadtxt(te / "y_test.txt"), pred)
    assert np.isfinite(score) and np.isfinite(ari)
    print("har silhouette/ARI:", score, ari)

def bank(path):
    df = pd.read_csv(path / "bank-additional-full.csv", sep=";")
    assert df.shape == (41188, 21) and set(df.y) == {"yes", "no"}
    forbidden = ["duration","campaign","contact","month","day_of_week","emp.var.rate","cons.price.idx",
                 "cons.conf.idx","euribor3m","nr.employed","age","marital","y"]
    x, y = df.drop(columns=forbidden).copy(), df.y.eq("yes").astype(int)
    assert not set(forbidden) & set(x)
    x["previously_contacted"] = x.pdays.ne(999).astype(int)
    x["pdays"] = x.pdays.replace(999, np.nan)
    train, val, test = x.iloc[:28831], x.iloc[28831:35009], x.iloc[35009:]
    yt, yv, ye = y.iloc[:28831], y.iloc[28831:35009], y.iloc[35009:]
    assert (len(train), len(val), len(test)) == (28831, 6178, 6179)
    cv = TimeSeriesSplit(n_splits=3)
    for tr, va in cv.split(train):
        assert tr.max() < va.min() and yt.iloc[tr].nunique() == yt.iloc[va].nunique() == 2
    lr = GridSearchCV(make_pipeline(prep(train), LogisticRegression(max_iter=1000)),
                      {"logisticregression__alpha": [10, 1]}, cv=cv, scoring="average_precision").fit(train, yt)
    rf = make_pipeline(prep(train), RandomForestClassifier(n_estimators=30, max_depth=5,
                       random_state=SEED, n_jobs=2)).fit(train, yt)
    baseline = DummyClassifier(strategy="prior").fit(train, yt)
    cat = CatBoostClassifier(iterations=60, depth=4, thread_count=2, random_seed=SEED,
                             verbose=False, allow_writing_files=False)
    cats = train.select_dtypes(exclude="number").columns.tolist()
    cat.fit(train, yt, cat_features=cats, eval_set=(val, yv), early_stopping_rounds=10)
    models = [lr, rf, cat, baseline]
    champion = max(models, key=lambda m: metrics(yv, m.predict_proba(val)[:, 1])[0])
    scores = champion.predict_proba(test)[:, 1]
    chosen = np.lexsort((np.arange(len(scores)), -scores))[:int(np.ceil(.1 * len(scores)))]
    assert len(chosen) == 618
    print("bank validation AP:", metrics(yv, champion.predict_proba(val)[:, 1])[0],
          "frozen test AP/ROC:", metrics(ye, scores), "precision@k:", float(ye.iloc[chosen].mean()))

if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--data", type=Path, required=True)
    root = p.parse_args().data
    assert sklearn.__version__ == "1.10.0"
    assert catboost.__version__ == "1.2.10"
    math_smoke()
    for key, check in [("wine", wine), ("german", german), ("adult", adult), ("har", har), ("bank", bank)]:
        read_hashes(root / key)
        check(root / key)
