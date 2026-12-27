# Этап 2 — редакторская ревизия v7

42 урока, 6000 минут, 40 практик (23 внешних упражнения, 17 проектных задач), 3 ревью. reviewed:false.

Заменены десять course_lab. У изменившихся условий новые ID; проекты не изменены. Ссылки и доступные условия/решения проверены по публичным страницам, Kaggle — также код learntools. Запуск ноутбуков, загрузка ZIP, аккаунт Kaggle и все ранее оставленные внешние источники не проверены повторно в этой ревизии.

Ограничения: 0.2 — диагностика норм и матричной записи, остальных математических навыков касается этап 1; 1.2 — train/validation и MAE, Dummy используется в самостоятельных проектах; 2.2 — SGD вместо полного GD; 3.1 — statsmodels, не sklearn; 3.2 — интерактив, подбор порога в German; 4.4 — stratified CV, временные и групповые разбиения в проектах.

| Урок | ID | Источник | Объём |
|---|---|---|---|
| 0.1. Рабочее окружение ML | ml-classical-0-1-apply-original-v7 | [Kaggle Learn — Build Your First Machine Learning Model](https://www.kaggle.com/code/dansbecker/exercise-build-your-first-machine-learning-model) | Steps 1–4 |
| 0.2. Проверка математической готовности | ml-classical-0-2-diagnostic-original-v7 | [NYU DS-GA 1003 — Pre-Lecture 2: Optimization and linear algebra](https://davidrosenberg.github.io/mlcourse/Archive/2018/ConceptChecks/2-PreLec-Check.pdf) | Optimization Prerequisites for Lasso, 1(a–d); Linear Algebra Prerequisites for Linear Regressions, 1(a) |
| 1.1. Что именно мы предсказываем | ml-classical-1-1-apply-v4 | [Google ML — Test Your Understanding](https://developers.google.com/machine-learning/intro-to-ml/understanding) | Predictive power; Supervised and unsupervised learning |
| 1.2. Baseline и момент предсказания | ml-classical-1-2-apply-original-v7 | [Kaggle Learn — Model Validation](https://www.kaggle.com/code/dansbecker/exercise-model-validation) | Steps 1–4 |
| 1.3. Разбиение, первый Pipeline и обобщение | ml-classical-1-3-apply-v4 | [INRIA — Exercise M2.01](https://inria.github.io/scikit-learn-mooc/python_scripts/cross_validation_ex_01.html) | Всё упражнение |
| 2.1. Линейная регрессия и OLS | ml-classical-2-1-apply-v4 | [INRIA — Exercise M4.01](https://inria.github.io/scikit-learn-mooc/python_scripts/linear_models_ex_01.html) | Prerequisites; Main exercise |
| 2.2. Градиентный спуск и сходимость | ml-classical-2-2-apply-original-v7 | [mlcourse.ai — Assignment #8 (demo): Implementing an online regressor](https://mlcourse.ai/book/topic08/assignment08_implement_sgd_regressor.html) | Полное demo assignment: SGDRegressor и встроенный тест |
| 2.3. Ошибки регрессии и диагностика | ml-classical-2-3-apply-v6-original-v7 | [Politecnico di Torino — Lab 8: Regression with Scikit-Learn](https://dbdmg.polito.it/dbdmg_web/2023/data-science-and-machine-learning-for-engineering-applications/) | Lab 8, упражнения 1.1, 2.1, 3.1–3.4 (до раздела Regression with all input features) |
| 2.4. Регуляризация | ml-classical-2-4-apply-original-v7 | [Machine Learning — Regularization Lab (Morrison Lab)](https://morrison-lab.github.io/lds/chapters/regularization-lab.html) | Exercise 10: Count the zero coefficients of ridge and the lasso on baseball salaries |
| 2.5. Практикум: Wine Quality | ml-classical-2-5-apply | [Самостоятельный практикум — Wine Quality](https://archive.ics.uci.edu/dataset/186/wine%2Bquality) | 2.5. Практикум: Wine Quality |
| 3.1. Logistic Regression | ml-classical-3-1-apply-v6-original-v7 | [Machine Learning — Classification Lab (Morrison Lab)](https://morrison-lab.github.io/lds/chapters/classification-lab.html) | Exercise 12 (Lab: a logistic regression with fewer predictors) |
| 3.2. Граница решения и порог | ml-classical-3-2-apply-v6-original-v7 | [Google MLCC — Thresholds and the confusion matrix](https://developers.google.com/machine-learning/crash-course/classification/thresholding) | Интерактивный график threshold и Check your understanding, вопросы 2–3 |
| 3.3. KNN, Naive Bayes и сложность классификатора | ml-classical-3-3-apply-v6-original-v7 | [Scientific Python Lectures — scikit-learn](https://lectures.scientific-python.org/packages/scikit-learn/index.html) | Model Selection via Validation: вопрос о default hyper-parameters и Exercise 73 |
| 3.4. Подготовка разных типов признаков | ml-classical-6-1-apply-v6 | [Самостоятельный практикум — German Credit](https://archive.ics.uci.edu/dataset/144/statlog-german-credit-data) | 3.4. Подготовка разных типов признаков |
| 3.5. Практикум: German Credit | ml-classical-3-4-apply-v6 | [Самостоятельный практикум — German Credit](https://archive.ics.uci.edu/dataset/144/statlog-german-credit-data) | 3.5. Практикум: German Credit |
| 3.5. Практикум: German Credit | ml-classical-3-4-imbalance-v3 | [Самостоятельный практикум — German Credit](https://archive.ics.uci.edu/dataset/144/statlog-german-credit-data) | 3.5. Практикум: German Credit |
| 4.1. Метрики регрессии | ml-classical-4-1-apply-v4 | [INRIA — Exercise M7.03](https://inria.github.io/scikit-learn-mooc/python_scripts/metrics_ex_02.html) | Всё упражнение |
| 4.2. Метрики бинарной и многоклассовой классификации | ml-classical-4-2-apply-v6 | [Politecnico di Torino — Lab 7: Classification](https://dbdmg.polito.it/dbdmg_web/2023/data-science-and-machine-learning-for-engineering-applications/) | Lab 7, Iris: упражнения 2.1–2.7, до первого Accuracy and F1 Score включительно (раздел SVC) |
| 4.3. ROC-AUC, PR-AUC и threshold | ml-classical-4-3-apply-v4 | [Google ML — ROC and AUC](https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc) | ROC curve interactive; Check your understanding |
| 4.4. Cross-validation | ml-classical-4-4-apply-original-v7 | [INRIA — Exercise M7.02](https://inria.github.io/scikit-learn-mooc/python_scripts/metrics_ex_01.html) | Всё упражнение |
| 4.5. Leakage, неопределённость и калибровка | ml-classical-4-5-apply-v6 | [Самостоятельный практикум — German Credit](https://archive.ics.uci.edu/dataset/144/statlog-german-credit-data) | 4.5. Leakage, неопределённость и калибровка |
| 5.1. Как дерево выбирает разбиение | ml-classical-5-1-apply-v4 | [INRIA — Exercise M5.01](https://inria.github.io/scikit-learn-mooc/python_scripts/trees_ex_01.html) | Всё упражнение |
| 5.2. Ограничение сложности дерева | ml-classical-5-2-apply-v4 | [INRIA — Exercise M5.02](https://inria.github.io/scikit-learn-mooc/python_scripts/trees_ex_02.html) | Всё упражнение |
| 5.3. Bagging и Random Forest | ml-classical-5-3-apply-v4 | [INRIA — Exercise M6.02](https://inria.github.io/scikit-learn-mooc/python_scripts/ensemble_ex_02.html) | Всё упражнение |
| 5.4. Практикум: Adult как ML-задача | ml-classical-5-4-apply | [Самостоятельный практикум — Adult](https://archive.ics.uci.edu/dataset/2/adult) | 5.4. Практикум: Adult как ML-задача |
| 6.1. Pipeline и ColumnTransformer | ml-classical-6-2-apply | [Самостоятельный практикум — Adult](https://archive.ics.uci.edu/dataset/2/adult) | 6.1. Pipeline и ColumnTransformer |
| 6.2. Feature Engineering и Selection | ml-classical-6-3-apply-v4 | [INRIA — Exercise M4.02](https://inria.github.io/scikit-learn-mooc/python_scripts/linear_models_ex_02.html) | От загрузки до сравнения MAE с PolynomialFeatures включительно (без Nystroem) |
| 6.3. Tuning и Error Analysis | ml-classical-6-4-apply-v4 | [INRIA — Exercise M3.02](https://inria.github.io/scikit-learn-mooc/python_scripts/parameter_tuning_ex_03.html) | Всё упражнение |
| 7.1. Интуиция Gradient Boosting | ml-classical-7-1-apply-v4 | [INRIA — Exercise M6.03](https://inria.github.io/scikit-learn-mooc/python_scripts/ensemble_ex_03.html) | Всё упражнение |
| 7.2. CatBoost на табличных данных | ml-classical-7-2-apply | [Самостоятельный практикум — Adult](https://archive.ics.uci.edu/dataset/2/adult) | 7.2. CatBoost на табличных данных |
| 7.3. Validation и overfitting detector | ml-classical-7-3-apply | [Самостоятельный практикум — Adult](https://archive.ics.uci.edu/dataset/2/adult) | 7.3. Validation и overfitting detector |
| 7.4. Сравнение моделей | ml-classical-7-4-apply | [Самостоятельный практикум — Adult](https://archive.ics.uci.edu/dataset/2/adult) | 7.4. Сравнение моделей |
| 8.1. K-Means и качество кластеризации | ml-classical-8-1-apply-v6 | [Politecnico di Torino — Lab 6: Clustering](https://dbdmg.polito.it/dbdmg_web/2023/data-science-and-machine-learning-for-engineering-applications/) | Lab 6, упражнения 1.1 и 2.1–2.4 |
| 8.2. PCA | ml-classical-8-2-apply-v6 | [Самостоятельный практикум — Human Activity Recognition](https://archive.ics.uci.edu/dataset/240/human%2Bactivity%2Brecognition%2Busing%2Bsmartphones) | 8.2. PCA |
| 8.3. Практикум: Human Activity Recognition | ml-classical-8-3-apply | [Самостоятельный практикум — Human Activity Recognition](https://archive.ics.uci.edu/dataset/240/human%2Bactivity%2Brecognition%2Busing%2Bsmartphones) | 8.3. Практикум: Human Activity Recognition |
| 9.1. Постановка задачи и аудит данных | ml-classical-9-1-apply | [Самостоятельный практикум — Bank Marketing](https://archive.ics.uci.edu/dataset/222/bank%2Bmarketing) | 9.1. Постановка задачи и аудит данных |
| 9.2. Baseline и корректная валидация | ml-classical-9-2-apply | [Самостоятельный практикум — Bank Marketing](https://archive.ics.uci.edu/dataset/222/bank%2Bmarketing) | 9.2. Baseline и корректная валидация |
| 9.3. Модели и эксперименты | ml-classical-9-3-apply | [Самостоятельный практикум — Bank Marketing](https://archive.ics.uci.edu/dataset/222/bank%2Bmarketing) | 9.3. Модели и эксперименты |
| 9.4. Финальная оценка и анализ ошибок | ml-classical-9-4-apply | [Самостоятельный практикум — Bank Marketing](https://archive.ics.uci.edu/dataset/222/bank%2Bmarketing) | 9.4. Финальная оценка и анализ ошибок |
| 9.5. Воспроизводимый репозиторий | ml-classical-9-5-apply | [Самостоятельный практикум — Bank Marketing](https://archive.ics.uci.edu/dataset/222/bank%2Bmarketing) | 9.5. Воспроизводимый репозиторий |

## v8 — проверка эквивалентности навыков
42 урока, 6000 минут, 40 практик (23 внешних, 17 проектных), 3 ревью. Проекты, оставшиеся задания, optionality и бюджет не изменены. У новых упражнений новые ID.
Проверка автора (решение, эталон либо тест) — преимущество, а не обязательное условие. Если решения нет, метаданные solution_url отсутствуют; не подставляем ссылку на условие как фиктивное решение.
- 0.1: практическая настройка среды и kernel; не тренировка модели.
- 0.2: HMC, настоящая диагностическая работа по матрицам, производным/градиентам, среднему, дисперсии и вероятности. Публичное решение не проверено.
- 1.2: BASC0005 Part 3.3, пункты 1–3, сравнение DummyClassifier и RandomForestClassifier на фиксированном holdout с данными Global Fishing Watch. Не используем INRIA M1.03: его Adult CSV включает строки сверх оригинального train. Подготовка v24 и загрузка описаны автором; самостоятельная загрузка CSV не выполнена. DummyRegressor в Wine.
- 2.2: SEU Laboratory 1, условие, TODO notebook и два исходных CSV проверены в GitHub; полный GD, сравнение с sklearn. Ссылка на solution размещена авторами, файл решения не извлечён. Масштабирование исходных данных выполнено источником; не использовать test для выбора шага. Не выбирать Task 2 (в нём CV на склеенном наборе).
- 2.4: CV штрафа и коэффициенты Ridge/Lasso на Hitters, scaler внутри Pipeline; финальный test в Wine.
- 3.1 и 3.2: разные самостоятельные разделы одной настоящей лабораторной Berkeley; Setup выполняется один раз. Исходный simulator.py получен из репозитория berkeley-stat154/fall-2026; в версии курса 1.10 C=np.inf заменяется на alpha=0. Решения не опубликованы в просмотренном материале. В 3.2 используется CV для настройки порога и test только для оценки.
- 3.3: Georgia Tech; условие A2/A3 и сравнение масштаба фиксированного KNN, настоящие данные AqSolDB, не использовать выбор k по test из других пунктов. Архив notebook и CSV указан на странице, не скачивался. Регуляризация LogisticRegression остаётся в теории и проектах.
- 2.3 и 4.4: прежние независимые упражнения Politecnico / INRIA сохранены; 2.3 диагностические метрики и остатки покрыты не полностью, дополнительные split-стратегии 4.4 применяются в проектах.
- Источники новых заданий и их конкретные условия открыты; все ноутбуки в этой ревизии не запускались. Точное время не измерено. Полная ревизия 37 карточек повторения и всех оставшихся ссылок не выполнена; проверено отсутствие прямого дублирования новых источников с review bank.

| Урок | Новый ID | Точный источник | Объём |
|---|---|---|---|
| 0.1. Рабочее окружение ML | ml-classical-0-1-apply-original-v8 | [Yong-Yeol Ahn — Setting up Python environments](https://yyahn.com/dviz-course/m01-intro/lab01/) | Assignments, Q1–Q2 |
| 0.2. Проверка математической готовности | ml-classical-0-2-diagnostic-original-v8 | [Harvey Mudd College — CS 158, Problem Set 1: Math Prerequisites](https://www.cs.hmc.edu/~yjw/teaching/cs158/psets/ps1_exercises.pdf) | §1.1(a), §1.2(a)(i–ii), §1.2(b)(i–ii), §1.3(a)(i–iii, v) |
| 1.2. Baseline и момент предсказания | ml-classical-1-2-apply-original-v8 | [BASC0005 — Supervised Learning, Global Fishing Watch](https://oballinger.github.io/BASC0005/notebooks/W09.%20Supervised%20Learning.html) | Part 3.3: Main exercise: predict gear type from size and behaviour, пункты 1–3 |
| 2.2. Градиентный спуск и сходимость | ml-classical-2-2-apply-original-v8 | [Southeast University — Laboratory 1: Linear Models](https://seuml.github.io/ml-spring-2024/homework/) | Task 1: Linear Regression; Task 4 — только сравнение Linear Regression |
| 2.4. Регуляризация | ml-classical-2-4-apply-original-v8 | [Advanced Quantitative Research Methods — Chapter 6](https://chrisw09.github.io/Advanced-Quantitative-Research-Methods/labs/chapter_06_lab.html) | Exercise 6.6 — CV Ridge and Lasso on Hitters [Python] |
| 3.1. Logistic Regression | ml-classical-3-1-apply-v6-original-v8 | [UC Berkeley STAT 154 — Lab 7: Proxy Losses, Logistic Regression and ROC Curves](https://stat154.berkeley.edu/fall-2026/labs/lab7_classification/lab7_exercise_2026.html) | Setup (TODO 0.1); Part 1: Zero-one loss vs. proxy losses (TODO 1.1–1.5) |
| 3.2. Граница решения и порог | ml-classical-3-2-apply-v6-original-v8 | [UC Berkeley STAT 154 — Lab 7: Proxy Losses, Logistic Regression and ROC Curves](https://stat154.berkeley.edu/fall-2026/labs/lab7_classification/lab7_exercise_2026.html) | Part 3: Thresholds and costs (TODO 3.1–3.4) |
| 3.3. KNN, Naive Bayes и сложность классификатора | ml-classical-3-3-apply-v6-original-v8 | [Georgia Tech — Problems: Alternate Classification Methods](https://www.medford.chbe.gatech.edu/DA4CHE/problem_sets/Topic3.3-Alternate_Classification_Models_Problems.html) | Setup; A2 (Exercise 2), A3 (Exercise 3), Exercise 4, пункт 4: Report the scaling penalty |
