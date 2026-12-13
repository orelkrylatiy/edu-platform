# Этап 1 — База Data

**Ориентир:** 49 ч 30 мин основной маршрут, 51 ч 25 мин с повторением. Факультативы — 10 ч. Это плановый бюджет, не обязательная норма.

## Как проходить

Открывай точный материал, затем решай задания по прямым ссылкам. На HackerRank, LeetCode, NeetCode и DataLemur критерий — Accepted. В SQLBolt выполняй встроенные задания; в PostgreSQL Exercises сравнивай вывод с Expected Results. В Stepik изучай материал и проходи встроенные задания указанных уроков. В математике выполняй только указанные оригинальные упражнения. Не нужно повторно решать принятую задачу, писать отчёт о решении или проходить формальную защиту. Знакомые необязательные темы можно пропустить. AI Mentor — только по желанию для разбора ошибки или непонятного места.

## Порядок блоков

Python → NumPy и pandas → SQL (фильтрация, JOIN, агрегации, подзапросы) → статистика → Git → Adult EDA. Две отдельные алгоритмические задачи после коллекций и шесть тем математики после EDA факультативны. Они не влияют на обязательный процент.

## Результат этапа

Принятые обязательные упражнения Python, NumPy, pandas и SQL; завершённые уроки 1.1–1.10 Stepik; один воспроизводимый ноутбук Adult Dataset с ответами на все 10 вопросов. Этап 1 не является полной подготовкой к работе ML Engineer.

## Самооценка

Карта навыков 0–4: 0 — Пока не применял навык. 1 — Знаком с темой, выполняю действия по примеру. 2 — Решаю типовые задачи с подсказками или документацией. 3 — Решаю типовые задачи самостоятельно. 4 — Самостоятельно применяю навык в новой задаче и исправляю ошибки.

Рубрика результатов 0–2 оценивается по уже выполненной работе, а не через новые задания. Если ещё не оценивал, оставь пустым. Математика и два алгоритма не входят в обязательную рубрику.

### Python: решения с автопроверкой
- 0 — Обязательные упражнения ещё не решались или нет принятых решений.
- 1 — Часть обязательных упражнений Python принята.
- 2 — Все обязательные упражнения Python приняты; знакомые необязательные темы не учитываются.

### NumPy и pandas: операции с данными
- 0 — Нет принятых обязательных упражнений NumPy/pandas.
- 1 — Принята часть обязательных задач на форму массивов, оси и выбор данных.
- 2 — Приняты Shape and Reshape, Transpose and Flatten, Sum and Prod и Select Data.

### SQL: запросы и результаты
- 0 — Нет пройденных упражнений SQL.
- 1 — Часть SQLBolt, PostgreSQL Exercises или DataLemur пройдена.
- 2 — Все указанные SQLBolt пройдены, оба результата PostgreSQL Exercises совпадают с Expected Results, три задачи DataLemur приняты.

### Статистика: материал и встроенные задания
- 0 — Не начаты указанные уроки Stepik.
- 1 — Пройдена часть уроков 1.1–1.10 или их заданий.
- 2 — Пройдены материал и встроенные задания 1.1–1.10; прочитаны три указанных уточнения.

### Git и EDA: воспроизводимый ноутбук
- 0 — Нет запускаемого ноутбука с ответами.
- 1 — Часть ответов вычислена, но не все десять или запуск/коммит не завершены.
- 2 — Все десять ответов вычислены, ноутбук запускается с чистого ядра; README описывает источник и запуск, результат сохранён коммитом.

## Маршрут

### Python

#### Урок 1. Ввод, вывод, числа и строки — 15 мин (по необходимости)

- Изучить [Яндекс Хендбук §2.1](https://contest.yandex.ru/tracks/python/basic-python-constructs/input-output-numbers-strings-formatting): Ввод и вывод, числовые операции, преобразование типов, f-строки. (необязательно)
- Решить [Python: Division](https://www.hackerrank.com/challenges/python-division/problem) на Python 3: обычное и целочисленное деление. (необязательно)

#### Урок 2. Условный оператор — 15 мин (по необходимости)

- Изучить [Яндекс Хендбук §2.2](https://contest.yandex.ru/tracks/python/basic-python-constructs/conditional-statements): if/elif/else, сравнения, логические операторы. (необязательно)
- Решить [Python If-Else](https://www.hackerrank.com/challenges/py-if-else/problem) на Python 3: условия и чётность. (необязательно)

#### Урок 3. Циклы — 15 мин (по необходимости)

- Изучить [Яндекс Хендбук §2.3](https://contest.yandex.ru/tracks/python/basic-python-constructs/loops): for, while, range, накопление результата. (необязательно)
- Решить [Loops](https://www.hackerrank.com/challenges/python-loops/problem) на Python 3: квадраты чисел в цикле. (необязательно)

#### Урок 4. Вложенные циклы — 20 мин (по необходимости)

- Изучить [Яндекс Хендбук §2.4](https://contest.yandex.ru/tracks/python/basic-python-constructs/nested-loops): Внешний и внутренний циклы, перебор сочетаний. (необязательно)

При необходимости: [резюме §2.5](https://contest.yandex.ru/tracks/python/basic-python-constructs/what-you-learned).

#### Урок 5. Строки, кортежи, списки — 20 мин (по необходимости)

- Изучить [Яндекс Хендбук §3.1](https://contest.yandex.ru/tracks/python/collections-and-memory/strings-tuples-lists): Индексы, срезы, методы строк и списков, кортежи. (необязательно)
- Решить [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) на Python 3: проверка палиндрома после нормализации строки. (необязательно)

#### Урок 6. Множества и словари — 45 мин

- Изучить [Яндекс Хендбук §3.2](https://contest.yandex.ru/tracks/python/collections-and-memory/sets-and-dictionaries): set, dict, проверка принадлежности, частоты.
- Решить [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) на Python 3: поиск повторов.
- Решить [Valid Anagram](https://leetcode.com/problems/valid-anagram/) на Python 3: сравнение частот символов.
- Решить [Two Sum](https://leetcode.com/problems/two-sum/) на Python 3: вернуть два разных индекса элементов с заданной суммой.

#### Урок 7. Списочные выражения и память — 60 мин

- Изучить [Яндекс Хендбук §3.3](https://contest.yandex.ru/tracks/python/collections-and-memory/list-comprehensions-and-python-memory-model): List comprehensions, изменяемость, ссылки и копирование.
- Решить [List Comprehensions](https://www.hackerrank.com/challenges/list-comprehensions/problem) на Python 3: перебор координат через списочное выражение.

#### Урок 8. Встроенные операции с коллекциями — 60 мин

- Изучить [Яндекс Хендбук §3.4](https://contest.yandex.ru/tracks/python/collections-and-memory/built-in-collection-tools): zip, enumerate, итераторы, itertools.
- Решить [Zipped!](https://www.hackerrank.com/challenges/zipped/problem) на Python 3: объединение последовательностей через zip и средние баллы.
- Решить [itertools.product()](https://www.hackerrank.com/challenges/itertools-product/problem) на Python 3: декартово произведение.
- Решить [itertools.combinations()](https://www.hackerrank.com/challenges/itertools-combinations/problem) на Python 3: перебор сочетаний.

#### Урок 9. Функции и область видимости — 30 мин (по необходимости)

- Изучить [Яндекс Хендбук §4.1](https://contest.yandex.ru/tracks/python/functions-in-python/functions-scopes-and-parameters): def, return, аргументы, области видимости. (необязательно)
- Решить [Write a function](https://www.hackerrank.com/challenges/write-a-function/problem) на Python 3: функция проверки високосного года. (необязательно)

#### Урок 10. Аргументы и лямбда-функции — 60 мин

- Изучить [Яндекс Хендбук §4.2](https://contest.yandex.ru/tracks/python/functions-in-python/positional-keyword-higher-order-and-lambda-functions): Позиционные и именованные аргументы, значения по умолчанию, `*args`, `**kwargs`, lambda, функции высшего порядка.
- Решить [Map and Lambda Function](https://www.hackerrank.com/challenges/map-and-lambda-expression/problem) на Python 3: вывести кубы первых n чисел Фибоначчи с помощью `map` и `lambda`.

#### Урок 11. Классы и методы — 60 мин

- Изучить [Яндекс Хендбук §5.1](https://contest.yandex.ru/tracks/python/object-oriented-programming/python-object-model-classes-fields-methods): Классы, экземпляры, конструктор, методы.

#### Урок 12. Наследование и переопределение — 30 мин

- Изучить [Яндекс Хендбук §5.2](https://contest.yandex.ru/tracks/python/object-oriented-programming/magic-methods-overriding-and-inheritance): Волшебные методы, наследование, переопределение.
- Решить [Day 12: Inheritance](https://www.hackerrank.com/challenges/30-inheritance/problem) на Python 3: наследование класса и вычисление итоговой оценки.

#### Урок 13. Исключения и модули — 45 мин

- Изучить [Яндекс Хендбук §5.3](https://contest.yandex.ru/tracks/python/object-oriented-programming/python-exceptions-and-modules): Исключения, try/except/else/finally, модули.
- Решить [Exceptions](https://www.hackerrank.com/challenges/exceptions/problem) на Python 3: обработка ошибок преобразования и деления.

### NumPy и pandas

#### Урок 14. NumPy — 240 мин

- Изучить [Яндекс Хендбук §6.1](https://contest.yandex.ru/tracks/python/data-processing-libraries/math-and-numpy): только раздел о NumPy: создание массивов, форма, индексация, операции и транспонирование.
- Решить [Shape and Reshape](https://www.hackerrank.com/challenges/np-shape-reshape/problem) на Python 3: изменение формы массива.
- Решить [Transpose and Flatten](https://www.hackerrank.com/challenges/np-transpose-and-flatten/problem) на Python 3: транспонирование и преобразование массива в одномерный.
- Решить [Sum and Prod](https://www.hackerrank.com/challenges/np-sum-and-prod/problem) на Python 3: сумма и произведение по осям.

#### Урок 15. pandas — 300 мин

- Изучить [Яндекс Хендбук §6.2](https://contest.yandex.ru/tracks/python/data-processing-libraries/pandas): Series, DataFrame, CSV, фильтрация, сортировка, группировка и агрегация.
- Решить [Select Data](https://leetcode.com/problems/select-data/) на Pandas: вернуть имя и возраст для `student_id = 101`. Критерий — Accepted.
- Решить [Group Sold Products By The Date](https://leetcode.com/problems/group-sold-products-by-the-date/) на Pandas: для каждой даты вернуть число уникальных товаров и список их названий в алфавитном порядке. Критерий — Accepted. Факультатив. (необязательно)

### SQL

#### Урок 16. Введение в SQL — 30 мин

- Прочитать [SQLBolt: Introduction to SQL](https://sqlbolt.com/lesson/introduction): таблицы, строки, столбцы и назначение SQL.

#### Урок 17. Базовые запросы — 90 мин

- Изучить [SQLBolt 1: SELECT queries 101](https://sqlbolt.com/lesson/select_queries_introduction): SELECT, FROM и выбор столбцов.
- Выполнить все 5 задач Exercise 1 на [странице урока 1](https://sqlbolt.com/lesson/select_queries_introduction). Результат — все задания пройдены в SQLBolt.

#### Урок 18. Фильтрация данных — 120 мин

- Изучить SQLBolt [2: Queries with constraints (1)](https://sqlbolt.com/lesson/select_queries_with_constraints), [3: Queries with constraints (2)](https://sqlbolt.com/lesson/select_queries_with_constraints_pt_2) и [4: Filtering and sorting](https://sqlbolt.com/lesson/filtering_sorting_query_results): WHERE, BETWEEN, IN, LIKE, DISTINCT, ORDER BY, LIMIT/OFFSET.
- Выполнить все задания Exercise 2, 3 и 4 на страницах уроков [2](https://sqlbolt.com/lesson/select_queries_with_constraints), [3](https://sqlbolt.com/lesson/select_queries_with_constraints_pt_2) и [4](https://sqlbolt.com/lesson/filtering_sorting_query_results). Результат — все задания пройдены в SQLBolt.

В PostgreSQL LIKE обычно чувствителен к регистру; для поиска без учёта регистра используй ILIKE. [Документация PostgreSQL](https://www.postgresql.org/docs/current/functions-matching.html#FUNCTIONS-LIKE).

#### Урок 19. Объединение таблиц — 120 мин

- Изучить SQLBolt [6: Multi-table queries with JOINs](https://sqlbolt.com/lesson/select_queries_with_joins), [7: OUTER JOINs](https://sqlbolt.com/lesson/select_queries_with_outer_joins) и [8: A short note on NULLs](https://sqlbolt.com/lesson/select_queries_with_nulls): INNER JOIN, LEFT JOIN, отсутствующие строки и NULL.
- Выполнить все задания Exercise 6, 7 и 8 на страницах уроков [6](https://sqlbolt.com/lesson/select_queries_with_joins), [7](https://sqlbolt.com/lesson/select_queries_with_outer_joins) и [8](https://sqlbolt.com/lesson/select_queries_with_nulls). Результат — все задания пройдены в SQLBolt.

#### Урок 20. Агрегация данных — 120 мин

- Изучить [SQLBolt 10: Queries with aggregates (1)](https://sqlbolt.com/lesson/select_queries_with_aggregates): COUNT, MIN, MAX, AVG, SUM и GROUP BY.
- Выполнить все 3 задания Exercise 10 на [странице урока 10](https://sqlbolt.com/lesson/select_queries_with_aggregates). Результат — все задания пройдены в SQLBolt.

#### Урок 21. Группировка данных — 120 мин

- Изучить [SQLBolt 11: Queries with aggregates (2)](https://sqlbolt.com/lesson/select_queries_with_aggregates_pt_2): GROUP BY, HAVING и отличие от WHERE.
- Выполнить все 3 задания Exercise 11 на [странице урока 11](https://sqlbolt.com/lesson/select_queries_with_aggregates_pt_2) и [List facilities with more than 1000 slots booked](https://pgexercises.com/questions/aggregates/fachours1a.html) на PostgreSQL Exercises. Результат — все задания пройдены в SQLBolt; для PostgreSQL Exercises результат совпадает с Expected Results.

#### Урок 22. Подзапросы — 120 мин

- Прочитать [SQLBolt: Subqueries](https://sqlbolt.com/topic/subqueries): вложенный SELECT и коррелированные подзапросы.
- Решить [List members with their recommender, without joins](https://pgexercises.com/questions/joins/sub.html) на PostgreSQL Exercises. В условии требуется подзапрос, без JOIN; для объединения имени и фамилии используется оператор PostgreSQL ||. Результат должен совпасть с Expected Results.

#### Урок 23. Закрепление SQL: три задачи DataLemur — 120 мин

- Решить [Data Science Skills](https://datalemur.com/questions/matching-skills) на PostgreSQL: вернуть ID кандидатов, имеющих все три навыка из условия, по возрастанию.
- Решить [Page With No Likes](https://datalemur.com/questions/sql-page-with-no-likes) на PostgreSQL: вернуть ID страниц без лайков по возрастанию.
- Решить [Histogram of Tweets](https://datalemur.com/questions/sql-histogram-tweets) на PostgreSQL: за 2022 год вернуть число твитов на пользователя и количество пользователей в каждой такой группе.

### Статистика

#### Урок 24. Выборка и меры центральной тенденции — 200 мин

- Изучить материал [Основы статистики, Stepik 76](https://stepik.org/course/76/promo), глава 1, уроки 1.1–1.5: введение, выборка, типы переменных, меры центра и разброса.
- Решить встроенные задания уроков 1.1–1.5 на Stepik.

В [разборе курса](https://ubogoeva.github.io/R4Analytics/posts/review_of_statistics_course.html) прочитай подраздел «Описательные статистики: смещенные и несмещенные оценки».

#### Урок 25. Разброс, квартили, нормальное распределение и ЦПТ — 200 мин

- Изучить материал [Основы статистики, Stepik 76](https://stepik.org/course/76/promo), глава 1, уроки 1.6–1.8: квартили и boxplot, нормальное распределение, ЦПТ.
- Решить встроенные задания уроков 1.6–1.8 на Stepik.

В [разборе курса](https://ubogoeva.github.io/R4Analytics/posts/review_of_statistics_course.html) прочитай подраздел «Баг про центральную предельную теорему».

#### Урок 26. Доверительные интервалы и идея статистического вывода — 200 мин

- Изучить материал [Основы статистики, Stepik 76](https://stepik.org/course/76/promo), глава 1, уроки 1.9–1.10: доверительные интервалы для среднего, статистический вывод и p-value.
- Решить встроенные задания уроков 1.9–1.10 на Stepik.

В [разборе курса](https://ubogoeva.github.io/R4Analytics/posts/review_of_statistics_course.html) прочитай подраздел «Доверительные интервалы, которым нельзя доверять».

### Git

#### Урок 27. Git: репозиторий и подготовка EDA-проекта — 30 мин

- Подготовить репозиторий для Adult Dataset: README, .gitignore и папка notebooks/; сделать commit. Если всё уже есть, переходить к проекту.

При необходимости: Pro Git [§2.1 — создание репозитория](https://git-scm.com/book/ru/v2/%D0%9E%D1%81%D0%BD%D0%BE%D0%B2%D1%8B-Git-%D0%A1%D0%BE%D0%B7%D0%B4%D0%B0%D0%BD%D0%B8%D0%B5-Git-%D1%80%D0%B5%D0%BF%D0%BE%D0%B7%D0%B8%D1%82%D0%BE%D1%80%D0%B8%D1%8F) и [§2.2 — запись изменений](https://git-scm.com/book/ru/v2/%D0%9E%D1%81%D0%BD%D0%BE%D0%B2%D1%8B-Git-%D0%97%D0%B0%D0%BF%D0%B8%D1%81%D1%8C-%D0%B8%D0%B7%D0%BC%D0%B5%D0%BD%D0%B5%D0%BD%D0%B8%D0%B9-%D0%B2-%D1%80%D0%B5%D0%BF%D0%BE%D0%B7%D0%B8%D1%82%D0%BE%D1%80%D0%B8%D1%8F). Можно использовать существующий репозиторий. Критерий: файлы и папка из задания есть в репозитории и сохранены коммитом.

### EDA

#### Урок 28. Итоговый EDA-проект: Adult Dataset (mlcourse.ai) — 600 мин

- Открыть [оригинальное ДЗ №1](https://mlcourse.ai/book/topic01/assignment01_pandas_uci_adult.html) и [Topic 1](https://mlcourse.ai/book/topic01/topic01_pandas_data_analysis.html) — выбор данных, описательная статистика, группировка и сводные таблицы. В Jupyter/Colab выполнить исходную ячейку загрузки CSV и убедиться, что таблица содержит 15 столбцов, включая `age`, `education`, `race`, `sex`, `marital-status`, `hours-per-week`, `native-country`, `salary`.
- №1. Количество мужчин и женщин в датасете.
- №2. Средний возраст женщин.
- №3. Доля записей с `native-country = Germany` в процентах.
- №4–5. Среднее и стандартное отклонение возраста для групп `salary >50K` и `salary <=50K`.
- №6. Проверить, все ли записи с доходом >50K относятся к одной из категорий образования оригинала: `Bachelors`, `Prof-school`, `Assoc-acdm`, `Assoc-voc`, `Masters`, `Doctorate`. Вернуть вывод на основании данных.
- №7. Получить статистики возраста по расе и полу через groupby и describe; найти максимальный возраст мужчин группы Amer-Indian-Eskimo.
- №8. Сравнить доли дохода >50K среди женатых и остальных мужчин. Женатые — значения `marital-status`, начинающиеся с `Married`. Сравнивать именно доли внутри двух групп мужчин, не абсолютные количества.
- №9. Максимальное значение `hours-per-week`, число людей с этим значением и доля дохода >50K среди них.
- №10. Среднее рабочее время по странам и группам дохода; отдельно результаты для Японии.
- Запустить ноутбук целиком с чистого ядра. Сохранить ответы на все 10 вопросов, README с источником и запуском; сделать commit.

## Оригинальное домашнее задание
[mlcourse.ai — Demo Assignment 1: Adult Dataset](https://mlcourse.ai/book/topic01/assignment01_pandas_uci_adult.html). [Topic 1: Pandas](https://mlcourse.ai/book/topic01/topic01_pandas_data_analysis.html). [Файл adult.data.csv](https://github.com/Yorko/mlcourse.ai/blob/main/data/adult.data.csv).

Выполни десять вопросов оригинала в одном Jupyter/Colab notebook. Для загрузки данных используй исходную ячейку с DATA_URL из задания. Итог — ноутбук, который запускается с чистого ядра.

Критерий: все десять ответов вычислены кодом, ноутбук запускается с чистого ядра. Сверить результаты можно после самостоятельного решения с оригинальным разбором mlcourse.ai (Demo Assignment 1 Solution в меню источника). Отдельная защита не требуется.

## Факультативы

### Valid Parentheses — 60 мин

После: Урок 8. Встроенные операции с коллекциями.

- Решить [NeetCode: Valid Parentheses](https://neetcode.io/problems/validate-parentheses/question) на Python.

Критерий — Accepted; если подход незнаком, открой Hints в оригинале.

### Binary Search — 60 мин

После: Урок 8. Встроенные операции с коллекциями.

- Решить [NeetCode: Binary Search](https://neetcode.io/problems/binary-search/question) на Python.

Критерий — Accepted; если подход незнаком, открой Hints в оригинале.

### Матрицы и векторы — 90 мин

После: Урок 28. Итоговый EDA-проект: Adult Dataset (mlcourse.ai).

- Изучить [OpenStax College Algebra 2e, §7.5](https://openstax.org/books/college-algebra-2e/pages/7-5-matrices-and-matrix-operations): размеры матриц и Matrix Multiplication; [Calculus 3, §2.3](https://openstax.org/books/calculus-volume-3/pages/2-3-the-dot-product): только определение скалярного произведения.
- Решить оригинальные упражнения §7.5 №19 (произведение матриц) и §2.3 №123 и 125 (скалярное произведение); сверить с ответами по номерам на страницах учебника.

### Нормы — 60 мин

После: Урок 28. Итоговый EDA-проект: Adult Dataset (mlcourse.ai).

- Изучить [Computational Optimization for AI, глава 1](https://akyrillidis.github.io/books/comp282/read/chapter-1.html): только §1.5.1–1.5.4 (нормы L1, L2, L∞).
- Решить оригинальное упражнение E3 (Norm Calculation) в конце главы 1: найти L1, L2 и L∞. Сверить по определениям из §1.5.2–1.5.4; при желании проверить через `numpy.linalg.norm` с `ord=1`, `ord=2` и `ord=np.inf`.

### Производные — 90 мин

После: Урок 28. Итоговый EDA-проект: Adult Dataset (mlcourse.ai).

- Изучить [OpenStax Calculus 1, §3.1](https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative): смысл производной; [§3.3 Differentiation Rules](https://openstax.org/books/calculus-volume-1/pages/3-3-differentiation-rules): правила константы, степени, суммы и умножения на константу.
- Решить §3.3 №107 и 109; сверить с ответами учебника по номерам.

### Оптимизация одной переменной — 90 мин

После: Урок 28. Итоговый EDA-проект: Adult Dataset (mlcourse.ai).

- Изучить [OpenStax Calculus 1, §4.3 Maxima and Minima](https://openstax.org/books/calculus-volume-1/pages/4-3-maxima-and-minima): локальные и абсолютные экстремумы, критические точки, метод замкнутого интервала.
- Решить §4.3 №129: найти экстремумы квадратичной функции; сверить с ответом учебника.

### Функции нескольких переменных — 60 мин

После: Урок 28. Итоговый EDA-проект: Adult Dataset (mlcourse.ai).

- Изучить [OpenStax Calculus 3, §4.1 Functions of Several Variables](https://openstax.org/books/calculus-volume-3/pages/4-1-functions-of-several-variables): Functions of Two Variables; [§4.3 Partial Derivatives](https://openstax.org/books/calculus-volume-3/pages/4-3-partial-derivatives): только первые частные производные по x и y.
- Решить §4.1 №1 и первую часть Example 4.15 в §4.3: найти обе частные производные многочлена, считая вторую переменную константой. Сначала решить самостоятельно, затем сверить с ответом №1 и разбором Example 4.15. Не переходить к производным высших порядков.

### Градиент — 90 мин

После: Урок 28. Итоговый EDA-проект: Adult Dataset (mlcourse.ai).

- Изучить [OpenStax Calculus 3, §4.6 Directional Derivatives and the Gradient](https://openstax.org/books/calculus-volume-3/pages/4-6-directional-derivatives-and-the-gradient): определение градиента и смысл направления наибольшего роста. Не читать доказательства, касательные к линиям уровня и трёхмерные обобщения.
- Решить оригинальное упражнение §4.6 №280: получить обе компоненты градиента и вычислить их в точке P(1, 2). Проверить подстановкой координат в полученные частные производные.
