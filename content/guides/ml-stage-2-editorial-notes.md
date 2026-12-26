# Дополнение P1 — теория

Убраны самостоятельные теоретические объяснения из 27 уроков с внешними упражнениями, лабораторными и примерами; оставлены цели, маршрут и указатели на оригинальные разделы. Все 38 задач чтения имеют структурированные источники и объём. Сохранены инструкции настройки среды, условия самостоятельных проектов и ревью существующей работы. Это редакторская структурная правка, не подтверждение независимой сверки всех первоисточников и решений.

# Этап 2 — P1, редакторский журнал v4

Дата: 26.12.2026. Статус: черновик, reviewed:false. Не независимое одобрение.

42 урока, 6000 минут, 40 практик: 17 упражнений, 5 лабораторных, 6 примеров, 12 задач самостоятельных проектов; 3 ревью. Этап 1: blob идентичен опубликованной ревизии.

Новые ID для существенно изменённых заданий; старые ID сохранены для неизменённых проектов. Примеры и лабораторные не выдаются за упражнения. Проекты Wine, German, Adult, HAR, Bank — самостоятельная работа, не упражнения UCI.

Проверка 26.12: публичная страница Google Gradient descent exercise содержит три задачи и раскрываемые решения; страницы INRIA M7.01/M7.02 доступны. Полная независимая сверка всех условий, решений, запуск внешних ноутбуков и оценка реального времени остаются открытыми. Метаданные provenance не являются доказательством выполнения или проверки источника.

| Урок | Старые ID того же типа | Новый ID | Тип | Источник и объём |
|---|---|---|---|---|
| 0.1. Рабочее окружение ML | ml-classical-0-1-apply | ml-classical-0-1-apply-v4 | author_example | [scikit-learn 1.6 — Getting Started](https://scikit-learn.org/1.6/getting_started.html) — Fitting and predicting: estimator basics |
| 0.2. Проверка математической готовности | ml-classical-0-2-diagnostic | ml-classical-0-2-diagnostic-v4 | author_lab | [ISLP — Chapter 2 Lab](https://islp.readthedocs.io/en/latest/labs/Ch02-statlearn-lab.html) — Introduction to Numerical Python |
| 1.1. Что именно мы предсказываем | ml-classical-1-1-apply | ml-classical-1-1-apply-v4 | exercise | [Google ML — Test Your Understanding](https://developers.google.com/machine-learning/intro-to-ml/understanding) — Predictive power; Supervised and unsupervised learning |
| 1.2. Baseline и момент предсказания | ml-classical-1-2-apply | ml-classical-1-2-apply-v4 | exercise | [INRIA — Quiz M7.01](https://inria.github.io/scikit-learn-mooc/evaluation/evaluation_quiz_m7_01.html) — Вопросы 2–3 (Dummy estimators) |
| 1.3. Разбиение, первый Pipeline и обобщение | ml-classical-1-3-apply-v2 | ml-classical-1-3-apply-v4 | exercise | [INRIA — Exercise M2.01](https://inria.github.io/scikit-learn-mooc/python_scripts/cross_validation_ex_01.html) — Всё упражнение |
| 2.1. Линейная регрессия и OLS | ml-classical-2-1-apply-v2 | ml-classical-2-1-apply-v4 | exercise | [INRIA — Exercise M4.01](https://inria.github.io/scikit-learn-mooc/python_scripts/linear_models_ex_01.html) — Prerequisites; Main exercise |
| 2.2. Градиентный спуск и сходимость | ml-classical-2-2-apply | ml-classical-2-2-apply-v4 | exercise | [Google ML — Gradient descent exercise](https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent-exercise) — Tasks 1–3 |
| 2.3. Ошибки регрессии и диагностика | ml-classical-2-3-apply | ml-classical-2-3-apply-v4 | author_lab | [ISLP — Chapter 3 Lab — Linear Regression](https://islp.readthedocs.io/en/latest/labs/Ch03-linreg-lab.html) — Simple Linear Regression: от подготовки Boston до графика fitted values / residuals включительно |
| 2.4. Регуляризация | ml-classical-2-4-apply | ml-classical-2-4-apply-v4 | author_lab | [ISLP — Chapter 6 Lab — Linear Models and Regularization Methods](https://islp.readthedocs.io/en/latest/labs/Ch06-varselect-lab.html) — Подготовка Hitters (данные и матрица X/Y); Ridge Regression and the Lasso, включая The Lasso; без PCR/PLS и subset selection |
| 2.5. Практикум: Wine Quality | ml-classical-2-5-apply | ml-classical-2-5-apply | project | [Самостоятельный практикум — Wine Quality](https://archive.ics.uci.edu/dataset/186/wine%2Bquality) — 2.5. Практикум: Wine Quality |
| 3.1. Logistic Regression | ml-classical-3-1-apply-v2 | ml-classical-3-1-apply-v4 | exercise | [Google ML — Calculating a probability](https://developers.google.com/machine-learning/crash-course/logistic-regression/sigmoid-function) — Exercise: Check your understanding (оба вопроса) |
| 3.2. Граница решения и порог | ml-classical-3-2-apply-v2 | ml-classical-3-2-apply-v4 | exercise | [Google ML — Thresholds and the confusion matrix](https://developers.google.com/machine-learning/crash-course/classification/thresholding) — Thresholding interactive; Check your understanding |
| 3.3. KNN, Naive Bayes и сложность классификатора | ml-classical-3-3-apply-v2 | ml-classical-3-3-apply-v4 | exercise | [INRIA — Exercise M4.04](https://inria.github.io/scikit-learn-mooc/python_scripts/linear_models_ex_04.html) — Influence of the parameter C on the decision boundary; Impact of the regularization on the weights (без non-linear feature engineering) |
| 3.4. Подготовка разных типов признаков | ml-classical-6-1-apply-v2 | ml-classical-6-1-apply-v4 | author_example | [scikit-learn 1.6 — Column Transformer with Mixed Types](https://scikit-learn.org/1.6/auto_examples/compose/plot_column_transformer_mixed_types.html) — От загрузки данных до окончания Use ColumnTransformer by selecting column by names |
| 3.5. Практикум: German Credit | ml-classical-3-4-apply, ml-classical-3-4-imbalance-v3 | ml-classical-3-4-apply | project | [Самостоятельный практикум — German Credit](https://archive.ics.uci.edu/dataset/144/statlog-german-credit-data) — 3.5. Практикум: German Credit |
| 3.5. Практикум: German Credit | ml-classical-3-4-apply, ml-classical-3-4-imbalance-v3 | ml-classical-3-4-imbalance-v3 | project | [Самостоятельный практикум — German Credit](https://archive.ics.uci.edu/dataset/144/statlog-german-credit-data) — 3.5. Практикум: German Credit |
| 4.1. Метрики регрессии | ml-classical-4-1-apply-v2 | ml-classical-4-1-apply-v4 | exercise | [INRIA — Exercise M7.03](https://inria.github.io/scikit-learn-mooc/python_scripts/metrics_ex_02.html) — Всё упражнение |
| 4.2. Метрики бинарной и многоклассовой классификации | ml-classical-4-2-apply-v2 | ml-classical-4-2-apply-v4 | author_example | [scikit-learn 1.6 — Recognizing hand-written digits](https://scikit-learn.org/1.6/auto_examples/classification/plot_digits_classification.html) — Полный пример: от загрузки digits до confusion matrix |
| 4.3. ROC-AUC, PR-AUC и threshold | ml-classical-4-3-apply-v2 | ml-classical-4-3-apply-v4 | exercise | [Google ML — ROC and AUC](https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc) — ROC curve interactive; Check your understanding |
| 4.4. Cross-validation | ml-classical-4-4-apply | ml-classical-4-4-apply-v4 | exercise | [INRIA — Quiz M7.02](https://inria.github.io/scikit-learn-mooc/evaluation/evaluation_quiz_m7_02.html) — Вопрос о данных десяти больниц и выборе CV |
| 4.5. Leakage, неопределённость и калибровка | ml-classical-4-5-apply-v2 | ml-classical-4-5-apply-v4 | author_example | [scikit-learn 1.6 — Common pitfalls](https://scikit-learn.org/1.6/common_pitfalls.html) — Inconsistent preprocessing; Data leakage |
| 4.6. Ревью 1 — постановка задачи и оценка | ml-classical-4-6-review | ml-classical-4-6-review | assessment | Ревью существующей работы |
| 5.1. Как дерево выбирает разбиение | ml-classical-5-1-apply-v2 | ml-classical-5-1-apply-v4 | exercise | [INRIA — Exercise M5.01](https://inria.github.io/scikit-learn-mooc/python_scripts/trees_ex_01.html) — Всё упражнение |
| 5.2. Ограничение сложности дерева | ml-classical-5-2-apply-v2 | ml-classical-5-2-apply-v4 | exercise | [INRIA — Exercise M5.02](https://inria.github.io/scikit-learn-mooc/python_scripts/trees_ex_02.html) — Всё упражнение |
| 5.3. Bagging и Random Forest | ml-classical-5-3-apply-v2 | ml-classical-5-3-apply-v4 | exercise | [INRIA — Exercise M6.02](https://inria.github.io/scikit-learn-mooc/python_scripts/ensemble_ex_02.html) — Всё упражнение |
| 5.4. Практикум: Adult как ML-задача | ml-classical-5-4-apply | ml-classical-5-4-apply | project | [Самостоятельный практикум — Adult](https://archive.ics.uci.edu/dataset/2/adult) — 5.4. Практикум: Adult как ML-задача |
| 6.1. Pipeline и ColumnTransformer | ml-classical-6-2-apply | ml-classical-6-2-apply | project | [Самостоятельный практикум — Adult](https://archive.ics.uci.edu/dataset/2/adult) — 6.1. Pipeline и ColumnTransformer |
| 6.2. Feature Engineering и Selection | ml-classical-6-3-apply-v2 | ml-classical-6-3-apply-v4 | exercise | [INRIA — Exercise M4.02](https://inria.github.io/scikit-learn-mooc/python_scripts/linear_models_ex_02.html) — От загрузки до сравнения MAE с PolynomialFeatures включительно (без Nystroem) |
| 6.3. Tuning и Error Analysis | ml-classical-6-4-apply-v2 | ml-classical-6-4-apply-v4 | exercise | [INRIA — Exercise M3.02](https://inria.github.io/scikit-learn-mooc/python_scripts/parameter_tuning_ex_03.html) — Всё упражнение |
| 7.1. Интуиция Gradient Boosting | ml-classical-7-1-apply-v2 | ml-classical-7-1-apply-v4 | exercise | [INRIA — Exercise M6.03](https://inria.github.io/scikit-learn-mooc/python_scripts/ensemble_ex_03.html) — Всё упражнение |
| 7.2. CatBoost на табличных данных | ml-classical-7-2-apply | ml-classical-7-2-apply-v4 | author_example | [CatBoost — Python Tutorial](https://github.com/catboost/tutorials/blob/master/python_tutorial.ipynb) — 1. Data Preparation; 2. CatBoost Basics |
| 7.3. Validation и overfitting detector | ml-classical-7-3-apply | ml-classical-7-3-apply-v4 | author_example | [CatBoost — Python Tutorial](https://github.com/catboost/tutorials/blob/master/python_tutorial.ipynb) — 3.1 Using the best model; 3.2 Early Stopping |
| 7.4. Сравнение моделей | ml-classical-7-4-apply | ml-classical-7-4-apply-v4 | project | [Самостоятельный практикум — Adult](https://archive.ics.uci.edu/dataset/2/adult) — 7.4. Сравнение моделей |
| 7.5. Ревью 2 — модели и pipeline | ml-classical-7-5-review | ml-classical-7-5-review | assessment | Ревью существующей работы |
| 8.1. K-Means и качество кластеризации | ml-classical-8-1-apply-v2 | ml-classical-8-1-apply-v4 | author_lab | [ISLP — Chapter 12 Lab — Unsupervised Learning](https://islp.readthedocs.io/en/latest/labs/Ch12-unsup-lab.html) — K-Means Clustering |
| 8.2. PCA | ml-classical-8-2-apply-v2 | ml-classical-8-2-apply-v4 | author_lab | [ISLP — Chapter 12 Lab — Unsupervised Learning](https://islp.readthedocs.io/en/latest/labs/Ch12-unsup-lab.html) — Principal Components Analysis (USArrests) |
| 8.3. Практикум: Human Activity Recognition | ml-classical-8-3-apply | ml-classical-8-3-apply | project | [Самостоятельный практикум — Human Activity Recognition](https://archive.ics.uci.edu/dataset/240/human%2Bactivity%2Brecognition%2Busing%2Bsmartphones) — 8.3. Практикум: Human Activity Recognition |
| 9.1. Постановка задачи и аудит данных | ml-classical-9-1-apply | ml-classical-9-1-apply | project | [Самостоятельный практикум — Bank Marketing](https://archive.ics.uci.edu/dataset/222/bank%2Bmarketing) — 9.1. Постановка задачи и аудит данных |
| 9.2. Baseline и корректная валидация | ml-classical-9-2-apply | ml-classical-9-2-apply | project | [Самостоятельный практикум — Bank Marketing](https://archive.ics.uci.edu/dataset/222/bank%2Bmarketing) — 9.2. Baseline и корректная валидация |
| 9.3. Модели и эксперименты | ml-classical-9-3-apply | ml-classical-9-3-apply | project | [Самостоятельный практикум — Bank Marketing](https://archive.ics.uci.edu/dataset/222/bank%2Bmarketing) — 9.3. Модели и эксперименты |
| 9.4. Финальная оценка и анализ ошибок | ml-classical-9-4-apply | ml-classical-9-4-apply | project | [Самостоятельный практикум — Bank Marketing](https://archive.ics.uci.edu/dataset/222/bank%2Bmarketing) — 9.4. Финальная оценка и анализ ошибок |
| 9.5. Воспроизводимый репозиторий | ml-classical-9-5-apply | ml-classical-9-5-apply | project | [Самостоятельный практикум — Bank Marketing](https://archive.ics.uci.edu/dataset/222/bank%2Bmarketing) — 9.5. Воспроизводимый репозиторий |
| 9.6. Финальное ревью проекта | ml-classical-9-6-review | ml-classical-9-6-review | assessment | Ревью существующей работы |

---

# Этап 2 — редакторское ревью v3

Дата: 21.12.2026. Повторное ревью опубликованного v2: исходные авторские задания и бюджет сохранены. `reviewed:false` — не независимое человеческое одобрение.

## Что обнаружено на повторной сквозной вычитке

| Блок | Решение |
|---|---|
| 0. Среда и математика | Сохранить короткий запуск и факультативную диагностику; не добавлять математический курс. |
| 1. Постановка | Определить метрики baseline и fit/predict, scaling и кривые до M2.01; CV остаётся до проектов. |
| 2. Регрессия | Сохранить OLS, NumPy, диагностику, регуляризацию и Wine: достаточно для основания, без расширения алгебры. |
| 3. Классификация | Порог и метрики определены до интерактива; Titanic mixed-type пример перенесён перед German, а не после Adult. Добавлено одно сравнение class_weight в существующем ноутбуке. |
| 4. Валидация | Multiclass digits использует уже имеющийся classification_report; AP/ROC, CV, leakage и review сохраняются. |
| 5. Деревья | Adult теперь имеет предшествующий практикум с mixed types; если official test ранее просмотрен в EDA, он не является независимой оценкой. |
| 6. Признаки | Pipeline на Adult, M4.02, M3.02 остаются после базового preprocessing; ограничение параллелизма допустимо без сокращения метода. |
| 7. Бустинг | CatBoost и ранняя остановка достаточны как один представитель boosting; не добавлять XGBoost/LightGBM для количества. |
| 8. Unsupervised | Явно отделён выбор k на train-subjects от тестовой оценки; фиксированное k=6 — учебное предположение, не discovery. PCA и KMeans достаточно. |
| 9. Проект | Lift сравнивается при одинаковой ёмкости; временной proxy не доказывает drift. Один test после заморозки. Не добавлять production. |

## Источники и проверка

В v2 проверены оригинальные условия и доступность (исторический журнал далее). В этом проходе дополнительно прочитаны публичные страницы INRIA M2.01, M3.02, M4.04, M6.03, M7.02, sklearn 1.6 mixed-types пример и LogisticRegression (секция class_weight: balanced вычисляется из частот обучающих меток), Google thresholding/metrics и ISLP Ch12; source URLs сохранены, новый URL ведёт к оригинальной документации sklearn. Критерий добавления — практическая работа с weighting, а не новая игрушечная задача: в существующем German notebook одна новая настройка и сравнение по тому же validation. Внешние notebooks полностью повторно не запускались; автоматические проверки приложения и загрузчика не доказывают выполнение всех заданий. Не копируются авторские тексты/решения.

## Контракт и бюджет

42 урока, 10 модулей, 6000 мин всего (5940 обязательных +60 факультативных). Перераспределены 30 мин от guided Titanic (150 вместо 180) к German (210 вместо 180); 80 обязательных задач (было 79) и одна факультативная; 3 review, 5 rubric. 17 исходных заданий из публичных материалов и одна практика common pitfalls сохранены. Все lesson IDs и существующие task IDs сохранены, включая перемещённый `ml-classical-6-1`; изменились только display-номера 3.4→3.5, 6.1→3.4, 6.2→6.1, 6.3→6.2, 6.4→6.3. Новая практика имеет отдельный ID `ml-classical-3-4-imbalance-v3`; предыдущие результаты не переносятся и не требуются повторно. Clarification сохранила объём ранее принятых задач; HAR допускает прежний fixed protocol. Guide генерируется из manifest; Stage 1, rubric, раннее ручное зачисление и остальное приложение не меняются. CI проверяет порядок и точный pin; статус смотреть в PR/actions.

---

## Исторический аудит v2 (до изменений выше)

# Этап 2 v2 — комплексное редакторское ревью

Дата: 21.12.2026. Согласовано с владельцем в диалоге: приоритет оригинальных упражнений, более ранняя валидация, multiclass, самостоятельность, лимит 100 часов. Не расширяем ядро SVM/DBSCAN/production. `reviewed:false`: это редакторское self-review, не независимое человеческое одобрение.

## Проход 1 — сравнение программ и бюджет

[INRIA MOOC](https://inria.github.io/scikit-learn-mooc/toc.html) даёт ранний predictive pipeline, CV, tuning, linear/tree/ensembles, оценку. [ISLP Python](https://www.statlearning.com/resources-python) даёт теорию регрессии, классификации, resampling, regularization, trees и unsupervised. [Google MLCC exercises](https://developers.google.com/machine-learning/crash-course/exercises) — короткие проверки вероятностей и метрик. В нашем ядре добавлены multiclass и явный bias–variance, Pipeline/CV до проектов. Не добавлены отдельные большие курсы, DL/serving, kernel methods, сложная статистика. Четыре независимых мини-лабы и Bank сохранены; 79 обязательных и 1 факультативное задание, 42 урока, 10 модулей. Оценка времени плановая, не измерение фактических затрат ученика.

| Модуль | Минуты |
|---|---:|
| Среда и математика | 120 |
| Постановка ML-задачи | 420 |
| Регрессия | 660 |
| Классификация | 540 |
| Оценка и валидация | 660 |
| Деревья и Random Forest | 540 |
| Признаки и Pipeline | 660 |
| Gradient Boosting и CatBoost | 600 |
| Unsupervised Learning | 360 |
| Итоговый проект | 1440 |
| Всего | 6000 |

## Проход 2 — точный источник и границы

Прочитаны условия выбранных оригинальных задач в публичном HTML; сверены M2.01 и M6.03 с исходниками INRIA на ревизии 3335e1195dc0f3782d4e084ae3de2fd4b627f716. Репозиторий INRIA CC BY 4.0, Google страницы CC BY 4.0 (код Apache 2.0), scikit-learn примеры BSD, ISLP — ссылки на авторские lab, не перепубликация. Не копируются тексты или решения. MOOC использует отдельное окружение (его requirements scikit-learn 1.8, не наши 1.6.1). Полный Adult Census в M1.02/M1.03/M1.04/M1.05/M3.01/M7.01 исключён из новой обязательной практики ради резерва official Adult test; избежали повторной EDA. M4.04 и M4.02 ограничены секциями до Nystroem. M2.01 вводит SVC только как готовый estimator, без обязательной теории ядер. Источники ISLP и sklearn — готовые labs/examples, не задачи с автопроверкой.

| Урок | Источник | Объём | Зачем |
|---|---|---|---|
| 1-3 | [INRIA — Exercise M2.01](https://inria.github.io/scikit-learn-mooc/python_scripts/cross_validation_ex_01.html) | Всё упражнение: blood transfusion, scaler + SVC, ShuffleSplit, validation/learning curves. | Перенос Pipeline, CV и bias–variance до всех прикладных лабораторных; SVC используется как готовый estimator без изучения ядер. |
| 2-1 | [INRIA — Exercise M4.01](https://inria.github.io/scikit-learn-mooc/python_scripts/linear_models_ex_01.html) | Полное упражнение на penguins regression; затем короткий перенос на синтетический split 1.2. | Готовая задача на веса и функцию ошибки вместо пошаговых assert; сохранить общий notebook для остаточной диагностики. |
| 3-1 | [Google ML Crash Course — Calculating a probability](https://developers.google.com/machine-learning/crash-course/logistic-regression/sigmoid-function) | Exercise: Check your understanding, оба вопроса про log-odds и вероятность. | Оригинальная короткая проверка формулы вместо самодельной арифметики; собственный notebook необходим для дальнейших порогов. |
| 3-2 | [Google ML Crash Course — Thresholds and the confusion matrix](https://developers.google.com/machine-learning/crash-course/classification/thresholding) | Интерактив Thresholding; затем выбор порога на уже рассчитанных validation predictions. | Готовая интерактивная практика и перенос на сохранённые scores. |
| 3-3 | [INRIA — Exercise M4.04](https://inria.github.io/scikit-learn-mooc/python_scripts/linear_models_ex_04.html) | Только первые две секции: влияние C на границу и веса; без Nystroem. Связать с KNN/NB через существующий локальный эксперимент. | Усилить понимание регуляризации классификации, не добавлять kernels; оставить KNN/NB компактным. |
| 4-1 | [INRIA — Exercise M7.03](https://inria.github.io/scikit-learn-mooc/python_scripts/metrics_ex_02.html) | Ames housing: KFold, R², MAE, cross_validate с несколькими метриками. | Оригинальная задача на выбор и реализацию scoring; не повторять Wine-расчёты. |
| 4-2 | [scikit-learn 1.6 — Recognizing hand-written digits](https://scikit-learn.org/1.6/auto_examples/classification/plot_digits_classification.html) | Оригинальный пример Classification до reconstruction from confusion matrix; встроенный digits. | Добавить многоклассовую классификацию без нового датасета-загрузки и повторного расчёта German. |
| 4-3 | [Google ML Crash Course — ROC and AUC](https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc) | Интерактив ROC curve и Check your understanding ROC/AUC. | Оригинальное упражнение на ROC, AP закрепляется на уже сохранённых German scores. |
| 5-1 | [INRIA — Exercise M5.01](https://inria.github.io/scikit-learn-mooc/python_scripts/trees_ex_01.html) | Penguins: multiclass tree, decision boundary, plot_tree, accuracy. | Авторское упражнение вместо игрушечного дерева; формула Gini остаётся теорией. |
| 5-2 | [INRIA — Exercise M5.02](https://inria.github.io/scikit-learn-mooc/python_scripts/trees_ex_02.html) | Полное сравнение экстраполяции линейной и древовидной регрессии; плюс глубина на сохранённом synthetic split. | Покрыть деревья регрессии и ограничения, вместо большого перебора гиперпараметров. |
| 5-3 | [INRIA — Exercise M6.02](https://inria.github.io/scikit-learn-mooc/python_scripts/ensemble_ex_02.html) | Penguins regression: лес из трёх деревьев, MAE, визуализация отдельных деревьев и среднего. | Оригинальная демонстрация усреднения; сравнение RF классификации останется в Adult. |
| 6-1 | [scikit-learn 1.6 — Column Transformer with Mixed Types](https://scikit-learn.org/1.6/auto_examples/compose/plot_column_transformer_mixed_types.html) | Оригинальный Titanic notebook: Load data и Use ColumnTransformer by selecting column by names, без повторного dtype selector и randomized search. | Изучить imputation, scaling, one-hot и feature selection внутри готового pipeline до самостоятельной сборки. |
| 6-3 | [INRIA — Exercise M4.02](https://inria.github.io/scikit-learn-mooc/python_scripts/linear_models_ex_02.html) | Основная часть до Nystroem: полиномиальные и interaction features, MAE по CV. | Оригинальная практика создания признаков; отбор в 6.1, point-in-time уже Stage 1. Без kernel approximation. |
| 6-4 | [INRIA — Exercise M3.02](https://inria.github.io/scikit-learn-mooc/python_scripts/parameter_tuning_ex_03.html) | Оригинальное упражнение с StandardScaler, KNeighborsRegressor и RandomizedSearchCV; затем короткий error analysis на Adult. | Параметры выбираются в готовом задании; не повторять кривые 1.3 и лишний grid на Adult. |
| 7-1 | [INRIA — Exercise M6.03](https://inria.github.io/scikit-learn-mooc/python_scripts/ensemble_ex_03.html) | Полное упражнение: validation curves RF/GB, early stopping, MAE на отложенной части California housing. | Заменить готовое диктование n_estimators анализом оригинальной задачи; связать с CatBoost. |
| 8-1 | [ISLP Chapter 12 Lab — Unsupervised Learning](https://islp.readthedocs.io/en/latest/labs/Ch12-unsup-lab.html) | Только K-Means Clustering: k=2, k=3 и сравнение n_init. | Оригинальная лабораторная на воспроизводимый KMeans, без лишних иерархических методов. |
| 8-2 | [ISLP Chapter 12 Lab — Unsupervised Learning](https://islp.readthedocs.io/en/latest/labs/Ch12-unsup-lab.html) | Principal Components Analysis: USArrests, scaling, loadings/scores, biplot и explained variance; остановиться до matrix completion. | Оригинальная PCA-лабораторная, без дополнительного ML-проекта. |

## Проход 3 — проверка каждого урока

| Урок | Решение |
|---|---|
| 0.1. Рабочее окружение ML | Оставлен чистый запуск, нужен для всех лабораторных. |
| 0.2. Проверка математической готовности | Факультатив, без новой обязательной математики. |
| 1.1. Что именно мы предсказываем | Формулировка задачи необходима до модели; оставлена короткая практика. |
| 1.2. Baseline и момент предсказания | Общий baseline и фиксированные индексы для 2–3; не дублировать Adult. |
| 1.3. Разбиение, первый Pipeline и обобщение | Перенос Pipeline, CV и bias–variance до всех прикладных лабораторных; SVC используется как готовый estimator без изучения ядер. |
| 2.1. Линейная регрессия и OLS | Готовая задача на веса и функцию ошибки вместо пошаговых assert; сохранить общий notebook для остаточной диагностики. |
| 2.2. Оптимизация на NumPy | Ручной GD — перенос в DL; сокращено на 60 минут, без лишних отчётов. |
| 2.3. Ошибки регрессии и диагностика | Остатки на сохранённом OLS, не новая модель. |
| 2.4. Регуляризация | Ridge/Lasso на одном split, не дублировать классификацию. |
| 2.5. Практикум: Wine Quality | Wine независимый перенос, удержаны группы дубликатов. |
| 3.1. Logistic Regression | Оригинальная короткая проверка формулы вместо самодельной арифметики; собственный notebook необходим для дальнейших порогов. |
| 3.2. Граница решения и порог | Готовая интерактивная практика и перенос на сохранённые scores. |
| 3.3. KNN, Naive Bayes и сложность классификатора | Усилить понимание регуляризации классификации, не добавлять kernels; оставить KNN/NB компактным. |
| 3.4. Практикум: German Credit | German Credit: стоимость FN/FP, отдельный аудит и закрытый test. |
| 4.1. Метрики регрессии | Оригинальная задача на выбор и реализацию scoring; не повторять Wine-расчёты. |
| 4.2. Метрики бинарной и многоклассовой классификации | Добавить многоклассовую классификацию без нового датасета-загрузки и повторного расчёта German. |
| 4.3. ROC-AUC, PR-AUC и threshold | Оригинальное упражнение на ROC, AP закрепляется на уже сохранённых German scores. |
| 4.4. Cross-validation | После раннего CV акцент на зависимых группах и хронологии. |
| 4.5. Leakage, неопределённость и калибровка | Сокращено до концептуальной калибровки и готовых примеров утечки. |
| 4.6. Ревью 1 — постановка задачи и оценка | Один test Wine/German после заморозки; не дополнительный проект. |
| 5.1. Как дерево выбирает разбиение | Авторское упражнение вместо игрушечного дерева; формула Gini остаётся теорией. |
| 5.2. Ограничение сложности дерева | Покрыть деревья регрессии и ограничения, вместо большого перебора гиперпараметров. |
| 5.3. Bagging и Random Forest | Оригинальная демонстрация усреднения; сравнение RF классификации останется в Adult. |
| 5.4. Практикум: Adult как ML-задача | Adult independent transfer, сохранить официальный test, убрать заданную глубину. |
| 6.1. Подготовка разных типов признаков | Изучить imputation, scaling, one-hot и feature selection внутри готового pipeline до самостоятельной сборки. |
| 6.2. Pipeline и ColumnTransformer | Сборка своего pipeline после готового Titanic примера; нужен LR для 7.4. |
| 6.3. Feature Engineering и Selection | Оригинальная практика создания признаков; отбор в 6.1, point-in-time уже Stage 1. Без kernel approximation. |
| 6.4. Tuning и Error Analysis | Параметры выбираются в готовом задании; не повторять кривые 1.3 и лишний grid на Adult. |
| 7.1. Интуиция Gradient Boosting | Заменить готовое диктование n_estimators анализом оригинальной задачи; связать с CatBoost. |
| 7.2. CatBoost на табличных данных | CatBoost Quickstart + перенос, параметры выбирает ученик; seed и лимит CPU. |
| 7.3. Validation и overfitting detector | Early stopping на validation, ученик выбирает параметры. |
| 7.4. Сравнение моделей | Сопоставимое сравнение моделей, самостоятельный выбор champion. |
| 7.5. Ревью 2 — модели и pipeline | Однократный Adult test, проверка существующего артефакта. |
| 8.1. K-Means и качество кластеризации | Оригинальная лабораторная на воспроизводимый KMeans, без лишних иерархических методов. |
| 8.2. PCA | Оригинальная PCA-лабораторная, без дополнительного ML-проекта. |
| 8.3. Практикум: Human Activity Recognition | HAR: независимость участников и labels post-hoc. |
| 9.1. Постановка задачи и аудит данных | Pre-call contract, исключены post-call и недоказанно доступные признаки. |
| 9.2. Baseline и корректная валидация | Сохранён временной proxy split, baseline, проверка двух классов. |
| 9.3. Модели и эксперименты | Три семейства и baseline сохранены, самостоятельные признаки и tuning. |
| 9.4. Финальная оценка и анализ ошибок | Заморозка порога, один final test и ограниченная условная стоимость. |
| 9.5. Воспроизводимый репозиторий | Воспроизводимый запуск без deployment. |
| 9.6. Финальное ревью проекта | Оценка существующего проекта по неизменным пяти критериям. |

Все lesson IDs, course ID, assessment IDs и rubric IDs сохранены. Для существенно изменённых заданий новые ID, старые записи не переносятся автоматически. Изменения формулировок без изменения результата сохраняют старый ID. Retired IDs: `ml-classical-1-3-read`, `ml-classical-1-3-apply`, `ml-classical-2-1-apply`, `ml-classical-3-1-apply`, `ml-classical-3-2-apply`, `ml-classical-3-3-apply`, `ml-classical-4-1-apply`, `ml-classical-4-2-read`, `ml-classical-4-2-apply`, `ml-classical-4-3-apply`, `ml-classical-4-5-apply`, `ml-classical-5-1-apply`, `ml-classical-5-2-apply`, `ml-classical-5-3-apply`, `ml-classical-6-1-apply`, `ml-classical-6-3-apply`, `ml-classical-6-4-apply`, `ml-classical-7-1-apply`, `ml-classical-8-1-apply`, `ml-classical-8-2-apply`. Сохранены 42 урока, 6000 мин, 79 обязательных + 1 факультативное, три assessment, соответствие текста guide/JSON; структурные проверки выполнены при генерации. Stage 1 и его progress не изменяются. В гайде исправлено описание раннего ручного зачисления согласно актуальному тесту приложения; поведение приложения не менялось.

## Ограничения проверки перед публикацией

HTML/условия и лицензии новых источников просмотрены, но интерактивы, загрузки OpenML/California/USArrests и все внешние ноутбуки не запускались end-to-end. Повторно открыты также сохранённые ссылки на документацию, Яндекс и UCI; просмотрены соответствующие разделы. В 1.3 теорию CV заменили на документацию 1.6, чтобы избежать демонстрации на полном Adult перед закрытым Adult test. В закреплённой ревизии INRIA 3335e1195dc0f3782d4e084ae3de2fd4b627f716 подтверждено наличие всех десяти выбранных notebooks и файлов локальных данных. Stable-документация sklearn используется для понятий, при несовпадении API ориентироваться на документацию 1.6 для UCI-практикумов. Проверки приложения и UCI smoke tests должны выполняться на точном content.lock после content PR; не заменяют запуск каждого авторского notebook и проверку доступа из сети ученика. Никакой гарантии качества модели или готовности к Middle по прохождению курса. Предыдущий аудит v1 сохранён в git history.
