# ML Engineer — этап 2: Classical ML

**Статус:** рабочий blueprint, AI-assisted, reviewed: false. Это проект программы, не опубликованный курс и не обещание трудоустройства. Не добавлять в content/courses и не менять content.lock до трёх проходов редакторской проверки и отдельного одобрения владельца.

## 1. Решение по архитектуре обучения

Этап 2 — не обзор всех алгоритмов подряд, а практический курс по табличному supervised learning: от постановки задачи и baseline до сравнения моделей и корректной оценки на ранее не виденных данных.

**Результат этапа:** ученик самостоятельно формулирует табличную ML-задачу, выбирает доступные на момент предсказания признаки, строит baseline, выбирает схему валидации и метрики, обучает линейные модели, деревья, Random Forest и CatBoost, собирает воспроизводимый preprocessing/model pipeline, анализирует ошибки и представляет результат.

**Объём ядра: 100 часов.** Это плановая оценка, включая чтение, кодирование, разбор ошибок и самостоятельную практику, а не измеренная длительность. Факультативные углубления в этот бюджет не входят.

Этап 1 остаётся самостоятельным курсом **ml-foundations**. Его ID, уроки, задания и пользовательский прогресс не менять. Не требовать повторного выполнения факультативной математики: нужные векторы, производные, градиенты и оптимизацию кратко повторять непосредственно перед применением в Stage 2.

## 2. Бюджет этапа

| Модуль | Часы | Что должно получиться |
|---|---:|---|
| 0. Среда и воспроизводимость | 2 | Рабочее окружение и структура эксперимента |
| 1. Постановка ML-задачи | 6 | Корректная постановка, baseline и split |
| 2. Регрессия и линейные модели | 12 | OLS, градиентный спуск, Ridge/Lasso |
| 3. Классификация | 9 | Logistic Regression, вероятности и decision threshold |
| 4. Оценка и валидация | 11 | Метрики, CV, leakage и выбор схемы оценки |
| 5. Деревья и Random Forest | 9 | Decision Tree, bagging, Random Forest |
| 6. Признаки и Pipeline | 11 | Preprocessing, ColumnTransformer, tuning |
| 7. Gradient Boosting и CatBoost | 10 | Сравнение бустинга с baseline и Random Forest |
| 8. Unsupervised Learning | 6 | K-Means, PCA, ограничения кластеризации |
| 9. Итоговый проект | 24 | Полный воспроизводимый табличный ML-проект |
| **Итого** | **100** | |

## 3. Последовательность уроков

Время в таблице — план на урок вместе с его основной практикой. На следующем редакторском проходе каждый урок должен получить точные ссылки на нужные разделы, обязательное действие и критерий результата. Пока это структура, а не готовые задания для ученика.

### Модуль 0. Среда и воспроизводимость — 2 ч

| Урок | Время | Содержание и результат |
|---|---:|---|
| 0.1. Рабочее окружение ML | 2 ч | Jupyter, виртуальное окружение, версии библиотек, random state, структура репозитория и запуск эксперимента с нуля |

### Модуль 1. Постановка ML-задачи — 6 ч

| Урок | Время | Содержание и результат |
|---|---:|---|
| 1.1. Что именно мы предсказываем | 2 ч | Supervised/unsupervised, regression/classification, объект, target, признаки, единица наблюдения |
| 1.2. Baseline и момент предсказания | 2 ч | DummyRegressor/DummyClassifier, бизнес-смысл ошибки, какие признаки реально доступны в момент принятия решения |
| 1.3. Разбиение данных и обобщающая способность | 2 ч | Train/validation/test, overfitting/underfitting, первичное знакомство с data leakage, воспроизводимость |

Практика: на небольшом незнакомом наборе данных сформулировать задачу, определить target и доступные признаки, выбрать простую схему разбиения и построить baseline. Не начинать с подбора сложного алгоритма.

### Модуль 2. Регрессия и линейные модели — 12 ч

| Урок | Время | Содержание и результат |
|---|---:|---|
| 2.1. Линейная регрессия и OLS | 2 ч | Вектор признаков, веса, bias, предсказание, функция потерь, смысл метода наименьших квадратов |
| 2.2. Оптимизация на NumPy | 3 ч | Векторно-матричная запись, производная и градиент, градиентный спуск; самостоятельно реализовать простую линейную регрессию и сравнить с sklearn |
| 2.3. Ошибки регрессии и диагностика | 2 ч | MAE, MSE, RMSE, R², residuals, распределение ошибок, ограничения одной агрегированной метрики |
| 2.4. Регуляризация | 2 ч | Ridge/L2, Lasso/L1, влияние масштаба признаков, компромисс bias/variance |
| 2.5. Практикум: Wine Quality | 3 ч | Сравнить mean baseline, OLS, Ridge и Lasso; исследовать остатки и устойчивость коэффициентов |

Основные источники: ISLP, главы 2, 3 и 6; Яндекс, раздел 2.2 «Линейные модели»; mlcourse.ai Assignment 4 — использовать секции OLS/Lasso как учебный материал и сверять с актуальным sklearn. Раздел Random Forest из Assignment 4 не дублировать здесь: деревья изучаются позже.

### Модуль 3. Классификация — 9 ч

| Урок | Время | Содержание и результат |
|---|---:|---|
| 3.1. Logistic Regression | 2 ч | Сигмоида, log-odds, log-loss, вероятностное предсказание |
| 3.2. Граница решения и порог | 2 ч | Decision boundary, predict vs predict_proba, multiclass на обзорном уровне, почему 0.5 не универсальный порог |
| 3.3. Метрические методы и Naive Bayes | 2 ч | KNN, расстояния и масштабирование; Naive Bayes — интуиция и ограничения, без глубокого математического вывода |
| 3.4. Практикум: Credit Scoring | 3 ч | Обучить Logistic Regression на кредитном наборе, обработать пропуски корректно, сравнить предсказания и разобрать дисбаланс |

Основные источники: ISLP, глава 4; Яндекс, разделы 2.2 и 2.3; mlcourse.ai Assignment 5. Важно: оригинальный пример Assignment 5 заполняет пропуски медианой до разбиения данных. Не переносить этот порядок в наш курс: это потенциальная утечка. В собственной версии imputer должен обучаться только на train и находиться внутри Pipeline/CV. Ответы Google Form и Kaggle submission не требуются.

### Модуль 4. Оценка и валидация — 11 ч

| Урок | Время | Содержание и результат |
|---|---:|---|
| 4.1. Метрики регрессии | 2 ч | MAE/MSE/RMSE/R², выбор метрики под характер ошибки |
| 4.2. Метрики классификации | 2 ч | Confusion matrix, accuracy, precision, recall, F1, class imbalance |
| 4.3. ROC-AUC, PR-AUC и threshold | 2 ч | Ranking vs threshold metrics, стоимость FP/FN, выбор порога только на validation |
| 4.4. Cross-validation | 3 ч | Hold-out, K-Fold, StratifiedKFold, GroupKFold, TimeSeriesSplit; когда каждый вариант корректен |
| 4.5. Leakage, неопределённость и калибровка | 2 ч | Типичные утечки, bootstrap-интуиция, calibration/reliability diagram на обзорном уровне, честная оценка test один раз |

Основные источники: ISLP, глава 5; Яндекс, раздел 3 «Оценка качества моделей», особенно метрики и кросс-валидация; scikit-learn Model Selection and Evaluation и Common Pitfalls.

Контрольная точка 1 (входит в бюджет модуля): на новом небольшом датасете самостоятельно выбрать split и метрику, построить baseline, провести оценку и объяснить, почему результат не завышен. Это практическая проверка, не собеседование.

### Модуль 5. Деревья и Random Forest — 9 ч

| Урок | Время | Содержание и результат |
|---|---:|---|
| 5.1. Как дерево выбирает разбиение | 2 ч | Узлы, признаки и пороги, Gini, entropy, information gain, MSE для регрессии |
| 5.2. Ограничение сложности дерева | 2 ч | max_depth, min_samples_leaf, pruning-интуиция, переобучение дерева |
| 5.3. Bagging и Random Forest | 2 ч | Bootstrap, случайный выбор признаков, out-of-bag как идея, отличие от одного дерева |
| 5.4. Практикум: Adult как ML-задача | 3 ч | Использовать знакомый после Stage 1 Adult Dataset, но теперь обучить и оценить классификатор; не повторять EDA и не выдавать старые ответы за новую работу |

Основные источники: ISLP, глава 8; Яндекс, разделы 2.4 и 2.5; mlcourse.ai Assignment 3 — toy task, энтропия/information gain и выбранные части Adult. Graphviz — факультатив, не блокирующая зависимость.

### Модуль 6. Preprocessing, Feature Engineering и Pipeline — 11 ч

| Урок | Время | Содержание и результат |
|---|---:|---|
| 6.1. Подготовка разных типов признаков | 3 ч | Imputation, missing indicators, OneHotEncoder, scaling, неизвестные категории |
| 6.2. Pipeline и ColumnTransformer | 3 ч | Связать preprocessing и estimator; обучать преобразования только на train внутри CV |
| 6.3. Feature Engineering и Selection | 2 ч | Даты, категории, простые взаимодействия, отбор признаков; не создавать признаки без понимания момента их доступности |
| 6.4. Tuning и Error Analysis | 3 ч | GridSearchCV/RandomizedSearchCV, learning/validation curves, permutation importance, анализ ошибок по сегментам |

Основной источник — официальная документация scikit-learn: preprocessing, imputation, compose/Pipeline, model selection, permutation importance. Pipeline — обязательный практический навык, а не факультативная тема.

### Модуль 7. Gradient Boosting и CatBoost — 10 ч

| Урок | Время | Содержание и результат |
|---|---:|---|
| 7.1. Интуиция Gradient Boosting | 2 ч | Последовательное добавление слабых моделей, residuals/градиент ошибки, learning rate и число итераций |
| 7.2. CatBoost на табличных данных | 3 ч | CatBoostClassifier/Regressor, категориальные признаки, Pool, базовый fit/predict |
| 7.3. Validation и overfitting detector | 2 ч | eval_set, early stopping, выбор метрики, основные параметры сложности |
| 7.4. Сравнение моделей | 3 ч | На одном split и одном протоколе сравнить baseline, Logistic Regression, Random Forest и CatBoost; разобрать качество, скорость и ошибки |

Основные источники: Яндекс, раздел 2.6 «Градиентный бустинг»; официальные CatBoost Quickstart, Categorical Features и Overfitting Detector; ISLP, глава 8 как контекст деревьев и ансамблей.

Важно: CatBoost умеет обрабатывать категориальные признаки нативно. Не пропускать их автоматически через общий OneHotEncoder перед CatBoost: для CatBoost нужен отдельный корректный путь подготовки признаков. Это прямо оговорено в его документации.

Контрольная точка 2 (входит в бюджет модуля): на новом табличном датасете построить baseline, собрать pipeline, сравнить дерево/Random Forest/бустинг и объяснить выбор модели. Без готового пошагового рецепта.

### Модуль 8. Unsupervised Learning — 6 ч

| Урок | Время | Содержание и результат |
|---|---:|---|
| 8.1. K-Means и качество кластеризации | 2 ч | Центроиды, масштабирование, inertia, silhouette, почему кластеры не равны истинным классам |
| 8.2. PCA | 2 ч | Главные компоненты, explained variance, проекция и ограничения интерпретации |
| 8.3. Практикум: Human Activity Recognition | 2 ч | Небольшой эксперимент с PCA и кластеризацией на UCI HAR; сравнить структуру кластеров с известными метками только после unsupervised-эксперимента |

Основные источники: ISLP, глава 12; mlcourse.ai Assignment 7; официальная документация scikit-learn по clustering и PCA. В оригинальном Assignment 7 объединяются train и test для кластеризации. В нашем учебном протоколе это не делать автоматически: отдельно показать, что fit выполняется на train, а test только преобразуется/оценивается. Если обсуждается transductive setting, явно назвать его и объяснить отличие.

### Модуль 9. Итоговый проект — 24 ч

**Проект:** Bank Marketing, UCI Machine Learning Repository. Задача — предсказать подписку на срочный депозит по данным телефонных маркетинговых кампаний.

| Часть | Время | Результат |
|---|---:|---|
| 9.1. Постановка задачи и аудит данных | 4 ч | Target, точка принятия решения, доступные признаки, пропуски, дисбаланс, протокол split |
| 9.2. Baseline и корректная валидация | 4 ч | Baseline, временное разбиение, зафиксированные метрики |
| 9.3. Модели и эксперименты | 8 ч | Logistic Regression, Random Forest, CatBoost; Pipeline, tuning на train/validation |
| 9.4. Финальная оценка и анализ ошибок | 4 ч | Один финальный test, threshold, precision/recall, ошибки по сегментам, ограничения |
| 9.5. Воспроизводимый репозиторий | 4 ч | README, запуск с чистого окружения, код обучения, сохранённые метрики и выводы |

**Критически важная постановка:** определить, в какой момент принимается решение. Если прогноз делается до звонка, duration недоступен и должен быть исключён: он измеряется после разговора и создаёт target leakage. Также проверить campaign и остальные поля по их фактической доступности в выбранной точке принятия решения. Не считать любой столбец, кроме target, автоматически допустимым признаком.

UCI указывает, что полный bank-additional набор содержит 41 188 наблюдений и упорядочен по дате (май 2008 — ноябрь 2010). Поэтому предлагается последовательный split по исходному порядку строк: ранняя часть train, следующая validation, последняя test. В наборе нет полноценной даты для каждой строки, поэтому это именно split по опубликованному порядку, а не реконструкция календарного расписания. Сначала проверить, что исходный порядок сохранён при загрузке.

Сравнить Dummy baseline, Logistic Regression, Random Forest и CatBoost. Выбор метрики и threshold обосновать через цену ошибочного контакта/пропуска, а не через желание получить максимальную accuracy. Test не использовать для подбора признаков, параметров или порога.

**Результат проекта:** один репозиторий с воспроизводимым запуском, описанием задачи, split-протоколом, baseline, сравнением моделей, метриками, error analysis и ограничениями. Не требовать API, Docker и облачного деплоя на этом этапе — это Stage 3.

## 4. Практика: что является проектом, а что нет

Чтобы не перегрузить программу, разделяем короткие лабораторные и портфолио-проект:

- Wine Quality — короткая регрессионная лабораторная, не отдельный большой проект.
- Credit Scoring — короткая классификационная лабораторная, акцент на корректном preprocessing и метриках.
- Adult Dataset — повторное использование уже знакомых данных для новой задачи моделирования, без повторения EDA.
- UCI HAR — короткая лабораторная по PCA/кластеризации.
- Bank Marketing — единственный обязательный большой проект Stage 2.

Не требовать по каждому уроку отчёт, презентацию, вторую отправку решения или устную защиту. Достаточно исходного кода, результата и коротких ответов на вопросы, которые проверяют реальное понимание.

## 5. Exit Criteria Stage 2

Это учебные контрольные точки, а не mock interview.

1. После модуля 4: самостоятельно сформулировать задачу, выбрать корректный split и метрику, построить baseline и объяснить риски утечки.
2. После модуля 7: сравнить несколько семейств моделей на одинаковом протоколе, собрать Pipeline и обосновать выбор.
3. Итоговый проект: воспроизводимо решить задачу от постановки до финального test, объяснить ограничения и показать, что признаки доступны в момент предсказания.

Критические причины не принимать результат: test использован для подбора модели/порога; preprocessing обучен на всём датасете до split; есть недопустимые признаки из будущего; baseline отсутствует; результат невозможно воспроизвести.

Формальная рубрика может быть 0–2 по пяти критериям: постановка/split; baseline и сравнение; preprocessing/Pipeline; оценка и анализ ошибок; воспроизводимость и объяснение. Рубрика оценивает уже существующий результат и не создаёт дополнительное задание.

## 6. Источники и проверка ссылок

Основная теория:

- ISLP — официальный сайт и Python edition: https://www.statlearning.com/
- ISLP Python resources и авторские материалы: https://www.statlearning.com/resources-python
- Репозиторий лабораторных ISLP: https://github.com/intro-stat-learning/ISLP_labs
- Яндекс, линейные модели: https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models
- Яндекс, решающие деревья: https://contest.yandex.ru/tracks/ml/supervised-learning/decision-trees
- Яндекс, ансамбли: https://contest.yandex.ru/tracks/ml/supervised-learning/ensembles-in-machine-learning
- Яндекс, градиентный бустинг: https://contest.yandex.ru/tracks/ml/supervised-learning/gradient-boosting
- Яндекс, кросс-валидация: https://contest.yandex.ru/tracks/ml/model-evaluation/cross-validation

Официальные инструменты:

- scikit-learn Getting Started: https://scikit-learn.org/stable/getting_started
- scikit-learn Model Selection and Evaluation: https://scikit-learn.org/stable/model_selection
- scikit-learn Common Pitfalls: https://scikit-learn.org/stable/common_pitfalls.html
- scikit-learn Pipeline and ColumnTransformer: https://scikit-learn.org/stable/modules/compose.html
- CatBoost Quickstart: https://catboost.ai/docs/en/concepts/python-quickstart
- CatBoost Categorical Features: https://catboost.ai/docs/en/features/categorical-features
- CatBoost Overfitting Detector: https://catboost.ai/docs/en/concepts/overfitting-detector

Практические оригинальные материалы:

- mlcourse.ai Assignment 3 — Decision Trees: https://mlcourse.ai/book/topic03/assignment03_decision_trees.html
- mlcourse.ai Assignment 4 — OLS/Lasso/RF regression: https://mlcourse.ai/book/topic04/assignment04_regression_wine.html
- mlcourse.ai Assignment 5 — Credit Scoring: https://mlcourse.ai/book/topic05/assignment05_logit_rf_credit_scoring.html
- mlcourse.ai Assignment 7 — Unsupervised Learning: https://mlcourse.ai/book/topic07/assignment07_unsupervised_learning.html
- mlcourse.ai Assignment 10 — Gradient Boosting: https://mlcourse.ai/book/topic10/assignment10_flight_delays_kaggle.html

Данные:

- UCI Bank Marketing: https://archive.ics.uci.edu/dataset/222/bank%2Bmarketing
- UCI Human Activity Recognition: https://archive.ics.uci.edu/dataset/240/human+activity+recognition+using+smartphones

### Результат проверки источников на 2026-12-17

Публичные страницы ISLP, его Python resources, выбранные Yandex handbook chapters, scikit-learn Getting Started/Model Selection/Common Pitfalls/Pipeline, CatBoost Quickstart/Categorical Features/Overfitting Detector, страницы заданий mlcourse.ai 3/4/5/7/10, UCI Bank Marketing и UCI HAR открылись в веб-проверке. В GitHub-репозитории ISLP_labs подтверждены файлы Ch02, Ch03, Ch04, Ch05, Ch06, Ch08 и Ch12 notebooks.

Ограничения проверки:

- Это проверка доступности страниц/файлов в текущем инструменте, не гарантия доступа из сети ученика и не проверка интерактивной отправки.
- Kaggle notebooks и Google Forms не нужны для обязательного прохождения.
- Содержимое mlcourse.ai распространяется по CC BY-NC-SA 4.0. В платформе безопаснее ссылаться на оригинал и формулировать собственные acceptance criteria; не копировать целые тексты, ноутбуки или решения в публичный репозиторий без проверки условий лицензии и режима использования.
- Assignment 5 содержит пример imputation до split — этот порядок не переносить.
- Assignment 7 объединяет train/test в unsupervised части — в нашем курсе использовать отдельный train-fit/test-transform протокол.
- Assignment 10 завязан на Kaggle competition и XGBoost — оставить дополнительным чтением, не делать обязательной задачей и не подменять им CatBoost-практику.
- Ранее предложенный адрес Assignment 7 с названием assignment07_pca_clustering.html неверен. Подтверждённый адрес — assignment07_unsupervised_learning.html.
- Скачивание всех архивов, выполнение всех ноутбуков на актуальном Python/sklearn и прохождение внешних submission-систем не проверялись. Перед публикацией нужно проверить точные версии API и запустить адаптированные упражнения в нашем окружении.

## 7. Что Stage 2 покрывает для трудоустройства

Stage 2 формирует основу для самостоятельной работы с классическим табличным ML. Он не делает выпускника middle ML Engineer и не заменяет опыт работы в команде.

Для ML Engineer Stage 3 должен быть не только «нейросети и PyTorch». Обязательная инженерная часть должна включать:

- структуру Python-проекта, тесты, конфигурацию, логирование и повторяемый training pipeline;
- PyTorch: tensors, autograd, Dataset/DataLoader, training loop, MLP и одну выбранную нейросетевую архитектуру;
- batch и online inference, сохранение/загрузка модели, API и проверку входных данных;
- Docker, CI, MLflow tracking и model versioning/registry;
- мониторинг качества входных данных, latency, ошибок и drift, сценарии rollback/retraining;
- основы ML system design: data contracts, offline/online split, стоимость, масштабирование, безопасность и ограничения модели;
- один end-to-end проект: данные → обучение → регистрация версии → inference → контейнер → тесты → мониторинг.

После общей базы выбрать одну специализацию (NLP/LLM, CV, recommender systems или time series), а не пытаться глубоко изучить все четыре одновременно. Ориентир 140–180 ч для Stage 3 — предварительная оценка, ещё не программа.

Для backend Python Developer этот маршрут сам по себе недостаточен: потребуется отдельная глубина по HTTP/API, базам данных, тестированию, concurrency, архитектуре и системному дизайну. Для middle ML Engineer также важны опыт совместной разработки, code review, эксплуатации и ответственности за результат; учебный roadmap может дать доказуемую базу и портфолио, но не гарантирует уровень middle.

Официальный Skills Framework for ICT от IMDA описывает для AI/ML Engineer не только разработку и оценку моделей, но также упаковку, масштабирование, ML/data pipelines, deployment, тестирование производительности, исправление ошибок, code review и документацию: https://www.imda.gov.sg/-/media/Imda/Images/Programmes/Skills-framework-for-ICT/Consolidated-Career-Maps.pdf#page=33

## 8. Что ещё не готово к публикации

- [ ] Пройти все 38 будущих уроков по точным источникам и зафиксировать только необходимые страницы/упражнения.
- [ ] Проверить исходные ноутбуки и адаптировать несовместимые API; не копировать старые решения.
- [ ] Зафиксировать точные acceptance criteria каждой обязательной задачи.
- [ ] Проверить скачивание datasets и запуск в чистом окружении.
- [ ] Подготовить course JSON в content/drafts, с новыми стабильными ID ml-classical-*.
- [ ] Добавить тесты структуры, обязательности, времени, уникальности ID и ссылок.
- [ ] Провести три редакторских прохода и сверить итоговый guide с manifest.
- [ ] Отдельно согласовать Stage Track UI и серверную блокировку будущих этапов.
- [ ] Не публиковать Stage 2 и не менять content.lock до проверки точной ревизии и одобрения владельца.

**Текущий статус:** blueprint создан для обсуждения. Stage 2 не опубликован; Stage 1, его IDs, прогресс и content.lock этим документом не изменяются.
