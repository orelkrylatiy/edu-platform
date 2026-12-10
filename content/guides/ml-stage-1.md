# Этап 1 — База Data

**Основной маршрут: 49 ч 30 мин.** Знакомые базовые уроки необязательны. С повторением: 51 ч 35 мин. Дополнительно: 18 ч (математика, алгоритмы, mock; без двойного учета уже решенных задач).

## Как учиться
Открыть указанный материал, выполнить точные задания, проверить результат на платформе или локальными тестами. Никаких обязательных рапортов. Знакомые базовые уроки помечены необязательными; при необходимости вернуться к ним. Если задание уже принято, повторять его в другом разделе не нужно. После изменения содержания старые галочки не считаются доказательством выполнения новых задач.

## Обязательный маршрут

| Блок | Ориентир | Практика |
|---|---:|---|
| Python | 15 ч | HackerRank, LeetCode, локальные тесты |
| SQL | 14 ч | Karpov и три задачи DataLemur |
| Статистика | 10 ч | Stepik, глава 1 |
| Git и EDA | 10 ч 30 мин | Оригинальное ДЗ Adult Dataset |

## Конкретные уроки и задания

### Урок 1. Ввод, вывод, числа и строки — 15 мин (по необходимости)
- Повторение по необходимости: [параграф 2.1](https://education.yandex.ru/handbook/python/article/vvod-i-vyvod-dannykh-operatsii-s-chislami-strokami-formatirovaniye). Преобразования типов, числовые операции и форматирование.
- Решить [Python: Division](https://www.hackerrank.com/challenges/python-division/problem) на Python 3. Критерий: все тесты приняты площадкой.

### Урок 2. Условный оператор — 15 мин (по необходимости)
- Повторение по необходимости: [параграф 2.2](https://education.yandex.ru/handbook/python/article/uslovnyy-operator). Условия и граничные значения.
- Решить [Python If-Else](https://www.hackerrank.com/challenges/py-if-else/problem) на Python 3. Критерий: все тесты приняты площадкой.

### Урок 3. Циклы — 15 мин (по необходимости)
- Повторение по необходимости: [параграф 2.3](https://education.yandex.ru/handbook/python/article/cikly). Цикл и range.
- Решить [Loops](https://www.hackerrank.com/challenges/python-loops/problem) на Python 3. Критерий: все тесты приняты площадкой.

### Урок 4. Вложенные циклы — 20 мин (по необходимости)
- Повторение по необходимости: [параграф 2.4](https://education.yandex.ru/handbook/python/article/vlozhennye-cikly). Перебор сочетаний; допустимо обычными вложенными циклами для этого урока, если площадка принимает такой код.
- Решить [List Comprehensions](https://www.hackerrank.com/challenges/list-comprehensions/problem) на Python 3. Критерий: все тесты приняты площадкой.

### Урок 5. Чему вы научились — 10 мин (по необходимости)
- Повторение по необходимости: [§2.5](https://education.yandex.ru/handbook/python/article/2.5.chemu-vi-nauchilis). Итог базовых конструкций. Если они знакомы, весь урок можно пропустить.

### Урок 6. Строки, кортежи, списки — 20 мин (по необходимости)
- Повторение по необходимости: [параграф 3.1](https://education.yandex.ru/handbook/python/article/stroki-kortezhi-spiski). Строки, срезы и списки. Не решать повторно, если задача уже принята в алгоритмах.
- Решить [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) на Python 3. Критерий: все тесты приняты площадкой. Уже принятое решение из блока алгоритмов повторно не выполнять.

### Урок 7. Множества и словари — 45 мин
- [параграф 3.2](https://education.yandex.ru/handbook/python/article/mnozhestva-slovari). Множества и словари. Это также первые три задачи блока алгоритмов; одно принятое решение засчитывается в обоих местах.
- Решить [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) на Python 3. Критерий: все тесты приняты площадкой. Уже принятое решение из блока алгоритмов повторно не выполнять.
- Решить [Valid Anagram](https://leetcode.com/problems/valid-anagram/) на Python 3. Критерий: все тесты приняты площадкой. Уже принятое решение из блока алгоритмов повторно не выполнять.
- Решить [Two Sum](https://leetcode.com/problems/two-sum/) на Python 3. Критерий: все тесты приняты площадкой. Уже принятое решение из блока алгоритмов повторно не выполнять.

### Урок 8. Списочные выражения и память — 60 мин
- [параграф 3.3](https://education.yandex.ru/handbook/python/article/spisochnye-vyrazheniya-model-pamyati-dlya-tipov-yazyka-python). Списочные выражения, изменяемость, ссылки, поверхностное копирование.
- Решить [List Comprehensions](https://www.hackerrank.com/challenges/list-comprehensions/problem) на Python 3. Критерий: все тесты приняты площадкой.
- Локальная мини-задача (добавлена редактором): создать `a=[[1,2],[3]]`, `b=a.copy()`, `d=copy.deepcopy(a)`. Изменить `b[0]`, добавив 9. Проверить через assert: внешний список b не является a, вложенный список b[0] является a[0], d остался равен [[1,2],[3]]. Объяснить, почему.

### Урок 9. Встроенные операции с коллекциями — 60 мин
- [параграф 3.4](https://education.yandex.ru/handbook/python/article/vstroennye-vozmozhnosti-po-rabote-s-kollekciyami). zip, enumerate, итераторы и itertools.
- Решить [Zipped!](https://www.hackerrank.com/challenges/zipped/problem) на Python 3. Критерий: все тесты приняты площадкой.
- Решить [itertools.product()](https://www.hackerrank.com/challenges/itertools-product/problem) на Python 3. Критерий: все тесты приняты площадкой.
- Решить [itertools.combinations()](https://www.hackerrank.com/challenges/itertools-combinations/problem) на Python 3. Критерий: все тесты приняты площадкой.

### Урок 10. Функции и область видимости — 30 мин (по необходимости)
- Повторение по необходимости: [параграф 4.1](https://education.yandex.ru/handbook/python/article/funkcii-oblasti-vidimosti-peredacha-parametrov-v-funkcii). def, return и область видимости; при уверенном знании урок можно пропустить.
- Решить [Write a function](https://www.hackerrank.com/challenges/write-a-function/problem) на Python 3. Критерий: все тесты приняты площадкой.

### Урок 11. Аргументы и лямбда-функции — 60 мин
- [параграф 4.2](https://education.yandex.ru/handbook/python/article/pozicionnye-i-imenovannye-argumenty-funkcii-vysshih-poryadkov-lyambda-funkcii). lambda, функции высшего порядка, позиционные и именованные аргументы.
- Решить [Map and Lambda Function](https://www.hackerrank.com/challenges/map-and-lambda-expression/problem) на Python 3. Критерий: все тесты приняты площадкой.
- Локальная мини-задача (редакторская): реализовать `summarize(*values, scale=1, **meta)`, возвращающую `(sum(values)*scale, meta)`. Проверить вызовы `summarize(2,3,scale=2,source='test')` и `summarize()`: результаты `(10, {'source':'test'})` и `(0,{})`. Без глобального состояния.

### Урок 12. Классы и методы — 60 мин
- [параграф 5.1](https://education.yandex.ru/handbook/python/article/obuektnaya-model-python-klassy-polya-i-metody). Классы, конструктор, методы, независимость экземпляров.
- Решить [Classes: Dealing with Complex Numbers](https://www.hackerrank.com/challenges/class-1-dealing-with-complex-numbers/problem) на Python 3. Критерий: все тесты приняты площадкой.

### Урок 13. Наследование и переопределение — 30 мин
- [параграф 5.2](https://education.yandex.ru/handbook/python/article/volshebnye-metody-pereopredelenie-metodov-nasledovanie). Наследование и вызов родительского конструктора. Выбрать Python 3.
- Решить [Day 12: Inheritance](https://www.hackerrank.com/challenges/30-inheritance/problem) на Python 3. Критерий: все тесты приняты площадкой.

### Урок 14. Исключения и модули — 45 мин
- [параграф 5.3](https://education.yandex.ru/handbook/python/article/model-isklyuchenij-python-try-except-else-finally-moduli). ValueError, ZeroDivisionError, импорт и обработка исключений.
- Решить [Exceptions](https://www.hackerrank.com/challenges/exceptions/problem) на Python 3. Критерий: все тесты приняты площадкой.

### Урок 15. NumPy — 240 мин
- [параграф 6.1](https://education.yandex.ru/handbook/python/article/moduli-math-i-numpy). shape, индексация, оси, reshape, транспонирование, агрегаты, векторизация.
- Решить [Shape and Reshape](https://www.hackerrank.com/challenges/np-shape-reshape/problem) на Python 3. Критерий: все тесты приняты площадкой.
- Решить [Transpose and Flatten](https://www.hackerrank.com/challenges/np-transpose-and-flatten/problem) на Python 3. Критерий: все тесты приняты площадкой.
- Решить [Sum and Prod](https://www.hackerrank.com/challenges/np-sum-and-prod/problem) на Python 3. Критерий: все тесты приняты площадкой.
- Решить [Mean, Var, and Std](https://www.hackerrank.com/challenges/np-mean-var-and-std/problem) на Python 3. Критерий: все тесты приняты площадкой.
- Локальная мини-задача (редакторская): для `x=np.array([[1.,2.,3.],[4.,5.,6.]])` вычесть из каждого столбца его среднее без цикла. Проверить shape (2,3) и нулевые средние столбцов через np.allclose. Не изменять исходный x.

### Урок 16. pandas — 300 мин
- [параграф 6.2](https://education.yandex.ru/handbook/python/article/modul-pandas). DataFrame, фильтрация, пропуски, groupby, merge. В задачах LeetCode выбирать Pandas/Python, не SQL.
- Решить [Select Data](https://leetcode.com/problems/select-data/) на Python 3 (Pandas). Критерий: все тесты приняты площадкой.
- Решить [Drop Missing Data](https://leetcode.com/problems/drop-missing-data/) на Python 3 (Pandas). Критерий: все тесты приняты площадкой.
- Решить [Group Sold Products By The Date](https://leetcode.com/problems/group-sold-products-by-the-date/) на Python 3 (Pandas). Критерий: все тесты приняты площадкой.
- Решить [Combine Two Tables](https://leetcode.com/problems/combine-two-tables/) на Python 3 (Pandas). Критерий: все тесты приняты площадкой.
- Локальная мини-задача (редакторская): прочитать CSV из `io.StringIO('group,value\nA,2\nA,\nB,4\n')` через pandas. Получить среднее по group и число пропусков в value по group. Проверить A=2.0, B=4.0, пропуски A=1 и B=0. Работа с реальным датасетом — в итоговом ДЗ.

### Урок 17. Знакомство с продуктом — 30 мин
- Открыть [Karpov Courses: Симулятор SQL](https://karpov.courses/simulator-sql) → «Изучаем основы SQL» → «Знакомство с продуктом». Пройти объяснение и примеры.
- Выполнить все обязательные встроенные задания модуля «Знакомство с продуктом» в порядке курса. Если в модуле только вводные шаги, завершить их. Критерий — принятие площадкой.

### Урок 18. Базовые запросы — 90 мин
- Открыть [Karpov Courses: Симулятор SQL](https://karpov.courses/simulator-sql) → «Изучаем основы SQL» → «Базовые запросы». Пройти объяснение и примеры.
- Выполнить все обязательные встроенные задания модуля «Базовые запросы» в порядке курса. Критерий — принятие площадкой.

### Урок 19. Фильтрация данных — 120 мин
- Открыть [Karpov Courses: Симулятор SQL](https://karpov.courses/simulator-sql) → «Изучаем основы SQL» → «Фильтрация данных». Пройти объяснение и примеры.
- Выполнить все обязательные встроенные задания модуля «Фильтрация данных» в порядке курса. Критерий — принятие площадкой.

### Урок 20. Агрегация данных — 120 мин
- Открыть [Karpov Courses: Симулятор SQL](https://karpov.courses/simulator-sql) → «Изучаем основы SQL» → «Агрегация данных». Пройти объяснение и примеры.
- Выполнить все обязательные встроенные задания модуля «Агрегация данных» в порядке курса. Критерий — принятие площадкой.

### Урок 21. Группировка данных — 120 мин
- Открыть [Karpov Courses: Симулятор SQL](https://karpov.courses/simulator-sql) → «Изучаем основы SQL» → «Группировка данных». Пройти объяснение и примеры.
- Выполнить все обязательные встроенные задания модуля «Группировка данных» в порядке курса. Критерий — принятие площадкой.

### Урок 22. Подзапросы — 120 мин
- Открыть [Karpov Courses: Симулятор SQL](https://karpov.courses/simulator-sql) → «Изучаем основы SQL» → «Подзапросы». Пройти объяснение и примеры.
- Выполнить все обязательные встроенные задания модуля «Подзапросы» в порядке курса. Критерий — принятие площадкой.

### Урок 23. Объединение таблиц — 120 мин
- Открыть [Karpov Courses: Симулятор SQL](https://karpov.courses/simulator-sql) → «Изучаем основы SQL» → «Объединение таблиц». Пройти объяснение и примеры.
- Выполнить все обязательные встроенные задания модуля «Объединение таблиц» в порядке курса. Критерий — принятие площадкой.

### Урок 24. Закрепление SQL: три задачи DataLemur — 120 мин
- Решить [Data Science Skills](https://datalemur.com/questions/matching-skills) на PostgreSQL. Критерий — Accepted.
- Решить [Page With No Likes](https://datalemur.com/questions/sql-page-with-no-likes) на PostgreSQL. Критерий — Accepted.
- Решить [Histogram of Tweets](https://datalemur.com/questions/sql-histogram-tweets) на PostgreSQL. Критерий — Accepted.

### Урок 25. Выборка и меры центральной тенденции — 200 мин
- Пройти [Stepik 76](https://stepik.org/course/76/promo) → глава 1 → уроки 1.1–1.5. Введение, выборка, типы переменных, меры центра и разброса.
- Решить встроенные обязательные упражнения уроков 1.1–1.5 в порядке Stepik; критерий — принятые ответы.

### Урок 26. Разброс, квартили, нормальное распределение и ЦПТ — 200 мин
- Пройти [Stepik 76](https://stepik.org/course/76/promo) → глава 1 → уроки 1.6–1.8. Квартили, нормальное распределение, ЦПТ.
- Решить встроенные обязательные упражнения уроков 1.6–1.8 в порядке Stepik; критерий — принятые ответы.

### Урок 27. Доверительные интервалы и идея статистического вывода — 200 мин
- Пройти [Stepik 76](https://stepik.org/course/76/promo) → глава 1 → уроки 1.9–1.10. Доверительные интервалы и статистический вывод.
- Решить встроенные обязательные упражнения уроков 1.9–1.10 в порядке Stepik; критерий — принятые ответы.

### Урок 28. Git: репозиторий и подготовка EDA-проекта — 30 мин
- Создать README, .gitignore и notebooks/ (пустую папку сохранить через .gitkeep). Сделать один commit; проверить git log. Если уже есть учебный репозиторий, использовать его.

### Урок 29. Итоговый EDA-проект: Adult Dataset (mlcourse.ai) — 600 мин
- Прочитать [Topic 1](https://mlcourse.ai/book/topic01/topic01_pandas_data_analysis.html): разделы об основных операциях pandas (индексация, группировка, сводные таблицы). Открыть [оригинальное ДЗ](https://mlcourse.ai/book/topic01/assignment01_pandas_uci_adult.html) в Colab или Jupyter. Загрузить adult.data.csv по адресу из исходного задания; проверить структуру данных.
- Вопрос 1 оригинала: подсчитать записи по полу.
- Вопрос 2: средний возраст женщин.
- Вопрос 3: доля записей с Германией в native-country.
- Вопросы 4–5: сравнить среднее и стандартное отклонение возраста по двум группам дохода.
- Вопрос 6: проверить утверждение об образовании для группы с высоким доходом; использовать список категорий из условия.
- Вопрос 7: сгруппировать возраст по race и sex, применить describe(), найти указанный в условии максимум.
- Вопрос 8: сравнить доли высокого дохода у женатых и неженатых мужчин, используя определение marital-status из исходного задания.
- Вопрос 9: максимальная рабочая неделя, число людей с этим значением и доля высокого дохода среди них.
- Вопрос 10: сравнить среднее рабочее время по странам и группам дохода; отдельно получить значения для Японии.
- Перезапустить ядро и выполнить все ячейки без ошибок; сохранить ноутбук, README с источником/запуском и 3–5 выводами; сделать commit.

## Дополнительная практика

### Матрицы и векторы — 90 мин
- Изучить [Vectors](https://www.3blue1brown.com/lessons/vectors/), [Linear transformations](https://www.3blue1brown.com/lessons/linear-transformations/) и [Dot products](https://www.3blue1brown.com/lessons/dot-products/).
- Вычислить вручную: (1) скалярное произведение (2,-1,3) и (4,0,-2); (2) произведение матрицы [[1,2],[3,4]] на вектор [2,-1]. Затем проверить через np.dot и оператор @. Не использовать NumPy до ручного решения.

### Нормы — 60 мин
- Изучить [OpenStax 2.2 Vectors in Three Dimensions](https://openstax.org/books/calculus-volume-3/pages/2-2-vectors-in-three-dimensions) — часть о длине вектора.
- Для v=(-3,4,0) вручную вычислить L1 и L2; для u=(2,-2,1) вычислить обе нормы и сравнить. Проверить через np.linalg.norm с ord=1 и ord=2.

### Производные — 90 мин
- Изучить [3Blue1Brown: The paradox of the derivative](https://www.3blue1brown.com/lessons/derivatives/).
- Вычислить производную f(x)=3x²-2x+1 и ее значение при x=2; для g(x)=x³ вычислить производную при x=-1. Сравнить с центральной разностью (f(x+h)-f(x-h))/(2h), h=1e-5, абсолютная ошибка < 1e-4.

### Оптимизация одной переменной — 90 мин
- Изучить [OpenStax 4.3 Maxima and Minima](https://openstax.org/books/calculus-volume-1/pages/4-3-maxima-and-minima) — critical points и local extrema.
- Найти минимум f(x)=(x-3)²+2 через f'(x)=0 и объяснить, почему это минимум. Для g(x)=2x²+8x+1 найти вершину и значение функции; проверить подстановкой соседних точек x±0.1.

### Функции нескольких переменных — 60 мин
- Изучить [OpenStax 4.1 Functions of Several Variables](https://openstax.org/books/calculus-volume-3/pages/4-1-functions-of-several-variables) — Functions of Two Variables; [4.3 Partial Derivatives](https://openstax.org/books/calculus-volume-3/pages/4-3-partial-derivatives) — Derivatives of a Function of Two Variables.
- Для f(x,y)=x²+3xy+y² найти обе частные производные и вычислить их в (1,2). Проверить каждую центральной разностью, изменяя только соответствующую координату; ошибка <1e-4.

### Градиент — 90 мин
- Изучить [OpenStax 4.6 Directional Derivatives and the Gradient](https://openstax.org/books/calculus-volume-3/pages/4-6-directional-derivatives-and-the-gradient) — Gradient; [3Blue1Brown: Gradient descent](https://www.3blue1brown.com/lessons/gradient-descent/).
- Для f(x,y)=(x-2)²+(y+1)² вычислить градиент в (0,0), сделать один шаг против градиента с learning rate 0.1. Затем написать цикл из 20 шагов с тем же rate и проверить: loss монотонно уменьшается и финальный loss <0.001.

### Contains Duplicate — 60 мин
- Решить [NeetCode: Contains Duplicate](https://neetcode.io/problems/duplicate-integer) на Python, проверить примеры из условия и отправить. Критерий — Accepted и объяснение сложности. Если уже принята в Python-блоке, повтор не нужен.

### Valid Anagram — 60 мин
- Решить [NeetCode: Valid Anagram](https://neetcode.io/problems/is-anagram) на Python, проверить примеры из условия и отправить. Критерий — Accepted и объяснение сложности. Если уже принята в Python-блоке, повтор не нужен.

### Two Sum — 60 мин
- Решить [NeetCode: Two Sum](https://neetcode.io/problems/two-integer-sum) на Python, проверить примеры из условия и отправить. Критерий — Accepted и объяснение сложности. Если уже принята в Python-блоке, повтор не нужен.

### Valid Palindrome — 60 мин
- Решить [NeetCode: Valid Palindrome](https://neetcode.io/problems/is-palindrome) на Python, проверить примеры из условия и отправить. Критерий — Accepted и объяснение сложности. Если уже принята в Python-блоке, повтор не нужен.

### Valid Parentheses — 60 мин
- Решить [NeetCode: Valid Parentheses](https://neetcode.io/problems/validate-parentheses) на Python, проверить примеры из условия и отправить. Критерий — Accepted и объяснение сложности. Если уже принята в Python-блоке, повтор не нужен.

### Binary Search — 60 мин
- Решить [NeetCode: Binary Search](https://neetcode.io/problems/binary-search) на Python, проверить примеры из условия и отправить. Критерий — Accepted и объяснение сложности. Если уже принята в Python-блоке, повтор не нужен.

### Mock №1: Python и алгоритмы — 30 мин
- Live coding: написать `counts(items)` для списка строк, возвращающую словарь частот. Проверить [], ['x','x','y'] и ['']. Затем предсказать результат изменения вложенного списка после shallow copy; объяснить default mutable argument и сложность counts. Критерий: три теста проходят, ответы объяснены без подсказок.

### Mock №2: SQL — 30 мин
- Таблицы `users(id,city)` и `orders(id,user_id,amount)`: (1) получить город и сумму заказов по городу; (2) найти id пользователей без заказов; (3) вывести id пользователей с минимум двумя заказами. Данные для проверки: users=(1,A),(2,A),(3,B); orders=(10,1,20),(11,1,30),(12,2,5). Критерий: результаты соответственно A=55 (города без заказов не включать), id=3 и id=1; объяснить дубликаты и NULL. Ответы сверяет интервьюер после попытки.

### Mock №3: работа с данными — 30 мин
- На массиве [[1,2],[3,4]] получить средние по столбцам; на DataFrame group=['A','A','B'], value=[2,None,4] получить число строк и среднее по каждой группе. Затем объяснить difference count/size, axis и пропуски. Критерий: код выполняется, ответы соответствуют данным, нет подсказок.

### Mock №4: итоговая защита — 60 мин
- Открыть собственный Adult Dataset notebook: объяснить решения вопросов 4, 8 и 9, запустить все ячейки, без подсказок написать группировку `native-country` с долей дохода >50K. Объяснить, почему маленькие группы могут давать нестабильные доли; ответить на вопросы о выборочной дисперсии и JOIN. Критерий: ноутбук воспроизводится, новая группировка корректна, нет критичных непонятых ответов.

### Резерв: повторная проверка — 90 мин
- Только если предыдущий mock выявил пробел: повторить конкретный не пройденный пункт из его сценария после исправления. Если все пройдено, пропустить. Никакого отдельного отчета.

## Условия перехода
Принятые упражнения Python/SQL, завершенная глава Stepik, воспроизводимый ноутбук Adult Dataset с самостоятельными ответами; рекомендованы четыре mock-проверки. Часы — плановый ориентир. При необходимости восполнить математические пробелы до линейных моделей. Не изучать темы следующего этапа преждевременно.

## Ограничения проверки
Условия закрытых заданий ментора и внутренние ID Karpov/Stepik/Яндекс Контеста недоступны без авторизации. Яндекс оставлен источником теории, задания заменены прямыми ссылками. Локальные упражнения и mock-сценарии составлены редактором. Автопроверка аккаунтов и полный runtime test не выполнялись. Публикация приложения требует отдельного ревью и обновления content.lock.
