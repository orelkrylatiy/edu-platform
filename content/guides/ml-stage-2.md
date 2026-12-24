# Этап 2 — Classical ML

**Маршрут:** 100 ч планового времени (99 ч обязательных уроков + 1 ч необязательной диагностики математики). Углубления за пределами ядра не входят в этот бюджет. Три обязательных ревью 4.6, 7.5, 9.6 — проверка существующей работы, не независимое одобрение и не новый проект.

## Как проходить

Рекомендуемый порядок — завершить обязательные задачи этапа 1 до перехода на этап 2. Платформа также допускает раннее ручное зачисление; факультативы и диагностика 0.2 не являются условием прохождения. Сначала выполни setup 0.1. Рабочие ноутбуки сохраняй в собственном репозитории; не коммить реальные персональные данные, пароли, сырые датасеты. Код запускается локально, в платформе можно отметить выполнение и сохранить ссылку/короткий вывод. Обычная практика состоит из оригинальных упражнений, авторских лабораторных и готовых примеров; самостоятельные практикумы и итоговый проект обозначены отдельно. Выполняй только условия автора; примеры не выдаются за упражнения. Не сдавай одно задание на двух площадках. В карточке указан точный источник и ограничение объёма; решай самостоятельно, затем сверяйся с решением автора, где оно есть.

### Как запускать авторские задания

- INRIA: [оглавление](https://inria.github.io/scikit-learn-mooc/toc.html), [репозиторий курса](https://github.com/INRIA/scikit-learn-mooc), [локальная установка](https://github.com/INRIA/scikit-learn-mooc/blob/3335e1195dc0f3782d4e084ae3de2fd4b627f716/local-install-instructions.md). Клонируй репозиторий, перейди на ревизию `3335e1195dc0f3782d4e084ae3de2fd4b627f716` и следуй инструкции автора в отдельном окружении (scikit-learn 1.8, seaborn и другие зависимости). Открой `full-index.ipynb` либо конкретный notebook из `notebooks/`. Относительные пути `../datasets/` работают из каталога ноутбуков. Не устанавливай MOOC зависимости поверх pinned окружения наших UCI лабораторных. Оригинальные задания и решения — у автора; CC BY 4.0.
- Google ML Crash Course: указанные интерактивы и вопросы проходят на странице автора; обратная связь там же. scikit-learn 1.6 examples: кнопка Download Jupyter notebook на странице, запускай в основном окружении. Для Titanic нужен доступ к OpenML; California housing скачивается через sklearn. ISLP: создай отдельное окружение по инструкциям автора; для Chapter 3 и 6 понадобится ISLP со statsmodels и sklearn, для USArrests — statsmodels и сеть. CatBoost Python Tutorial запускай отдельно с catboost.datasets Titanic; секции 3.1–3.2 продолжают 1–2. Эти лабораторные используют авторский код, не его перепечатку.
- Все авторские наборы — отдельные учебные эксперименты. Не переиспользуй их holdout как итоговый test наших проектов. Не проходи упражнения INRIA на полном Adult Census: официальный Adult test у нас зарезервирован до 7.5. Если он уже использовался в Stage 1 или вне курса, укажи, что оценка Adult — учебная, а не независимая. Если источник недоступен, сохрани проблему отдельно; не отмечай упражнение как выполненное и не подменяй его чужим решением.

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

В авторских задачах используй данные и параметры автора; в самостоятельных проектах фиксируй seed 42. Во всех реальных задачах сохраняем split и порядок строк; train обучает, validation выбирает, test открывается после заморозки только на review/final evaluation. Преобразования, зависящие от данных, fit только на train/CV. Сравнение на одном протоколе, AP ≠ trapezoidal PR-AUC, sensitive attributes оставляем для аудита по конкретным контрактам. Результаты не представляют готовые клинические, кредитные или банковские решения. Stage 3 — deployment, API, MLOps, PyTorch; не часть этого этапа.

### Факультативная глубина

Математика SVM и kernels, GAM, DBSCAN, иерархическая кластеризация, другие boosting stacks, SHAP, anomaly detection и сложная калибровка не входят в обязательные 100 ч. При желании после курса прочитать ISLP главы 7 и 9 через [официальный источник](https://www.statlearning.com/resources-python), без новых обязательных задач. Углублённые практические ветки — только по необходимости в следующем проекте.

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
- Воспроизведи авторский пример [scikit-learn 1.6 — Getting Started](https://scikit-learn.org/1.6/getting_started.html). Объём: Fitting and predicting: estimator basics. Выполни ячейки автора в указанном объёме. Сверь результат с обратной связью или выводом автора на той же странице.

### 0.2. Проверка математической готовности — 60 мин

**Модуль:** Среда и математика

## Цель
Повторение массивов NumPy: форма, операции, среднее и дисперсия; факультативно.

## Материал
[ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). ISLP глава 2 — введение в статистическое обучение; математика из Stage 1 (факультативы).

## Подход
Диагностика не блокирует обучение. Повтори операции NumPy из авторской лабораторной. Для производных, векторов и вероятностей при необходимости вернись к факультативной математике Stage 1; повторная сдача не нужна.

- Факультатив: Выполни авторскую лабораторную [ISLP — Chapter 2 Lab](https://islp.readthedocs.io/en/latest/labs/Ch02-statlearn-lab.html). Объём: Introduction to Numerical Python. Выполни ячейки автора в указанном объёме. Сверь результат с обратной связью или выводом автора на той же странице. Отметка необязательна.

### 1.1. Что именно мы предсказываем — 120 мин

**Модуль:** Постановка ML-задачи

## Цель
Supervised/unsupervised, regression/classification, объект, target, признаки, единица наблюдения

## Материал
[ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python); [scikit-learn Getting Started](https://scikit-learn.org/stable/getting_started). ISLP глава 2, supervised/unsupervised; Getting Started: estimator, features, labels.

## Подход
ML-задача — предсказание для определённой единицы наблюдения. Регрессия предсказывает числовую величину, классификация — класс, unsupervised — структуру без заранее размеченной цели.

- Изучить [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python); [scikit-learn Getting Started](https://scikit-learn.org/stable/getting_started). ISLP глава 2, supervised/unsupervised; Getting Started: estimator, features, labels.
- Реши оригинальное задание [Google ML — Test Your Understanding](https://developers.google.com/machine-learning/intro-to-ml/understanding). Объём: Predictive power; Supervised and unsupervised learning. Выполни только условия автора. Сверь результат с обратной связью или выводом автора на той же странице.

### 1.2. Baseline и момент предсказания — 120 мин

**Модуль:** Постановка ML-задачи

## Цель
DummyRegressor/DummyClassifier, бизнес-смысл ошибки, какие признаки реально доступны в момент принятия решения

## Материал
[DummyRegressor](https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyRegressor.html); [DummyClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). DummyRegressor mean/median, DummyClassifier prior/most_frequent; ISLP глава 2.

## Подход
Baseline — точка сравнения. Среднее минимизирует квадратную потерю, медиана — абсолютную. DummyClassifier не использует значения признаков. Accuracy и AP зависят от распределения классов. Реализуем baseline в Wine, German, Adult и Bank; их test закрыт до соответствующего ревью.

- Изучить [DummyRegressor](https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyRegressor.html); [DummyClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). DummyRegressor mean/median, DummyClassifier prior/most_frequent; ISLP глава 2.
- Реши оригинальное задание [INRIA — Quiz M7.01](https://inria.github.io/scikit-learn-mooc/evaluation/evaluation_quiz_m7_01.html). Объём: Вопросы 2–3 (Dummy estimators). Выполни только условия автора. Сверь результат с обратной связью или выводом автора на той же странице.

### 1.3. Разбиение, первый Pipeline и обобщение — 180 мин

**Модуль:** Постановка ML-задачи

## Цель
Train/validation/test, Pipeline, CV, overfit/underfit и bias–variance trade-off; отличить learning curve от validation curve.

## Материал
[scikit-learn 1.6 — Cross-validation](https://scikit-learn.org/1.6/modules/cross_validation.html); [INRIA — Bias versus variance trade-off](https://inria.github.io/scikit-learn-mooc/overfit/overfit_bias_variance_index.html); [Common pitfalls](https://scikit-learn.org/1.6/common_pitfalls.html). CV, inconsistent preprocessing, data leakage.

## Подход
Train обучает, validation выбирает, test проверяет финальный результат. `fit` оценивает параметры по train, `predict` выдаёт ответы; `make_pipeline(StandardScaler(), SVC())` связывает преобразование и модель. StandardScaler использует среднее и стандартное отклонение обучающей части. Validation curve меняет один гиперпараметр при фиксированной выборке, learning curve — размер обучающей выборки; в обеих сравнивают train и CV scores. В CV преобразования fit отдельно внутри каждого fold: передавай исходные X в Pipeline. SVC в авторском упражнении — готовая модель, gamma регулирует гибкость; математический вывод SVM не требуется. Высокий bias связан с недообучением, высокий variance — с чувствительностью к выборке. CV test_score обозначает оценку на validation fold, не закрытый test проекта. Для повторных событий нужен group split, для временных — порядок времени.

- Изучить [scikit-learn 1.6 — Cross-validation](https://scikit-learn.org/1.6/modules/cross_validation.html); [INRIA — Bias versus variance trade-off](https://inria.github.io/scikit-learn-mooc/overfit/overfit_bias_variance_index.html); [Common pitfalls](https://scikit-learn.org/1.6/common_pitfalls.html). CV, inconsistent preprocessing, data leakage.
- Реши оригинальное задание [INRIA — Exercise M2.01](https://inria.github.io/scikit-learn-mooc/python_scripts/cross_validation_ex_01.html). Объём: Всё упражнение. Выполни только условия автора. После попытки сверься с [решением автора](https://inria.github.io/scikit-learn-mooc/python_scripts/cross_validation_sol_01.html).

### 2.1. Линейная регрессия и OLS — 120 мин

**Модуль:** Регрессия

## Цель
Линейная модель, параметры, функция ошибки, OLS и fit/predict.

## Материал
[Яндекс: Линейные модели](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models); [scikit-learn Linear Models](https://scikit-learn.org/stable/modules/linear_model.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). МНК: постановка и аналитический метод; Linear Models: Ordinary Least Squares; ISLP глава 3.

## Подход
Модель ŷ=Xw+b; MSE штрафует квадрат ошибки. OLS минимизирует сумму квадратов остатков. В упражнении исследуется качество подгонки; оценка обобщения — отдельная задача на данных Wine.

- Изучить [Яндекс: Линейные модели](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models); [scikit-learn Linear Models](https://scikit-learn.org/stable/modules/linear_model.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). МНК: постановка и аналитический метод; Linear Models: Ordinary Least Squares; ISLP глава 3.
- Реши оригинальное задание [INRIA — Exercise M4.01](https://inria.github.io/scikit-learn-mooc/python_scripts/linear_models_ex_01.html). Объём: Prerequisites; Main exercise. Выполни только условия автора. После попытки сверься с [решением автора](https://inria.github.io/scikit-learn-mooc/python_scripts/linear_models_sol_01.html).

### 2.2. Градиентный спуск и сходимость — 120 мин

**Модуль:** Регрессия

## Цель
Векторно-матричная запись, производная и градиент; влияние learning rate на сходимость.

## Материал
[Яндекс: Линейные модели](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). МНК: приближённый численный метод, стохастический градиентный спуск (интуиция); ISLP глава 3.

## Подход
Для MSE с e=Xw+b−y градиенты равны 2 Xᵀe/n и 2 mean(e). GD обновляет параметры одновременно; SGD использует отдельный пример или мини-батч. Интерактив Google показывает поведение loss при разных шагах.

- Изучить [Яндекс: Линейные модели](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). МНК: приближённый численный метод, стохастический градиентный спуск (интуиция); ISLP глава 3.
- Реши оригинальное задание [Google ML — Gradient descent exercise](https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent-exercise). Объём: Tasks 1–3. Выполни только условия автора. Сверь результат с обратной связью или выводом автора на той же странице.

### 2.3. Ошибки регрессии и диагностика — 120 мин

**Модуль:** Регрессия

## Цель
MAE, MSE, RMSE, R², residuals, распределение ошибок, ограничения одной агрегированной метрики

## Материал
[scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html); [Яндекс: Метрики классификации и регрессии](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics). Regression metrics: MAE, MSE, RMSE, R²; остатки.

## Подход
Residual=y−ŷ. MSE сильнее штрафует большие ошибки, RMSE измеряется в единицах y; R² может быть отрицательным. В авторской лабораторной диагностический график строится на fitted values; это диагностика подгонки, а не holdout-оценка.

- Изучить [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html); [Яндекс: Метрики классификации и регрессии](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics). Regression metrics: MAE, MSE, RMSE, R²; остатки.
- Выполни авторскую лабораторную [ISLP — Chapter 3 Lab — Linear Regression](https://islp.readthedocs.io/en/latest/labs/Ch03-linreg-lab.html). Объём: Simple Linear Regression: от подготовки Boston до графика fitted values / residuals включительно. Выполни ячейки автора в указанном объёме. Сверь результат с обратной связью или выводом автора на той же странице. Используй отдельное окружение ISLP.

### 2.4. Регуляризация — 120 мин

**Модуль:** Регрессия

## Цель
Ridge/L2, Lasso/L1, влияние масштаба признаков, компромисс bias/variance

## Материал
[Яндекс: Линейные модели](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models); [scikit-learn Linear Models](https://scikit-learn.org/stable/modules/linear_model.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html). Регуляризация L1/L2; Ridge и Lasso; ISLP глава 6; Pipeline.

## Подход
Ridge штрафует квадрат нормы, Lasso — абсолютные веса. Масштабирование влияет на штраф; alpha выбирают по validation/CV, а test оставляют закрытым. Авторская лабораторная использует Hitters; Wine — отдельный перенос.

- Изучить [Яндекс: Линейные модели](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models); [scikit-learn Linear Models](https://scikit-learn.org/stable/modules/linear_model.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html). Регуляризация L1/L2; Ridge и Lasso; ISLP глава 6; Pipeline.
- Выполни авторскую лабораторную [ISLP — Chapter 6 Lab — Linear Models and Regularization Methods](https://islp.readthedocs.io/en/latest/labs/Ch06-varselect-lab.html). Объём: Подготовка Hitters (данные и матрица X/Y); Ridge Regression and the Lasso, включая The Lasso; без PCR/PLS и subset selection. Выполни ячейки автора в указанном объёме. Сверь результат с обратной связью или выводом автора на той же странице. Используй отдельное окружение ISLP.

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
Сигмоида, log-odds, log-loss, бинарная вероятность и обзор multiclass softmax.

## Материал
[Яндекс: Линейные модели](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models); [scikit-learn Linear Models](https://scikit-learn.org/stable/modules/linear_model.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). Линейная классификация и логистическая регрессия; ISLP глава 4; log-loss.

## Подход
Сигмоида переводит log-odds в вероятность, log-loss штрафует уверенные ошибки. Для нескольких взаимоисключающих классов LogisticRegression с подходящим solver оценивает распределение вероятностей. Практический fit будет в German Credit.

- Изучить [Яндекс: Линейные модели](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models); [scikit-learn Linear Models](https://scikit-learn.org/stable/modules/linear_model.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). Линейная классификация и логистическая регрессия; ISLP глава 4; log-loss.
- Реши оригинальное задание [Google ML — Calculating a probability](https://developers.google.com/machine-learning/crash-course/logistic-regression/sigmoid-function). Объём: Exercise: Check your understanding (оба вопроса). Выполни только условия автора. Сверь результат с обратной связью или выводом автора на той же странице.

### 3.2. Граница решения и порог — 120 мин

**Модуль:** Классификация

## Цель
Decision boundary, predict vs predict_proba, multiclass на обзорном уровне, почему 0.5 не универсальный порог

## Материал
[Яндекс: Линейные модели](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Logistic Regression, decision threshold и precision/recall; multiclass только обзор.

## Подход
Порог превращает вероятность в решение. TP/FN — найденные/пропущенные положительные; FP/TN — ошибочно/верно классифицированные отрицательные. Precision=TP/(TP+FP), recall=TP/(TP+FN). Изменение порога не переобучает модель.

- Изучить [Яндекс: Линейные модели](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Logistic Regression, decision threshold и precision/recall; multiclass только обзор.
- Реши оригинальное задание [Google ML — Thresholds and the confusion matrix](https://developers.google.com/machine-learning/crash-course/classification/thresholding). Объём: Thresholding interactive; Check your understanding. Выполни только условия автора. Сверь результат с обратной связью или выводом автора на той же странице.

### 3.3. KNN, Naive Bayes и сложность классификатора — 120 мин

**Модуль:** Классификация

## Цель
KNN, масштабирование, GaussianNB; как регуляризация LogisticRegression влияет на веса и границу.

## Материал
[Nearest Neighbors](https://scikit-learn.org/stable/modules/neighbors.html); [Naive Bayes](https://scikit-learn.org/stable/modules/naive_bayes.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Nearest Neighbors: classification; Gaussian Naive Bayes; ISLP глава 4.

## Подход
KNN чувствителен к масштабу, GaussianNB предполагает условную независимость признаков. В упражнении INRIA C регулирует обратную силу регуляризации; отложенные данные автора используются для иллюстрации, не для отбора собственной модели. Nystroem не входит в ядро.

- Изучить [Nearest Neighbors](https://scikit-learn.org/stable/modules/neighbors.html); [Naive Bayes](https://scikit-learn.org/stable/modules/naive_bayes.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Nearest Neighbors: classification; Gaussian Naive Bayes; ISLP глава 4.
- Реши оригинальное задание [INRIA — Exercise M4.04](https://inria.github.io/scikit-learn-mooc/python_scripts/linear_models_ex_04.html). Объём: Influence of the parameter C on the decision boundary; Impact of the regularization on the weights (без non-linear feature engineering). Выполни только условия автора. После попытки сверься с [решением автора](https://inria.github.io/scikit-learn-mooc/python_scripts/linear_models_sol_04.html).

### 3.4. Подготовка разных типов признаков — 150 мин

**Модуль:** Классификация

## Цель
Пропуски, imputation, scaling, one-hot, неизвестные категории, ColumnTransformer и feature selection внутри Pipeline.

## Материал
[Preprocessing data](https://scikit-learn.org/stable/modules/preprocessing.html); [Imputation](https://scikit-learn.org/stable/modules/impute.html); [UCI Adult](https://archive.ics.uci.edu/dataset/2/adult). StandardScaler, OneHotEncoder, SimpleImputer, MissingIndicator; Adult missing tokens.

## Подход
Оригинальный Titanic пример использует ограниченный заранее заданный список признаков, разные преобразования для разных типов и выбор части one-hot признаков. Не добавляй столбцы, доступные лишь после исхода. На Adult '?' — missing; fit imputer/encoder только на train/CV. В sklearn OneHotEncoder(handle_unknown='ignore') обеспечивает стабильную размерность для новых категорий.

- Изучить [Preprocessing data](https://scikit-learn.org/stable/modules/preprocessing.html); [Imputation](https://scikit-learn.org/stable/modules/impute.html); [UCI Adult](https://archive.ics.uci.edu/dataset/2/adult). StandardScaler, OneHotEncoder, SimpleImputer, MissingIndicator; Adult missing tokens.
- Воспроизведи авторский пример [scikit-learn 1.6 — Column Transformer with Mixed Types](https://scikit-learn.org/1.6/auto_examples/compose/plot_column_transformer_mixed_types.html). Объём: От загрузки данных до окончания Use ColumnTransformer by selecting column by names. Выполни ячейки автора в указанном объёме. Сверь результат с обратной связью или выводом автора на той же странице.

### 3.5. Практикум: German Credit — 210 мин

**Модуль:** Классификация

## Цель
На оригинальном UCI Statlog German Credit обучить Logistic Regression через минимальный ColumnTransformer/Pipeline и корректное кодирование категорий, посчитать стоимость ошибок по исходной cost matrix и обсудить fairness; не трактовать коды категорий как количественные признаки

## Материал
[UCI Statlog German Credit](https://archive.ics.uci.edu/dataset/144/statlog-german-credit-data); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). UCI german.data и german.doc: Attribute description, cost matrix; Pipeline/ColumnTransformer.

## Подход
Loader `data.py german`: 1000 строк, 20 признаков, класс 1=Good, 2=Bad. Пронумеруй a1..a20 и target. Числовые a2,a5,a8,a11,a13,a16,a18; остальные — категории, не числа по смыслу. Для учебного baseline исключи a9 (sex/status), a13 (age), a20 (foreign worker) из X, сохрани для audit; это не гарантия fairness. Стратифицированный 60/20/20; Bad=1 для probability, Good=0. Cost: true Bad→Good =5, Good→Bad=1; для исходных labels=[1,2] матрица [[0,1],[5,0]]. Применяй предобработку из 3.4. При дисбалансе веса классов меняют функцию обучения, а порог — только правило принятия решения после обучения. [LogisticRegression — class_weight](https://scikit-learn.org/1.6/modules/generated/sklearn.linear_model.LogisticRegression.html): `balanced` вычисляет веса обратно пропорционально частотам классов на train. Никаких реальных кредитных решений.

- Изучить [UCI Statlog German Credit](https://archive.ics.uci.edu/dataset/144/statlog-german-credit-data); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). UCI german.data и german.doc: Attribute description, cost matrix; Pipeline/ColumnTransformer.
- В german.ipynb используй ColumnTransformer (StandardScaler + OneHotEncoder(handle_unknown='ignore')) внутри Pipeline(LogisticRegression). На validation сравни Dummy prior и logistic, confusion matrix с labels=[0,1], cost=FP+5*FN для Bad=1, выбери порог по этой цене. Покажи одну разницу ошибок по группам с размерами групп и ограничениями исторического набора; test до 4.6 закрыт.
- Продолжи тот же German notebook (не переделывай исходную работу). По документации [LogisticRegression — class_weight](https://scikit-learn.org/1.6/modules/generated/sklearn.linear_model.LogisticRegression.html) сравни исходный class_weight=None с class_weight='balanced', сохранив split, pipeline и остальные параметры. На validation для каждой модели выбери порог по той же цене FP+5*FN и сравни AP, recall и cost в двух строках. Критерий: объяснить, почему веса меняют обучение, а порог — решение, и выбрать модель/порог до test; улучшение не требуется.

### 4.1. Метрики регрессии — 120 мин

**Модуль:** Оценка и валидация

## Цель
MAE/MSE/RMSE/R², выбор метрики под характер ошибки

## Материал
[Яндекс: Метрики классификации и регрессии](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). Regression metrics: MAE, MSE/RMSE, R²; выбор метрики.

## Подход
Сначала различи единицы MAE/RMSE и безразмерный R². В sklearn search/CV отрицательный scorer для ошибки нужно вернуть к положительной величине перед интерпретацией. В Wine метрики уже рассчитаны; новая задача использует Ames.

- Изучить [Яндекс: Метрики классификации и регрессии](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). Regression metrics: MAE, MSE/RMSE, R²; выбор метрики.
- Реши оригинальное задание [INRIA — Exercise M7.03](https://inria.github.io/scikit-learn-mooc/python_scripts/metrics_ex_02.html). Объём: Всё упражнение. Выполни только условия автора. После попытки сверься с [решением автора](https://inria.github.io/scikit-learn-mooc/python_scripts/metrics_sol_02.html).

### 4.2. Метрики бинарной и многоклассовой классификации — 150 мин

**Модуль:** Оценка и валидация

## Цель
Confusion matrix, precision/recall/F1, balanced accuracy; per-class, macro/micro/weighted, multiclass predict.

## Материал
[Яндекс: Метрики классификации и регрессии](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics); [scikit-learn 1.6 — Classification metrics](https://scikit-learn.org/1.6/modules/model_evaluation.html#classification-metrics). Binary и multiclass averages.

## Подход
В single-label multiclass micro-F1 совпадает с accuracy; macro усредняет классы одинаково, weighted учитывает support. German Credit уже содержит бинарную матрицу и цену ошибок. Digits — небольшой встроенный набор на 10 классов; SVC используется как готовый estimator.

- Изучить [Яндекс: Метрики классификации и регрессии](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics); [scikit-learn 1.6 — Classification metrics](https://scikit-learn.org/1.6/modules/model_evaluation.html#classification-metrics). Binary и multiclass averages.
- Воспроизведи авторский пример [scikit-learn 1.6 — Recognizing hand-written digits](https://scikit-learn.org/1.6/auto_examples/classification/plot_digits_classification.html). Объём: Полный пример: от загрузки digits до confusion matrix. Выполни ячейки автора в указанном объёме. Сверь результат с обратной связью или выводом автора на той же странице.

### 4.3. ROC-AUC, PR-AUC и threshold — 120 мин

**Модуль:** Оценка и валидация

## Цель
Ranking vs threshold metrics, стоимость FP/FN, выбор порога только на validation

## Материал
[Яндекс: Метрики классификации и регрессии](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). ROC curve, ROC-AUC, precision-recall curve и average_precision_score.

## Подход
ROC-AUC — ranking; AP — взвешенная precision по приросту recall, не обязательно площадь трапециями под PR. Подписывай метрику AP явно. Порог относится к операционной точке и выбирается без test.

- Изучить [Яндекс: Метрики классификации и регрессии](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). ROC curve, ROC-AUC, precision-recall curve и average_precision_score.
- Реши оригинальное задание [Google ML — ROC and AUC](https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc). Объём: ROC curve interactive; Check your understanding. Выполни только условия автора. Сверь результат с обратной связью или выводом автора на той же странице.

### 4.4. Cross-validation — 120 мин

**Модуль:** Оценка и валидация

## Цель
Hold-out, K-Fold, StratifiedKFold, GroupKFold, TimeSeriesSplit; когда каждый вариант корректен

## Материал
[Яндекс: Кросс-валидация](https://contest.yandex.ru/tracks/ml/model-evaluation/cross-validation); [Model Selection and Evaluation](https://scikit-learn.org/stable/model_selection); [TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Holdout, KFold, StratifiedKFold, GroupKFold, TimeSeriesSplit; ISLP глава 5.

## Подход
Зависимые наблюдения требуют корректного разбиения: stratification сохраняет доли классов, group split разделяет группы, time-aware split сохраняет порядок. CV mean/std — описательные показатели по folds, не доверительный интервал.

- Изучить [Яндекс: Кросс-валидация](https://contest.yandex.ru/tracks/ml/model-evaluation/cross-validation); [Model Selection and Evaluation](https://scikit-learn.org/stable/model_selection); [TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Holdout, KFold, StratifiedKFold, GroupKFold, TimeSeriesSplit; ISLP глава 5.
- Реши оригинальное задание [INRIA — Quiz M7.02](https://inria.github.io/scikit-learn-mooc/evaluation/evaluation_quiz_m7_02.html). Объём: Вопрос о данных десяти больниц и выборе CV. Выполни только условия автора. Сверь результат с обратной связью или выводом автора на той же странице.

### 4.5. Leakage, неопределённость и калибровка — 30 мин

**Модуль:** Оценка и валидация

## Цель
Концептуально: leakage, надёжность вероятностей и неопределённость малых выборок.

## Материал
[Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html); [Probability calibration](https://scikit-learn.org/stable/modules/calibration.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Data leakage, calibration curves; ISLP глава 5, bootstrap только интуиция.

## Подход
Калибровка сравнивает предсказанные вероятности с фактическими частотами, не измеряет способность ранжирования. Схему калибровки/настройки выбирают на train/validation, не на final test. Случайные малые группы дают шумные оценки; bootstrap и глубокую калибровку отложи.

- Изучить [Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html); [Probability calibration](https://scikit-learn.org/stable/modules/calibration.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Data leakage, calibration curves; ISLP глава 5, bootstrap только интуиция.
- Воспроизведи авторский пример [scikit-learn 1.6 — Common pitfalls](https://scikit-learn.org/1.6/common_pitfalls.html). Объём: Inconsistent preprocessing; Data leakage. Выполни ячейки автора в указанном объёме. Сверь результат с обратной связью или выводом автора на той же странице.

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
Дерево выбирает уменьшение взвешенной нечистоты. Gini=1−Σp²; для regression со squared_error лист предсказывает среднее. В авторском упражнении три класса penguins: используем response_method='predict' для границы, не выбираем модель по тесту.

- Изучить [Яндекс: Решающие деревья](https://contest.yandex.ru/tracks/ml/supervised-learning/decision-trees); [Decision Trees](https://scikit-learn.org/stable/modules/tree.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Критерии разбиения: Gini, entropy/information gain; regression MSE; ISLP глава 8.
- Реши оригинальное задание [INRIA — Exercise M5.01](https://inria.github.io/scikit-learn-mooc/python_scripts/trees_ex_01.html). Объём: Всё упражнение. Выполни только условия автора. После попытки сверься с [решением автора](https://inria.github.io/scikit-learn-mooc/python_scripts/trees_sol_01.html).

### 5.2. Ограничение сложности дерева — 120 мин

**Модуль:** Деревья и Random Forest

## Цель
Глубина, min_samples_leaf, pruning-интуиция, piecewise constant regression и экстраполяция.

## Материал
[Decision Trees](https://scikit-learn.org/stable/modules/tree.html); [Яндекс: Решающие деревья](https://contest.yandex.ru/tracks/ml/supervised-learning/decision-trees). Decision trees: practical tips, minimal cost-complexity pruning.

## Подход
Дерево регрессии не продолжает линейный тренд за пределами train. Глубина и минимальный размер листа ограничивают сложность. Влияние сложности на обобщение проверяется на train/validation самостоятельных проектов.

- Изучить [Decision Trees](https://scikit-learn.org/stable/modules/tree.html); [Яндекс: Решающие деревья](https://contest.yandex.ru/tracks/ml/supervised-learning/decision-trees). Decision trees: practical tips, minimal cost-complexity pruning.
- Реши оригинальное задание [INRIA — Exercise M5.02](https://inria.github.io/scikit-learn-mooc/python_scripts/trees_ex_02.html). Объём: Всё упражнение. Выполни только условия автора. После попытки сверься с [решением автора](https://inria.github.io/scikit-learn-mooc/python_scripts/trees_sol_02.html).

### 5.3. Bagging и Random Forest — 120 мин

**Модуль:** Деревья и Random Forest

## Цель
Bootstrap, случайный выбор признаков, out-of-bag как идея, отличие от одного дерева

## Материал
[Яндекс: Ансамбли](https://contest.yandex.ru/tracks/ml/supervised-learning/ensembles-in-machine-learning); [Ensembles](https://scikit-learn.org/stable/modules/ensemble.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Bagging, random forests; ISLP глава 8.

## Подход
Bagging усредняет деревья на bootstrap выборках, Random Forest дополнительно случайно выбирает признаки на разбиении; это уменьшает корреляцию ошибок, но не гарантирует выигрыш. OOB — оценки на объектах, не вошедших в bootstrap конкретного дерева.

- Изучить [Яндекс: Ансамбли](https://contest.yandex.ru/tracks/ml/supervised-learning/ensembles-in-machine-learning); [Ensembles](https://scikit-learn.org/stable/modules/ensemble.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Bagging, random forests; ISLP глава 8.
- Реши оригинальное задание [INRIA — Exercise M6.02](https://inria.github.io/scikit-learn-mooc/python_scripts/ensemble_ex_02.html). Объём: Всё упражнение. Выполни только условия автора. После попытки сверься с [решением автора](https://inria.github.io/scikit-learn-mooc/python_scripts/ensemble_sol_02.html).

### 5.4. Практикум: Adult как ML-задача — 180 мин

**Модуль:** Деревья и Random Forest

## Цель
Использовать UCI Adult после Stage 1: обучить дерево, сохранить официальный train/test split, не повторять EDA; отдельно разобрать missing tokens и group-wise fairness

## Материал
[UCI Adult](https://archive.ics.uci.edu/dataset/2/adult); [Decision Trees](https://scikit-learn.org/stable/modules/tree.html); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html). UCI Adult: adult.data, adult.test, adult.names; Decision Trees; ColumnTransformer.

## Подход
Loader `data.py adult`: train 32 561, test 16 281, 14 признаков, target income>50K. В test первая строка комментарий, метки с завершающей точкой; strip пробелов, убрать точку, '?' -> NaN. От adult.data выдели stratified 20% validation, официальный adult.test оставь закрытым до 7.5. Если раньше использовал adult.test или объединённый полный Adult для EDA/выбора признаков, этот test уже нельзя считать независимым: отметь результат как учебный контроль, не как чистую оценку обобщения. Race и sex (и age для group-wise audit) сохрани отдельно, по умолчанию исключи из X; это не доказывает fairness. fnlwgt — вес обследования, исключи из простой модели, явно укажи, что метрики невзвешенные.

- Изучить [UCI Adult](https://archive.ics.uci.edu/dataset/2/adult); [Decision Trees](https://scikit-learn.org/stable/modules/tree.html); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html). UCI Adult: adult.data, adult.test, adult.names; Decision Trees; ColumnTransformer.
- В adult.ipynb используй зафиксированный train/validation из adult.data и preprocessing Pipeline с ColumnTransformer. Обучи дерево, выбрав разумное ограничение сложности самостоятельно. Сравни Dummy prior и tree по validation AP; отдельно оцени FP/FN по sex/race с размерами групп и ограничениями. Не повторяй EDA и не открывай adult.test.

### 6.1. Pipeline и ColumnTransformer — 180 мин

**Модуль:** Признаки и Pipeline

## Цель
Связать preprocessing и estimator; обучать преобразования только на train внутри CV

## Материал
[Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html); [Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html); [Model Selection and Evaluation](https://scikit-learn.org/stable/model_selection). Pipeline, ColumnTransformer и использование в cross-validation.

## Подход
Применяем уже изученный в 1.3 Pipeline и оригинальный mixed-types пример 3.4 на Adult. Сохрани схему колонок, обработай unknown и NaN без fit на validation. Передавай необработанный X в cross_validate, а не X, преобразованный по всему train до CV.

- Изучить [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html); [Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html); [Model Selection and Evaluation](https://scikit-learn.org/stable/model_selection). Pipeline, ColumnTransformer и использование в cross-validation.
- Собери Adult pipeline с LogisticRegression и предобработкой. Получи AP в stratified CV на train и на неизменном validation, проверь predict для неизвестной категории и NaN. Сохрани модель/предсказания для 7.4. Выбирай параметры сам; официальный test закрыт.

### 6.2. Feature Engineering и Selection — 120 мин

**Модуль:** Признаки и Pipeline

## Цель
PolynomialFeatures и interaction features, сравнение с baseline, отбор признаков внутри CV, ограничения доступности.

## Материал
[Feature selection](https://scikit-learn.org/stable/modules/feature_selection.html); [Permutation feature importance](https://scikit-learn.org/stable/modules/permutation_importance.html); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html). Feature selection и permutation importance: важность условна на конкретной модели; interaction features.

## Подход
Новые признаки должны быть доступны в момент inference; даты и point-in-time уже отработаны на Stage 1 (24.3). PolynomialFeatures увеличивает размерность; проверяй пользу на CV. Для отбора используй train-only fit внутри Pipeline (см. SelectPercentile в 3.4), а importance не равна причинности. Nystroem — факультатив.

- Изучить [Feature selection](https://scikit-learn.org/stable/modules/feature_selection.html); [Permutation feature importance](https://scikit-learn.org/stable/modules/permutation_importance.html); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html). Feature selection и permutation importance: важность условна на конкретной модели; interaction features.
- Реши оригинальное задание [INRIA — Exercise M4.02](https://inria.github.io/scikit-learn-mooc/python_scripts/linear_models_ex_02.html). Объём: От загрузки до сравнения MAE с PolynomialFeatures включительно (без Nystroem). Выполни только условия автора. После попытки сверься с [решением автора](https://inria.github.io/scikit-learn-mooc/python_scripts/linear_models_sol_02.html).

### 6.3. Tuning и Error Analysis — 180 мин

**Модуль:** Признаки и Pipeline

## Цель
GridSearchCV/RandomizedSearchCV, выбор параметров, cv_results, permutation importance и error analysis.

## Материал
[Яндекс: Подбор гиперпараметров](https://contest.yandex.ru/tracks/ml/model-evaluation/hyperparameter-tuning); [Model Selection and Evaluation](https://scikit-learn.org/stable/model_selection); [Permutation feature importance](https://scikit-learn.org/stable/modules/permutation_importance.html). GridSearchCV/RandomizedSearchCV, learning/validation curves, permutation importance.

## Подход
GridSearch перебирает сетку, RandomizedSearch ограничивает число испытаний. Упражнение California housing выполняется на отдельном наборе автора; CV на train, один test после выбора. Learning/validation curves уже пройдены в 1.3. На слабом компьютере ограничь n_jobs до 1–2; число испытаний и folds из авторского задания сохрани. Permutation importance вычисляют на validation, не test; при необходимости используют в самостоятельном проекте.

- Изучить [Яндекс: Подбор гиперпараметров](https://contest.yandex.ru/tracks/ml/model-evaluation/hyperparameter-tuning); [Model Selection and Evaluation](https://scikit-learn.org/stable/model_selection); [Permutation feature importance](https://scikit-learn.org/stable/modules/permutation_importance.html). GridSearchCV/RandomizedSearchCV, learning/validation curves, permutation importance.
- Реши оригинальное задание [INRIA — Exercise M3.02](https://inria.github.io/scikit-learn-mooc/python_scripts/parameter_tuning_ex_03.html). Объём: Всё упражнение. Выполни только условия автора. После попытки сверься с [решением автора](https://inria.github.io/scikit-learn-mooc/python_scripts/parameter_tuning_sol_03.html).

### 7.1. Интуиция Gradient Boosting — 120 мин

**Модуль:** Gradient Boosting и CatBoost

## Цель
Последовательное добавление слабых моделей, residuals/градиент ошибки, learning rate и число итераций

## Материал
[Яндекс: Градиентный бустинг](https://contest.yandex.ru/tracks/ml/supervised-learning/gradient-boosting); [Ensembles](https://scikit-learn.org/stable/modules/ensemble.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Gradient boosting: residuals, learning rate, number of estimators; ISLP глава 8.

## Подход
Bagging усредняет, boosting последовательно уменьшает loss. Для squared error добавление дерева к остатку соответствует шагу градиентного спуска в пространстве прогнозов. В авторской задаче validation curves строятся только по train; test используется после выбора early stopping. Не переносить настройки California housing напрямую в Adult.

- Изучить [Яндекс: Градиентный бустинг](https://contest.yandex.ru/tracks/ml/supervised-learning/gradient-boosting); [Ensembles](https://scikit-learn.org/stable/modules/ensemble.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). Gradient boosting: residuals, learning rate, number of estimators; ISLP глава 8.
- Реши оригинальное задание [INRIA — Exercise M6.03](https://inria.github.io/scikit-learn-mooc/python_scripts/ensemble_ex_03.html). Объём: Всё упражнение. Выполни только условия автора. После попытки сверься с [решением автора](https://inria.github.io/scikit-learn-mooc/python_scripts/ensemble_sol_03.html).

### 7.2. CatBoost на табличных данных — 120 мин

**Модуль:** Gradient Boosting и CatBoost

## Цель
CatBoostClassifier/Regressor, категориальные признаки, Pool, базовый fit/predict

## Материал
[CatBoost Quickstart](https://catboost.ai/docs/en/concepts/python-quickstart); [CatBoost Categorical Features](https://catboost.ai/docs/en/features/categorical-features). CatBoostClassifier/Regressor, Pool, cat_features, fit и predict.

## Подход
CatBoost принимает категориальные признаки по именам или индексам, без one-hot. Pool объединяет признаки и метки. Авторский notebook использует Titanic, не Adult; данные через catboost.datasets. Для проекта Adult отдельный fit будет в 7.4.

- Изучить [CatBoost Quickstart](https://catboost.ai/docs/en/concepts/python-quickstart); [CatBoost Categorical Features](https://catboost.ai/docs/en/features/categorical-features). CatBoostClassifier/Regressor, Pool, cat_features, fit и predict.
- Воспроизведи авторский пример [CatBoost — Python Tutorial](https://github.com/catboost/tutorials/blob/master/python_tutorial.ipynb). Объём: 1. Data Preparation; 2. CatBoost Basics. Выполни ячейки автора в указанном объёме. Сверь результат с обратной связью или выводом автора на той же странице. Используй отдельное окружение CatBoost tutorial.

### 7.3. Validation и overfitting detector — 120 мин

**Модуль:** Gradient Boosting и CatBoost

## Цель
eval_set, early stopping, выбор метрики, основные параметры сложности

## Материал
[CatBoost Overfitting Detector](https://catboost.ai/docs/en/concepts/overfitting-detector); [CatBoost Quickstart](https://catboost.ai/docs/en/concepts/python-quickstart); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). Overfitting detector: Iter; eval_set, use_best_model и early_stopping_rounds.

## Подход
Eval_set выбирает лучшую итерацию, не является итоговым test. Авторское продолжение Titanic показывает use_best_model и overfitting detector. Для Adult используем validation AP для сравнения семейств; метрика остановки может отличаться.

- Изучить [CatBoost Overfitting Detector](https://catboost.ai/docs/en/concepts/overfitting-detector); [CatBoost Quickstart](https://catboost.ai/docs/en/concepts/python-quickstart); [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html). Overfitting detector: Iter; eval_set, use_best_model и early_stopping_rounds.
- Воспроизведи авторский пример [CatBoost — Python Tutorial](https://github.com/catboost/tutorials/blob/master/python_tutorial.ipynb). Объём: 3.1 Using the best model; 3.2 Early Stopping. Выполни ячейки автора в указанном объёме. Сверь результат с обратной связью или выводом автора на той же странице. Используй отдельное окружение CatBoost tutorial.

### 7.4. Сравнение моделей — 120 мин

**Модуль:** Gradient Boosting и CatBoost

## Цель
На одном split и одном протоколе сравнить baseline, Logistic Regression, Random Forest и CatBoost; разобрать качество, скорость и ошибки

## Материал
[scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html); [CatBoost Quickstart](https://catboost.ai/docs/en/concepts/python-quickstart). Метрики и корректные пути preprocessing для sklearn и CatBoost.

## Подход
Сопоставить результаты на одних и тех же train/validation индексах, доступных признаках, target, AP/ROC и пороге, выбранном по validation. Справедливость сравнения не требует одинакового encodera: CatBoost нативный, sklearn pipeline. Время fit измерять с одними ресурсами и фиксированным seed.
В этом самостоятельном практикуме обучи CatBoost с нативными категориями и early stopping по validation, не adult.test.

- Изучить [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html); [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html); [CatBoost Quickstart](https://catboost.ai/docs/en/concepts/python-quickstart). Метрики и корректные пути preprocessing для sklearn и CatBoost.
- Продолжи самостоятельный Adult notebook: обучи RandomForest внутри preprocessing Pipeline и CatBoost с нативными категориями, выбери параметры и early stopping по validation (eval_set), сохрани best_iteration. Сравни Dummy prior, LogisticRegression, RandomForest, CatBoost на одном split: AP, ROC-AUC, время fit, FP/FN при validation operating point. Выбери champion и заморозь параметры/порог до 7.5. Test закрыт.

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
KMeans минимизирует сумму квадратов расстояний до центроидов; inertia уменьшается при увеличении k. Исследовательский пример автора не является оценкой предсказательной системы. Для переноса на HAR применяй fit только на train и оценивай силу кластеров на отложенных участниках.

- Изучить [Clustering](https://scikit-learn.org/stable/modules/clustering.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python). KMeans, inertia и silhouette; ISLP глава 12.
- Выполни авторскую лабораторную [ISLP — Chapter 12 Lab — Unsupervised Learning](https://islp.readthedocs.io/en/latest/labs/Ch12-unsup-lab.html). Объём: K-Means Clustering. Выполни ячейки автора в указанном объёме. Сверь результат с обратной связью или выводом автора на той же странице.

### 8.2. PCA — 120 мин

**Модуль:** Unsupervised Learning

## Цель
Главные компоненты, explained variance, проекция и ограничения интерпретации

## Материал
[Decomposition — PCA](https://scikit-learn.org/stable/modules/decomposition.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python); [Preprocessing data](https://scikit-learn.org/stable/modules/preprocessing.html). PCA, explained_variance_ratio_, transform/inverse_transform; ISLP глава 12.

## Подход
PCA — ортогональная проекция на направления наибольшей дисперсии; знак компоненты произволен, масштаб важен. USArrests — описательный эксперимент без target. Для predictive-протокола в 8.3 fit scaler и PCA только на train.

- Изучить [Decomposition — PCA](https://scikit-learn.org/stable/modules/decomposition.html); [ISLP, Python edition, главы и авторские материалы](https://www.statlearning.com/resources-python); [Preprocessing data](https://scikit-learn.org/stable/modules/preprocessing.html). PCA, explained_variance_ratio_, transform/inverse_transform; ISLP глава 12.
- Выполни авторскую лабораторную [ISLP — Chapter 12 Lab — Unsupervised Learning](https://islp.readthedocs.io/en/latest/labs/Ch12-unsup-lab.html). Объём: Principal Components Analysis (USArrests). Выполни ячейки автора в указанном объёме. Сверь результат с обратной связью или выводом автора на той же странице. Используй отдельное окружение ISLP.

### 8.3. Практикум: Human Activity Recognition — 120 мин

**Модуль:** Unsupervised Learning

## Цель
Небольшой эксперимент с PCA и кластеризацией на UCI HAR; сравнить структуру кластеров с известными метками только после unsupervised-эксперимента

## Материал
[UCI HAR](https://archive.ics.uci.edu/dataset/240/human%2Bactivity%2Brecognition%2Busing%2Bsmartphones); [Decomposition — PCA](https://scikit-learn.org/stable/modules/decomposition.html); [Clustering](https://scikit-learn.org/stable/modules/clustering.html). UCI HAR: README и official train/test; PCA/KMeans.

## Подход
Loader `data.py har`: X_train 7352×561, X_test 2947×561, subject_train/test не пересекаются; y_train/y_test — activity labels. Метки скрыть при выборе PCA и k. Для настройки выдели часть train по subject; сравни k=3,6,9 по silhouette на отложенных train-subjects, затем зафиксируй k и переобучи на всём train. Допустим упрощённый протокол k=6 заранее (число активностей известно из описания UCI; это учебное предположение, а не обнаружение числа кластеров). На train фитируй StandardScaler, PCA(n_components=10), KMeans(n_clusters=k,n_init=10,random_state=42).

- Изучить [UCI HAR](https://archive.ics.uci.edu/dataset/240/human%2Bactivity%2Brecognition%2Busing%2Bsmartphones); [Decomposition — PCA](https://scikit-learn.org/stable/modules/decomposition.html); [Clustering](https://scikit-learn.org/stable/modules/clustering.html). UCI HAR: README и official train/test; PCA/KMeans.
- В har.ipynb получить train/test projections и test cluster assignments только transform/predict. Проверить отсутствие общих subjects. Посчитать silhouette на test (sample_size до 1000, seed 42), не используя его для выбора k; если настроил k, сохрани оценки train-validation; после заморозки раскрыть y_test, построить crosstab cluster×activity и ARI. Не объединять train/test и не присваивать номер кластера классу напрямую.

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
Самостоятельный эксперимент: baseline и три семейства моделей, обоснованная настройка и выбор champion.

## Материал
[Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html); [Imputation](https://scikit-learn.org/stable/modules/impute.html); [Яндекс: Подбор гиперпараметров](https://contest.yandex.ru/tracks/ml/model-evaluation/hyperparameter-tuning); [CatBoost Quickstart](https://catboost.ai/docs/en/concepts/python-quickstart); [CatBoost Categorical Features](https://catboost.ai/docs/en/features/categorical-features); [CatBoost Overfitting Detector](https://catboost.ai/docs/en/concepts/overfitting-detector). Pipeline/ColumnTransformer, tuning, native categories, early stopping.

## Подход
Используй неизменный feature contract и split 9.1–9.2. Самостоятельно выбери preprocessing, признаки в рамках контракта, гиперпараметры и бюджет CPU. sklearn — fit-преобразования внутри CV pipeline; CatBoost — отдельный корректный путь для категорий, eval_set не test. Для LR/RF применяй time-aware CV на train, для CatBoost early stopping на validation допустим с явным описанием протокола. Не фиксируем сетку или требуемый выигрыш: обоснуй эксперимент, сохрани сравнимые метрики и не открывай test.

- Изучить [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html); [Imputation](https://scikit-learn.org/stable/modules/impute.html); [Яндекс: Подбор гиперпараметров](https://contest.yandex.ru/tracks/ml/model-evaluation/hyperparameter-tuning); [CatBoost Quickstart](https://catboost.ai/docs/en/concepts/python-quickstart); [CatBoost Categorical Features](https://catboost.ai/docs/en/features/categorical-features); [CatBoost Overfitting Detector](https://catboost.ai/docs/en/concepts/overfitting-detector). Pipeline/ColumnTransformer, tuning, native categories, early stopping.
- Реши бизнес-задачу Bank Marketing: сравни baseline, LogisticRegression, RandomForest и CatBoost на едином контракте данных, самостоятельно спланируй признаки, ограниченный поиск параметров и модель. Сохрани CV/validation AP/ROC, fit time, hyperparams, feature contract и validation probabilities в одном воспроизводимом train.py или notebook. Выбери champion и объясни компромисс. Test закрыт.

### 9.4. Финальная оценка и анализ ошибок — 240 мин

**Модуль:** Итоговый проект

## Цель
Один финальный test, threshold, precision/recall, ошибки по сегментам, ограничения

## Материал
[scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html); [Яндекс: Метрики классификации и регрессии](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics); [Probability calibration](https://scikit-learn.org/stable/modules/calibration.html). PR/ROC, threshold, confusion matrix, precision/recall, error analysis.

## Подход
До test: по validation scores выбрать порог либо top-k capacity (10%, k=ceil(0.1*n), упорядочить по probability и исходному индексу для ties). Для lift@k всегда используй один capacity 10% и одинаковое правило ties для champion и baseline, даже при выборе фиксированного порога для confusion matrix. Для учебной стоимости контакта и пропущенной подписки задать явно условные, не реальные суммы (например, FP=1, FN=4 и FN=8 для чувствительности). Условные assumptions не банковская модель. После заморозки один раз оцени test; bootstrap/k-fold на test не используется для настройки.

- Изучить [scikit-learn Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html); [Яндекс: Метрики классификации и регрессии](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics); [Probability calibration](https://scikit-learn.org/stable/modules/calibration.html). PR/ROC, threshold, confusion matrix, precision/recall, error analysis.
- Оценить champion и заранее фиксированный baseline на test один раз; сохранить AP/ROC, confusion matrix, precision/recall/F1 по выбранному validation threshold или top-k, lift=precision@k/prevalence при prevalence>0; указать prevalence. Сравнить error rates с размерами нескольких групп возраста/семейного положения (не малые группы). Проверить различия prevalence и ошибок между доступными временными периодами (порядок строк — proxy времени, а не точная дата), не утверждать доказанный drift. Указать отсутствие customer ID/cost и невозможность сделать вывод о современном банке. Не возвращаться к подбору по test.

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
