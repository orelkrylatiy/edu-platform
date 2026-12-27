# Этап 1 — База Data

**Ориентир:** 64 ч 45 мин основной маршрут, 66 ч 40 мин с повторением. Факультативы — 11 ч 30 мин (включая SQL-углубление 1 ч 30 мин). Это плановый бюджет, не обязательная норма.

## Как проходить

Открывай точный материал, затем решай задания по прямым ссылкам. На HackerRank, LeetCode, NeetCode и DataLemur критерий — Accepted. Для 100 NumPy Exercises проверяй свойства результата и сверяйся с оригинальными решениями после попытки. В SQLBolt выполняй встроенные задания; в PostgreSQL Exercises сравнивай вывод с Expected Results. В Stepik изучай материал и проходи встроенные задания указанных уроков. В математике выполняй только указанные оригинальные упражнения. Не нужно повторно решать принятую задачу, писать отчёт о решении или проходить формальную защиту. Знакомые необязательные темы можно пропустить. AI Mentor — только по желанию для разбора ошибки или непонятного места.

## Порядок блоков

Python → NumPy → Pandas → SQL (фильтрация, JOIN, агрегации, подзапросы, CTE, окна, основы БД, PostgreSQL и подготовка признаков) → статистика → Git → Adult EDA → визуальный анализ. Две алгоритмические задачи после Python-коллекций, два справочных чтения и одно практическое SQL-углубление после уроков 24.1–24.3 и шесть математических тем после визуального EDA факультативны; они видны в соответствующих группах практикума. Они не влияют на обязательный процент.

## Результат этапа

Принятые обязательные упражнения Python, NumPy, pandas и SQL; локальная база PostgreSQL и воспроизводимый датасет признаков без утечки из будущего; завершённые уроки 1.1–1.10 Stepik; воспроизводимый ноутбук Adult Dataset с ответами на все 10 вопросов и три выбранные задачи визуального анализа с двумя графиками. Этап 1 не является полной подготовкой к работе ML Engineer.

## Самооценка

Карта навыков 0–4: 0 — Пока не применял навык. 1 — Знаком с темой, выполняю действия по примеру. 2 — Решаю типовые задачи с подсказками или документацией. 3 — Решаю типовые задачи самостоятельно. 4 — Самостоятельно применяю навык в новой задаче и исправляю ошибки.

Рубрика результатов 0–2 оценивается по уже выполненной работе, а не через новые задания. Если ещё не оценивал, оставь пустым. Факультативные SQL-углубления, математика и два алгоритма не входят в обязательную рубрику.

### Python: решения с автопроверкой
- 0 — Обязательные упражнения ещё не решались или нет принятых решений.
- 1 — Часть обязательных упражнений Python принята.
- 2 — Все обязательные упражнения Python приняты; знакомые необязательные темы не учитываются.

### NumPy и pandas: операции с данными
- 0 — Нет выполненных обязательных упражнений NumPy/pandas.
- 1 — Часть обязательных упражнений выполнена, включая автопроверки или локальные задачи.
- 2 — Приняты обязательные задачи HackerRank и LeetCode на NumPy/pandas; все пять упражнений 100 NumPy Exercises удовлетворяют своим критериям.

### SQL: запросы и результаты
- 0 — Нет пройденных упражнений SQL.
- 1 — Часть SQLBolt, PostgreSQL Exercises или DataLemur пройдена.
- 2 — Все указанные SQLBolt пройдены, четыре результата PostgreSQL Exercises совпадают с Expected Results, четыре задачи DataLemur приняты, включая Highest-Grossing Items.

### Базы данных и SQL: подготовка признаков
- 0 — Нет рабочей локальной БД или SQL-датасета.
- 1 — БД и связанные таблицы созданы, но проверки или выгрузка признаков не завершены.
- 2 — БД с ограничениями и импортом CSV работает; DataFrame получен; итоговая таблица содержит три уникальных пользователя и ожидаемые признаки без утечки из будущего.

### Статистика: материал и встроенные задания
- 0 — Не начаты указанные уроки Stepik.
- 1 — Пройдена часть уроков 1.1–1.10 или их заданий.
- 2 — Пройдены материал и встроенные задания 1.1–1.10; прочитаны три указанных уточнения.

### Git и EDA: воспроизводимые ноутбуки
- 0 — Нет запускаемого ноутбука с ответами.
- 1 — Часть задач Adult Dataset или визуального анализа выполнена; есть незавершённые результаты.
- 2 — Adult Dataset: все десять ответов, чистый запуск, README и коммит; Demo Assignment 2: три выбранных задания, два графика и чистый запуск.

## Маршрут

### Python

#### Урок 1. Ввод, вывод, числа и строки — 15 мин (по необходимости)

- Изучить [Яндекс Хендбук §2.1](https://education.yandex.ru/handbook/python/article/vvod-i-vyvod-dannykh-operatsii-s-chislami-strokami-formatirovaniye): Ввод и вывод, числовые операции, преобразование типов, f-строки. (необязательно)
- Решить [Python: Division](https://www.hackerrank.com/challenges/python-division/problem) на Python 3: обычное и целочисленное деление. (необязательно)

#### Урок 2. Условный оператор — 15 мин (по необходимости)

- Изучить [Яндекс Хендбук §2.2](https://education.yandex.ru/handbook/python/article/uslovnyy-operator): if/elif/else, сравнения, логические операторы. (необязательно)
- Решить [Python If-Else](https://www.hackerrank.com/challenges/py-if-else/problem) на Python 3: условия и чётность. (необязательно)

#### Урок 3. Циклы — 15 мин (по необходимости)

- Изучить [Яндекс Хендбук §2.3](https://education.yandex.ru/handbook/python/article/cikly): for, while, range, накопление результата. (необязательно)
- Решить [Loops](https://www.hackerrank.com/challenges/python-loops/problem) на Python 3: квадраты чисел в цикле. (необязательно)

#### Урок 4. Вложенные циклы — 20 мин (по необходимости)

- Изучить [Яндекс Хендбук §2.4](https://education.yandex.ru/handbook/python/article/vlozhennye-cikly): Внешний и внутренний циклы, перебор сочетаний. (необязательно)

При необходимости: [резюме §2.5](https://education.yandex.ru/handbook/python/article/2.5.chemu-vi-nauchilis).

#### Урок 5. Строки, кортежи, списки — 20 мин (по необходимости)

- Изучить [Яндекс Хендбук §3.1](https://education.yandex.ru/handbook/python/article/stroki-kortezhi-spiski): Индексы, срезы, методы строк и списков, кортежи. (необязательно)
- Решить [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) на Python 3: проверка палиндрома после нормализации строки. (необязательно)

#### Урок 6. Множества и словари — 45 мин

- Изучить [Яндекс Хендбук §3.2](https://education.yandex.ru/handbook/python/article/mnozhestva-slovari): set, dict, проверка принадлежности, частоты.
- Решить [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) на Python 3: поиск повторов.
- Решить [Valid Anagram](https://leetcode.com/problems/valid-anagram/) на Python 3: сравнение частот символов.
- Решить [Two Sum](https://leetcode.com/problems/two-sum/) на Python 3: вернуть два разных индекса элементов с заданной суммой.

#### Урок 7. Списочные выражения и память — 60 мин

- Изучить [Яндекс Хендбук §3.3](https://education.yandex.ru/handbook/python/article/spisochnye-vyrazheniya-model-pamyati-dlya-tipov-yazyka-python): List comprehensions, изменяемость, ссылки и копирование.
- Решить [List Comprehensions](https://www.hackerrank.com/challenges/list-comprehensions/problem) на Python 3: перебор координат через списочное выражение.

#### Урок 8. Встроенные операции с коллекциями — 60 мин

- Изучить [Яндекс Хендбук §3.4](https://education.yandex.ru/handbook/python/article/vstroennye-vozmozhnosti-po-rabote-s-kollekciyami): zip, enumerate, итераторы, itertools.
- Решить [Zipped!](https://www.hackerrank.com/challenges/zipped/problem) на Python 3: объединение последовательностей через zip и средние баллы.
- Решить [itertools.product()](https://www.hackerrank.com/challenges/itertools-product/problem) на Python 3: декартово произведение.
- Решить [itertools.combinations()](https://www.hackerrank.com/challenges/itertools-combinations/problem) на Python 3: перебор сочетаний.

#### Урок 9. Функции и область видимости — 30 мин (по необходимости)

- Изучить [Яндекс Хендбук §4.1](https://education.yandex.ru/handbook/python/article/funkcii-oblasti-vidimosti-peredacha-parametrov-v-funkcii): def, return, аргументы, области видимости. (необязательно)
- Решить [Write a function](https://www.hackerrank.com/challenges/write-a-function/problem) на Python 3: функция проверки високосного года. (необязательно)

#### Урок 10. Аргументы и лямбда-функции — 60 мин

- Изучить [Яндекс Хендбук §4.2](https://education.yandex.ru/handbook/python/article/pozicionnye-i-imenovannye-argumenty-funkcii-vysshih-poryadkov-lyambda-funkcii): Позиционные и именованные аргументы, значения по умолчанию, `*args`, `**kwargs`, lambda, функции высшего порядка.
- Решить [Map and Lambda Function](https://www.hackerrank.com/challenges/map-and-lambda-expression/problem) на Python 3: вывести кубы первых n чисел Фибоначчи с помощью `map` и `lambda`.

#### Урок 11. Классы и методы — 60 мин

- Изучить [Яндекс Хендбук §5.1](https://education.yandex.ru/handbook/python/article/obuektnaya-model-python-klassy-polya-i-metody): Классы, экземпляры, конструктор, методы.

#### Урок 12. Наследование и переопределение — 30 мин

- Изучить [Яндекс Хендбук §5.2](https://education.yandex.ru/handbook/python/article/volshebnye-metody-pereopredelenie-metodov-nasledovanie): Волшебные методы, наследование, переопределение.
- Решить [Day 12: Inheritance](https://www.hackerrank.com/challenges/30-inheritance/problem) на Python 3: наследование класса и вычисление итоговой оценки.

#### Урок 13. Исключения и модули — 45 мин

- Изучить [Яндекс Хендбук §5.3](https://education.yandex.ru/handbook/python/article/model-isklyuchenij-python-try-except-else-finally-moduli): Исключения, try/except/else/finally, модули.
- Решить [Exceptions](https://www.hackerrank.com/challenges/exceptions/problem) на Python 3: обработка ошибок преобразования и деления.

### NumPy и pandas

#### Урок 14. NumPy — 360 мин

**Материал**
[Яндекс Хендбук §6.1](https://education.yandex.ru/handbook/python/article/moduli-math-i-numpy) — массивы, индексация, форма, операции над массивами и транспонирование.

Сначала выполни три задачи HackerRank, затем пять выбранных упражнений 100 NumPy Exercises. Для преобразования в одномерный массив и агрегирования по осям используй короткую справку из самих условий.

Критерий для задач: принятые автотесты на указанной площадке. Дополнительный отчёт не нужен.

**Прикладная практика**
[Broadcasting — документация NumPy](https://numpy.org/doc/stable/user/basics.broadcasting.html): прочитай вводную и General broadcasting rules, если незнакомо. [100 NumPy Exercises](https://github.com/rougier/numpy-100/blob/master/100_Numpy_exercises.md) — решай только №25, 24, 22, 58, 52 в этом порядке. Можно работать в одном ноутбуке, без дополнительного отчёта. Для задач без автотестов критерии указаны ниже; после попытки можно свериться с [оригинальными решениями](https://github.com/rougier/numpy-100/blob/master/100_Numpy_exercises_with_solutions.md).

- Изучить [Яндекс Хендбук §6.1](https://education.yandex.ru/handbook/python/article/moduli-math-i-numpy): только раздел о NumPy: создание массивов, форма, индексация, операции и транспонирование.
- Решить [Shape and Reshape](https://www.hackerrank.com/challenges/np-shape-reshape/problem) на Python 3: изменение формы массива.
- Решить [Transpose and Flatten](https://www.hackerrank.com/challenges/np-transpose-and-flatten/problem) на Python 3: транспонирование и преобразование массива в одномерный.
- Решить [Sum and Prod](https://www.hackerrank.com/challenges/np-sum-and-prod/problem) на Python 3: сумма и произведение по осям.
- [100 NumPy Exercises №25](https://github.com/rougier/numpy-100/blob/master/100_Numpy_exercises.md): изменить знак элементов одномерного массива строго между 3 и 8 на месте. Проверить, что остальные элементы, включая границы, не изменились.
- [100 NumPy Exercises №24](https://github.com/rougier/numpy-100/blob/master/100_Numpy_exercises.md): вычислить матричное произведение массивов 5×3 и 3×2. Критерий — форма 5×2 и совпадение с обычным матричным произведением.
- [100 NumPy Exercises №22](https://github.com/rougier/numpy-100/blob/master/100_Numpy_exercises.md): стандартизировать случайную матрицу 5×5 по среднему и стандартному отклонению всей матрицы. Критерий — прежняя форма, среднее близко к 0, стандартное отклонение близко к 1.
- [100 NumPy Exercises №58](https://github.com/rougier/numpy-100/blob/master/100_Numpy_exercises.md): вычесть из каждой строки матрицы её среднее без циклов, с broadcasting. Критерий — форма не изменилась, среднее каждой строки близко к 0.
- [100 NumPy Exercises №52](https://github.com/rougier/numpy-100/blob/master/100_Numpy_exercises.md): для 100 двумерных точек вычислить матрицу попарных евклидовых расстояний средствами NumPy. Критерий — 100×100, симметричность, нулевая диагональ; отдельные значения совпадают с прямым расчётом.

#### Урок 15. pandas — 480 мин

**Материал**
[Яндекс Хендбук §6.2](https://education.yandex.ru/handbook/python/article/modul-pandas) — Series, DataFrame, CSV, выбор строк и столбцов, сортировка, группировка и агрегация.

В задачах LeetCode выбрать Pandas. Основная практика анализа данных — итоговое ДЗ Adult Dataset.

Критерий для задач: принятые автотесты на указанной площадке. Дополнительный отчёт не нужен.

**Подготовка данных и объединение таблиц**
Для merge используй [официальный урок pandas — How to combine data from multiple tables](https://pandas.pydata.org/docs/getting_started/intro_tutorials/08_combine_dataframes.html), подраздел о merge. Новые задачи решай на Pandas, не на SQL. Последняя задача объединяет таблицы с временными интервалами и взвешенную агрегацию. Если застрял, изучи пример и вернись к условию. Критерий — Accepted.

- Изучить [Яндекс Хендбук §6.2](https://education.yandex.ru/handbook/python/article/modul-pandas): Series, DataFrame, CSV, фильтрация, сортировка, группировка и агрегация.
- Решить [Select Data](https://leetcode.com/problems/select-data/) на Pandas: вернуть имя и возраст для `student_id = 101`. Критерий — Accepted.
- Решить [Group Sold Products By The Date](https://leetcode.com/problems/group-sold-products-by-the-date/) на Pandas: для каждой даты вернуть число уникальных товаров и список их названий в алфавитном порядке. Критерий — Accepted. Факультатив. (необязательно)
- Решить [Fill Missing Data](https://leetcode.com/problems/fill-missing-data/) на Pandas: заменить пропуски в quantity на 0, остальные столбцы сохранить. Критерий — Accepted.
- Решить [Drop Duplicate Rows](https://leetcode.com/problems/drop-duplicate-rows/) на Pandas: убрать повторения по email, оставив первую запись. Критерий — Accepted.
- Решить [Change Data Type](https://leetcode.com/problems/change-data-type/) на Pandas: преобразовать grade из float в int. Критерий — Accepted.
- Решить [Replace Employee ID With The Unique Identifier](https://leetcode.com/problems/replace-employee-id-with-the-unique-identifier/) на Pandas: объединить Employees и EmployeeUNI, вернуть unique_id и name, сохранить сотрудников без соответствующего ID. Критерий — Accepted.
- Решить [Average Selling Price](https://leetcode.com/problems/average-selling-price/) на Pandas: сопоставить продажи с периодами действия цен, вычислить средневзвешенную по числу проданных единиц цену каждого товара, округлить до двух знаков; для товаров без продаж вернуть 0. Критерий — Accepted.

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

#### Урок 24. CTE и оконные функции — 210 мин

**Материал**
[CTE vs. Subquery](https://datalemur.com/sql-tutorial/sql-cte-subquery) — WITH и переиспользование промежуточных результатов. [SQL Aggregate Window Functions](https://datalemur.com/sql-tutorial/sql-aggregate-window-functions) — OVER, PARTITION BY, ORDER BY; [Ranking with Window Functions](https://datalemur.com/sql-tutorial/sql-rank-dense_rank-row_number-window-function) — ROW_NUMBER, RANK, DENSE_RANK и равные значения. Не нужно выполнять все упражнения из учебника.

**Практика**
Сначала CTE, затем ранжирование и совмещённая задача Medium. В PostgreSQL Exercises сравни результат с Expected Results; в DataLemur — Accepted. Решения открывай после собственной попытки.

- Изучить [CTE vs. Subquery](https://datalemur.com/sql-tutorial/sql-cte-subquery): обычные CTE с WITH, без рекурсии.
- Решить [Output the facility id that has the highest number of slots booked](https://pgexercises.com/questions/aggregates/fachours2.html) с CTE, без LIMIT. Вернуть facid и общее число слотов; при равенстве максимумов сохранить все соответствующие объекты. Критерий — совпадение с Expected Results.
- Изучить [SQL Aggregate Window Functions](https://datalemur.com/sql-tutorial/sql-aggregate-window-functions) (OVER, PARTITION BY, ORDER BY) и [Ranking with Window Functions](https://datalemur.com/sql-tutorial/sql-rank-dense_rank-row_number-window-function) (ROW_NUMBER, RANK, DENSE_RANK).
- Решить [Rank members by (rounded) hours used](https://pgexercises.com/questions/aggregates/rankmembers.html): включить гостей, округлить забронированные часы до десятков, ранжировать с учётом равных значений; вывести имя, фамилию, часы и ранг в порядке оригинала. Критерий — Expected Results.
- Решить [Highest-Grossing Items](https://datalemur.com/questions/sql-highest-grossing) (Medium): для 2022 года вернуть по два товара с максимальными суммарными расходами в каждой категории, используя CTE и ранжирование внутри категории. Критерий — Accepted.

### Статистика

#### Урок 24.1. Фундамент баз данных — 45 мин

## Обязательный материал
База данных — организованные данные; СУБД — программа, которая хранит их, выполняет запросы и обеспечивает целостность. В реляционной модели строки представляют записи, а таблицы связаны ключами.

### Справочные ссылки (по необходимости)
- [IBM: What is a database?](https://www.ibm.com/think/topics/database) — определение, СУБД, реляционные и нереляционные модели (документы, ключ–значение, графы); SQL — язык, а NoSQL — группа моделей хранения, не запрет на запросы.
- [PostgreSQL: Constraints](https://www.postgresql.org/docs/18/ddl-constraints.html) — только PRIMARY KEY, FOREIGN KEY, UNIQUE и NOT NULL. Первичный ключ уникален и не NULL; внешний ключ ссылается на существующий ключ.
- [IBM: Entity relationship diagram](https://www.ibm.com/think/topics/entity-relationship-diagram) — Relationship cardinality: 1:1, 1:N, M:N.
- [IBM: Database normalization](https://www.ibm.com/think/topics/database-normalization) — только 1NF, 2NF, 3NF и смысл денормализации.
- [IBM: OLTP versus OLAP](https://www.ibm.com/think/topics/oltp) — сравнение нагрузок: операции с отдельными записями против аналитики по множеству записей.

## Почему это важно в ML
В плоской таблице покупок повторяются данные клиента. При изменении города возникает риск противоречий. Разделяем пользователей и покупки; связываем их по user_id, а не по имени. 1NF: одно значение на ячейку, без повторяющихся групп. 2NF: неключевые поля зависят от всего составного кандидатного ключа, а не его части. 3NF: в типичном случае неключевые поля не зависят транзитивно от ключа через другое неключевое поле.

Пример: users(user_id, city) и orders(order_id, user_id, ordered_on, amount). Один пользователь может иметь много покупок (1:N). Для 1:1 отдельная запись профиля имеет уникальный user_id; для M:N заказы и товары связывает таблица order_items с составным ключом (order_id, product_id). JOIN с позициями заказа может размножить строки заказа: сумма amount станет ошибочной. Сначала агрегируй позиции на нужном уровне, затем соединяй.

Для ML часто строят денормализованную таблицу признаков: одна строка на пользователя и момент наблюдения. Это не повод изменять исходную операционную схему. OLTP/OLAP — назначение нагрузки, не взаимоисключающие типы СУБД. Сложное проектирование, углубление в индексы и оптимизация — позже.

Кратко: OLTP — частые короткие изменения и чтение записей, OLAP — аналитические запросы и агрегации больших объёмов. В NoSQL используются, например, документы, пары ключ–значение или графы; выбор зависит от структуры и запросов. Для нашего курса достаточно PostgreSQL. Отдельная практика по нормальным формам не обязательна.

- Разобрать краткий материал урока: БД и СУБД, реляционная модель, PK/FK, связи 1:1, 1:N, M:N, 1NF–3NF, денормализация, SQL/NoSQL и OLTP/OLAP. В [PostgreSQL: Constraints](https://www.postgresql.org/docs/18/ddl-constraints.html) прочитать только PRIMARY KEY и FOREIGN KEY; разобрать пример users/orders и понять, почему JOIN может размножить строки. Остальные ссылки — для факультативного углубления.

#### Урок 24.2. Практическая работа с PostgreSQL — 90 мин

## Материал и среда
[PostgreSQL Tutorial](https://www.postgresql.org/docs/18/tutorial.html): §1.3–1.4 (создание БД и подключение), §2.3–2.4 (CREATE TABLE, типы, INSERT), §2.8–2.9 (UPDATE, DELETE), §3.3 (внешний ключ); §3.4 — факультативно. [Constraints](https://www.postgresql.org/docs/18/ddl-constraints.html): CHECK, NOT NULL, PRIMARY KEY, FOREIGN KEY, UNIQUE. Индекс ускоряет некоторые запросы к таблице, но требует места и обновлений при записи. ACID: атомарность, согласованность ограничений, изоляция параллельных транзакций, долговечность подтверждённых изменений.

Цель лабораторной — не повторять SELECT из предыдущих задач, а пройти путь от пустой PostgreSQL-базы до таблиц, ограничений, импорта и получения данных в Python. Та же база пригодится в 24.3, поэтому не нужно создавать новый датасет.

Работай в отдельной локальной учебной БД ml_sql_lab (не в БД платформы). Если PostgreSQL ещё не установлен, выбери пакет своей ОС на [официальной странице загрузки](https://www.postgresql.org/download/), установи сервер и клиент psql, запусти сервер. Время первой установки может быть дополнительным. Через psql подключись к существующей локальной БД под своим учебным пользователем с правом создавать БД; выполни CREATE DATABASE ml_sql_lab; затем \c ml_sql_lab. Не используй реальные данные и не сохраняй пароль в коде.

## Данные лабораторной
Создай два CSV в рабочей папке, используя приведённые учебные данные (синтетические, не из внешнего источника).

users.csv
```csv
user_id,city,registered_on
1,Almaty,2024-12-01
2,Astana,2024-12-01
3,Almaty,2024-12-01
4,Karaganda,2025-02-05
```

orders.csv
```csv
order_id,user_id,ordered_on,amount
101,1,2024-12-20,50
102,1,2025-01-10,100
103,1,2025-01-25,300
104,1,2025-02-01,999
105,2,2025-01-20,80
106,4,2025-02-06,200
```

Создай users(user_id INTEGER PRIMARY KEY, city TEXT NOT NULL, registered_on DATE NOT NULL) и orders(order_id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(user_id), ordered_on DATE NOT NULL, amount NUMERIC(10,2) NOT NULL CHECK (amount >= 0)). В psql из папки с файлами выполни команды [\copy](https://www.postgresql.org/docs/18/app-psql.html) (каждая в одной строке, без SQL-терминатора):
```sql
\copy users FROM 'users.csv' WITH (FORMAT csv, HEADER true)
\copy orders FROM 'orders.csv' WITH (FORMAT csv, HEADER true)
```
Проверь COUNT(*) для обеих таблиц, число уникальных идентификаторов, отсутствие покупок без пользователя и отрицательных сумм. Выполни BEGIN; добавь временного пользователя (ID 99), измени его город и удали его. В той же транзакции измени город пользователя 1 на тестовое значение. Выполни ROLLBACK и убедись, что пользователь 99 отсутствует, а город пользователя 1 снова Almaty. В отдельной транзакции BEGIN; попробуй вставить покупку с отсутствующим user_id (например, 9999): ожидается отказ внешнего ключа. Выполни ROLLBACK после ошибки.

## Python и pandas
В окружении Python с pandas выполни `python -m pip install pandas sqlalchemy "psycopg[binary]"`. [SQLAlchemy PostgreSQL/psycopg](https://docs.sqlalchemy.org/en/20/dialects/postgresql.html) и [pandas.read_sql_query](https://pandas.pydata.org/docs/reference/api/pandas.read_sql_query.html) — пример синхронного подключения.
```python
from getpass import getpass
import pandas as pd
from sqlalchemy import URL, create_engine, text

url = URL.create("postgresql+psycopg", username=input("DB user: "),
                 password=getpass("DB password: "),
                 host="localhost", port=5432, database="ml_sql_lab")
engine = create_engine(url)
with engine.connect() as conn:
    df = pd.read_sql_query(text("SELECT * FROM orders ORDER BY order_id"), conn)
engine.dispose()
print(df.shape)
```
Если локальный порт отличается, укажи свой. Не публикуй пароль или строку подключения с паролем. Ожидается (6, 4); SELECT COUNT(*) из users — 4, orders — 6, сумма amount — 1729. Сохрани SQL и ноутбук/скрипт для следующего урока.

- Изучить [PostgreSQL Tutorial](https://www.postgresql.org/docs/18/tutorial.html), §1.3–1.4, §2.3–2.4, §2.8–2.9, §3.3; [Constraints](https://www.postgresql.org/docs/18/ddl-constraints.html) (PK, FK, UNIQUE, NOT NULL, CHECK). Понимать типы integer, text, date, numeric, базовое назначение транзакций и индексов (по пояснению урока), без оптимизации запросов.
- Создать учебную БД ml_sql_lab и обе таблицы по схеме в уроке. Импортировать приведённые CSV через [psql \copy](https://www.postgresql.org/docs/18/app-psql.html), проверить 4 пользователя, 6 покупок, уникальность ключей, отсутствие нарушений FK и отрицательных сумм; выполнить INSERT, UPDATE, DELETE и проверить ROLLBACK по изменению города, проверить отказ FK на некорректной покупке. Критерий — исходные данные сохранены и проверки проходят.
- Подключить Python к учебной БД через [SQLAlchemy PostgreSQL/psycopg](https://docs.sqlalchemy.org/en/20/dialects/postgresql.html), получить таблицу orders через [pandas.read_sql_query](https://pandas.pydata.org/docs/reference/api/pandas.read_sql_query.html). Критерий — DataFrame размера (6, 4), сумма amount = 1729; SQL и скрипт/ноутбук сохранены без пароля.

#### Урок 24.3. Аналитический SQL и подготовка признаков для ML — 120 мин

## Материал
- [Conditional expressions](https://www.postgresql.org/docs/18/functions-conditional.html) — CASE WHEN и COALESCE. Не заменяй NULL нулём автоматически: 0 заказов — не то же самое, что неизвестный средний чек.
- [Value expressions](https://www.postgresql.org/docs/18/sql-expressions.html) — §4.2.9 Type Casts (CAST).
- Факультативно: [Window functions](https://www.postgresql.org/docs/18/functions-window.html) — LAG, LEAD, накопительный SUM с OVER; при равных датах сортируй по order_id, указывай ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW.
- [Date/time functions](https://www.postgresql.org/docs/18/functions-datetime.html) — DATE_TRUNC, INTERVAL, разница двух DATE в днях.
- Факультативно: [Combining queries](https://www.postgresql.org/docs/18/queries-union.html) — UNION удаляет одинаковые строки, UNION ALL сохраняет их.
- [Feast: Point-in-time joins](https://docs.feast.dev/v0.50-branch/getting-started/concepts/point-in-time-joins) — только идея восстановления состояния признаков на историческую дату; устанавливать Feast не нужно.

## Практика: продолжаем лабораторную 24.2
Здесь цель — подготовить признаки для будущего обучения модели так, как они были бы доступны на историческую дату. Не повторяй импорт: используй ту же базу.
Дата расчёта — DATE '2025-02-01' (начало дня). В этой задаче предполагаем, что запись была доступна сразу в дату события; в реальности надо учитывать и время поступления данных. События с ordered_on >= дате расчёта запрещены. Пользователи, зарегистрированные на эту дату или позже, также исключаются.

## Итоговая задача: одна строка на пользователя
Создай CTE с историей покупок до даты расчёта и отдельный CTE агрегации по user_id. Для исторических покупок посчитай COUNT(order_id), AVG(amount), MAX(ordered_on), количество заказов за [дата расчёта − INTERVAL '30 days', дата расчёта). Используй LEFT JOIN от зарегистрированных пользователей, COALESCE для отсутствующих количеств, CASE WHEN для целочисленного бинарного has_orders (1 при наличии заказов, иначе 0). Количество дней с покупки — дата расчёта минус MAX(ordered_on); если покупок нет, days_since_purchase и avg_order остаются NULL.

Ожидаемый результат (порядок по user_id):

| user_id | total_orders | avg_order | orders_last_30d | days_since_purchase | has_orders |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | 150 | 2 | 7 | 1 |
| 2 | 1 | 80 | 1 | 12 | 1 |
| 3 | 0 | NULL | 0 | NULL | 0 |

Проверь: 3 строки и 3 уникальных user_id, отсутствует пользователь 4. Добавление или изменение покупки пользователя 1 с датой >= '2025-02-01' не меняет ни один признак (проверку можно сделать в транзакции с откатом). Выгрузи SQL-результат в pandas через уже настроенное подключение; сохрани запрос и DataFrame в CSV без индекса. Таргет и обучение модели — этап 2; эти данные только для проверки подготовки признаков.

- Изучить [CASE и COALESCE](https://www.postgresql.org/docs/18/functions-conditional.html), [CAST, §4.2.9](https://www.postgresql.org/docs/18/sql-expressions.html), [DATE_TRUNC и INTERVAL](https://www.postgresql.org/docs/18/functions-datetime.html); понять принцип [point-in-time joins](https://docs.feast.dev/v0.50-branch/getting-started/concepts/point-in-time-joins), без установки Feast. LAG, LEAD, UNION и накопительные агрегаты — в факультативе после урока.
- Собрать итоговую таблицу признаков на 2025-02-01 из users/orders по точному условию и ожидаемой таблице урока: один пользователь — одна строка, 3 уникальных ID, нулевые счётчики и NULL для неизвестных значений, будущие покупки и регистрации исключены. Проверить неизменность признаков при изменении будущей покупки. Получить результат в pandas, сохранить SQL и CSV. Критерий — все поля совпадают с ожидаемой таблицей; модель не обучать.

#### Урок 25. Выборка и меры центральной тенденции — 200 мин

- Изучить материал [Основы статистики, Stepik 76](https://stepik.org/course/76/promo), глава 1, уроки 1.1–1.5: введение, выборка, типы переменных, меры центра и разброса.
- Решить встроенные задания уроков 1.1–1.5 на Stepik.

В [разборе курса](https://ubogoeva.github.io/R4Analytics/posts/review_of_statistics_course.html) прочитай подраздел «Описательные статистики: смещенные и несмещенные оценки».

#### Урок 26. Разброс, квартили, нормальное распределение и ЦПТ — 200 мин

- Изучить материал [Основы статистики, Stepik 76](https://stepik.org/course/76/promo), глава 1, уроки 1.6–1.8: квартили и boxplot, нормальное распределение, ЦПТ.
- Решить встроенные задания уроков 1.6–1.8 на Stepik.

В [разборе курса](https://ubogoeva.github.io/R4Analytics/posts/review_of_statistics_course.html) прочитай подраздел «Баг про центральную предельную теорему».

#### Урок 27. Доверительные интервалы и идея статистического вывода — 200 мин

- Изучить материал [Основы статистики, Stepik 76](https://stepik.org/course/76/promo), глава 1, уроки 1.9–1.10: доверительные интервалы для среднего, статистический вывод и p-value.
- Решить встроенные задания уроков 1.9–1.10 на Stepik.

В [разборе курса](https://ubogoeva.github.io/R4Analytics/posts/review_of_statistics_course.html) прочитай подраздел «Доверительные интервалы, которым нельзя доверять».

### Git

#### Урок 28. Git: репозиторий и подготовка EDA-проекта — 30 мин

- Подготовить репозиторий для Adult Dataset: README, .gitignore и папка notebooks/; сделать commit. Если всё уже есть, переходить к проекту.

При необходимости: Pro Git [§2.1 — создание репозитория](https://git-scm.com/book/ru/v2/%D0%9E%D1%81%D0%BD%D0%BE%D0%B2%D1%8B-Git-%D0%A1%D0%BE%D0%B7%D0%B4%D0%B0%D0%BD%D0%B8%D0%B5-%D1%80%D0%B5%D0%BF%D0%BE%D0%B7%D0%B8%D1%82%D0%BE%D1%80%D0%B8%D1%8F-Git) и [§2.2 — запись изменений](https://git-scm.com/book/ru/v2/%D0%9E%D1%81%D0%BD%D0%BE%D0%B2%D1%8B-Git-%D0%97%D0%B0%D0%BF%D0%B8%D1%81%D1%8C-%D0%B8%D0%B7%D0%BC%D0%B5%D0%BD%D0%B5%D0%BD%D0%B8%D0%B9-%D0%B2-%D1%80%D0%B5%D0%BF%D0%BE%D0%B7%D0%B8%D1%82%D0%BE%D1%80%D0%B8%D0%B9). Можно использовать существующий репозиторий. Критерий: файлы и папка из задания есть в репозитории и сохранены коммитом.

### EDA

#### Урок 29. Итоговый EDA-проект: Adult Dataset (mlcourse.ai) — 600 мин

- Открыть [оригинальное ДЗ №1](https://mlcourse.ai/book/topic01/assignment01_pandas_uci_adult.html) и [Topic 1](https://mlcourse.ai/book/topic01/topic01_pandas_data_analysis.html) — выбор данных, описательная статистика, группировка и сводные таблицы. В Jupyter/Colab выполнить исходную ячейку загрузки CSV и убедиться, что таблица содержит 15 столбцов, включая `age`, `education`, `race`, `sex`, `marital-status`, `hours-per-week`, `native-country`, `salary`.
- №1. Посчитать число строк для каждого значения `sex` (Male/Female). Результат — две частоты; это проверка навыка подсчёта категорий.
- №2. Отобрать строки с `sex = Female` и вычислить среднее значение столбца `age` в годах. Результат — одно число; это проверка фильтрации и агрегации.
- №3. Доля записей с `native-country = Germany` в процентах.
- №4–5. Среднее и стандартное отклонение возраста для групп `salary >50K` и `salary <=50K`.
- №6. Проверить, все ли записи с доходом >50K относятся к одной из категорий образования оригинала: `Bachelors`, `Prof-school`, `Assoc-acdm`, `Assoc-voc`, `Masters`, `Doctorate`. Вернуть вывод на основании данных.
- №7. Получить статистики возраста по расе и полу через groupby и describe; найти максимальный возраст мужчин группы Amer-Indian-Eskimo.
- №8. Сравнить доли дохода >50K среди женатых и остальных мужчин. Женатые — значения `marital-status`, начинающиеся с `Married`. Сравнивать именно доли внутри двух групп мужчин, не абсолютные количества.
- №9. Максимальное значение `hours-per-week`, число людей с этим значением и доля дохода >50K среди них.
- №10. Среднее рабочее время по странам и группам дохода; отдельно результаты для Японии.
- Запустить ноутбук целиком с чистого ядра. Сохранить ответы на все 10 вопросов, README с источником и запуском; сделать commit.

**Оригинальное домашнее задание**
[mlcourse.ai — Demo Assignment 1: Adult Dataset](https://mlcourse.ai/book/topic01/assignment01_pandas_uci_adult.html). [Topic 1: Pandas](https://mlcourse.ai/book/topic01/topic01_pandas_data_analysis.html). [Файл adult.data.csv](https://github.com/Yorko/mlcourse.ai/blob/main/data/adult.data.csv).

Задача урока — научиться исследовать незнакомую таблицу: начать с простых подсчётов и фильтров, затем сравнивать группы, рассчитывать доли и искать связи в данных. Это один оригинальный учебный практикум, а не десять отдельных проектов. Выполни десять вопросов оригинала в одном Jupyter/Colab notebook. Для загрузки данных используй исходную ячейку с DATA_URL из задания. Итог — ноутбук, который запускается с чистого ядра.

Критерий: все десять ответов вычислены кодом, ноутбук запускается с чистого ядра. После самостоятельного решения сверить результаты с [оригинальным разбором Demo Assignment 1](https://mlcourse.ai/book/topic01/assignment01_pandas_uci_adult_solution.html). Отдельная защита не требуется.

#### Урок 30. Визуальный анализ данных — 150 мин

**Оригинальная практика**
[mlcourse.ai Demo Assignment 2](https://mlcourse.ai/book/topic02/assignment02_analyzing_cardiovascular_desease_data.html) — только выбранные части §1.4, §2.1, §2.4. Начни с ячеек импорта и загрузки `mlbootcamp5_train.csv` (раздел до Part 1; разделитель ;). Если URL из ноутбука не открывается, скачай [тот же CSV](https://github.com/Yorko/mlcourse.ai/blob/main/data/mlbootcamp5_train.csv) из репозитория и прочитай локально. Не нужно решать остальные вопросы Part 1 или строить медицинскую модель. Здесь один отдельный ноутбук: очистка данных → матрица корреляций → визуальное сравнение групп. Цель — понимать качество входных данных и графики перед обучением модели, а не исследовать медицину.

Для графиков см. [heatmap](https://seaborn.pydata.org/generated/seaborn.heatmap.html), [countplot](https://seaborn.pydata.org/generated/seaborn.countplot.html). Для фильтрации — [Series.quantile](https://pandas.pydata.org/docs/reference/api/pandas.Series.quantile.html). Возраст в годах подготовь по уточнению §1.2 (возраст в днях разделить на 365,25 и округлить до ближайшего целого); остальную задачу §1.2 пропусти. После собственной попытки сверяйся с [оригинальным разбором](https://mlcourse.ai/book/topic02/assignment02_analyzing_cardiovascular_desease_data_solution.html). Один запускаемый ноутбук, без отдельного отчёта. Это учебный анализ датасета, не медицинские выводы.

- [Demo Assignment 2, §1.4, вопрос 1.7](https://mlcourse.ai/book/topic02/assignment02_analyzing_cardiovascular_desease_data.html): загрузить исходный CSV, отфильтровать записи по правилам оригинала (диастолическое давление выше систолического; рост или вес вне границ 2,5/97,5 процентилей исходной таблицы). Вычислить процент удалённых записей; дальше использовать очищенную таблицу. Сверить ответ с оригинальным разбором.
- [Demo Assignment 2, §2.1, вопрос 2.1](https://mlcourse.ai/book/topic02/assignment02_analyzing_cardiovascular_desease_data.html): построить heatmap корреляций Пирсона по числовым признакам очищенной таблицы, определить пару признаков из вариантов оригинала, наиболее сильно связанных с gender. Критерий — heatmap построен, вычисленный ответ совпадает с разбором; оформление и состав дополнительных производных столбцов могут отличаться.
- [Demo Assignment 2, §2.4, вопрос 2.4](https://mlcourse.ai/book/topic02/assignment02_analyzing_cardiovascular_desease_data.html): округлить возраст до целых лет по уточнению §1.2, построить countplot возраста с разделением по cardio. Выбрать наименьший подходящий возраст из вариантов оригинала, при котором записей с cardio=1 больше, чем с cardio=0. Критерий — график и ответ совпадают с разбором; ноутбук с этими тремя задачами запускается с чистого ядра.

## Факультативы

### Базы данных: нормализация и типы хранения — 45 мин

После: Урок 24.1. Фундамент баз данных (факультатив).

Справочное чтение после 24.1, только если тема осталась непонятной. В обязательном уроке уже разобраны ключевые понятия, поэтому проходить эту карточку отдельно не требуется.

[IBM: Database normalization](https://www.ibm.com/think/topics/database-normalization) — примеры 1NF–3NF и смысл денормализации. [IBM: Database](https://www.ibm.com/think/topics/database) — модели хранения. [OLTP versus OLAP](https://www.ibm.com/think/topics/oltp) — различия нагрузок. [Relationship cardinality](https://www.ibm.com/think/topics/entity-relationship-diagram) — связи и кратность.

- Изучить примеры [IBM: Database normalization](https://www.ibm.com/think/topics/database-normalization) (только 1NF–3NF и денормализация), [Database](https://www.ibm.com/think/topics/database) (SQL/NoSQL), [OLTP versus OLAP](https://www.ibm.com/think/topics/oltp) и [Relationship cardinality](https://www.ibm.com/think/topics/entity-relationship-diagram). Сопоставить их со схемой users/orders. Отдельный отчёт не нужен.

### PostgreSQL: зачем нужны индексы и ACID — 15 мин

После: Урок 24.2. Практическая работа с PostgreSQL (факультатив).

Дополнительное чтение, не практическое задание. [Indexes: Introduction](https://www.postgresql.org/docs/18/indexes-intro.html): индекс помогает некоторым запросам, но усложняет запись; не нужно изучать планы запросов. [Tutorial: Transactions](https://www.postgresql.org/docs/18/tutorial-transactions.html): прочитать пример атомарной группы операций, не изучать изоляцию и блокировки.

- Прочитать [Indexes: Introduction](https://www.postgresql.org/docs/18/indexes-intro.html) и [Tutorial: Transactions](https://www.postgresql.org/docs/18/tutorial-transactions.html); понять, почему наличие индекса не гарантирует ускорения любого запроса и почему группа изменений должна быть атомарной. Без дополнительной сдачи.

### SQL: история событий и накопительные агрегаты — 30 мин

После: Урок 24.3. Аналитический SQL и подготовка признаков для ML (факультатив).

Факультатив. Используй уже созданную лабораторную БД, не повторяй импорт.

[Window functions](https://www.postgresql.org/docs/18/functions-window.html) — LAG, LEAD, накопительный SUM с OVER; при равных датах сортируй по order_id, указывай ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW. [Combining queries](https://www.postgresql.org/docs/18/queries-union.html) — UNION удаляет одинаковые строки, UNION ALL сохраняет их.

Дата расчёта — DATE '2025-02-01' (начало дня). В этой задаче предполагаем, что запись была доступна сразу в дату события; в реальности надо учитывать и время поступления данных. События с ordered_on >= дате расчёта запрещены. Пользователи, зарегистрированные на эту дату или позже, также исключаются.

Сначала потренируй конструкции на одной истории покупок:
1. Отфильтруй историю до даты расчёта и для пользователя 1 отсортируй по ordered_on, order_id. Выведи предыдущую и следующую даты покупки (LAG, LEAD), накопительную сумму и месяц через CAST(DATE_TRUNC('month', ordered_on) AS date). Суммы 50, 150, 450; предыдущие даты NULL, 2024-12-20, 2025-01-10; следующие даты 2025-01-10, 2025-01-25, NULL. LEAD нужен только для анализа последовательности — не используй его как признак, доступный в момент исходного события.
2. Объедини два набора SELECT user_id FROM users WHERE city = 'Almaty' и SELECT user_id FROM users WHERE user_id = 1: UNION возвращает 1 и 3, UNION ALL — 1, 1, 3 (порядок не гарантируется без ORDER BY).

- На данных 24.2 выполнить два запроса из факультатива: история пользователя 1 до 2025-02-01 с [LAG, LEAD и накопительным SUM](https://www.postgresql.org/docs/18/functions-window.html), DATE_TRUNC и CAST; сравнить [UNION и UNION ALL](https://www.postgresql.org/docs/18/queries-union.html). Критерий — даты, накопительные суммы и число строк совпадают с указанными результатами.

### Valid Parentheses — 60 мин

После: Урок 8. Встроенные операции с коллекциями.

- Решить [NeetCode: Valid Parentheses](https://neetcode.io/problems/validate-parentheses/question) на Python.

Критерий — Accepted; если подход незнаком, открой Hints в оригинале.

### Binary Search — 60 мин

После: Урок 8. Встроенные операции с коллекциями.

- Решить [NeetCode: Binary Search](https://neetcode.io/problems/binary-search/question) на Python.

Критерий — Accepted; если подход незнаком, открой Hints в оригинале.

### Матрицы и векторы — 90 мин

После: Урок 30. Визуальный анализ данных.

- Изучить [OpenStax College Algebra 2e, §7.5](https://openstax.org/books/college-algebra-2e/pages/7-5-matrices-and-matrix-operations): размеры матриц и Matrix Multiplication; [Calculus 3, §2.3](https://openstax.org/books/calculus-volume-3/pages/2-3-the-dot-product): только определение скалярного произведения.
- Решить оригинальные упражнения §7.5 №19 (произведение матриц) и §2.3 №123 и 125 (скалярное произведение); сверить с ответами по номерам на страницах учебника.

### Нормы — 60 мин

После: Урок 30. Визуальный анализ данных.

- Изучить [Computational Optimization for AI, глава 1](https://akyrillidis.github.io/books/comp282/read/chapter-1.html): только §1.5.1–1.5.4 (нормы L1, L2, L∞).
- Решить оригинальное упражнение E3 (Norm Calculation) в конце главы 1: найти L1, L2 и L∞. Сверить по определениям из §1.5.2–1.5.4; при желании проверить через `numpy.linalg.norm` с `ord=1`, `ord=2` и `ord=np.inf`.

### Производные — 90 мин

После: Урок 30. Визуальный анализ данных.

- Изучить [OpenStax Calculus 1, §3.1](https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative): смысл производной; [§3.3 Differentiation Rules](https://openstax.org/books/calculus-volume-1/pages/3-3-differentiation-rules): правила константы, степени, суммы и умножения на константу.
- Решить §3.3 №107 и 109; сверить с ответами учебника по номерам.

### Оптимизация одной переменной — 90 мин

После: Урок 30. Визуальный анализ данных.

- Изучить [OpenStax Calculus 1, §4.3 Maxima and Minima](https://openstax.org/books/calculus-volume-1/pages/4-3-maxima-and-minima): локальные и абсолютные экстремумы, критические точки, метод замкнутого интервала.
- Решить §4.3 №129: найти экстремумы квадратичной функции; сверить с ответом учебника.

### Функции нескольких переменных — 60 мин

После: Урок 30. Визуальный анализ данных.

- Изучить [OpenStax Calculus 3, §4.1 Functions of Several Variables](https://openstax.org/books/calculus-volume-3/pages/4-1-functions-of-several-variables): Functions of Two Variables; [§4.3 Partial Derivatives](https://openstax.org/books/calculus-volume-3/pages/4-3-partial-derivatives): только первые частные производные по x и y.
- Решить §4.1 №1 и первую часть Example 4.15 в §4.3: найти обе частные производные многочлена, считая вторую переменную константой. Сначала решить самостоятельно, затем сверить с ответом №1 и разбором Example 4.15. Не переходить к производным высших порядков.

### Градиент — 90 мин

После: Урок 30. Визуальный анализ данных.

- Изучить [OpenStax Calculus 3, §4.6 Directional Derivatives and the Gradient](https://openstax.org/books/calculus-volume-3/pages/4-6-directional-derivatives-and-the-gradient): определение градиента и смысл направления наибольшего роста. Не читать доказательства, касательные к линиям уровня и трёхмерные обобщения.
- Решить оригинальное упражнение §4.6 №280: получить обе компоненты градиента и вычислить их в точке P(1, 2). Проверить подстановкой координат в полученные частные производные.
