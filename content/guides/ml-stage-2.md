# Этап 2 — Classical ML

**Маршрут:** 100 ч планового времени (99 ч обязательных уроков + 1 ч необязательной диагностики математики). Углубления за пределами ядра не входят в этот бюджет. Три обязательных ревью 4.6, 7.5, 9.6 — проверка существующей работы, не независимое одобрение и не новый проект.

## Как проходить

Этап открывается после сохранённого выполнения всех обязательных задач этапа 1. Факультативы Stage 1 и диагностика 0.2 не являются условием допуска. Сначала выполни setup 0.1. Рабочие ноутбуки сохраняй в собственном репозитории; не коммить реальные персональные данные, пароли, сырые датасеты. Код запускается локально, в платформе можно отметить выполнение и сохранить ссылку/короткий вывод. Все обязательные упражнения ниже — собственные учебные задания по согласованному плану и официальным источникам; никаких внешних сдач, Kaggle или mlcourse.ai решений.

### Данные и формат

В основном репозитории в `learning/ml-classical/` есть фиксированные версии requirements.txt, инструкция и `data.py` для загрузки оригинальных файлов. Клонируй/скачай репозиторий проекта либо скопируй эти два файла в своё окружение; в корне проекта: `python learning/ml-classical/data.py wine --out data` (аналогично german, adult, har, bank), либо `python data.py wine --out data` при отдельной копии. Для ручной загрузки используйте кнопку Download официальных UCI страниц и точные имена файлов в уроках. Скрипт не переносит исходные наборы в git, записывает SHA256 и сохраняет исходный порядок.

### Атрибуция

Все пять наборов — UCI Machine Learning Repository, CC BY 4.0, ссылка на источник и авторов в README учебного проекта:
- Cortez, Cerdeira, Almeida, Matos, Reis (2009), [Wine Quality](https://archive.ics.uci.edu/dataset/186/wine%2Bquality), DOI 10.24432/C56S3T.
- Hofmann (1994), [Statlog German Credit](https://archive.ics.uci.edu/dataset/144/statlog-german-credit-data), DOI 10.24432/C5NC77 (исторический набор, не кредитное решение).
- Becker & Kohavi (1996), [Adult](https://archive.ics.uci.edu/dataset/2/adult), DOI 10.24432/C5XW20.
- Reyes-Ortiz, Anguita, Ghio, Oneto, Parra (2013), [HAR](https://archive.ics.uci.edu/dataset/240/human%2Bactivity%2Brecognition%2Busing%2Bsmartphones).
- Moro, Rita, Cortez (2012), [Bank Marketing](https://archive.ics.uci.edu/dataset/222/bank%2Bmarketing), DOI 10.24432/C5K306, исторические кампании.

### Общий протокол

В независимых синтетических задачах фиксируем seed 42. Во всех реальных задачах сохраняем split и порядок строк; train обучает, validation выбирает, test открывается после заморозки только на review/final evaluation. Преобразования, зависящие от данных, fit только на train/CV. Сравнение на одном протоколе, AP ≠ trapezoidal PR-AUC, sensitive attributes оставляем для аудита по конкретным контрактам. Результаты не представляют готовые клинические, кредитные или банковские решения. Stage 3 — deployment, API, MLOps, PyTorch; не часть этого этапа.

### Факультативная глубина

SVM, kernels, GAM, другие boosting stacks, SHAP, anomaly detection и сложная калибровка не входят в обязательные 100 ч. При желании после курса прочитать ISLP главы 7 и 9 через [официальный источник](https://www.statlearning.com/resources-python), без новых обязательных задач. Углублённые практические ветки — только по необходимости в следующем проекте.

## Рубрика результата (самооценка 0–2)

### Постановка и split
- 0 — Target/момент предсказания неясны или есть утечка.
- 1 — Постановка в целом верна, но часть признаков или split требует подсказки.
- 2 — Target, доступность признаков и временной split обоснованы и сохранены.

### Baseline и сравнение
- 0 — Нет baseline или модели несопоставимы.
- 1 — Baseline есть, сравнение ограничено.
- 2 — Dummy, Logistic Regression, Random Forest и CatBoost сравнены на одном протоколе с обоснованной метрикой.

### Preprocessing и Pipeline
- 0 — Преобразования обучены на всех данных или есть утечка.
- 1 — Pipeline частичный; ручные шаги создают риски.
- 2 — Все fit-преобразования train/CV-only, sklearn Pipeline и отдельный корректный CatBoost path.

### Оценка и анализ ошибок
- 0 — Test использован для tuning или только accuracy.
- 1 — Метрики выбраны, но анализ ограничен.
- 2 — Test использован один раз после заморозки; AP/ROC, threshold или top-k, error analysis, ограничения.

### Воспроизводимость и объяснение
- 0 — Проект не запускается с нуля.
- 1 — Запуск требует ручных исправлений.
- 2 — Чистое окружение запускается по README; версии, данные, код, метрики и выводы согласованы.

## Уроки

### 0.1. Рабочее окружение ML — 60 мин

**Модуль:** Среда и математика

## Цель
Jupyter, виртуальное окружение, фиксация версий библиотек, random state и запуск небольшого эксперимента с чистого окружения

## Материал
[Python venv](https://docs.python.org/3/library/venv.html); [Jupyter](https://docs.jupyter.org/en/latest/); [scikit-learn Getting Started](https://scikit-learn.org/stable/getting_started). venv: создание/активация; Jupyter: запуск notebook; Getting Started: fit/predict.

## Подход
Используй Python 3.12. В собственном учебном репозитории подготовь .venv, requirements.txt, notebooks/, src/, data/ (сырые данные не коммитить), artifacts/ и .gitignore. В корне общего проекта материалы обучения в learning/ml-classical. Команды: `python -m venv .venv`; активируй окружение (Linux/macOS: `source .venv/bin/activate`; PowerShell: `.venv\Scripts\Activate.ps1`); `python -m pip install -r learning/ml-classical/requirements.txt`; `python -m jupyter lab`. Если работаешь в своём отдельном репозитории, скопируй файл requirements.txt туда. Не устанавливай библиотеки в системный Python. Seed 42 используется далее; одинаковые версии и порядок данных важнее одного seed.

- Изучить [Python venv](https://docs.python.org/3/library/venv.html); [Jupyter](https://docs.jupyter.org/en/latest/); [scikit-learn Getting Started](https://scikit-learn.org/stable/getting_started). venv: создание/активация; Jupyter: запуск notebook; Getting Started: fit/predict.
- Создай notebook 00_setup.ipynb: сгенерируй make_regression(n_samples=80, n_features=3, random_state=42), разбей 80/20 с seed 42, обучи LinearRegression, выведи форму X и ошибок MAE. Запусти с чистого kernel, зафиксируй `python --version` и `python -m pip freeze` в lock.txt; assert X.shape == (80,3). Не требуется отдельный отчёт.

### 0.2. Проверка математической готовности — 60 мин

**Модуль:** Среда и математика

## Цель
Коротко проверить dot product, формы векторов/матриц, производную и градиент, среднее/дисперсию и вероятность; при пробелах дать ссылки на факультативную математику Stage 1

## Материал
[ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). ISLP глава 2 — введение в статистическое обучение; математика из Stage 1 (факультативы).

## Подход
Диагностика, не экзамен: отсутствие ответа или ошибка не блокируют дальнейшие уроки. Вектор [1,2] · [3,4]; матрицы формы (4,3) и (3,2); f(x)=x² при x=3; градиент f(x,y)=x²+y² в (1,2); среднее и population variance [1,2,3]. Для вероятности: в 100 наблюдениях 20 положительных, из них 5 предсказаны положительными, всего 10 предсказаний положительные — чем отличаются P(y=1 | pred=1) и P(pred=1 | y=1)?

- Факультатив: Попробуй решить без подсказок, затем сверись: 11; (4,2); 6; (2,4); 2 и 2/3; 5/10 и 5/20. Вернись только к непонятному разделу математики Stage 1. Не нужно сдавать повторную работу; отметка факультативна. Материал: [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python).

### 1.1. Что именно мы предсказываем — 120 мин

**Модуль:** Постановка ML-задачи

## Цель
Supervised/unsupervised, regression/classification, объект, target, признаки, единица наблюдения

## Материал
[ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python); [scikit-learn Getting Started](https://scikit-learn.org/stable/getting_started). ISLP глава 2, supervised/unsupervised; Getting Started: estimator, features, labels.

## Подход
ML-задача — предсказание неизвестного результата для определённой единицы наблюдения. Регрессия: числовая величина; классификация: класс; unsupervised: поиск структуры без target. Для учебного примера возьми load_diabetes(as_frame=True) — числовая целевая величина в уже подготовленном обезличенном наборе; цель только учебная, не клиническая. В остальных мини-лабораторных используй синтетические данные или локальные встроенные datasets, не придумывай бизнес-обоснование по неизвестной семантике.

- Изучить [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python); [scikit-learn Getting Started](https://scikit-learn.org/stable/getting_started). ISLP глава 2, supervised/unsupervised; Getting Started: estimator, features, labels.
- В 01_framing.ipynb зафиксируй единицу наблюдения, target, три наблюдаемых признака, момент получения признаков и тип задачи для diabetes; сопоставь с бинарной задачей make_classification (синтетическая, target 0/1) и задачей группировки без target. Критерий: target не входит в X и момент предсказания явно описан.

### 1.2. Baseline и момент предсказания — 120 мин

**Модуль:** Постановка ML-задачи

## Цель
DummyRegressor/DummyClassifier, бизнес-смысл ошибки, какие признаки реально доступны в момент принятия решения

## Материал
[DummyRegressor](https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyRegressor.html); [DummyClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). DummyRegressor mean/median, DummyClassifier prior/most_frequent; ISLP глава 2.

## Подход
Baseline — модель, с которой сравнивается польза усложнения. Среднее минимизирует квадратную потерю, медиана — абсолютную. Для бинарных данных majority baseline не описывает качество редкого класса. Используй make_regression(n_samples=300,n_features=3,noise=10,random_state=42) и make_classification(n_samples=500,n_features=6,weights=[0.8,0.2],random_state=42). Сразу отложи 20% test и сохрани индексы; оставшиеся 80% раздели на train/validation 75/25. В 1.3 оформим тот же протокол в функцию, не создавая новый test.

- Изучить [DummyRegressor](https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyRegressor.html); [DummyClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). DummyRegressor mean/median, DummyClassifier prior/most_frequent; ISLP глава 2.
- Сначала зарезервируй 20% test, затем раздели оставшиеся 80% на train и validation 75/25 с seed 42 на обоих шагах (stratify для классификации); обучи DummyRegressor(strategy='mean') и DummyClassifier(strategy='prior') только на train. Сохрани MAE, RMSE, долю положительных и accuracy/average precision на validation. Критерий: постоянное предсказание соответствует train, а не всему набору; сравнение далее использует те же индексы.

### 1.3. Разбиение данных и обобщающая способность — 120 мин

**Модуль:** Постановка ML-задачи

## Цель
Train/validation/test, overfitting/underfitting, первичное знакомство с data leakage, воспроизводимость

## Материал
[Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html); [Model Selection and Evaluation](https://scikit-learn.org/stable/model_selection); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Common pitfalls: Inconsistent preprocessing, Data leakage; ISLP глава 2, test error; Model Selection: cross-validation intro.

## Подход
Train обучает, validation выбирает, test проверяет итог один раз. Разбивка после утечки уже не спасает. Для синтетических независимых наблюдений зафиксируй train/val/test 60/20/20: сначала 20% test, затем 25% оставшегося validation; для classification стратификация на каждом шаге. Для событий одного клиента нужен group split, для временных данных — порядок времени.

- Изучить [Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html); [Model Selection and Evaluation](https://scikit-learn.org/stable/model_selection); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Common pitfalls: Inconsistent preprocessing, Data leakage; ISLP глава 2, test error; Model Selection: cross-validation intro.
- Создай функцию split_indices для синтетических данных 1.2 с seed 42; проверь, что она воспроизводит сохранённые индексы 1.2, не создаёт новый test. Проверь покрытие всех строк и распределение классов. Объясни, почему нельзя вычислять среднее scaler на всём X до split или случайно разделять повторные события одного объекта. Test до итогового решения оставь закрытым.

### 2.1. Линейная регрессия и OLS — 120 мин

**Модуль:** Регрессия

## Цель
Вектор признаков, веса, bias, предсказание, функция потерь, смысл метода наименьших квадратов

## Материал
[Яндекс: Линейные модели](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models); [scikit-learn Linear Models](https://scikit-learn.org/stable/modules/linear_model.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). МНК: постановка и аналитический метод; Linear Models: Ordinary Least Squares; ISLP глава 3.

## Подход
Модель ŷ=Xw+b; loss=MSE. Для n объектов и p признаков X имеет (n,p), w (p,), y (n,). OLS минимизирует сумму квадратов остатков, не делает коэффициенты причинными. Используй те же make_regression(n_samples=300,n_features=3,noise=10,random_state=42) и сохранённый split 1.2–1.3.

- Изучить [Яндекс: Линейные модели](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models); [scikit-learn Linear Models](https://scikit-learn.org/stable/modules/linear_model.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). МНК: постановка и аналитический метод; Linear Models: Ordinary Least Squares; ISLP глава 3.
- В 02_regression.ipynb обучи LinearRegression на train. Проверь assert coef_.shape==(3,), predict(X_val).shape==(len(y_val),) и совпадение predict с X_val @ coef_ + intercept_; сравни MAE с DummyRegressor на validation.

### 2.2. Оптимизация на NumPy — 180 мин

**Модуль:** Регрессия

## Цель
Векторно-матричная запись, производная и градиент, градиентный спуск; самостоятельно реализовать простую линейную регрессию и сравнить с sklearn

## Материал
[Яндекс: Линейные модели](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). МНК: приближённый численный метод, стохастический градиентный спуск (интуиция); ISLP глава 3.

## Подход
Возьми независимую проверяемую задачу X = [[-1],[0],[1],[2]], y=[1,3,5,7]. Инициализируй w=0,b=0; MSE=mean((X@w+b-y)**2). Градиенты 2 X.T@e/n и 2 mean(e). Обновляй w,b одновременно на предыдущем e; lr=0.1, 200 шагов. Не вычисляй обратную матрицу. SGD обновляет веса по отдельному примеру (на практике часто используют мини-батч); здесь достаточно полного GD.

- Изучить [Яндекс: Линейные модели](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). МНК: приближённый численный метод, стохастический градиентный спуск (интуиция); ISLP глава 3.
- Реализуй fit_gd и график loss. Проверь, что loss уменьшается, w≈2, b≈3 и max(abs(pred_gd - LinearRegression().fit(X,y).predict(X))) < 1e-4. Проверь, что изменение шага до 2 может вызвать рост loss; объясни эффект масштаба. Это синтетическая проверка оптимизатора, не оценка обобщения.

### 2.3. Ошибки регрессии и диагностика — 120 мин

**Модуль:** Регрессия

## Цель
MAE, MSE, RMSE, R², residuals, распределение ошибок, ограничения одной агрегированной метрики

## Материал
[scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html); [Яндекс: Метрики классификации и регрессии](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics). Regression metrics: MAE, MSE, RMSE, R²; остатки.

## Подход
На validation из 2.1 residual=y−ŷ; MSE штрафует крупную ошибку сильнее, RMSE в единицах y, R² сравнивает с постоянным средним на оцениваемом наборе и может быть отрицательным. Знак residual важен для систематического смещения.

- Изучить [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html); [Яндекс: Метрики классификации и регрессии](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics). Regression metrics: MAE, MSE, RMSE, R²; остатки.
- В существующем notebook вычисли MAE и MSE через NumPy и проверь по sklearn; RMSE=sqrt(MSE), R² через r2_score. Построй scatter ŷ vs residual и histogram. Укажи одну наблюдаемую закономерность или её отсутствие. Не переобучай модель по test.

### 2.4. Регуляризация — 120 мин

**Модуль:** Регрессия

## Цель
Ridge/L2, Lasso/L1, влияние масштаба признаков, компромисс bias/variance

## Материал
[Яндекс: Линейные модели](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models); [scikit-learn Linear Models](https://scikit-learn.org/stable/modules/linear_model.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html). Регуляризация L1/L2; Ridge и Lasso; ISLP глава 6; Pipeline.

## Подход
Ridge штрафует квадрат нормы, Lasso — абсолютные веса. Alpha сравнивается для каждой модели отдельно; масштабирование влияет на штраф. Используй ту же задачу 2.1 без изменения split.

- Изучить [Яндекс: Линейные модели](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models); [scikit-learn Linear Models](https://scikit-learn.org/stable/modules/linear_model.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html). Регуляризация L1/L2; Ridge и Lasso; ISLP глава 6; Pipeline.
- Обучи OLS, Pipeline(StandardScaler(), Ridge(alpha=...)) и Pipeline(StandardScaler(), Lasso(alpha=..., max_iter=10000)) на train для alpha из [0.01,0.1,1,10]. Сравни validation RMSE и нормы коэффициентов на одинаковом стандартизированном масштабе (OLS также в pipeline для сравнения). Выбор alpha только validation, test не открывать.

### 2.5. Практикум: Wine Quality — 180 мин

**Модуль:** Регрессия

## Цель
На UCI Wine Quality использовать только winequality-white.csv (4 898 строк), самостоятельно поставить regression task, сравнить mean baseline, OLS, Ridge и Lasso; исследовать остатки и устойчивость коэффициентов. Quality — дискретная порядковая оценка, поэтому отдельно обсудить ограничения регрессионной трактовки.

## Материал
[UCI Wine Quality](https://archive.ics.uci.edu/dataset/186/wine%2Bquality); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). UCI Wine Quality: dataset files (только white); ISLP глава 3, regression; metrics.

## Подход
Скачай через Download на странице UCI или loader `data.py wine`. Используй winequality-white.csv, sep=';', 4898×12, target quality, 11 числовых входов. Quality — дискретный порядковый балл, непрерывная регрессия лишь приближение. Сохрани исходные индексы; проверь совпадающие строки по X, используй одинаковые группы дубликатов в train/val/test (GroupShuffleSplit по hash X, 20% test, затем 25% validation).

- Изучить [UCI Wine Quality](https://archive.ics.uci.edu/dataset/186/wine%2Bquality); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). UCI Wine Quality: dataset files (только white); ISLP глава 3, regression; metrics.
- В wine.ipynb сравни mean baseline, OLS, Ridge и Lasso из 2.4; alpha только validation, pipeline fit на train. Сохрани общую таблицу MAE/RMSE/R², график residual, коэффициенты и ограничение ordinal target. До ревью 4.6 test не открывай; при нехватке времени не перебирай расширенную сетку.

### 3.1. Logistic Regression — 120 мин

**Модуль:** Классификация

## Цель
Сигмоида, log-odds, log-loss, вероятностное предсказание

## Материал
[Яндекс: Линейные модели](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models); [scikit-learn Linear Models](https://scikit-learn.org/stable/modules/linear_model.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). Линейная классификация и логистическая регрессия; ISLP глава 4; log-loss.

## Подход
Сигмоида превращает log-odds z=Xw+b в вероятность. Log-loss штрафует уверенные ошибки. Синтетическая бинарная задача 1.2 с зафиксированным split 1.3; StandardScaler+LogisticRegression fit только train.

- Изучить [Яндекс: Линейные модели](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models); [scikit-learn Linear Models](https://scikit-learn.org/stable/modules/linear_model.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). Линейная классификация и логистическая регрессия; ISLP глава 4; log-loss.
- В 03_classification.ipynb получи predict_proba на validation, явно найди столбец класса 1 через classes_; проверь диапазон вероятностей, сумму по строкам и форму. Сравни log_loss с DummyClassifier(strategy='prior'); объясни предсказание для z=0 и z=2.

### 3.2. Граница решения и порог — 120 мин

**Модуль:** Классификация

## Цель
Decision boundary, predict vs predict_proba, multiclass на обзорном уровне, почему 0.5 не универсальный порог

## Материал
[Яндекс: Линейные модели](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Logistic Regression, decision threshold и precision/recall; multiclass только обзор.

## Подход
Класс 1 условно положительный. Порог 0.5 не оптимален для любой стоимости ошибок. В multiclass задача требует выбора класса/стратегии; в практике только binary.

- Изучить [Яндекс: Линейные модели](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Logistic Regression, decision threshold и precision/recall; multiclass только обзор.
- На сохранённых validation probability 3.1 построить таблицу thresholds [0.2,0.5,0.8], precision, recall и число предсказанных положительных; при zero_division=0 отдельно отмечать отсутствие positive predictions. Зафиксируй порог для учебного ограничения recall≥0.7, при равенстве выбрать более высокий precision. Не подбирать по test. Если ни один вариант не достигает ограничения, зафиксируй это и не изменяй критерий по test.

### 3.3. Метрические методы и Naive Bayes — 120 мин

**Модуль:** Классификация

## Цель
KNN, расстояния и масштабирование; Naive Bayes — интуиция и ограничения, без глубокого математического вывода

## Материал
[Nearest Neighbors](https://scikit-learn.org/stable/modules/neighbors.html); [Naive Bayes](https://scikit-learn.org/stable/modules/naive_bayes.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Nearest Neighbors: classification; Gaussian Naive Bayes; ISLP глава 4.

## Подход
KNN чувствителен к масштабу и локальному расстоянию; GaussianNB приближает условные распределения и предполагает условную независимость признаков. В этой лабораторной используем непрерывные синтетические признаки.

- Изучить [Nearest Neighbors](https://scikit-learn.org/stable/modules/neighbors.html); [Naive Bayes](https://scikit-learn.org/stable/modules/naive_bayes.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Nearest Neighbors: classification; Gaussian Naive Bayes; ISLP глава 4.
- На split 3.1 обучи StandardScaler+KNeighborsClassifier(n_neighbors=5) и GaussianNB на train, сравни validation accuracy и log_loss с logistic model; обоснуй масштабирование KNN и ограничения предположений NB. Не применять GaussianNB к разреженной one-hot матрице.

### 3.4. Практикум: German Credit — 180 мин

**Модуль:** Классификация

## Цель
На оригинальном UCI Statlog German Credit обучить Logistic Regression через минимальный ColumnTransformer/Pipeline и корректное кодирование категорий, посчитать стоимость ошибок по исходной cost matrix и обсудить fairness; не трактовать коды категорий как количественные признаки

## Материал
[UCI Statlog German Credit](https://archive.ics.uci.edu/dataset/144/statlog-german-credit-data); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). UCI german.data и german.doc: Attribute description, cost matrix; Pipeline/ColumnTransformer.

## Подход
Loader `data.py german`: 1000 строк, 20 признаков, класс 1=Good, 2=Bad. Пронумеруй a1..a20 и target. Числовые a2,a5,a8,a11,a13,a16,a18; остальные — категории, не числа по смыслу. Для учебного baseline исключи a9 (sex/status), a13 (age), a20 (foreign worker) из X, сохрани для audit; это не гарантия fairness. Стратифицированный 60/20/20; Bad=1 для probability, Good=0. Cost: true Bad→Good =5, Good→Bad=1; для исходных labels=[1,2] матрица [[0,1],[5,0]]. Никаких реальных кредитных решений.

- Изучить [UCI Statlog German Credit](https://archive.ics.uci.edu/dataset/144/statlog-german-credit-data); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). UCI german.data и german.doc: Attribute description, cost matrix; Pipeline/ColumnTransformer.
- В german.ipynb используй ColumnTransformer (StandardScaler + OneHotEncoder(handle_unknown='ignore')) внутри Pipeline(LogisticRegression). На validation сравни Dummy prior и logistic, confusion matrix с labels=[0,1], cost=FP+5*FN для Bad=1, выбери порог по этой цене. Покажи одну разницу ошибок по группам с размерами групп и ограничениями исторического набора; test до 4.6 закрыт.

### 4.1. Метрики регрессии — 120 мин

**Модуль:** Оценка и валидация

## Цель
MAE/MSE/RMSE/R², выбор метрики под характер ошибки

## Материал
[Яндекс: Метрики классификации и регрессии](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). Regression metrics: MAE, MSE/RMSE, R²; выбор метрики.

## Подход
Вместо повторного расчёта 2.3 используй разные профили ошибок. Например residual A=[−3,0,3], B=[−2,−2,2]: MAE A=2, B=2; RMSE A=sqrt(6), B=2. R² не определяет бизнес-цену ошибки.

- Изучить [Яндекс: Метрики классификации и регрессии](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). Regression metrics: MAE, MSE/RMSE, R²; выбор метрики.
- На уже сохранённых validation results Wine Quality выбери одну главную метрику и объясни, что могло бы изменить выбор (дорогие большие ошибки vs простая интерпретация). Сравни порядок моделей по MAE и RMSE; продемонстрируй указанный пример без нового fit.

### 4.2. Метрики классификации — 120 мин

**Модуль:** Оценка и валидация

## Цель
Confusion matrix, accuracy, precision, recall, F1, class imbalance

## Материал
[Яндекс: Метрики классификации и регрессии](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). Confusion matrix, accuracy, precision, recall, F1, imbalance.

## Подход
Матрица sklearn с labels=[0,1]: rows true, columns predicted, TN/FP/FN/TP. На 100 примерах с 5 positive модель always-negative даёт accuracy=95%, recall=0. F1 не учитывает TN, precision зависит от prevalence.

- Изучить [Яндекс: Метрики классификации и регрессии](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). Confusion matrix, accuracy, precision, recall, F1, imbalance.
- Из validation prediction German Credit получи матрицу при пороге 0.5, рассчитай precision/recall/F1/accuracy вручную по counts и сверись со sklearn. Укажи, какая ошибка стоит больше; не изменяй выбранный в 3.4 порог для этого упражнения.

### 4.3. ROC-AUC, PR-AUC и threshold — 120 мин

**Модуль:** Оценка и валидация

## Цель
Ranking vs threshold metrics, стоимость FP/FN, выбор порога только на validation

## Материал
[Яндекс: Метрики классификации и регрессии](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). ROC curve, ROC-AUC, precision-recall curve и average_precision_score.

## Подход
ROC-AUC — ranking; AP — взвешенная precision по приросту recall, не обязательно площадь трапециями под PR. Подписывай метрику AP явно. Порог относится к операционной точке и выбирается без test.

- Изучить [Яндекс: Метрики классификации и регрессии](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). ROC curve, ROC-AUC, precision-recall curve и average_precision_score.
- На сохранённых validation scores German Credit выведи ROC-AUC, AP и PR/ROC кривые, baseline AP=prevalence. Сопоставь 3.4 threshold с precision/recall и cost. Для синтетического дисбаланса 1.2 сравни с dummy; не повторяй обучение и не используй test для выбора.

### 4.4. Cross-validation — 120 мин

**Модуль:** Оценка и валидация

## Цель
Hold-out, K-Fold, StratifiedKFold, GroupKFold, TimeSeriesSplit; когда каждый вариант корректен

## Материал
[Яндекс: Кросс-валидация](https://contest.yandex.ru/tracks/ml/model-evaluation/cross-validation); [Model Selection and Evaluation](https://scikit-learn.org/stable/model_selection); [TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Holdout, KFold, StratifiedKFold, GroupKFold, TimeSeriesSplit; ISLP глава 5.

## Подход
Разделение определяется зависимостью наблюдений: i.i.d. регрессия -> KFold; classification -> StratifiedKFold; группы клиентов -> GroupKFold; время -> TimeSeriesSplit, без shuffle. Преобразования fit внутри pipeline на каждой train-fold.

- Изучить [Яндекс: Кросс-валидация](https://contest.yandex.ru/tracks/ml/model-evaluation/cross-validation); [Model Selection and Evaluation](https://scikit-learn.org/stable/model_selection); [TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Holdout, KFold, StratifiedKFold, GroupKFold, TimeSeriesSplit; ISLP глава 5.
- На German train используй StratifiedKFold(n_splits=3,shuffle=True,random_state=42) и cross_validate с существующим pipeline. На искусственных group ids [0,0,1,1,...] и упорядоченных timestamps проверь отсутствие пересечения групп и max(train) < min(val) для GroupKFold и TimeSeriesSplit. Wine duplicates используют группы. Report mean и std CV, не называть std доверительным интервалом.

### 4.5. Leakage, неопределённость и калибровка — 60 мин

**Модуль:** Оценка и валидация

## Цель
Типичные утечки, bootstrap-интуиция и calibration/reliability diagram на обзорном уровне; test используется один раз

## Материал
[Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html); [Probability calibration](https://scikit-learn.org/stable/modules/calibration.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Data leakage, calibration curves; ISLP глава 5, bootstrap только интуиция.

## Подход
Калибровка: среди объектов с вероятностью около 0.7 примерно 70% positive при корректной оценке частоты. ROC-AUC не гарантирует calibration. Bootstrap повторно выбирает наблюдения с возвращением, оценивает изменчивость; при зависимых объектах нужен иной ресемплинг.

- Изучить [Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html); [Probability calibration](https://scikit-learn.org/stable/modules/calibration.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Data leakage, calibration curves; ISLP глава 5, bootstrap только интуиция.
- На synthetic validation 3.1 изобрази calibration_curve с 5 bins, объясни оси и ограничение малых групп. Найди проблему в псевдокоде `scaler.fit_transform(X); train_test_split(...)` и исправь порядок. Bootstrap и алгоритмы калибровки не реализовывать сейчас.

### 4.6. Ревью 1 — постановка задачи и оценка — 120 мин

**Модуль:** Оценка и валидация

## Цель
Перепроверить уже выполненные регрессионную и классификационную работы: target, момент предсказания, split, метрики, leakage и корректность выводов; исправить найденные ошибки в исходном артефакте

## Материал
[Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). Собственные Wine и German notebooks; проверочная рамка Common pitfalls.

## Проверка
Обязательное Ревью 1. Не новый проект. Перед открытием test заморозь признаки, hyperparameters, primary metric, threshold; проверь target, группы, baseline, preprocessing fit, split и стоимость ошибок. Если до открытия test обнаружена проблема — исправь в notebook. Если test уже использован для выбора, пометь прежнюю оценку недействительной и не продолжай подбирать по нему.

- Пройди чек-лист в существующих wine/german notebooks, зафиксируй ссылку на артефакт и одно исправление либо обоснование отсутствия. Один раз оцени замороженные выбранные модели на test и сохрани метрики (при ранее загрязнённом test вместо этого опиши новый независимый holdout). Перенос: как изменится split, если одна строка теперь событие пользователя, а не независимый объект? Чекбокс подтверждает прохождение, не внешнее одобрение.

### 5.1. Как дерево выбирает разбиение — 120 мин

**Модуль:** Деревья и Random Forest

## Цель
Узлы, признаки и пороги, Gini, entropy, information gain, MSE для регрессии

## Материал
[Яндекс: Решающие деревья](https://contest.yandex.ru/tracks/ml/supervised-learning/decision-trees); [Decision Trees](https://scikit-learn.org/stable/modules/tree.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Критерии разбиения: Gini, entropy/information gain; regression MSE; ISLP глава 8.

## Подход
Дерево разбивает X по порогам, выбирая уменьшение нечистоты (взвешенный gain). Для regression предсказание листа — среднее; criterion squared_error. Для binary classification Gini=1−sum(p_k²). На synthetic X=[0,1,2,3], y=[0,0,1,1] порог 1.5 даёт чистые листья.

- Изучить [Яндекс: Решающие деревья](https://contest.yandex.ru/tracks/ml/supervised-learning/decision-trees); [Decision Trees](https://scikit-learn.org/stable/modules/tree.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Критерии разбиения: Gini, entropy/information gain; regression MSE; ISLP глава 8.
- Рассчитай Gini до и после порога 1.5 (0.5 -> 0), entropy до/после (1 -> 0 bit), обучи DecisionTreeClassifier(max_depth=1,random_state=42), проверь predict и plot_tree/export_text. Для y_reg=[1,1,5,5] объясни squared_error порога и предсказание листьев. Не нужен Graphviz.

### 5.2. Ограничение сложности дерева — 120 мин

**Модуль:** Деревья и Random Forest

## Цель
max_depth, min_samples_leaf, pruning-интуиция, переобучение дерева

## Материал
[Decision Trees](https://scikit-learn.org/stable/modules/tree.html); [Яндекс: Решающие деревья](https://contest.yandex.ru/tracks/ml/supervised-learning/decision-trees). Decision trees: practical tips, minimal cost-complexity pruning.

## Подход
На binary synthetic 3.1 неизменный split. Глубокие деревья могут подстроиться под шум и иметь высокую train-метрику, слабую validation. max_depth, min_samples_leaf регулируют сложность; pruning ccp_alpha — идея удаления лишних ветвей.

- Изучить [Decision Trees](https://scikit-learn.org/stable/modules/tree.html); [Яндекс: Решающие деревья](https://contest.yandex.ru/tracks/ml/supervised-learning/decision-trees). Decision trees: practical tips, minimal cost-complexity pruning.
- Сравни max_depth=[2,4,8,None] при min_samples_leaf=[1,5] на train/validation AP; выведи depth/get_n_leaves и разницу качества, выбери по validation. Не использовать test, не делать отдельный перебор pruning.

### 5.3. Bagging и Random Forest — 120 мин

**Модуль:** Деревья и Random Forest

## Цель
Bootstrap, случайный выбор признаков, out-of-bag как идея, отличие от одного дерева

## Материал
[Яндекс: Ансамбли](https://contest.yandex.ru/tracks/ml/supervised-learning/ensembles-in-machine-learning); [Ensembles](https://scikit-learn.org/stable/modules/ensemble.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Bagging, random forests; ISLP глава 8.

## Подход
Bagging усредняет деревья на bootstrap выборках, Random Forest дополнительно случайно выбирает признаки на разбиении; это уменьшает корреляцию ошибок, но не гарантирует выигрыш. OOB — оценки на объектах, не вошедших в bootstrap конкретного дерева.

- Изучить [Яндекс: Ансамбли](https://contest.yandex.ru/tracks/ml/supervised-learning/ensembles-in-machine-learning); [Ensembles](https://scikit-learn.org/stable/modules/ensemble.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Bagging, random forests; ISLP глава 8.
- Сравни одиночное дерево из 5.2 и RandomForestClassifier(n_estimators=100,max_features='sqrt',random_state=42,n_jobs=2) на неизменном split. Зафиксируй AP и время fit, кратко объясни OOB; оценка на validation остаётся основной.

### 5.4. Практикум: Adult как ML-задача — 180 мин

**Модуль:** Деревья и Random Forest

## Цель
Использовать UCI Adult после Stage 1: обучить дерево, сохранить официальный train/test split, не повторять EDA; отдельно разобрать missing tokens и group-wise fairness

## Материал
[UCI Adult](https://archive.ics.uci.edu/dataset/2/adult); [Decision Trees](https://scikit-learn.org/stable/modules/tree.html); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html). UCI Adult: adult.data, adult.test, adult.names; Decision Trees; ColumnTransformer.

## Подход
Loader `data.py adult`: train 32 561, test 16 281, 14 признаков, target income>50K. В test первая строка комментарий, метки с завершающей точкой; strip пробелов, убрать точку, '?' -> NaN. От adult.data выдели stratified 20% validation, официальный adult.test оставь закрытым до 7.5. Race и sex (и age для group-wise audit) сохрани отдельно, по умолчанию исключи из X; это не доказывает fairness. fnlwgt — вес обследования, исключи из простой модели, явно укажи, что метрики невзвешенные.

- Изучить [UCI Adult](https://archive.ics.uci.edu/dataset/2/adult); [Decision Trees](https://scikit-learn.org/stable/modules/tree.html); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html). UCI Adult: adult.data, adult.test, adult.names; Decision Trees; ColumnTransformer.
- В adult.ipynb используй train/validation из adult.data, Pipeline(SimpleImputer для числовых, most_frequent или constant для категорий, OneHotEncoder(handle_unknown='ignore'), DecisionTreeClassifier(max_depth=5)). Сравни Dummy prior и tree по AP на validation; покажи размеры групп и доли ошибок по sex/race (малые группы не интерпретировать), не повторяй EDA и не используй test.

### 6.1. Подготовка разных типов признаков — 180 мин

**Модуль:** Признаки и Pipeline

## Цель
На Adult обработать ? как missing; imputation, missing indicators, OneHotEncoder, scaling, неизвестные категории; все fit-преобразования только на train

## Материал
[Preprocessing data](https://scikit-learn.org/stable/modules/preprocessing.html); [Imputation](https://scikit-learn.org/stable/modules/impute.html); [UCI Adult](https://archive.ics.uci.edu/dataset/2/adult). StandardScaler, OneHotEncoder, SimpleImputer, MissingIndicator; Adult missing tokens.

## Подход
Обработай '?' как missing до fit — детерминированное чтение. Числовые медианы, категориальное most_frequent/constant, missing indicators и scaling изучаются здесь. Системы предсказания должны работать с незнакомыми уровнями категорий.

- Изучить [Preprocessing data](https://scikit-learn.org/stable/modules/preprocessing.html); [Imputation](https://scikit-learn.org/stable/modules/impute.html); [UCI Adult](https://archive.ics.uci.edu/dataset/2/adult). StandardScaler, OneHotEncoder, SimpleImputer, MissingIndicator; Adult missing tokens.
- На том же Adult train разбери числовой Pipeline(SimpleImputer(strategy='median',add_indicator=True),StandardScaler()) и категориальный Pipeline(SimpleImputer(strategy='constant',fill_value='missing'),OneHotEncoder(handle_unknown='ignore')). fit только train. Преобразуй validation и один искусственный пример с неизвестной категорией и числовым NaN: не должно быть ошибки или изменения числа столбцов. Не повторять загрузку данных.

### 6.2. Pipeline и ColumnTransformer — 180 мин

**Модуль:** Признаки и Pipeline

## Цель
Связать preprocessing и estimator; обучать преобразования только на train внутри CV

## Материал
[Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html); [Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html); [Model Selection and Evaluation](https://scikit-learn.org/stable/model_selection). Pipeline, ColumnTransformer и использование в cross-validation.

## Подход
Собери обе ветви 6.1 в ColumnTransformer, затем соединяй с estimator внутри Pipeline. Передавай необработанный X в cross_validate, а не X, преобразованный по всему train до CV.

- Изучить [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html); [Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html); [Model Selection and Evaluation](https://scikit-learn.org/stable/model_selection). Pipeline, ColumnTransformer и использование в cross-validation.
- Собери Adult pipeline(LogisticRegression(max_iter=1000)), проверь fit/predict, StratifiedKFold(3) на train с AP. Покажи, что именованные шаги доступны и что unseen категории проходят через тот же pipeline. Validation — отдельная оценка. Официальный test закрыт.

### 6.3. Feature Engineering и Selection — 120 мин

**Модуль:** Признаки и Pipeline

## Цель
Даты, категории, простые взаимодействия, отбор признаков; не создавать признаки без понимания момента их доступности

## Материал
[Feature selection](https://scikit-learn.org/stable/modules/feature_selection.html); [Permutation feature importance](https://scikit-learn.org/stable/modules/permutation_importance.html); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html). Feature selection и permutation importance: важность условна на конкретной модели; interaction features.

## Подход
На Adult сравни простой baseline признаков и один осмысленный новый признак: capital-gain > 0, capital-loss > 0 или hours_per_week / условную шкалу (проверить нули/смысл). Для дат — месяц/день из доступной даты, для событий — point-in-time признаки из 24.3 Stage 1. Adult не содержит даты, поэтому даты демонстрируй на синтетической таблице событий (без future).

- Изучить [Feature selection](https://scikit-learn.org/stable/modules/feature_selection.html); [Permutation feature importance](https://scikit-learn.org/stable/modules/permutation_importance.html); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html). Feature selection и permutation importance: важность условна на конкретной модели; interaction features.
- Добавь один детерминированный признак до pipeline и сравни validation AP. Если используешь SelectKBest, помести внутрь pipeline, fit только на folds. Покажи два примера дат: из 2025-01-15 получи месяц=1; для cutoff 2025-02-01 исключи событие 2025-02-02. Обоснуй доступность признака; importance не причинность.

### 6.4. Tuning и Error Analysis — 180 мин

**Модуль:** Признаки и Pipeline

## Цель
GridSearchCV/RandomizedSearchCV, learning/validation curves, permutation importance, анализ ошибок по сегментам

## Материал
[Яндекс: Подбор гиперпараметров](https://contest.yandex.ru/tracks/ml/model-evaluation/hyperparameter-tuning); [Model Selection and Evaluation](https://scikit-learn.org/stable/model_selection); [Permutation feature importance](https://scikit-learn.org/stable/modules/permutation_importance.html). GridSearchCV/RandomizedSearchCV, learning/validation curves, permutation importance.

## Подход
Не перебирай сотни конфигураций на CPU. Adult train, StratifiedKFold(3), AP как primary. GridSearchCV pipeline для LogisticRegression C=[0.1,1,10] или RandomForest max_depth=[5,12], n_estimators=[50,100]. Для learning_curve достаточно 3 размеров train, validation_curve — значения одного параметра.

- Изучить [Яндекс: Подбор гиперпараметров](https://contest.yandex.ru/tracks/ml/model-evaluation/hyperparameter-tuning); [Model Selection and Evaluation](https://scikit-learn.org/stable/model_selection); [Permutation feature importance](https://scikit-learn.org/stable/modules/permutation_importance.html). GridSearchCV/RandomizedSearchCV, learning/validation curves, permutation importance.
- Выбери один небольшой grid, сохрани CV mean/std и best_params. Построй одну learning или validation curve, вторую интерпретируй по cv_results/примеру источника. На validation оцени permutation importance (n_repeats=3, scoring='average_precision'), проанализируй FP/FN по одному сегменту с численностью. Не применять importance на test для отбора.

### 7.1. Интуиция Gradient Boosting — 120 мин

**Модуль:** Gradient Boosting и CatBoost

## Цель
Последовательное добавление слабых моделей, residuals/градиент ошибки, learning rate и число итераций

## Материал
[Яндекс: Градиентный бустинг](https://contest.yandex.ru/tracks/ml/supervised-learning/gradient-boosting); [Ensembles](https://scikit-learn.org/stable/modules/ensemble.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Gradient boosting: residuals, learning rate, number of estimators; ISLP глава 8.

## Подход
Bagging — параллельное усреднение, boosting — последовательное уменьшение loss. Для squared error добавление дерева к остатку соответствует шагу градиентного спуска в пространстве предсказаний; для log-loss остаток иной.

- Изучить [Яндекс: Градиентный бустинг](https://contest.yandex.ru/tracks/ml/supervised-learning/gradient-boosting); [Ensembles](https://scikit-learn.org/stable/modules/ensemble.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Gradient boosting: residuals, learning rate, number of estimators; ISLP глава 8.
- На synthetic regression 2.1 сравни GradientBoostingRegressor(n_estimators=20,learning_rate=0.1,max_depth=2,random_state=42) с 100 итерациями. Выведи staged_predict validation RMSE и объясни компромисс скорости/переобучения. Не нужен XGBoost/LightGBM.

### 7.2. CatBoost на табличных данных — 120 мин

**Модуль:** Gradient Boosting и CatBoost

## Цель
CatBoostClassifier/Regressor, категориальные признаки, Pool, базовый fit/predict

## Материал
[CatBoost Quickstart](https://catboost.ai/docs/en/concepts/python-quickstart); [CatBoost Categorical Features](https://catboost.ai/docs/en/features/categorical-features). CatBoostClassifier/Regressor, Pool, cat_features, fit и predict.

## Подход
Для Adult используй тот же feature contract и split; категории преобразуй в str с отдельным маркером missing, числовые оставь numeric/NaN. Категориальные признаки передаются по именам в Pool; не делать one-hot до CatBoost. CPU thread_count=2, random_seed=42, verbose=False, allow_writing_files=False.

- Изучить [CatBoost Quickstart](https://catboost.ai/docs/en/concepts/python-quickstart); [CatBoost Categorical Features](https://catboost.ai/docs/en/features/categorical-features). CatBoostClassifier/Regressor, Pool, cat_features, fit и predict.
- Обучи CatBoostClassifier(iterations=100,depth=4,learning_rate=0.1,random_seed=42,thread_count=2,verbose=False,allow_writing_files=False) на train Pool, оцени predict_proba на validation Pool; проверь совпадение имён столбцов и cat_features. Для регрессии повтори Quickstart API на синтетических числах с CatBoostRegressor на 20 итераций, без большого проекта.

### 7.3. Validation и overfitting detector — 120 мин

**Модуль:** Gradient Boosting и CatBoost

## Цель
eval_set, early stopping, выбор метрики, основные параметры сложности

## Материал
[CatBoost Overfitting Detector](https://catboost.ai/docs/en/concepts/overfitting-detector); [CatBoost Quickstart](https://catboost.ai/docs/en/concepts/python-quickstart); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). Overfitting detector: Iter; eval_set, use_best_model и early_stopping_rounds.

## Подход
Eval_set в CatBoost — набор, по которому выбирается лучшая итерация, никогда официальный test. Для сравнения моделей всех семейств используй validation AP; early stopping может использовать Logloss, явно обозначь различие между метрикой остановки и итоговой primary metric.

- Изучить [CatBoost Overfitting Detector](https://catboost.ai/docs/en/concepts/overfitting-detector); [CatBoost Quickstart](https://catboost.ai/docs/en/concepts/python-quickstart); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). Overfitting detector: Iter; eval_set, use_best_model и early_stopping_rounds.
- На Adult train/validation запусти CatBoost с iterations=500, depth=4 или 6, early_stopping_rounds=30, use_best_model=True и eval_set=validation Pool. Зафиксируй get_best_iteration() (нулевая индексация), tree_count_, Logloss и AP. Не использовать test как eval_set; не обязан получить остановку раньше лимита.

### 7.4. Сравнение моделей — 120 мин

**Модуль:** Gradient Boosting и CatBoost

## Цель
На одном split и одном протоколе сравнить baseline, Logistic Regression, Random Forest и CatBoost; разобрать качество, скорость и ошибки

## Материал
[scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html); [CatBoost Quickstart](https://catboost.ai/docs/en/concepts/python-quickstart). Метрики и корректные пути preprocessing для sklearn и CatBoost.

## Подход
Сопоставить результаты на одних и тех же train/validation индексах, доступных признаках, target, AP/ROC и пороге, выбранном по validation. Справедливость сравнения не требует одинакового encodera: CatBoost нативный, sklearn pipeline. Время fit измерять с одними ресурсами и фиксированным seed.

- Изучить [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html); [CatBoost Quickstart](https://catboost.ai/docs/en/concepts/python-quickstart). Метрики и корректные пути preprocessing для sklearn и CatBoost.
- В Adult notebook обучи RandomForestClassifier(n_estimators=100,max_depth=8,random_state=42,n_jobs=2) внутри preprocessing Pipeline на том же train; собери одну таблицу Dummy prior, LogisticRegression, RandomForest, CatBoost: AP, ROC-AUC, время fit, число FP/FN при выбранной validation operating point, краткая причина выбора. Если модель не выигрывает baseline, отметить это. Зафиксировать модель/настройки до 7.5; не открывать test.

### 7.5. Ревью 2 — модели и pipeline — 120 мин

**Модуль:** Gradient Boosting и CatBoost

## Цель
Перепроверить уже выполненные эксперименты: одинаков ли протокол сравнения, не утекли ли данные, корректен ли preprocessing, обоснованы ли модель и метрика; исправить исходный эксперимент

## Материал
[Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html). Существующий Adult notebook, протокол из модулей 5–7.

## Проверка
Обязательное Ревью 2. Проверить официальный split, сохранённый feature contract, одинаковые validation индексы, train-only fit, CatBoost categories, tuning, метрики, группу fairness и результаты. Если validation использован для выбора, это не финальный test.

- Исправить в том же notebook обнаруженную проблему или обосновать её отсутствие, приложить ссылку. После заморозки один раз оценить выбранную модель и baseline на adult.test; не корректировать их после. Перенос навыка: что будет при новой категории в test и почему нельзя пересобирать encoder? Если test уже загрязнён, пометь результат невалидным, опиши новый holdout.

### 8.1. K-Means и качество кластеризации — 120 мин

**Модуль:** Unsupervised Learning

## Цель
Центроиды, масштабирование, inertia, silhouette, почему кластеры не равны истинным классам

## Материал
[Clustering](https://scikit-learn.org/stable/modules/clustering.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). KMeans, inertia и silhouette; ISLP глава 12.

## Подход
KMeans минимизирует сумму квадратов расстояний до центроидов; inertia уменьшается с ростом k, поэтому не выбираем k по одному её минимуму. Масштаб признаков влияет. Генерируй make_blobs(n_samples=400,centers=3,n_features=2,random_state=42); метки скрыть до post-hoc.

- Изучить [Clustering](https://scikit-learn.org/stable/modules/clustering.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). KMeans, inertia и silhouette; ISLP глава 12.
- На фиксированном train/validation split (80/20) сравнить StandardScaler + KMeans(k=2,3,4,random_state=42,n_init=10) по inertia train и silhouette validation (если ≥2 разных кластеров и < n объектов). Выбери k без меток, объясни почему кластер не равно класс.

### 8.2. PCA — 120 мин

**Модуль:** Unsupervised Learning

## Цель
Главные компоненты, explained variance, проекция и ограничения интерпретации

## Материал
[Decomposition — PCA](https://scikit-learn.org/stable/modules/decomposition.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python); [Preprocessing data](https://scikit-learn.org/stable/modules/preprocessing.html). PCA, explained_variance_ratio_, transform/inverse_transform; ISLP глава 12.

## Подход
PCA — ортогональная проекция на направления наибольшей дисперсии; компоненты могут не иметь простой семантики. Масштабирование важно. На make_blobs с 5 признаками fit scaler и PCA на train, validation лишь transform.

- Изучить [Decomposition — PCA](https://scikit-learn.org/stable/modules/decomposition.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python); [Preprocessing data](https://scikit-learn.org/stable/modules/preprocessing.html). PCA, explained_variance_ratio_, transform/inverse_transform; ISLP глава 12.
- Сравнить PCA(n_components=2) и PCA(n_components=0.9) на train; проверить форму transformed validation, сумму explained_variance_ratio_, восстановление validation (inverse_transform обеих стадий). Сохранить projection scatter и качество реконструкции; не считать PCA моделью supervised.

### 8.3. Практикум: Human Activity Recognition — 120 мин

**Модуль:** Unsupervised Learning

## Цель
Небольшой эксперимент с PCA и кластеризацией на UCI HAR; сравнить структуру кластеров с известными метками только после unsupervised-эксперимента

## Материал
[UCI HAR](https://archive.ics.uci.edu/dataset/240/human%2Bactivity%2Brecognition%2Busing%2Bsmartphones); [Decomposition — PCA](https://scikit-learn.org/stable/modules/decomposition.html); [Clustering](https://scikit-learn.org/stable/modules/clustering.html). UCI HAR: README и official train/test; PCA/KMeans.

## Подход
Loader `data.py har`: X_train 7352×561, X_test 2947×561, subject_train/test не пересекаются; y_train/y_test — activity labels. Метки скрыть при выборе PCA и k; для настройки выдели часть train по subject либо зафиксируй k=6 как учебную конфигурацию до обучения, не выбирая по значениям меток. На train фитируй StandardScaler, PCA(n_components=10), KMeans(n_clusters=6,n_init=10,random_state=42).

- Изучить [UCI HAR](https://archive.ics.uci.edu/dataset/240/human%2Bactivity%2Brecognition%2Busing%2Bsmartphones); [Decomposition — PCA](https://scikit-learn.org/stable/modules/decomposition.html); [Clustering](https://scikit-learn.org/stable/modules/clustering.html). UCI HAR: README и official train/test; PCA/KMeans.
- В har.ipynb получить train/test projections и test cluster assignments только transform/predict. Проверить отсутствие общих subjects. Сравнить validation-free fixed protocol silhouette (sample_size до 1000, seed 42); после заморозки раскрыть y_test, построить crosstab cluster×activity и ARI. Не объединять train/test и не присваивать номер кластера классу напрямую.

### 9.1. Постановка задачи и аудит данных — 240 мин

**Модуль:** Итоговый проект

## Цель
Target, точка принятия решения, доступные признаки, пропуски/значения unknown, дисбаланс, протокол split

## Материал
[UCI Bank Marketing](https://archive.ics.uci.edu/dataset/222/bank%2Bmarketing); [Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html). UCI Bank Marketing: bank-additional-full.csv и bank-additional-names.txt; Common pitfalls.

## Подход
Цель: кого включить в список для первого звонка текущей кампании. Loader `data.py bank` сохраняет порядок. Используй 41 188 строк, 20 входов и y yes/no. Исключи duration и campaign (известны после контактов), contact/month/day_of_week (про последний контакт; до первого не подтверждены), макрополя emp.var.rate, cons.price.idx, cons.conf.idx, euribor3m, nr.employed (нет timestamp доступности на момент первого звонка). Это консервативный контракт. pdays=999 означает «не контактировали в прошлой кампании»: добавь previously_contacted=(pdays!=999), pdays=NaN при 999; previous и poutcome — история. unknown — отдельная строковая категория отсутствия, не NaN автоматически. y только target. Age и marital исключи из X в базовом сценарии, оставь audit. Не гарантируется идентификация повторных клиентов (нет ID).

- Изучить [UCI Bank Marketing](https://archive.ics.uci.edu/dataset/222/bank%2Bmarketing); [Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html). UCI Bank Marketing: bank-additional-full.csv и bank-additional-names.txt; Common pitfalls.
- Создай bank-проект: load data, assert shape (41188,21), наличие target y в схеме (частоты только на train после 9.2) и перечень допустимых/исключённых полей с причинами. Сохранить исходный порядок и список feature names в contract.json; разведать unknown и sentinel на train после 9.2, не исследовать test для выбора. Указать источник и ограничение исторической/прокси-хронологии.

### 9.2. Baseline и корректная валидация — 240 мин

**Модуль:** Итоговый проект

## Цель
Baseline, временное разбиение, зафиксированные метрики

## Материал
[TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html); [Яндекс: Кросс-валидация](https://contest.yandex.ru/tracks/ml/model-evaluation/cross-validation); [DummyClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). TimeSeriesSplit, последовательный holdout; DummyClassifier, AP.

## Подход
Последовательный split по исходной позиции строки (без shuffle): floor(0.7*n)=28831 train, floor(0.85*n)=35009 train+validation, validation 6178, test 6179. Внутри train TimeSeriesSplit(n_splits=3), проверить присутствие двух классов перед ROC/AP; при непригодной fold изменить схему только по train, не test. Полноценной даты нет, это proxy chronology; повторных клиентов не можем группировать.

- Изучить [TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html); [Яндекс: Кросс-валидация](https://contest.yandex.ru/tracks/ml/model-evaluation/cross-validation); [DummyClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). TimeSeriesSplit, последовательный holdout; DummyClassifier, AP.
- Сохранить split boundaries и checksums исходного файла; проверить непересечение/порядок. DummyClassifier(strategy='prior') fit на X_train/y_train, выведи validation AP, ROC-AUC, prevalence (если обе метки есть). Заранее зафиксировать primary AP, secondary ROC-AUC и сценарий top-k 10% capacity. Test закрыть до 9.4.

### 9.3. Модели и эксперименты — 480 мин

**Модуль:** Итоговый проект

## Цель
Logistic Regression, Random Forest, CatBoost; Pipeline, tuning на train/validation

## Материал
[Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html); [Imputation](https://scikit-learn.org/stable/modules/impute.html); [Яндекс: Подбор гиперпараметров](https://contest.yandex.ru/tracks/ml/model-evaluation/hyperparameter-tuning); [CatBoost Quickstart](https://catboost.ai/docs/en/concepts/python-quickstart); [CatBoost Categorical Features](https://catboost.ai/docs/en/features/categorical-features); [CatBoost Overfitting Detector](https://catboost.ai/docs/en/concepts/overfitting-detector). Pipeline/ColumnTransformer, tuning, native categories, early stopping.

## Подход
Один и тот же feature contract и split. sklearn: числовая медиана+scaling для logistic, категориальные constant/one-hot ignore, всё внутри CV pipeline; forest не требует scaling. CatBoost: категориальные строки и numerical NaN, отдельный Pool, без one-hot. Для CPU сетка небольшая: LR C=[0.1,1,10]; RF n_estimators=[50,100], depth=[5,12]; CatBoost depth=[4,6], iterations=300, learning_rate=0.1, early_stopping_rounds=30. Выбирать LR/RF на TimeSeriesSplit train, использовать validation только для выбора семейства и порога; CatBoost eval_set validation не test. Все эксперименты с seed 42, limit threads.

- Изучить [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html); [Imputation](https://scikit-learn.org/stable/modules/impute.html); [Яндекс: Подбор гиперпараметров](https://contest.yandex.ru/tracks/ml/model-evaluation/hyperparameter-tuning); [CatBoost Quickstart](https://catboost.ai/docs/en/concepts/python-quickstart); [CatBoost Categorical Features](https://catboost.ai/docs/en/features/categorical-features); [CatBoost Overfitting Detector](https://catboost.ai/docs/en/concepts/overfitting-detector). Pipeline/ColumnTransformer, tuning, native categories, early stopping.
- Собрать один воспроизводимый train.py/ноутбук с baseline, LR, RF, CatBoost. Сохранить CV/validation результаты AP/ROC, fit time, hyperparams, feature contract и validation probabilities. Все fit-преобразования train/folds; на validation сравнить с baseline, выбрать один champion. Не требовать превосходства конкретного алгоритма; объяснить свой выбор. Не заглядывать в test.

### 9.4. Финальная оценка и анализ ошибок — 240 мин

**Модуль:** Итоговый проект

## Цель
Один финальный test, threshold, precision/recall, ошибки по сегментам, ограничения

## Материал
[scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html); [Яндекс: Метрики классификации и регрессии](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics); [Probability calibration](https://scikit-learn.org/stable/modules/calibration.html). PR/ROC, threshold, confusion matrix, precision/recall, error analysis.

## Подход
До test: по validation scores выбрать порог либо top-k capacity (10%, k=ceil(0.1*n), упорядочить по probability и исходному индексу для ties). Для учебной стоимости контакта и пропущенной подписки задать явно условные, не реальные суммы (например, FP=1, FN=4 и FN=8 для чувствительности). Условные assumptions не банковская модель. После заморозки один раз оцени test; bootstrap/k-fold на test не используется для настройки.

- Изучить [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html); [Яндекс: Метрики классификации и регрессии](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics); [Probability calibration](https://scikit-learn.org/stable/modules/calibration.html). PR/ROC, threshold, confusion matrix, precision/recall, error analysis.
- Оценить champion и заранее фиксированный baseline на test один раз; сохранить AP/ROC, confusion matrix, precision/recall/F1 по выбранному validation threshold или top-k, lift=precision@k/prevalence при prevalence>0; указать prevalence. Сравнить error rates с размерами нескольких групп возраста/семейного положения (не малые группы). Описать drift 2008–2010, отсутствие customer ID/cost и невозможность сделать вывод о современном банке. Не возвращаться к подбору по test.

### 9.5. Воспроизводимый репозиторий — 120 мин

**Модуль:** Итоговый проект

## Цель
README, запуск с чистого окружения, код обучения, зафиксированные версии библиотек и сохранённые метрики

## Материал
[Python venv](https://docs.python.org/3/library/venv.html); [Jupyter](https://docs.jupyter.org/en/latest/); [scikit-learn Getting Started](https://scikit-learn.org/stable/getting_started). Виртуальное окружение и воспроизводимый запуск.

## Подход
В своём репозитории сохраняй src/train.py (или чистый notebook + команда запуска), requirements/lock, README, contract.json, split.json и metrics.json. Сырые данные загружаются из UCI по loader, не коммитятся; указать citation/CC BY 4.0. README содержит setup Windows/Linux, точную команду и expected output files. Не включать API, Docker, cloud.

- Изучить [Python venv](https://docs.python.org/3/library/venv.html); [Jupyter](https://docs.jupyter.org/en/latest/); [scikit-learn Getting Started](https://scikit-learn.org/stable/getting_started). Виртуальное окружение и воспроизводимый запуск.
- Проверить чистое окружение: установить requirements, загрузить exact data, запустить pipeline с фиксированной замороженной конфигурацией. Notebook Restart & Run All или командная строка. Повторный запуск только воспроизводит заранее выбранный test report, не используется для tuning. На одинаковых версиях и seed метрики совпадают с tolerance 1e-6 (или объяснена недетерминированность).

### 9.6. Финальное ревью проекта — 120 мин

**Модуль:** Итоговый проект

## Цель
Пройти итоговый review-чек-лист и применить course rubric к уже готовому проекту: постановка, split, baseline, pipeline, test, ошибки, воспроизводимость и ограничения

## Материал
[Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). Course rubric и собственный Bank Marketing project.

## Проверка
Обязательное финальное ревью. Чек-лист: target/момент первого звонка; duration/campaign и неизвестная доступность исключены; порядок split и seed; baseline, train-only preprocessing, одинаковый feature contract; validation threshold, один test; error analysis и честные ограничения; чистый запуск. Рубрика оценивает существующую работу, не требует ещё одного отчёта. Если test загрязнён, пометить оценку невалидной и план нового holdout, не перебирать модели на test.

- Применить пять критериев rubric к существующему проекту, исправить блокирующую ошибку в том же артефакте или зафиксировать её отсутствие. Ссылка на repo/notebook и результат ревью. Перенос: как изменится протокол при появлении customer_id и точных timestamps? Отметка подтверждает выполнение, не одобрение независимого ревьюера.
