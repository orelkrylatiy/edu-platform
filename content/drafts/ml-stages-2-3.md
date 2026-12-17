# ML Engineer — этап 2: Classical ML

**Статус:** архитектура curriculum согласована владельцем 17.12.2026 (разрешено слияние после проверки); AI-assisted, reviewed: false для ещё не созданного учебного контента. Это утверждённый план, не опубликованный курс и не обещание трудоустройства. Публикация Stage 2 требует отдельной проверки готового course manifest и разрешения владельца.

## 1. Решение по архитектуре обучения

Этап 2 — не обзор всех алгоритмов подряд, а практический курс по табличному supervised learning: от постановки задачи и baseline до сравнения моделей и корректной оценки на ранее не виденных данных.

**Результат этапа:** ученик самостоятельно формулирует табличную ML-задачу, выбирает доступные на момент предсказания признаки, строит baseline, выбирает схему валидации и метрики, обучает линейные модели, деревья, Random Forest и CatBoost, собирает воспроизводимый preprocessing/model pipeline, анализирует ошибки и представляет результат.

**Объём ядра: 100 часов.** Это плановая оценка, включая чтение, кодирование, разбор ошибок и самостоятельную практику, а не измеренная длительность. Факультативные углубления в этот бюджет не входят.

Этап 1 остаётся самостоятельным курсом **ml-foundations**. Его ID, уроки, задания и пользовательский прогресс не менять. Факультативная математика Stage 1 не становится скрытым условием допуска: в Stage 2 будет короткая проверка готовности и повторение по необходимости, а недостающие темы можно закрыть существующими факультативными материалами Stage 1.

### Review-блоки и ограничения платформы

В программу добавляются три обязательных review-блока: **4.6** после оценки и валидации, **7.5** после сравнения семейств моделей и **9.6** после итогового проекта. Это ревью уже выполненных работ, а не три новых проекта и не повторная сдача тех же упражнений. В каждом блоке ученик проходит чек-лист, исправляет найденные ошибки в исходном артефакте и фиксирует результат.

Текущий формат платформы поддерживает обычные уроки с task-чекбоксами и course rubric самооценки, но не отдельный workflow «reviewer approve / request changes / comments». Поэтому в первой версии review-блоки будут обычными уроками с префиксом «Ревью» и критериями внутри Markdown. Их task-чекбокс фиксирует факт прохождения, но сам по себе не доказывает качество.

**Технический статус:** PR #34 уже реализовал серверный stage prerequisite gate. `available_courses()` проверяет `requires_course`, сохранённую разблокировку и все обязательные задачи уроков предыдущего курса; `POST /api/enrollments/{course_id}` отклоняет запись на закрытый этап. Полный интерфейс Stage Track и проверка на реальном manifest Stage 2 остаются отдельными задачами.

В первой версии Stage 2 обязательные review lessons входят в существующий gate через tasks с optional=false. Course rubric — самооценка; сервер не проверяет балл или одобрение ментора. Для независимого mentor approval потребуется отдельный server-owned review-status, роль проверяющего, комментарии и тесты unlock по approved; это не часть текущего плана. Не смешивать эти три review lessons с отдельным необязательным интервальным повторением Stage 1 (36 коротких упражнений); последнее не влияет на переход между этапами. В каждом review lesson фиксировать ссылку на исходный артефакт, найденную проблему или обоснование её отсутствия и результат исправления; добавить короткий самостоятельный перенос навыка на изменённый случай без нового большого проекта. Если после финальной оценки обнаружена утечка или использован test для настройки, результат считать невалидным, не подбирать модель по тому же test; описать необходимость нового независимого holdout.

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

Время в таблицах включает основную практику и review-сессии. Источники и критерии приёмки зафиксированы для каждого урока в разделе 3.1. Это утверждённая архитектура curriculum; точные learner-facing формулировки задач и JSON-манифест будут собраны отдельным авторским проходом без копирования исходных решений.

### Модуль 0. Среда и воспроизводимость — 2 ч

| Урок | Время | Содержание и результат |
|---|---:|---|
| 0.1. Рабочее окружение ML | 1 ч | Jupyter, виртуальное окружение, фиксация версий библиотек, random state и запуск небольшого эксперимента с чистого окружения |
| 0.2. Проверка математической готовности | 1 ч | Коротко проверить dot product, формы векторов/матриц, производную и градиент, среднее/дисперсию и вероятность; при пробелах дать ссылки на факультативную математику Stage 1 |

### Модуль 1. Постановка ML-задачи — 6 ч

| Урок | Время | Содержание и результат |
|---|---:|---|
| 1.1. Что именно мы предсказываем | 2 ч | Supervised/unsupervised, regression/classification, объект, target, признаки, единица наблюдения |
| 1.2. Baseline и момент предсказания | 2 ч | DummyRegressor/DummyClassifier, бизнес-смысл ошибки, какие признаки реально доступны в момент принятия решения |
| 1.3. Разбиение данных и обобщающая способность | 2 ч | Train/validation/test, overfitting/underfitting, первичное знакомство с data leakage, воспроизводимость |

Практика: на небольшом незнакомом наборе данных сформулировать задачу, определить target и доступные признаки, выбрать простую схему разбиения и построить baseline. Не начинать с подбора сложного алгоритма. В модуле 0.2 проверка математики диагностическая: она не блокирует этап и не создаёт повторного обязательного домашнего задания.

### Модуль 2. Регрессия и линейные модели — 12 ч

| Урок | Время | Содержание и результат |
|---|---:|---|
| 2.1. Линейная регрессия и OLS | 2 ч | Вектор признаков, веса, bias, предсказание, функция потерь, смысл метода наименьших квадратов |
| 2.2. Оптимизация на NumPy | 3 ч | Векторно-матричная запись, производная и градиент, градиентный спуск; самостоятельно реализовать простую линейную регрессию и сравнить с sklearn |
| 2.3. Ошибки регрессии и диагностика | 2 ч | MAE, MSE, RMSE, R², residuals, распределение ошибок, ограничения одной агрегированной метрики |
| 2.4. Регуляризация | 2 ч | Ridge/L2, Lasso/L1, влияние масштаба признаков, компромисс bias/variance |
| 2.5. Практикум: Wine Quality | 3 ч | На UCI Wine Quality использовать только winequality-white.csv (4 898 строк), самостоятельно поставить regression task, сравнить mean baseline, OLS, Ridge и Lasso; исследовать остатки и устойчивость коэффициентов. Quality — дискретная порядковая оценка, поэтому отдельно обсудить ограничения регрессионной трактовки. |

Основные источники: ISLP, главы 2, 3 и 6; Яндекс, раздел 2.2 «Линейные модели»; UCI Wine Quality. Использовать именно winequality-white.csv (4 898 наблюдений); не объединять красное и белое вино в один набор без отдельной постановки. Задание на Wine Quality формулируется самостоятельно по открытым данным. mlcourse.ai Assignment 4 — только дополнительное чтение: не переносить его формулировки, notebook или solution в платформу. Раздел Random Forest из Assignment 4 не дублировать здесь: деревья изучаются позже.

### Модуль 3. Классификация — 9 ч

| Урок | Время | Содержание и результат |
|---|---:|---|
| 3.1. Logistic Regression | 2 ч | Сигмоида, log-odds, log-loss, вероятностное предсказание |
| 3.2. Граница решения и порог | 2 ч | Decision boundary, predict vs predict_proba, multiclass на обзорном уровне, почему 0.5 не универсальный порог |
| 3.3. Метрические методы и Naive Bayes | 2 ч | KNN, расстояния и масштабирование; Naive Bayes — интуиция и ограничения, без глубокого математического вывода |
| 3.4. Практикум: German Credit | 3 ч | На оригинальном UCI Statlog German Credit обучить Logistic Regression через минимальный ColumnTransformer/Pipeline и корректное кодирование категорий, посчитать стоимость ошибок по исходной cost matrix и обсудить fairness; не трактовать коды категорий как количественные признаки |

Основные источники: ISLP, глава 4; Яндекс, разделы 2.2 и 2.3; UCI Statlog German Credit. Использовать исходный категориальный файл `german.data`, а не `german.data-numeric`: во втором категории уже закодированы числами и их легко ошибочно принять за количественные величины. У набора 1 000 наблюдений, 20 признаков и опубликованная cost matrix: строки — фактический класс, столбцы — предсказанный; при кодах 1=Good, 2=Bad ошибка Bad→Good стоит 5, Good→Bad — 1. В sklearn явно сопоставить labels/classes и проверить порядок осей матрицы, чтобы не инвертировать цену ошибок. В упражнении обязательно обсудить ограничения набора и чувствительные признаки (возраст, пол/семейное положение, статус иностранного работника); это учебный эксперимент, не модель для реального кредитного решения.

mlcourse.ai Assignment 5 оставить дополнительным чтением, а не основным датасетом. В оригинале пропуски заполняются медианой до разбиения данных — этот порядок не переносить. Обязательная практика использует UCI German Credit, где пропусков нет; imputation и обработка неизвестных категорий изучаются отдельно в модуле 6. Минимальный ColumnTransformer/Pipeline и OneHotEncoder вводятся здесь, чтобы последующие упражнения не учили небезопасной ручной предобработке; модуль 6 развивает навык через imputation, missing indicators, scaling и CV. Ответы Google Form и Kaggle submission не требуются.

### Модуль 4. Оценка и валидация — 11 ч

| Урок | Время | Содержание и результат |
|---|---:|---|
| 4.1. Метрики регрессии | 2 ч | MAE/MSE/RMSE/R², выбор метрики под характер ошибки |
| 4.2. Метрики классификации | 2 ч | Confusion matrix, accuracy, precision, recall, F1, class imbalance |
| 4.3. ROC-AUC, PR-AUC и threshold | 2 ч | Ranking vs threshold metrics, стоимость FP/FN, выбор порога только на validation |
| 4.4. Cross-validation | 2 ч | Hold-out, K-Fold, StratifiedKFold, GroupKFold, TimeSeriesSplit; когда каждый вариант корректен |
| 4.5. Leakage, неопределённость и калибровка | 1 ч | Типичные утечки, bootstrap-интуиция и calibration/reliability diagram на обзорном уровне; test используется один раз |
| 4.6. Ревью 1 — постановка задачи и оценка | 2 ч | Перепроверить уже выполненные регрессионную и классификационную работы: target, момент предсказания, split, метрики, leakage и корректность выводов; исправить найденные ошибки в исходном артефакте |

Основные источники: ISLP, глава 5; Яндекс, раздел 3 «Оценка качества моделей», особенно метрики и кросс-валидация; scikit-learn Model Selection and Evaluation и Common Pitfalls.

Ревью 1 — не новый проект и не экзамен на скорость. Проверяются уже сделанные регрессионная и классификационная работы из модулей 1–4 по короткому чек-листу: постановка и доступность признаков; baseline; отсутствие утечки; соответствие метрик задаче; корректность выбора порога; честное использование validation/test. При необходимости ученик исправляет прежний ноутбук, а не создаёт второй отчёт.

### Модуль 5. Деревья и Random Forest — 9 ч

| Урок | Время | Содержание и результат |
|---|---:|---|
| 5.1. Как дерево выбирает разбиение | 2 ч | Узлы, признаки и пороги, Gini, entropy, information gain, MSE для регрессии |
| 5.2. Ограничение сложности дерева | 2 ч | max_depth, min_samples_leaf, pruning-интуиция, переобучение дерева |
| 5.3. Bagging и Random Forest | 2 ч | Bootstrap, случайный выбор признаков, out-of-bag как идея, отличие от одного дерева |
| 5.4. Практикум: Adult как ML-задача | 3 ч | Использовать UCI Adult после Stage 1: обучить дерево, сохранить официальный train/test split, не повторять EDA; отдельно разобрать missing tokens и group-wise fairness |

Основные источники: ISLP, глава 8; Яндекс, разделы 2.4 и 2.5; UCI Adult (48 842 строки, 14 признаков, официальный adult.data/adult.test split). В данных есть missing tokens в workclass, occupation и native-country; test не перемешивать и не использовать для tuning. race и sex сохранять для group-wise fairness audit, но не включать автоматически в feature matrix. Использовать исходное задание, написанное для платформы; mlcourse.ai Assignment 3 — только дополнительное чтение, не копировать prompt/notebook/solution. Graphviz — факультатив, не блокирующая зависимость.

### Модуль 6. Preprocessing, Feature Engineering и Pipeline — 11 ч

| Урок | Время | Содержание и результат |
|---|---:|---|
| 6.1. Подготовка разных типов признаков | 3 ч | На Adult обработать ? как missing; imputation, missing indicators, OneHotEncoder, scaling, неизвестные категории; все fit-преобразования только на train |
| 6.2. Pipeline и ColumnTransformer | 3 ч | Связать preprocessing и estimator; обучать преобразования только на train внутри CV |
| 6.3. Feature Engineering и Selection | 2 ч | Даты, категории, простые взаимодействия, отбор признаков; не создавать признаки без понимания момента их доступности |
| 6.4. Tuning и Error Analysis | 3 ч | GridSearchCV/RandomizedSearchCV, learning/validation curves, permutation importance, анализ ошибок по сегментам |

Основной источник — официальная документация scikit-learn: preprocessing, imputation, compose/Pipeline, model selection, permutation importance. Pipeline — обязательный практический навык, а не факультативная тема.

### Модуль 7. Gradient Boosting и CatBoost — 10 ч

| Урок | Время | Содержание и результат |
|---|---:|---|
| 7.1. Интуиция Gradient Boosting | 2 ч | Последовательное добавление слабых моделей, residuals/градиент ошибки, learning rate и число итераций |
| 7.2. CatBoost на табличных данных | 2 ч | CatBoostClassifier/Regressor, категориальные признаки, Pool, базовый fit/predict |
| 7.3. Validation и overfitting detector | 2 ч | eval_set, early stopping, выбор метрики, основные параметры сложности |
| 7.4. Сравнение моделей | 2 ч | На одном split и одном протоколе сравнить baseline, Logistic Regression, Random Forest и CatBoost; разобрать качество, скорость и ошибки |
| 7.5. Ревью 2 — модели и pipeline | 2 ч | Перепроверить уже выполненные эксперименты: одинаков ли протокол сравнения, не утекли ли данные, корректен ли preprocessing, обоснованы ли модель и метрика; исправить исходный эксперимент |

Основные источники: Яндекс, раздел 2.6 «Градиентный бустинг»; официальные CatBoost Quickstart, Categorical Features и Overfitting Detector; ISLP, глава 8 как контекст деревьев и ансамблей.

Важно: CatBoost умеет обрабатывать категориальные признаки нативно. Не пропускать их автоматически через общий OneHotEncoder перед CatBoost: для CatBoost нужен отдельный корректный путь подготовки признаков. Это прямо оговорено в его документации.

Ревью 2 — не ещё один датасет и не повторная сдача. Проверяются артефакты модулей 5–7: дерево и ансамбль, pipeline, корректность fit/transform, сравнение на одинаковых данных, анализ ошибок и обоснование выбора CatBoost или более простой модели. Ученик исправляет существующую работу; AI-подсказка не считается подтверждением mastery.

### Модуль 8. Unsupervised Learning — 6 ч

| Урок | Время | Содержание и результат |
|---|---:|---|
| 8.1. K-Means и качество кластеризации | 2 ч | Центроиды, масштабирование, inertia, silhouette, почему кластеры не равны истинным классам |
| 8.2. PCA | 2 ч | Главные компоненты, explained variance, проекция и ограничения интерпретации |
| 8.3. Практикум: Human Activity Recognition | 2 ч | Небольшой эксперимент с PCA и кластеризацией на UCI HAR; сравнить структуру кластеров с известными метками только после unsupervised-эксперимента |

Основные источники: ISLP, глава 12; официальная документация scikit-learn по clustering и PCA. mlcourse.ai Assignment 7 — только дополнительное чтение для сравнения transductive подхода, не переносить его код/текст. UCI HAR содержит 10 299 наблюдений от 30 участников и уже разделён по участникам на train/test (примерно 70/30); это разделение нужно сохранить, не перемешивать отдельные окна между частями. В оригинальном Assignment 7 объединяются X_train и X_test для кластеризации — это transductive вариант, его можно разобрать как контраст, но не использовать как основной протокол. В нашем основном варианте scaler, PCA и KMeans обучаются только на train; test только преобразуется/получает cluster assignment, а метки активности открываются для интерпретации после unsupervised-эксперимента.

### Модуль 9. Итоговый проект — 24 ч

**Проект:** Bank Marketing, UCI Machine Learning Repository. Задача — предсказать подписку на срочный депозит по данным телефонных маркетинговых кампаний.

| Часть | Время | Результат |
|---|---:|---|
| 9.1. Постановка задачи и аудит данных | 4 ч | Target, точка принятия решения, доступные признаки, пропуски/значения unknown, дисбаланс, протокол split |
| 9.2. Baseline и корректная валидация | 4 ч | Baseline, временное разбиение, зафиксированные метрики |
| 9.3. Модели и эксперименты | 8 ч | Logistic Regression, Random Forest, CatBoost; Pipeline, tuning на train/validation |
| 9.4. Финальная оценка и анализ ошибок | 4 ч | Один финальный test, threshold, precision/recall, ошибки по сегментам, ограничения |
| 9.5. Воспроизводимый репозиторий | 2 ч | README, запуск с чистого окружения, код обучения, зафиксированные версии библиотек и сохранённые метрики |
| 9.6. Финальное ревью проекта | 2 ч | Пройти итоговый review-чек-лист и применить course rubric к уже готовому проекту: постановка, split, baseline, pipeline, test, ошибки, воспроизводимость и ограничения |

**Критически важная постановка:** зафиксировать сценарий «кого включить в список для первого звонка в текущей кампании». Поэтому `duration` исключается: это длительность последнего звонка, известная только после контакта. `campaign` тоже исключается: это итоговое число контактов в текущей кампании, включая последний контакт, и до первого звонка оно неизвестно. `pdays`, `previous` и `poutcome` относятся к предыдущим кампаниям и могут использоваться как исторические признаки после проверки их семантики. В bank-additional поле `pdays=999` — sentinel «клиента не контактировали в предыдущей кампании», а не 999 реальных дней; явно создать признак previously_contacted и не трактовать 999 как обычное число. `contact`, `month` и `day_of_week` разрешены только если в выбранном сценарии они уже известны до звонка. Не считать любой столбец, кроме target, автоматически допустимым признаком.

Использовать строго `bank-additional-full.csv`: 41 188 наблюдений и 20 входных признаков, упорядоченных по дате (май 2008 — ноябрь 2010). Последовательный split по исходному порядку: первые 70% train, следующие 15% validation, последние 15% test; строки не перемешивать. Внутри train для подбора использовать временную схему (например, TimeSeriesSplit), а не случайный K-Fold. В наборе нет полноценной даты для каждой строки, поэтому это proxy-хронология по исходному порядку, а не полноценный календарный backtest. UCI описывает missing attribute values в некоторых категориальных полях, закодированные строкой unknown вместо NaN. Это семантически маркер отсутствующего значения: решить, оставить ли отдельную категорию unknown или обрабатывать как missing, и объяснить выбор. Сначала проверить имя файла и сохранить порядок при загрузке. В UCI-странице верхняя сводка и часть таблицы переменных относятся к старой версии `bank-full`; для проекта использовать описание полей именно `bank-additional-full` из файла `bank-additional-names.txt` внутри архива.

Сравнить Dummy baseline, Logistic Regression, Random Forest и CatBoost. Из-за дисбаланса не ограничиваться accuracy: показать ROC-AUC и PR-AUC, а при сценарии ограниченной мощности колл-центра — precision/recall или lift в top-k. В датасете нет бизнес-стоимости контакта и пропуска: явно задать учебные предположения, показать чувствительность порога к этим предположениям и не выдавать их за реальные банковские затраты. Test не использовать для подбора признаков, параметров или порога. Отдельно обсудить историчность данных (Португалия, 2008–2010), чувствительные признаки и почему этот учебный результат нельзя переносить на современный банк без новой проверки.

**Результат проекта:** один репозиторий с воспроизводимым запуском, описанием задачи, split-протоколом, baseline, сравнением моделей, метриками, error analysis и ограничениями. Не требовать API, Docker и облачного деплоя на этом этапе — это Stage 3.

## 3.1. Источники и критерии приёмки по каждому уроку

Для каждого урока ниже указан основной материал и минимальный проверяемый результат. Все обязательные задания Stage 2 формулируются самостоятельно; mlcourse.ai и другие внешние homework-страницы не копируются в платформу.

| Урок | Основной источник | Критерий приёмки |
|---|---|---|
| 0.1 | [Python venv](https://docs.python.org/3/library/venv.html), [Jupyter](https://docs.jupyter.org/en/latest/) | Создать воспроизводимое окружение; notebook запускается с чистого kernel; версии и random seed зафиксированы |
| 0.2 | [Stage 1 math guide](https://github.com/orelkrylatiy/edu-platform/blob/content/content/guides/ml-stage-1.md), ISLP Ch. 2 | Диагностически проверить формы векторов/матриц, dot product, производную/градиент и базовую вероятность; указать, что повторить при пробеле |
| 1.1 | ISLP Ch. 2 | Для кейса записать объект наблюдения, target, тип задачи и момент предсказания |
| 1.2 | [DummyRegressor](https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyRegressor.html) / [DummyClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html), Yandex ML Handbook | Построить baseline для задачи и объяснить, почему выбранная стратегия является честной точкой сравнения |
| 1.3 | [Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html) | Выбрать split под структуру данных и показать пример leakage, который этот split предотвращает |
| 2.1 | ISLP Ch. 3, [Yandex linear models](https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models) | Объяснить OLS, веса и loss; обучить LinearRegression и проверить размерности |
| 2.2 | Yandex linear models, разделы про optimization и SGD | Реализовать gradient descent на NumPy; показать изменение loss и сравнить предсказания с sklearn в заданном tolerance |
| 2.3 | [scikit-learn metrics](https://scikit-learn.org/stable/modules/model_evaluation.html) | Рассчитать MAE/MSE/RMSE/R² и объяснить, что видно по residuals |
| 2.4 | ISLP Ch. 6, Yandex linear models, раздел regularization | Сравнить OLS/Ridge/Lasso; масштабирование fit только на train; объяснить влияние alpha |
| 2.5 | [UCI Wine Quality](https://archive.ics.uci.edu/dataset/186/wine%2Bquality), ISLP Ch. 3 | Использовать white subset (4 898 строк); сравнить mean baseline/OLS/Ridge/Lasso; объяснить ordinal target |
| 3.1 | ISLP Ch. 4, Yandex linear models, раздел Logistic Regression | Обучить LogisticRegression; объяснить log-odds, predict_proba и log-loss |
| 3.2 | Yandex linear models, Logistic Regression; [decision-threshold tuning](https://scikit-learn.org/stable/modules/model_evaluation.html) | Выбрать threshold только на validation и показать изменение precision/recall |
| 3.3 | ISLP Ch. 4, [Nearest Neighbors](https://scikit-learn.org/stable/modules/neighbors.html), [Naive Bayes](https://scikit-learn.org/stable/modules/naive_bayes.html) | Сравнить KNN и Naive Bayes с корректным масштабированием там, где оно требуется; объяснить ограничения |
| 3.4 | [UCI German Credit](https://archive.ics.uci.edu/dataset/144/statlog-german-credit-data), Yandex linear models | Использовать исходные категориальные признаки; собрать минимальный Pipeline; рассчитать cost matrix и назвать fairness limitations |
| 4.1 | [Yandex classification/regression metrics](https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics), scikit-learn metrics | Выбрать и рассчитать регрессионные метрики под заданный профиль ошибки |
| 4.2 | Yandex metrics, разделы confusion matrix, precision, recall, F1 | Построить confusion matrix; объяснить FP/FN и почему accuracy может вводить в заблуждение |
| 4.3 | Yandex metrics, ROC-AUC/PR-AUC; scikit-learn metrics | Сравнить ROC-AUC и PR-AUC на несбалансированном примере; threshold не подбирать по test |
| 4.4 | [Yandex cross-validation](https://contest.yandex.ru/tracks/ml/model-evaluation/cross-validation), [scikit-learn model selection](https://scikit-learn.org/stable/model_selection) | Обосновать выбор KFold/StratifiedKFold/GroupKFold/TimeSeriesSplit под единицу наблюдения |
| 4.5 | [Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html), [calibration](https://scikit-learn.org/stable/modules/calibration.html) | Найти утечку в примере и объяснить calibration curve на уровне интерпретации |
| 4.6 | Собственные артефакты модулей 1–4 | Исправить найденные ошибки в существующем ноутбуке; подтвердить target, split, baseline, metrics и отсутствие leakage |
| 5.1 | ISLP Ch. 8, [Yandex decision trees](https://contest.yandex.ru/tracks/ml/supervised-learning/decision-trees) | Объяснить критерий разбиения и построить маленькое дерево с читаемой структурой |
| 5.2 | [scikit-learn decision trees](https://scikit-learn.org/stable/modules/tree.html) | Сравнить train/validation при разных depth/leaf limits и объяснить overfitting |
| 5.3 | ISLP Ch. 8, [Yandex ensembles](https://contest.yandex.ru/tracks/ml/supervised-learning/ensembles-in-machine-learning) | Сравнить одиночное дерево и Random Forest на одинаковом split; объяснить bagging и random feature selection |
| 5.4 | [UCI Adult](https://archive.ics.uci.edu/dataset/2/adult) | Использовать adult.data/adult.test; обучить дерево только на train; test не трогать; missing tokens и fairness проверить отдельно |
| 6.1 | [Preprocessing](https://scikit-learn.org/stable/modules/preprocessing.html), [imputation](https://scikit-learn.org/stable/modules/impute.html) | Imputer/encoder/scaler обучаются только на train; неизвестные категории обрабатываются явно |
| 6.2 | [Pipeline and ColumnTransformer](https://scikit-learn.org/stable/modules/compose.html) | Собрать единый preprocessing+estimator pipeline и передать его в CV без leakage |
| 6.3 | [Feature selection](https://scikit-learn.org/stable/modules/feature_selection.html), [permutation importance](https://scikit-learn.org/stable/modules/permutation_importance.html) | Построить допустимые признаки; проверить доступность на момент предсказания; объяснить, что importance не доказывает причинность |
| 6.4 | [Model selection](https://scikit-learn.org/stable/model_selection), permutation importance | Настроить гиперпараметры только на train/CV; validation использовать для выбора; описать ошибки по сегментам |
| 7.1 | [Yandex gradient boosting](https://contest.yandex.ru/tracks/ml/supervised-learning/gradient-boosting), ISLP Ch. 8 | Объяснить последовательное добавление слабых моделей, learning rate и число итераций |
| 7.2 | [CatBoost Quickstart](https://catboost.ai/docs/en/concepts/python-quickstart), [categorical features](https://catboost.ai/docs/en/features/categorical-features) | Обучить CatBoostClassifier/Regressor; передать категориальные признаки нативно и зафиксировать cat_features |
| 7.3 | [CatBoost overfitting detector](https://catboost.ai/docs/en/concepts/overfitting-detector) | Использовать eval_set/early stopping; best iteration выбирается по validation, не test |
| 7.4 | CatBoost docs, scikit-learn metrics | Сравнить baseline, Logistic Regression, Random Forest и CatBoost на одинаковом split и метриках |
| 7.5 | Собственные артефакты модулей 5–7 | Найти и исправить ошибки preprocessing, сравнения и validation в существующих экспериментах |
| 8.1 | [scikit-learn clustering](https://scikit-learn.org/stable/modules/clustering.html), ISLP Ch. 12 | Подобрать KMeans baseline; интерпретировать inertia/silhouette и ограничения геометрии кластеров |
| 8.2 | ISLP Ch. 12, [scikit-learn decomposition/PCA](https://scikit-learn.org/stable/modules/decomposition.html) | Обучить scaler/PCA только на train; объяснить explained variance и потерю информации |
| 8.3 | [UCI HAR](https://archive.ics.uci.edu/dataset/240/human+activity+recognition+using+smartphones) | Сохранить subject-level train/test; выполнить train-fit/test-transform; использовать labels только для post-hoc интерпретации |
| 9.1 | [UCI Bank Marketing](https://www.archive.ics.uci.edu/dataset/222/bankmarketing) и bank-additional-names.txt | Зафиксировать pre-call use case, target, допустимые признаки, unknown-маркеры, sentinel pdays=999 и список исключённых post-contact полей |
| 9.2 | [TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html), Yandex cross-validation | Сохранить исходный порядок строк; сделать train/validation/test split и baseline без shuffle |
| 9.3 | scikit-learn Pipeline, CatBoost Quickstart/Categorical Features | Сравнить Logistic Regression, Random Forest и CatBoost с одним feature-availability contract; корректно обработать pdays=999 и unknown-маркеры |
| 9.4 | Yandex metrics, scikit-learn model evaluation | Test используется один раз; PR-AUC/ROC-AUC и threshold/lift обоснованы; разобраны ошибки и ограничения |
| 9.5 | Python venv/Jupyter docs, README шаблон проекта | Репозиторий запускается с нуля по README; версии и seed зафиксированы |
| 9.6 | Course rubric и review checklist | Проверить уже готовый проект по пяти критериям 0–2; исправить блокирующие ошибки в том же репозитории |

### Темы, которые сознательно остаются за пределами ядра

Чтобы 100-часовой этап не превратился в энциклопедию алгоритмов, в обязательное ядро не добавляем SVM и kernel methods (ISLP Ch. 9), нелинейную регрессию/GAM (ISLP Ch. 7), XGBoost/LightGBM, глубокий SHAP и расширенный anomaly detection. Это факультативные ветки после освоения baseline → validation → pipeline → tree ensembles. CatBoost выбран как один основной boosting stack; обзор других библиотек не должен дублировать практику.

## 4. Практика: что является проектом, а что нет

Чтобы не перегрузить программу, разделяем короткие лабораторные и портфолио-проект:

- Wine Quality — короткая регрессионная лабораторная, не отдельный большой проект.
- German Credit — короткая классификационная лабораторная, акцент на cost-sensitive metrics, категориальных признаках и fairness.
- Adult Dataset — повторное использование уже знакомых данных для новой задачи моделирования, без повторения EDA.
- UCI HAR — короткая лабораторная по PCA/кластеризации.
- Bank Marketing — единственный обязательный большой проект Stage 2.

Не требовать по каждому уроку отчёт, презентацию, вторую отправку решения или устную защиту. Достаточно исходного кода, результата и коротких ответов на вопросы, которые проверяют реальное понимание.

## 5. Exit Criteria Stage 2

Это учебные контрольные точки, а не mock interview.

1. После модуля 4 — Review 1: объяснить постановку, split, baseline, метрики и отсутствие leakage на уже выполненных работах.
2. После модуля 7 — Review 2: показать корректный pipeline, честное сравнение моделей и разбор ошибок на уже выполненных экспериментах.
3. После модуля 9 — Final Review: пройти code/reproducibility review итогового Bank Marketing проекта и применить course rubric.

Критические причины не принимать результат: test использован для подбора модели/порога; preprocessing обучен на всём датасете до split; есть недопустимые признаки из будущего; baseline отсутствует; результат невозможно воспроизвести.

Финальная course rubric — 0–2 по пяти критериям, каждый оценивает уже существующий проект:

| Критерий | 0 — не подтверждено | 1 — частично | 2 — самостоятельно и корректно |
|---|---|---|---|
| Постановка и split | Target/момент предсказания неясны или есть утечка | Постановка в целом верна, но часть признаков/split требует подсказки | Target, доступность признаков и временной split обоснованы |
| Baseline и сравнение | Нет baseline или модели несопоставимы | Baseline есть, сравнение ограничено | Несколько семейств сравнены на одном протоколе с обоснованной метрикой |
| Preprocessing и Pipeline | Преобразования обучены на всех данных или есть утечка | Pipeline частичный, есть ручные шаги/риски | Все fit-преобразования внутри Pipeline и только на train/CV |
| Оценка и анализ ошибок | Test использован для tuning или только accuracy | Метрики выбраны, но анализ ограничен | Test использован один раз, есть PR/ROC, threshold rationale, error analysis и ограничения |
| Воспроизводимость и объяснение | Проект не запускается с нуля | Запуск требует ручных исправлений | Чистое окружение запускается по README; код, версии, метрики и выводы согласованы |

Review-блоки 4.6 и 7.5 используют соответствующие части этого чек-листа как formative review; итоговая оценка ставится только по проекту. Рубрика не создаёт отдельное задание и не требует устной защиты.

## 6. Источники и проверка ссылок

Основная теория:

- ISLP — официальный сайт и Python edition: https://www.statlearning.com/
- ISLP Python resources и авторские материалы: https://www.statlearning.com/resources-python
- Репозиторий лабораторных ISLP: https://github.com/intro-stat-learning/ISLP_labs (BSD 2-Clause; при использовании ноутбуков сохранить license notice и attribution)
- ISLP book: читать/ссылаться на главы; не копировать текст книги в курс (официальный сайт помечает книгу All Rights Reserved).
- Яндекс, линейные модели: https://contest.yandex.ru/tracks/ml/supervised-learning/linear-models
- Яндекс, решающие деревья: https://contest.yandex.ru/tracks/ml/supervised-learning/decision-trees
- Яндекс, ансамбли: https://contest.yandex.ru/tracks/ml/supervised-learning/ensembles-in-machine-learning
- Яндекс, градиентный бустинг: https://contest.yandex.ru/tracks/ml/supervised-learning/gradient-boosting
- Яндекс, метрики классификации и регрессии: https://contest.yandex.ru/tracks/ml/model-evaluation/classification-and-regression-metrics
- Яндекс, кросс-валидация: https://contest.yandex.ru/tracks/ml/model-evaluation/cross-validation
- Яндекс, подбор гиперпараметров: https://contest.yandex.ru/tracks/ml/model-evaluation/hyperparameter-tuning

Официальные инструменты:

- scikit-learn Getting Started: https://scikit-learn.org/stable/getting_started
- scikit-learn Model Selection and Evaluation: https://scikit-learn.org/stable/model_selection
- scikit-learn Common Pitfalls: https://scikit-learn.org/stable/common_pitfalls.html
- scikit-learn metrics and scoring: https://scikit-learn.org/stable/modules/model_evaluation.html
- scikit-learn calibration: https://scikit-learn.org/stable/modules/calibration.html
- scikit-learn preprocessing: https://scikit-learn.org/stable/modules/preprocessing.html
- scikit-learn imputation: https://scikit-learn.org/stable/modules/impute.html
- scikit-learn feature selection: https://scikit-learn.org/stable/modules/feature_selection.html
- scikit-learn permutation importance: https://scikit-learn.org/stable/modules/permutation_importance.html
- scikit-learn Pipeline and ColumnTransformer: https://scikit-learn.org/stable/modules/compose.html
- scikit-learn TimeSeriesSplit: https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html
- scikit-learn decision trees: https://scikit-learn.org/stable/modules/tree.html
- scikit-learn clustering: https://scikit-learn.org/stable/modules/clustering.html
- scikit-learn PCA/decomposition: https://scikit-learn.org/stable/modules/decomposition.html
- scikit-learn nearest neighbors: https://scikit-learn.org/stable/modules/neighbors.html
- scikit-learn Naive Bayes: https://scikit-learn.org/stable/modules/naive_bayes.html
- scikit-learn DummyRegressor: https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyRegressor.html
- scikit-learn DummyClassifier: https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html
- Python virtual environments: https://docs.python.org/3/library/venv.html
- Jupyter documentation: https://docs.jupyter.org/en/latest/
- CatBoost Quickstart: https://catboost.ai/docs/en/concepts/python-quickstart
- CatBoost Categorical Features: https://catboost.ai/docs/en/features/categorical-features
- CatBoost Overfitting Detector: https://catboost.ai/docs/en/concepts/overfitting-detector

Дополнительное чтение по практическим заданиям (необязательное; не копировать в платформу):

- mlcourse.ai Assignment 3 — Decision Trees: https://mlcourse.ai/book/topic03/assignment03_decision_trees.html
- mlcourse.ai Assignment 4 — OLS/Lasso/RF regression: https://mlcourse.ai/book/topic04/assignment04_regression_wine.html
- mlcourse.ai Assignment 5 — Credit Scoring: https://mlcourse.ai/book/topic05/assignment05_logit_rf_credit_scoring.html
- mlcourse.ai Assignment 7 — Unsupervised Learning: https://mlcourse.ai/book/topic07/assignment07_unsupervised_learning.html
- mlcourse.ai Assignment 10 — Gradient Boosting: https://mlcourse.ai/book/topic10/assignment10_flight_delays_kaggle.html

Данные:

- UCI Wine Quality: https://archive.ics.uci.edu/dataset/186/wine%2Bquality (CC BY 4.0; использовать white file 4 898 rows; DOI https://doi.org/10.24432/C56S3T)
- UCI Statlog German Credit: https://archive.ics.uci.edu/dataset/144/statlog-german-credit-data (CC BY 4.0; use original categorical german.data; DOI https://doi.org/10.24432/C5NC77)
- UCI Adult: https://archive.ics.uci.edu/dataset/2/adult (CC BY 4.0; official adult.data/adult.test split; DOI https://doi.org/10.24432/C5XW20)
- mlcourse.ai LICENSE.md: https://github.com/Yorko/mlcourse.ai/blob/main/LICENSE.md (CC BY-NC-SA 4.0; assignments are optional reading only)
- UCI Bank Marketing: https://www.archive.ics.uci.edu/dataset/222/bankmarketing (CC BY 4.0; choose exact bank-additional-full.csv; DOI https://doi.org/10.24432/C5K306)
- UCI Human Activity Recognition: https://archive.ics.uci.edu/dataset/240/human+activity+recognition+using+smartphones (CC BY 4.0)

### Результат проверки источников на 2026-12-17

Проверены открытием страниц: ISLP и Python resources; Yandex linear models, decision trees, ensembles, gradient boosting, metrics, cross-validation и hyperparameter tuning; scikit-learn Getting Started, Model Selection, Common Pitfalls, Metrics, Calibration, Preprocessing, Imputation, Feature Selection, Permutation Importance, Pipeline/ColumnTransformer, TimeSeriesSplit, Trees, Clustering, PCA, Nearest Neighbors, Naive Bayes и DummyRegressor; CatBoost Quickstart, Categorical Features и Overfitting Detector; mlcourse.ai Assignments 3/4/5/7/10; UCI Adult, Wine Quality, Statlog German Credit, Bank Marketing и HAR. В GitHub-репозитории ISLP_labs подтверждены ноутбуки Ch02, Ch03, Ch04, Ch05, Ch06, Ch08 и Ch12. Проверены лицензии: ISLP_labs — BSD 2-Clause; mlcourse.ai LICENSE.md — CC BY-NC-SA 4.0. UCI Adult и Wine Quality страницы подтверждают CC BY 4.0, размеры наборов и официальные файлы.

Ограничения проверки:

- В плане перечислено 49 уникальных URL. Основные страницы документации и UCI dataset records открыты; четыре DOI сверены с DOI-полями соответствующих UCI-записей. GitHub LICENSE.md и внутренний Stage 1 guide проверены через GitHub API; ZIP-архивы в чистом окружении ещё не скачивались.
- Это проверка доступности страниц в текущем инструменте, не гарантия доступа из сети ученика и не проверка интерактивной отправки. Прямой URL UCI Bank Marketing с plus в slug не открылся в проверяющем инструменте; ссылка заменена на открывающуюся страницу UCI с www и дополнена DOI/точным именем файла.
- IMDA PDF из предыдущей версии удалён: автоматическая проверка упиралась в anti-bot страницу, а документ не является учебным источником Stage 2.
- Kaggle notebooks и Google Forms не нужны для обязательного прохождения.
- mlcourse.ai распространяется по CC BY-NC-SA 4.0: лицензия требует атрибуции, запрещает коммерческое использование и распространяет ShareAlike на адаптации. В Stage 2 эти материалы оставлены только как необязательное внешнее чтение; обязательные задачи и acceptance criteria пишутся самостоятельно, данные берутся из UCI. Важно: Stage 1 уже ссылается на оригинальное mlcourse.ai Adult assignment и содержит задания по нему. Если платформа будет коммерческой/монетизируемой, отдельно проверить права на уже существующий Stage 1 контент; получить разрешение правообладателя или заменить/переработать материалы до коммерческого запуска. Официальный сайт ISLP указывает copyright / all rights reserved для книги: ссылаться на книгу и писать собственные объяснения, не переносить главы в курс. Отдельный репозиторий ISLP_labs имеет BSD 2-Clause; перед повторным использованием конкретного ноутбука сохранять его лицензионные notices и атрибуцию.
- Assignment 5 содержит пример imputation на всей таблице до split — этот порядок не переносить. Основная credit-scoring лабораторная переведена на UCI Statlog German Credit с CC BY 4.0; mlcourse.ai assignment остаётся чтением.
- Assignment 7 явно объединяет X_train и X_test для clustering. Это transductive вариант; основной курс сохраняет готовый subject-level split UCI HAR и обучает scaler/PCA/KMeans только на train.
- Assignment 10 завязан на Kaggle competition и XGBoost — оставить дополнительным чтением, не делать обязательной задачей и не подменять им CatBoost-практику. Ни одно упражнение mlcourse.ai не является обязательным для завершения Stage 2.
- Ранее предложенный адрес Assignment 7 с названием assignment07_pca_clustering.html неверен. Подтверждённый адрес — assignment07_unsupervised_learning.html.
- Страницы UCI Wine Quality, Statlog German Credit, Bank Marketing и HAR указывают CC BY 4.0; при публикации датасетных ссылок добавить citation/attribution. UCI Bank Marketing: верхняя сводка страницы описывает старый bank-full (45 211 строк, 16 features), а Additional Information отдельно описывает bank-additional-full.csv (41 188 строк, 20 inputs); проект использует именно второй файл. Переменные сверять с bank-additional-names.txt, не с таблицей старой версии. Архивы в нашем окружении ещё не скачивались и не распаковывались.
- Скачивание/распаковка UCI архивов и выполнение всех ноутбуков на чистом окружении ещё не проведены. Перед публикацией зафиксировать Python/sklearn/CatBoost versions, проверить загрузку данных и запустить адаптированные упражнения. На дату проверки scikit-learn stable docs показывали версию 1.10.0; не фиксировать её автоматически без теста совместимости проекта.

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

Этот раздел — ориентир по содержанию следующего этапа, а не формальная квалификационная матрица и не гарантия достижения middle-уровня.

## 8. Что ещё не готово к публикации

- [x] Пересчитаны часы: 100 ч; после добавления math-readiness и трёх review lessons — 42 урока.
- [x] Для трёх review-блоков определены место, результат и связь с существующим форматом lessons/tasks/rubric.
- [x] Credit Scoring переведён на UCI Statlog German Credit; указаны cost matrix и fairness caveat.
- [x] Для Bank Marketing зафиксированы prediction time, исключение duration/campaign, временной split и корректная метрика при дисбалансе.
- [x] Для UCI HAR зафиксированы subject-level split и запрет объединять train/test в основном протоколе.
- [ ] Сверить каждый адаптированный ноутбук на чистом окружении и актуальных версиях библиотек.
- [ ] Скачать/распаковать UCI Wine, German Credit, Adult, Bank Marketing и HAR; зафиксировать точные filenames/columns/checksums.
- [ ] Подготовить course JSON ml-classical-*, guide и тесты; пока это не опубликованный manifest.
- [ ] Если требуется mentor approve/rework workflow, отдельно спроектировать и реализовать его в приложении; текущая rubric/checkbox модель не является системой рецензирования.
- [x] Базовый backend track metadata validation, prerequisite checks на enrollment и фильтрация locked content реализованы в PR #34.
- [ ] Проверить gate на точном готовом Stage 2 manifest и убедиться, что обязательные review lessons учитываются, а интервальное повторение не блокирует переход.
- [ ] Реализовать визуальный Stage Track selector и accordion поведения; текущий WorkspaceSidebar ещё показывает обычный course switcher и module groups.
- [ ] Не публиковать Stage 2 и не менять content.lock до проверки точной ревизии и одобрения владельца.

**Текущий статус:** curriculum согласован для разработки; Stage 2 не опубликован. Stage 1, его IDs и прогресс этим документом не меняются.
