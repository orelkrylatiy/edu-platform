// Source-first review bank. Original source exercises are paraphrased and scoped for recall;
// examples and documentation checks are labelled separately. Transfer prompts are not external exercises.
// Stable IDs preserve the history of unchanged cards. Retired IDs are never reused.
export const reviewBank = [
  {
    "id": "r1-divmod",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-21",
    "module": "Python",
    "skill": "integer-operators",
    "title": "HackerRank: остаток и частное",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "HackerRank · Mod Divmod",
      "url": "https://www.hackerrank.com/challenges/python-mod-divmod/problem",
      "scope": "Task"
    },
    "prompt": "Для двух целых чисел из входа выведи целое частное, остаток и пару этих значений. Напиши решение на Python 3.",
    "solution": "a = int(input())\nb = int(input())\nprint(a // b)\nprint(a % b)\nprint(divmod(a, b))",
    "checks": "Три строки в установленном порядке; b ненулевое."
  },
  {
    "id": "r1-ifelse",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-22",
    "module": "Python",
    "skill": "branching",
    "title": "HackerRank: условие и чётность",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "HackerRank · Python If-Else",
      "url": "https://www.hackerrank.com/challenges/py-if-else/problem",
      "scope": "Task"
    },
    "prompt": "В исходной задаче требуется классифицировать положительное целое по чётности и диапазонам. Запиши условия, используй точные границы 2–5, 6–20 и >20 из авторской страницы; не пересдавай задачу.",
    "solution": "if n % 2 or 6 <= n <= 20:\n    print('Weird')\nelse:\n    print('Not Weird')",
    "checks": "Нечётные и чётные 6–20 относятся к Weird; остальные допустимые чётные — Not Weird."
  },
  {
    "id": "r1-loops",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-23",
    "module": "Python",
    "skill": "loops",
    "title": "HackerRank: квадраты в цикле",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "HackerRank · Loops",
      "url": "https://www.hackerrank.com/challenges/python-loops/problem",
      "scope": "Task"
    },
    "prompt": "Для n из входа выведи квадраты целых от нуля до n−1, каждый на отдельной строке.",
    "solution": "for i in range(n):\n    print(i * i)",
    "checks": "Верхняя граница не включена; порядок верный."
  },
  {
    "id": "py-nested-loops",
    "lessonId": "ml-foundations-py-24",
    "module": "Python",
    "title": "Просуммировать матрицу",
    "minutes": 2,
    "prompt": "Дана матрица [[2, 4, 6], [1, 3, 5]]. Используя два вложенных цикла (без sum и NumPy), вычисли сумму всех элементов.",
    "starter": "matrix = [[2, 4, 6], [1, 3, 5]]\ntotal = 0\n# два цикла",
    "solution": "matrix = [[2, 4, 6], [1, 3, 5]]\ntotal = 0\nfor row in matrix:\n    for value in row:\n        total += value\nassert total == 21",
    "checks": "Внешний цикл проходит по строкам, внутренний — по элементам строки; результат 21.",
    "courseId": "ml-foundations",
    "skill": "nested-loops",
    "sourceKind": "transfer"
  },
  {
    "id": "r1-swapcase",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-31",
    "module": "Python",
    "skill": "string-methods",
    "title": "HackerRank: смена регистра",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "HackerRank · sWAP cASE",
      "url": "https://www.hackerrank.com/challenges/swap-case/problem",
      "scope": "Task"
    },
    "prompt": "Допиши swap_case(s): поменяй регистр букв на противоположный, оставь остальные символы без изменений.",
    "solution": "def swap_case(s):\n    return s.swapcase()",
    "checks": "Вернуть строку; цифры и пробелы не меняются."
  },
  {
    "id": "py-dicts",
    "lessonId": "ml-foundations-py-32",
    "module": "Python",
    "title": "Посчитать частоты событий",
    "minutes": 3,
    "prompt": "Дан список событий: [\"login\", \"purchase\", \"login\", \"logout\", \"purchase\", \"login\"]. Построй словарь частот. Ожидаемый результат: login — 3, purchase — 2, logout — 1.",
    "starter": "events = [\"login\", \"purchase\", \"login\", \"logout\", \"purchase\", \"login\"]\ncounts = {}\n# твой код",
    "solution": "counts = {}\nfor event in events:\n    counts[event] = counts.get(event, 0) + 1\nassert counts == {\"login\": 3, \"purchase\": 2, \"logout\": 1}",
    "checks": "Ключ — название события, значение увеличивается на единицу; допустим Counter.",
    "courseId": "ml-foundations",
    "skill": "dict-frequency",
    "sourceKind": "transfer"
  },
  {
    "id": "r1-set-add",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-32",
    "module": "Python",
    "skill": "set-unique",
    "title": "HackerRank: уникальные страны",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "HackerRank · Set .add()",
      "url": "https://www.hackerrank.com/challenges/py-set-add/problem",
      "scope": "Task"
    },
    "prompt": "Из n названий стран (по одному на строку) посчитай число различных названий с помощью множества.",
    "solution": "countries = set()\nfor _ in range(int(input())):\n    countries.add(input())\nprint(len(countries))",
    "checks": "Повторные названия не увеличивают счётчик."
  },
  {
    "id": "r1-comprehension",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-33",
    "module": "Python",
    "skill": "comprehension",
    "title": "HackerRank: составить координаты",
    "minutes": 3,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "HackerRank · List Comprehensions",
      "url": "https://www.hackerrank.com/challenges/list-comprehensions/problem",
      "scope": "Task"
    },
    "prompt": "Для x,y,z и n из оригинального условия перечисли координаты в пределах 0..x, 0..y, 0..z, сумма которых не равна n. Используй comprehension.",
    "solution": "coords = [[i,j,k] for i in range(x+1) for j in range(y+1) for k in range(z+1) if i+j+k != n]\nprint(coords)",
    "checks": "Верхние границы включены; порядок i,j,k; исключить только сумму n."
  },
  {
    "id": "r1-copy",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-33",
    "module": "Python",
    "skill": "copy-mutable",
    "title": "Python docs: копирование вложенных объектов",
    "minutes": 2,
    "sourceKind": "reference",
    "sourceExercise": {
      "label": "Python · copy",
      "url": "https://docs.python.org/3/library/copy.html",
      "scope": "Shallow and deep copy"
    },
    "prompt": "В документации сказано, что присваивание не копирует объект. Чем отличаются a=b, copy.copy(b) и copy.deepcopy(b) для вложенного списка?",
    "solution": "a=b — общая ссылка; shallow copy — новая внешняя структура, вложенные объекты общие; deep copy рекурсивно копирует вложенные объекты.",
    "checks": "Различать изменение внешнего списка и вложенного элемента."
  },
  {
    "id": "r1-zip",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-34",
    "module": "Python",
    "skill": "zip",
    "title": "HackerRank: средние баллы",
    "minutes": 3,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "HackerRank · Zipped!",
      "url": "https://www.hackerrank.com/challenges/zipped/problem",
      "scope": "Task"
    },
    "prompt": "В авторской таблице каждая строка — предмет, каждый столбец — студент. Запиши код для среднего балла каждого студента с zip, не переписывая чтение данных.",
    "solution": "for student_scores in zip(*marks):\n    print(sum(student_scores) / len(student_scores))",
    "checks": "Использовать распаковку списка предметов; среднее для столбца, не строки."
  },
  {
    "id": "r1-itertools",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-34",
    "module": "Python",
    "skill": "cartesian-product",
    "title": "HackerRank: декартово произведение",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "HackerRank · itertools.product()",
      "url": "https://www.hackerrank.com/challenges/itertools-product/problem",
      "scope": "Task"
    },
    "prompt": "Даны два отсортированных списка A и B. Выведи пары декартова произведения в порядке автора.",
    "solution": "from itertools import product\nprint(*product(A, B))",
    "checks": "Все |A|×|B| пар; не zip."
  },
  {
    "id": "r1-leap",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-41",
    "module": "Python",
    "skill": "function-return",
    "title": "HackerRank: високосный год",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "HackerRank · Write a function",
      "url": "https://www.hackerrank.com/challenges/write-a-function/problem",
      "scope": "Task"
    },
    "prompt": "Реализуй is_leap(year) из оригинальной задачи. Вспомни правила делимости на 4, 100 и 400.",
    "solution": "def is_leap(year):\n    return year % 400 == 0 or (year % 4 == 0 and year % 100 != 0)",
    "checks": "2000 → True; 1900 → False; 2024 → True; возвращается bool."
  },
  {
    "id": "py-lambda",
    "lessonId": "ml-foundations-py-42",
    "module": "Python",
    "title": "Отсортировать записи по двум ключам",
    "minutes": 3,
    "prompt": "Есть записи сотрудников: [{\"name\":\"Ira\",\"score\":80}, {\"name\":\"Max\",\"score\":95}, {\"name\":\"Ann\",\"score\":95}]. Отсортируй по score по убыванию, а при равенстве — по name по возрастанию. Используй sorted и lambda.",
    "starter": "employees = [{\"name\":\"Ira\",\"score\":80}, {\"name\":\"Max\",\"score\":95}, {\"name\":\"Ann\",\"score\":95}]\n# твой код",
    "solution": "result = sorted(employees, key=lambda row: (-row[\"score\"], row[\"name\"]))",
    "checks": "Ключ сортировки: отрицательный score и затем name; порядок: Ann, Max, Ira.",
    "courseId": "ml-foundations",
    "skill": "lambda-sort",
    "sourceKind": "transfer"
  },
  {
    "id": "py-classes",
    "lessonId": "ml-foundations-py-51",
    "module": "Python",
    "title": "Создать класс счётчика",
    "minutes": 3,
    "prompt": "Создай класс SessionCounter. При создании count равен 0. Метод add() увеличивает count на 1. Метод reset() возвращает count к 0. Покажи короткий пример использования.",
    "starter": "class SessionCounter:\n    # твой код",
    "solution": "class SessionCounter:\n    def __init__(self):\n        self.count = 0\n    def add(self):\n        self.count += 1\n    def reset(self):\n        self.count = 0\n\ncounter = SessionCounter()\ncounter.add()\nassert counter.count == 1\ncounter.reset()\nassert counter.count == 0",
    "checks": "Состояние хранится в self.count; методы изменяют экземпляр, а не общий атрибут класса.",
    "courseId": "ml-foundations",
    "skill": "class-state",
    "sourceKind": "transfer"
  },
  {
    "id": "py-inheritance",
    "lessonId": "ml-foundations-py-52",
    "module": "Python",
    "title": "Переопределить метод класса",
    "minutes": 3,
    "prompt": "Создай базовый класс Employee с методом monthly_pay(), возвращающим salary. Создай Manager(Employee), который переопределяет monthly_pay() и добавляет к salary фиксированный bonus. Проверь salary=5000 и bonus=1000.",
    "starter": "class Employee:\n    # твой код\n\nclass Manager(Employee):\n    # твой код",
    "solution": "class Employee:\n    def __init__(self, salary): self.salary = salary\n    def monthly_pay(self): return self.salary\n\nclass Manager(Employee):\n    def __init__(self, salary, bonus):\n        super().__init__(salary)\n        self.bonus = bonus\n    def monthly_pay(self): return self.salary + self.bonus\n\nassert Manager(5000, 1000).monthly_pay() == 6000",
    "checks": "Manager наследуется от Employee, вызывает super().__init__ и переопределяет monthly_pay().",
    "courseId": "ml-foundations",
    "skill": "inheritance",
    "sourceKind": "transfer"
  },
  {
    "id": "r1-exceptions",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-53",
    "module": "Python",
    "skill": "exceptions",
    "title": "HackerRank: два исключения",
    "minutes": 3,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "HackerRank · Exceptions",
      "url": "https://www.hackerrank.com/challenges/exceptions/problem",
      "scope": "Task"
    },
    "prompt": "В исходном упражнении даны пары строк a,b. Для каждой выведи целочисленное деление либо сообщение об ошибке преобразования/деления. Напиши тело одной итерации.",
    "solution": "try:\n    print(int(a) // int(b))\nexcept (ValueError, ZeroDivisionError) as e:\n    print('Error Code:', e)",
    "checks": "Проверяются оба исключения; не использовать bare except."
  },
  {
    "id": "r1-np-flatten",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-61",
    "module": "NumPy",
    "skill": "array-shape",
    "title": "HackerRank: transpose и flatten",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "HackerRank · Transpose and Flatten",
      "url": "https://www.hackerrank.com/challenges/np-transpose-and-flatten/problem",
      "scope": "Task"
    },
    "prompt": "Для двумерной матрицы A выведи транспонированную матрицу, затем исходную матрицу как одномерный массив.",
    "solution": "print(A.T)\nprint(A.flatten())",
    "checks": "Транспонирование меняет оси, flatten читает исходное расположение элементов."
  },
  {
    "id": "r1-np-mask",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-61",
    "module": "NumPy",
    "skill": "boolean-mask",
    "title": "100 NumPy: маска на месте",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "100 NumPy Exercises · №25",
      "url": "https://github.com/rougier/numpy-100/blob/master/100_Numpy_exercises.md",
      "scope": "25"
    },
    "prompt": "Измени знак элементов одномерного массива A, строго больших 3 и меньших 8, прямо в массиве.",
    "solution": "A[(A > 3) & (A < 8)] *= -1",
    "checks": "Границы 3 и 8 не меняются; операция in-place."
  },
  {
    "id": "r1-np-sum-prod",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-61",
    "module": "NumPy",
    "skill": "axis-aggregation",
    "title": "HackerRank: сумма, затем произведение",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "HackerRank · Sum and Prod",
      "url": "https://www.hackerrank.com/challenges/np-sum-and-prod/problem",
      "scope": "Task"
    },
    "prompt": "Для матрицы A посчитай суммы по столбцам, затем произведение этих сумм.",
    "solution": "print(A.sum(axis=0).prod())",
    "checks": "axis=0 агрегирует по строкам; итог скаляр."
  },
  {
    "id": "r1-np-broadcast",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-61",
    "module": "NumPy",
    "skill": "broadcasting",
    "title": "100 NumPy: центрирование строк",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "100 NumPy Exercises · №58",
      "url": "https://github.com/rougier/numpy-100/blob/master/100_Numpy_exercises.md",
      "scope": "58"
    },
    "prompt": "Вычти среднее каждой строки матрицы A из элементов этой же строки, без Python-циклов.",
    "solution": "centered = A - A.mean(axis=1, keepdims=True)",
    "checks": "Форма сохраняется; среднее каждой строки ≈0."
  },
  {
    "id": "r1-np-matmul",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-61",
    "module": "NumPy",
    "skill": "matrix-product",
    "title": "100 NumPy: матричное произведение",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "100 NumPy Exercises · №24",
      "url": "https://github.com/rougier/numpy-100/blob/master/100_Numpy_exercises.md",
      "scope": "24"
    },
    "prompt": "Для матриц A формы 5×3 и B формы 3×2 найди матричное произведение и его форму.",
    "solution": "C = A @ B\nassert C.shape == (5, 2)",
    "checks": "Не поэлементное умножение; внутренние размеры совпадают."
  },
  {
    "id": "r1-np-standardize",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-61",
    "module": "NumPy",
    "skill": "standardization",
    "title": "100 NumPy: стандартизировать матрицу",
    "minutes": 3,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "100 NumPy Exercises · №22",
      "url": "https://github.com/rougier/numpy-100/blob/master/100_Numpy_exercises.md",
      "scope": "22"
    },
    "prompt": "Для случайной неконстантной матрицы A 5×5 выполни нормализацию из упражнения №22 по среднему и стандартному отклонению всего массива.",
    "solution": "Z = (A - A.mean()) / A.std()",
    "checks": "Форма 5×5, глобальные среднее ≈0, std ≈1."
  },
  {
    "id": "pandas-filter",
    "lessonId": "ml-foundations-py-62",
    "module": "Pandas",
    "title": "Отобрать строки по условию",
    "minutes": 2,
    "prompt": "В DataFrame orders есть столбцы customer_id и amount. Получи все строки, где amount не меньше 1000 и customer_id не равен 7. Используй векторные условия pandas.",
    "starter": "# orders — DataFrame\n# напиши фильтрацию",
    "solution": "result = orders[(orders[\"amount\"] >= 1000) & (orders[\"customer_id\"] != 7)]",
    "checks": "Каждое условие заключено в скобки; для объединения Series-масок используется &, не and.",
    "courseId": "ml-foundations",
    "skill": "pandas-filter",
    "sourceKind": "transfer"
  },
  {
    "id": "pandas-groupby",
    "lessonId": "ml-foundations-py-62",
    "module": "Pandas",
    "title": "Посчитать выручку по категориям",
    "minutes": 2,
    "prompt": "В DataFrame sales есть category и revenue. Получи суммарную выручку по каждой категории и отсортируй результат по убыванию выручки.",
    "starter": "# sales — DataFrame\n# groupby + sum + sort",
    "solution": "result = sales.groupby(\"category\")[\"revenue\"].sum().sort_values(ascending=False)",
    "checks": "Группировка по category, сумма revenue, сортировка descending.",
    "courseId": "ml-foundations",
    "skill": "pandas-groupby",
    "sourceKind": "transfer"
  },
  {
    "id": "r1-pd-merge",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-62",
    "module": "Pandas",
    "skill": "pandas-left-merge",
    "title": "LeetCode 1378: сопоставить ID",
    "minutes": 3,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "LeetCode · Replace Employee ID With The Unique Identifier",
      "url": "https://leetcode.com/problems/replace-employee-id-with-the-unique-identifier/",
      "scope": "Pandas"
    },
    "prompt": "Из employees(id,name) и employee_uni(id,unique_id) верни unique_id и name всех сотрудников, включая строки без соответствия.",
    "solution": "return employees.merge(employee_uni, on='id', how='left')[['unique_id','name']]",
    "checks": "Все сотрудники сохранены; отсутствующий идентификатор остаётся NA."
  },
  {
    "id": "r1-pd-missing",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-62",
    "module": "Pandas",
    "skill": "pandas-fillna",
    "title": "LeetCode 2887: пропуски",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "LeetCode · Fill Missing Data",
      "url": "https://leetcode.com/problems/fill-missing-data/",
      "scope": "Task"
    },
    "prompt": "В products заполни только отсутствующие quantity нулём; остальные столбцы оставь как есть.",
    "solution": "products = products.copy()\nproducts['quantity'] = products['quantity'].fillna(0)\nreturn products",
    "checks": "Пропуски в других колонках не меняются."
  },
  {
    "id": "r1-pd-dedupe",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-62",
    "module": "Pandas",
    "skill": "pandas-dedup",
    "title": "LeetCode 2882: удалить дубликаты",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "LeetCode · Drop Duplicate Rows",
      "url": "https://leetcode.com/problems/drop-duplicate-rows/",
      "scope": "Task"
    },
    "prompt": "В customers удали повторения по email, оставив первое появление каждой почты.",
    "solution": "return customers.drop_duplicates(subset=['email'], keep='first')",
    "checks": "Сравнивать email, не всю строку; сохранить первую запись."
  },
  {
    "id": "r1-pd-type",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-py-62",
    "module": "Pandas",
    "skill": "pandas-dtype",
    "title": "LeetCode 2886: тип данных",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "LeetCode · Change Data Type",
      "url": "https://leetcode.com/problems/change-data-type/",
      "scope": "Task"
    },
    "prompt": "В students измени тип grade с float на int. Остальные столбцы оставь неизменными.",
    "solution": "students = students.astype({'grade': 'int64'})\nreturn students",
    "checks": "При условиях оригинала grade без пропусков; меняется тип только одного поля."
  },
  {
    "id": "sql-intro-schema",
    "lessonId": "ml-foundations-sql-intro",
    "module": "SQL",
    "title": "Прочитать схему таблицы",
    "minutes": 1,
    "prompt": "В примере Vehicles из введения SQLBolt указаны модели и характеристики автомобилей. Объясни, что в такой таблице считается строкой, что столбцом и для чего здесь нужен SQL.",
    "starter": "",
    "solution": "Строка — отдельная запись об автомобиле. Столбец — один тип характеристики (например, модель или число дверей). SQL позволяет запрашивать и изменять данные реляционной БД.",
    "checks": "Различить отдельную запись и тип атрибута; объяснить назначение языка, без синтаксиса запросов.",
    "courseId": "ml-foundations",
    "skill": "relational-table",
    "sourceKind": "transfer"
  },
  {
    "id": "sql-select-original",
    "lessonId": "ml-foundations-sql-select",
    "module": "SQL",
    "title": "SQLBolt: выбрать два столбца",
    "minutes": 2,
    "prompt": "Открой оригинальное Exercise 1, задача 3. Из таблицы movies верни название фильма и имя режиссёра — только эти два поля, без фильтров.",
    "sourceExercise": {
      "label": "SQLBolt · Exercise 1, задача 3",
      "url": "https://sqlbolt.com/lesson/select_queries_introduction",
      "scope": "Exercise 1 / task 3"
    },
    "starter": "SELECT ...\nFROM movies;",
    "solution": "SELECT title, director FROM movies;",
    "checks": "Два нужных столбца; источник movies. При проверке на SQLBolt результат задачи должен быть принят.",
    "courseId": "ml-foundations",
    "skill": "projection",
    "sourceKind": "exercise"
  },
  {
    "id": "r1-sql-filter",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-sql-filter",
    "module": "SQL",
    "skill": "sql-range",
    "title": "SQLBolt: исключить диапазон",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "SQLBolt · Exercise 2, задача 3",
      "url": "https://sqlbolt.com/lesson/select_queries_with_constraints",
      "scope": "Exercise 2 / task 3"
    },
    "prompt": "Выведи фильмы из movies, выпущенные вне диапазона 2000–2010 включительно.",
    "solution": "SELECT * FROM movies WHERE year NOT BETWEEN 2000 AND 2010;",
    "checks": "2000 и 2010 исключены."
  },
  {
    "id": "r1-sql-join",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-sql-join",
    "module": "SQL",
    "skill": "sql-left-join",
    "title": "SQLBolt: здания и должности",
    "minutes": 3,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "SQLBolt · Exercise 7, задача 3",
      "url": "https://sqlbolt.com/lesson/select_queries_with_outer_joins",
      "scope": "Exercise 7 / task 3"
    },
    "prompt": "Перечисли здания и уникальные должности сотрудников в каждом из них. Пустые здания также должны остаться в результате.",
    "solution": "SELECT DISTINCT b.building_name, e.role\nFROM buildings b LEFT JOIN employees e\n  ON b.building_name = e.building;",
    "checks": "LEFT JOIN от buildings, DISTINCT; role может быть NULL."
  },
  {
    "id": "r1-sql-null",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-sql-join",
    "module": "SQL",
    "skill": "sql-null",
    "title": "SQLBolt: сотрудники без здания",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "SQLBolt · Exercise 8, задача 1",
      "url": "https://sqlbolt.com/lesson/select_queries_with_nulls",
      "scope": "Exercise 8 / task 1"
    },
    "prompt": "Из employees верни имя и должность сотрудников, для которых building не указан.",
    "solution": "SELECT name, role FROM employees WHERE building IS NULL;",
    "checks": "Использовать IS NULL, а не = NULL."
  },
  {
    "id": "r1-sql-agg",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-sql-agg",
    "module": "SQL",
    "skill": "sql-aggregation",
    "title": "SQLBolt: средний стаж",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "SQLBolt · Exercise 10, задача 2",
      "url": "https://sqlbolt.com/lesson/select_queries_with_aggregates",
      "scope": "Exercise 10 / task 2"
    },
    "prompt": "Для каждой должности вычисли средний стаж сотрудников студии.",
    "solution": "SELECT role, AVG(years_employed) FROM employees GROUP BY role;",
    "checks": "Одна строка на role; AVG считает только ненулевые значения."
  },
  {
    "id": "sql-group",
    "lessonId": "ml-foundations-sql-group",
    "module": "SQL",
    "title": "Отфильтровать группы клиентов",
    "minutes": 3,
    "prompt": "Таблица orders(customer_id, amount). Выведи клиентов, у которых минимум 3 заказа и суммарная сумма заказов больше 1000. Отсортируй по сумме по убыванию.",
    "starter": "SELECT customer_id, ...\nFROM orders\nGROUP BY ...\n-- условие на группу",
    "solution": "SELECT customer_id, COUNT(*) AS order_count, SUM(amount) AS total_amount\nFROM orders\nGROUP BY customer_id\nHAVING COUNT(*) >= 3 AND SUM(amount) > 1000\nORDER BY total_amount DESC;",
    "checks": "Условия на агрегированные группы задаются через HAVING, а не WHERE.",
    "courseId": "ml-foundations",
    "skill": "sql-having",
    "sourceKind": "transfer"
  },
  {
    "id": "r1-sql-subquery",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-sql-subquery",
    "module": "SQL",
    "skill": "correlated-subquery",
    "title": "PGExercises: рекомендатель участника",
    "minutes": 3,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "PostgreSQL Exercises · List members with their recommender, without joins",
      "url": "https://pgexercises.com/questions/joins/sub.html",
      "scope": "Question"
    },
    "prompt": "В cd.members(memid,firstname,surname,recommendedby) верни уникальные пары полного имени участника и его рекомендателя, отсортированные по имени участника; без JOIN.",
    "solution": "SELECT DISTINCT m.firstname || ' ' || m.surname AS member,\n  (SELECT r.firstname || ' ' || r.surname FROM cd.members r\n   WHERE r.memid = m.recommendedby) AS recommender\nFROM cd.members m ORDER BY member;",
    "checks": "Коррелированный подзапрос; без рекомендателя возвращается NULL."
  },
  {
    "id": "sql-consolidate",
    "lessonId": "ml-foundations-sql-consolidate",
    "module": "SQL",
    "title": "DataLemur: Data Science Skills",
    "minutes": 3,
    "prompt": "Реши оригинальную задачу Data Science Skills. Из candidates(candidate_id, skill) выбери ID кандидатов с навыками Python, Tableau и PostgreSQL. Отсортируй по ID.",
    "sourceExercise": {
      "label": "DataLemur · Data Science Skills",
      "url": "https://datalemur.com/questions/matching-skills",
      "scope": "Data Science Skills"
    },
    "starter": "SELECT candidate_id\nFROM candidates\n...",
    "solution": "SELECT candidate_id\nFROM candidates\nWHERE skill IN ('Python', 'Tableau', 'PostgreSQL')\nGROUP BY candidate_id\nHAVING COUNT(DISTINCT skill) = 3\nORDER BY candidate_id;",
    "checks": "Сначала ограничить список навыков, затем проверить наличие всех трёх по каждому кандидату. Accepted при проверке на DataLemur.",
    "courseId": "ml-foundations",
    "skill": "sql-multiple-criteria",
    "sourceKind": "exercise"
  },
  {
    "id": "sql-histogram-original",
    "lessonId": "ml-foundations-sql-consolidate",
    "module": "SQL",
    "title": "DataLemur: Histogram of Tweets",
    "minutes": 4,
    "prompt": "Реши оригинальную задачу Histogram of Tweets. Для каждого пользователя посчитай его твиты за 2022 год, затем сформируй распределение: количество твитов и число пользователей с таким количеством.",
    "sourceExercise": {
      "label": "DataLemur · Histogram of Tweets",
      "url": "https://datalemur.com/questions/sql-histogram-tweets",
      "scope": "Histogram of Tweets"
    },
    "starter": "SELECT ...\nFROM (...)",
    "solution": "SELECT tweet_bucket, COUNT(*) AS users_num\nFROM (\n  SELECT user_id, COUNT(*) AS tweet_bucket\n  FROM tweets\n  WHERE tweet_date >= DATE '2022-01-01'\n    AND tweet_date < DATE '2023-01-01'\n  GROUP BY user_id\n) AS per_user\nGROUP BY tweet_bucket\nORDER BY tweet_bucket;",
    "checks": "Фильтрация дат до первой группировки; сначала число твитов на пользователя, затем число пользователей на каждое значение. Accepted при проверке на DataLemur.",
    "courseId": "ml-foundations",
    "skill": "sql-double-aggregation",
    "sourceKind": "exercise"
  },
  {
    "id": "r1-sql-rank",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-sql-cte-window",
    "module": "SQL",
    "skill": "sql-window-rank",
    "title": "PGExercises: ранги с равными значениями",
    "minutes": 4,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "PostgreSQL Exercises · Rank members by (rounded) hours used",
      "url": "https://pgexercises.com/questions/aggregates/rankmembers.html",
      "scope": "Question"
    },
    "prompt": "В исходной задаче после агрегации получены firstname, surname и округлённые hours для участников, включая гостей. Запиши финальный SELECT на CTE totals: ранг по убыванию hours и исходный порядок вывода.",
    "solution": "SELECT firstname, surname, hours,\n       RANK() OVER (ORDER BY hours DESC) AS place\nFROM totals ORDER BY place, surname, firstname;",
    "checks": "Равные hours имеют одинаковый ранг, следующий ранг пропускает позиции; не добавлять фамилию внутрь OVER."
  },
  {
    "id": "sql-db-relationships",
    "lessonId": "ml-foundations-db-fundamentals",
    "module": "SQL",
    "title": "Выбрать гранулярность при JOIN",
    "minutes": 3,
    "prompt": "В users только два пользователя (7 и 8), по одной строке на user_id. В orders три заказа пользователя 7, у пользователя 8 заказов нет. Сколько строк вернёт LEFT JOIN по user_id? Как получить ровно одну строку на каждого пользователя, сохранив число заказов?",
    "starter": "-- Напиши запрос или опиши порядок действий",
    "solution": "SELECT u.user_id, COUNT(o.order_id) AS n_orders\nFROM users u LEFT JOIN orders o ON u.user_id = o.user_id\nGROUP BY u.user_id ORDER BY u.user_id;\n-- LEFT JOIN до агрегации: 4 строки. Итог: (7,3), (8,0).",
    "checks": "Связь один ко многим; COUNT(order_id) исключает NULL, COUNT(*) ошибочно даст 1 для пользователя без заказов.",
    "courseId": "ml-foundations",
    "skill": "join-granularity",
    "sourceKind": "transfer"
  },
  {
    "id": "r1-db-3nf",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-db-fundamentals",
    "module": "SQL",
    "skill": "normalization",
    "title": "IBM: третья нормальная форма",
    "minutes": 2,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "IBM · Database normalization",
      "url": "https://www.ibm.com/think/topics/database-normalization",
      "scope": "Third normal form / employee and department example"
    },
    "prompt": "В авторском примере emp_num — ключ, dept_name зависит от dept_num. Почему изменение имени отдела может потребовать многих UPDATE и как разделить таблицу?",
    "solution": "dept_name зависит от неключевого dept_num; вынести отделы в отдельную таблицу с dept_num как ключом, хранить ссылку у сотрудника.",
    "checks": "Устранить транзитивную зависимость и риск аномалии обновления."
  },
  {
    "id": "sql-db-rollback",
    "lessonId": "ml-foundations-db-postgres-lab",
    "module": "SQL",
    "title": "Защитить данные ограничениями",
    "minutes": 3,
    "prompt": "Напиши PostgreSQL CREATE TABLE для purchases(id, user_id, amount): id — PK, user_id обязателен и ссылается на users(user_id), amount обязателен и неотрицателен. Что случится при попытке добавить покупку с неизвестным user_id?",
    "starter": "CREATE TABLE purchases (\n  -- columns and constraints\n);",
    "solution": "CREATE TABLE purchases (\n  id integer PRIMARY KEY,\n  user_id integer NOT NULL REFERENCES users(user_id),\n  amount numeric(10,2) NOT NULL CHECK (amount >= 0)\n);\n-- INSERT с неизвестным user_id отклоняется.",
    "checks": "PK уникален; FK и NOT NULL защищают ссылку; CHECK и NOT NULL защищают сумму. Некорректная запись отклоняется.",
    "courseId": "ml-foundations",
    "skill": "db-integrity",
    "sourceKind": "transfer"
  },
  {
    "id": "r1-db-transaction",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-db-postgres-lab",
    "module": "SQL",
    "skill": "transaction-rollback",
    "title": "PostgreSQL: отменить транзакцию",
    "minutes": 2,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "PostgreSQL 18 · Transactions",
      "url": "https://www.postgresql.org/docs/18/tutorial-transactions.html",
      "scope": "Account transfer: ROLLBACK"
    },
    "prompt": "В авторском примере открыта транзакция перевода денег между счетами. После первого UPDATE обнаружена ошибка. Какой командой отменить всю операцию, и что произойдёт с уже выполненным UPDATE?",
    "solution": "ROLLBACK;\nВсе изменения открытой транзакции отменяются.",
    "checks": "Отмена до COMMIT; не компенсировать другим UPDATE вручную."
  },
  {
    "id": "r1-db-index",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-db-postgres-lab",
    "module": "SQL",
    "skill": "index-basics",
    "title": "PostgreSQL: создать индекс",
    "minutes": 2,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "PostgreSQL 18 · Introduction to indexes",
      "url": "https://www.postgresql.org/docs/18/indexes-intro.html",
      "scope": "test1_id_index example"
    },
    "prompt": "В примере PostgreSQL часто выполняют SELECT с фильтром test1.id. Как создать индекс по id и почему он не бесплатен?",
    "solution": "CREATE INDEX test1_id_index ON test1(id);\nИндекс может ускорять выборку, но требует места и обновления при записи.",
    "checks": "Не утверждать, что planner всегда использует индекс."
  },
  {
    "id": "sql-point-in-time",
    "lessonId": "ml-foundations-sql-ml-features",
    "module": "SQL",
    "title": "Не допустить утечку из будущего",
    "minutes": 4,
    "prompt": "В users(user_id, registered_on) и orders(order_id,user_id,ordered_on,amount) нужно получить число покупок каждого зарегистрированного пользователя на начало 2025-03-01, сохранив пользователей без покупок. Напиши запрос. Покупки на дату расчёта или позже и пользователи, зарегистрированные на эту дату или позже, исключены.",
    "starter": "WITH history AS (\n  -- only prior orders\n)\nSELECT ...",
    "solution": "WITH history AS (\n  SELECT user_id, COUNT(*) AS n_orders FROM orders\n  WHERE ordered_on < DATE '2025-03-01' GROUP BY user_id\n)\nSELECT u.user_id, COALESCE(h.n_orders, 0) AS n_orders\nFROM users u LEFT JOIN history h ON u.user_id = h.user_id\nWHERE u.registered_on < DATE '2025-03-01' ORDER BY u.user_id;",
    "checks": "Строгий cutoff до агрегации; LEFT JOIN сохраняет пользователей без покупок; COALESCE только для счётчика; будущие регистрации исключены.",
    "courseId": "ml-foundations",
    "skill": "point-in-time-features",
    "sourceKind": "transfer"
  },
  {
    "id": "stat-center",
    "lessonId": "ml-foundations-stat-sample",
    "module": "Статистика",
    "title": "Выбрать устойчивую меру центра",
    "minutes": 2,
    "prompt": "Время доставки пяти заказов: 20, 21, 22, 23 и 180 минут. Рассчитай среднее и медиану. Какую меру лучше использовать для типичной доставки и почему?",
    "starter": "# выполни расчёт вручную или кодом",
    "solution": "Среднее = (20+21+22+23+180)/5 = 53.2 минуты. Медиана = 22 минуты. Для типичного заказа здесь информативнее медиана: одно экстремальное наблюдение сильно сдвигает среднее.",
    "checks": "Числа 53.2 и 22; объяснение влияния выброса на среднее.",
    "courseId": "ml-foundations",
    "skill": "robust-center",
    "sourceKind": "transfer"
  },
  {
    "id": "r1-stat-sampling",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-stat-sample",
    "module": "Статистика",
    "skill": "sampling-bias",
    "title": "OpenStax: смещение выборки",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "OpenStax Introductory Statistics 2e · Try It 1.13",
      "url": "https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling",
      "scope": "Try It 1.13"
    },
    "prompt": "Радиостанция опросила первые 200 посетителей своего музыкального концерта, чтобы узнать предпочтения всех слушателей. Представительна ли такая выборка для выбора между музыкой и ток-шоу?",
    "solution": "Нет: это удобная выборка посетителей концерта, скорее склонных к музыке; следует выбрать случайную выборку из аудитории станции.",
    "checks": "Объяснить источник систематического смещения, а не только размер выборки."
  },
  {
    "id": "stat-distribution",
    "lessonId": "ml-foundations-stat-distribution",
    "module": "Статистика",
    "title": "Интерпретировать ЦПТ",
    "minutes": 2,
    "prompt": "Время ответа API сильно скошено вправо. Ты многократно берёшь случайные выборки по 100 наблюдений и считаешь среднее каждой выборки. Как будет выглядеть распределение этих средних при выполнении условий ЦПТ?",
    "starter": "Сформулируй ответ своими словами.",
    "solution": "Распределение выборочных средних будет приближаться к нормальному при достаточно большом размере выборки и выполнении условий ЦПТ. Это не означает, что исходное распределение времени ответа становится нормальным.",
    "checks": "Нужно различать исходные данные и распределение выборочного среднего; упомянуть условия ЦПТ.",
    "courseId": "ml-foundations",
    "skill": "central-limit-theorem",
    "sourceKind": "transfer"
  },
  {
    "id": "r1-stat-std",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-stat-distribution",
    "module": "Статистика",
    "skill": "sample-std",
    "title": "OpenStax: выборочное SD",
    "minutes": 3,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "OpenStax Introductory Statistics 2e · Try It 2.33",
      "url": "https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data",
      "scope": "Try It 2.33"
    },
    "prompt": "Открой Try It 2.33: вычисли среднее и выборочное стандартное отклонение для данных о количестве видов корма. Для краткого повторения напиши формулу или NumPy-код, использующий данные автора.",
    "solution": "x = np.asarray(values)\nprint(round(x.mean(), 1), round(x.std(ddof=1), 1))",
    "checks": "Использовать sample std (ddof=1), а не деление на n; округлить до десятых."
  },
  {
    "id": "r1-stat-iqr",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-stat-distribution",
    "module": "Статистика",
    "skill": "interquartile-range",
    "title": "OpenStax: boxplot и IQR",
    "minutes": 3,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "OpenStax Introductory Statistics 2e · Try It 2.23",
      "url": "https://openstax.org/books/introductory-statistics-2e/pages/2-4-box-plots",
      "scope": "Try It 2.23"
    },
    "prompt": "Для данных о числе страниц 40 книг в Try It 2.23 вспомни пятичисловую сводку и формулу IQR; запиши, как построить boxplot по данным автора. Условие оригинала доступно по ссылке.",
    "solution": "IQR = Q3 - Q1\nplt.boxplot(pages)\n# пятичисловая сводка: минимум, Q1, медиана, Q3, максимум; boxplot с правилом 1.5 IQR может выделять выбросы отдельно.",
    "checks": "Не путать IQR с max−min; использовать согласованный способ вычисления квартилей."
  },
  {
    "id": "stat-inference",
    "lessonId": "ml-foundations-stat-inference",
    "module": "Статистика",
    "title": "Прочитать доверительный интервал",
    "minutes": 3,
    "prompt": "Разница среднего чека между вариантом B и A оценена как +4.2, 95% доверительный интервал [+0.8; +7.6]. Сформулируй вывод для проверки гипотезы о нулевой разнице. Не интерпретируй интервал как вероятность параметра.",
    "starter": "Вывод:",
    "solution": "Интервал не включает 0, поэтому на уровне значимости 5% данные дают статистические основания отвергнуть гипотезу о нулевой разнице (при корректных предпосылках метода). Частотная интерпретация: процедура построения таких интервалов покрывает истинный параметр в 95% повторных выборок.",
    "checks": "Ноль вне интервала; вывод о статистической значимости при alpha=0.05; не говорить «вероятность параметра 95%».",
    "courseId": "ml-foundations",
    "skill": "confidence-interval",
    "sourceKind": "transfer"
  },
  {
    "id": "r1-stat-pvalue",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-stat-inference",
    "module": "Статистика",
    "skill": "pvalue-decision",
    "title": "OpenStax: p-value и решение",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "OpenStax Introductory Statistics 2e · Try It 9.10",
      "url": "https://openstax.org/books/introductory-statistics-2e/pages/9-4-rare-events-the-sample-decision-and-conclusion",
      "scope": "Try It 9.10"
    },
    "prompt": "В Try It 9.10 заданы H0: p=0,50, Ha: p>0,50, alpha=0,01 и p-value=0,025. Каково статистическое решение?",
    "solution": "Не отвергаем H0: p-value больше alpha. Данных недостаточно для заявленного увеличения доли.",
    "checks": "Не утверждать, что нулевая гипотеза доказана."
  },
  {
    "id": "git-workflow",
    "lessonId": "ml-foundations-git-basics",
    "module": "Git",
    "title": "Подготовить коммит EDA-изменений",
    "minutes": 2,
    "prompt": "Ты изменил notebook анализа и добавил README. Напиши последовательность команд Git, чтобы проверить diff, добавить только эти два файла, создать коммит с осмысленным сообщением и убедиться, что рабочее дерево чистое.",
    "starter": "# команды Git по порядку",
    "solution": "git status\ngit diff -- notebooks/analysis.ipynb README.md\n# Если README.md новый и ещё не отслеживается, прочитай его отдельно.\ngit add notebooks/analysis.ipynb README.md\ngit commit -m \"Add initial Adult dataset analysis\"\ngit status",
    "checks": "Сначала проверка состояния и diff; затем явный git add нужных файлов, commit и повторный status.",
    "courseId": "ml-foundations",
    "skill": "git-workflow",
    "sourceKind": "transfer"
  },
  {
    "id": "r1-eda-adult",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-adult-eda",
    "module": "EDA",
    "skill": "eda-group-describe",
    "title": "mlcourse.ai: описательная статистика",
    "minutes": 3,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "mlcourse.ai · Demo Assignment 1, вопрос 7",
      "url": "https://mlcourse.ai/book/topic01/assignment01_pandas_uci_adult.html",
      "scope": "Question 7"
    },
    "prompt": "На Adult из авторского задания сгруппируй age по race и sex и получи описательные статистики. Из результата извлеки максимум возраста мужчин группы Amer-Indian-Eskimo. Новый notebook не нужен.",
    "solution": "summary = df.groupby(['race','sex'])['age'].describe()\nmaximum = summary.loc[('Amer-Indian-Eskimo','Male'), 'max']",
    "checks": "Учитывать обе группы, а не глобальный максимум; работать с исходным Adult."
  },
  {
    "id": "r1-eda-visual",
    "courseId": "ml-foundations",
    "lessonId": "ml-foundations-eda-visual",
    "module": "EDA",
    "skill": "eda-hue-countplot",
    "title": "mlcourse.ai: распределение возраста",
    "minutes": 3,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "mlcourse.ai · Demo Assignment 2, §2.4",
      "url": "https://mlcourse.ai/book/topic02/assignment02_analyzing_cardiovascular_desease_data.html",
      "scope": "2.4 Age / countplot"
    },
    "prompt": "В оригинальном задании §2.4 сравни число людей с cardio=0 и cardio=1 по округлённому возрасту в годах. Напиши вызов countplot на очищенном df, где age_years уже рассчитан.",
    "solution": "sns.countplot(data=df, x='age_years', hue='cardio')",
    "checks": "X — годы, Y — количество, hue — класс; не подменять количества долями."
  },
  {
    "id": "r2-env",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-0-1",
    "module": "Среда и математика",
    "skill": "venv-isolation",
    "title": "Python: изолировать зависимости",
    "minutes": 2,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "Python · venv",
      "url": "https://docs.python.org/3/library/venv.html",
      "scope": "Creating virtual environments",
      "solutionUrl": "https://docs.python.org/3/library/venv.html"
    },
    "prompt": "В официальной инструкции venv создай командой отдельное окружение .venv. Почему requirements лучше устанавливать внутри него?",
    "solution": "python -m venv .venv\n# после активации: python -m pip install -r requirements.txt\nЗависимости изолированы от системного Python.",
    "checks": "Не устанавливать зависимости глобально; активировать соответствующее окружение.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-task",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-1-1",
    "module": "Постановка ML-задачи",
    "skill": "supervised-task",
    "title": "Google: виды задач ML",
    "minutes": 2,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "Google · Introduction to ML",
      "url": "https://developers.google.com/machine-learning/intro-to-ml/what-is-ml",
      "scope": "Supervised learning / future ride time",
      "solutionUrl": "https://developers.google.com/machine-learning/intro-to-ml/what-is-ml"
    },
    "prompt": "В исходной таблице примеров модель прогнозирует время поездки по дорожной обстановке. Это регрессия, классификация или кластеризация? Что здесь target?",
    "solution": "Supervised regression: целевая величина — время до прибытия (числовое значение), признаки — доступные дорожные условия.",
    "checks": "Цель числовая, есть исторические метки.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-baseline",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-1-2",
    "module": "Постановка ML-задачи",
    "skill": "dummy-prior",
    "title": "scikit-learn: Dummy prior",
    "minutes": 2,
    "sourceKind": "reference",
    "sourceExercise": {
      "label": "scikit-learn · DummyClassifier",
      "url": "https://scikit-learn.org/1.6/modules/generated/sklearn.dummy.DummyClassifier.html",
      "scope": "strategy prior",
      "solutionUrl": "https://scikit-learn.org/1.6/modules/generated/sklearn.dummy.DummyClassifier.html"
    },
    "prompt": "Что возвращают predict и predict_proba у DummyClassifier(strategy='prior'), если в train 80% отрицательных меток и 20% положительных?",
    "solution": "predict → класс 0; predict_proba → [0.8, 0.2] при classes_=[0,1].",
    "checks": "Baseline не использует признаки; частоты берутся из train.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-split",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-1-3",
    "module": "Постановка ML-задачи",
    "skill": "heldout-protocol",
    "title": "Google MLCC: не подбирать по test",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "Google MLCC · Dividing datasets",
      "url": "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets",
      "scope": "Check your intuition / first question",
      "solutionUrl": "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets"
    },
    "prompt": "Авторский вопрос: исследователь после каждого измерения на test меняет признаки и гиперпараметры. Что не так с таким экспериментом?",
    "solution": "Модель и выбор конфигурации неявно адаптируются к test; оценка перестаёт быть независимой. Использовать validation для выбора, test — после заморозки.",
    "checks": "Не использовать test как validation.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-curves",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-1-3",
    "module": "Постановка ML-задачи",
    "skill": "learning-vs-validation-curve",
    "title": "INRIA M2.01: две кривые",
    "minutes": 3,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "INRIA · Exercise M2.01",
      "url": "https://inria.github.io/scikit-learn-mooc/python_scripts/cross_validation_ex_01.html",
      "scope": "Validation and learning curves",
      "solutionUrl": "https://inria.github.io/scikit-learn-mooc/python_scripts/cross_validation_sol_01.html"
    },
    "prompt": "По авторскому упражнению вспомни: какая кривая меняет gamma классификатора, а какая объём train? Что сравнивают по обеим кривым?",
    "solution": "Validation curve — параметр gamma; learning curve — число обучающих объектов. Сравнивают train и CV score для диагностики bias/variance.",
    "checks": "Не смешивать CV validation с закрытым итоговым test.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-ols",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-2-1",
    "module": "Регрессия",
    "skill": "linear-fit",
    "title": "INRIA M4.01: сравнить линейные модели",
    "minutes": 3,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "INRIA · Exercise M4.01",
      "url": "https://inria.github.io/scikit-learn-mooc/python_scripts/linear_models_ex_01.html",
      "scope": "Main exercise / goodness_fit_measure",
      "solutionUrl": "https://inria.github.io/scikit-learn-mooc/python_scripts/linear_models_sol_01.html"
    },
    "prompt": "В Main exercise автор просит получить скалярную оценку качества двух линейных моделей по true_values и predictions. Напиши функцию средней квадратичной ошибки.",
    "solution": "def goodness_fit_measure(true_values, predictions):\n    return np.mean((true_values - predictions)**2)",
    "checks": "Одно число, минимум соответствует меньшей ошибке (MSE — допустимый выбор).",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-gd",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-2-2",
    "module": "Регрессия",
    "skill": "gradient-descent",
    "title": "Google MLCC: назначение градиентного спуска",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "Google MLCC · Gradient descent",
      "url": "https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent",
      "scope": "Check your understanding",
      "solutionUrl": "https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent"
    },
    "prompt": "Что оптимизирует gradient descent в авторском вопросе: тип функции потерь, параметры модели или выбросы выборки? Объясни.",
    "solution": "Итеративно меняет веса и bias, уменьшая заданную loss; не выбирает тип loss и не удаляет выбросы.",
    "checks": "Направление обновления противоположно градиенту.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-mse",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-2-3",
    "module": "Регрессия",
    "skill": "squared-error",
    "title": "Google MLCC: сравнение MSE",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "Google MLCC · Loss",
      "url": "https://developers.google.com/machine-learning/crash-course/linear-regression/loss",
      "scope": "Check your understanding / two plots",
      "solutionUrl": "https://developers.google.com/machine-learning/crash-course/linear-regression/loss"
    },
    "prompt": "В первом авторском графике 4 из 10 объектов имеют ошибку по модулю 1, остальные 0. Во втором — 2 из 10 с ошибкой 2. Каковы MSE и какой больше?",
    "solution": "MSE1 = 4/10 = 0.4; MSE2 = 8/10 = 0.8. Второй больше, несмотря на меньшее число ошибок.",
    "checks": "Квадрат ошибки увеличивает вес больших промахов.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-ridge",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-2-4",
    "module": "Регрессия",
    "skill": "l2-regularization",
    "title": "scikit-learn: Ridge",
    "minutes": 2,
    "sourceKind": "reference",
    "sourceExercise": {
      "label": "scikit-learn · Linear Models",
      "url": "https://scikit-learn.org/1.6/modules/linear_model.html#ridge-regression-and-classification",
      "scope": "Ridge objective",
      "solutionUrl": "https://scikit-learn.org/1.6/modules/linear_model.html#ridge-regression-and-classification"
    },
    "prompt": "В формуле Ridge из документации назови добавляемый штраф и объясни роль alpha.",
    "solution": "К RSS добавляется alpha * ||w||²; больше alpha — сильнее штраф больших весов, обычно сильнее shrinkage.",
    "checks": "Не утверждать, что больший alpha всегда улучшает метрику.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-logistic",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-3-1",
    "module": "Классификация",
    "skill": "logistic-probability",
    "title": "Google MLCC: вероятность logistic",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "Google MLCC · Calculating a probability",
      "url": "https://developers.google.com/machine-learning/crash-course/logistic-regression/sigmoid-function",
      "scope": "Check your understanding / z and probability",
      "solutionUrl": "https://developers.google.com/machine-learning/crash-course/logistic-regression/sigmoid-function"
    },
    "prompt": "В авторском примере b=1, w=(2,−1,5), x=(0,10,2). Найди логит z и вероятность положительного класса.",
    "solution": "z = 1 + 2*0 - 10 + 5*2 = 1\np = 1/(1+exp(-1)) ≈ 0.731",
    "checks": "Сначала линейное преобразование, затем sigmoid.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-threshold",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-3-2",
    "module": "Классификация",
    "skill": "threshold-confusion",
    "title": "Google MLCC: тип ошибки",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "Google MLCC · Thresholds and confusion matrix",
      "url": "https://developers.google.com/machine-learning/crash-course/classification/thresholding",
      "scope": "Check your understanding / first question",
      "solutionUrl": "https://developers.google.com/machine-learning/crash-course/classification/thresholding"
    },
    "prompt": "Если модель ошибочно пометила безопасный сайт как вредоносный, а вредоносный класс имеет метку 1, какой это тип ошибки?",
    "solution": "False positive: истинная метка 0, предсказанная 1.",
    "checks": "FP — ложная тревога, FN — пропуск положительного.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-c",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-3-3",
    "module": "Классификация",
    "skill": "classifier-complexity",
    "title": "INRIA M4.04: параметр C",
    "minutes": 2,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "INRIA · Exercise M4.04",
      "url": "https://inria.github.io/scikit-learn-mooc/python_scripts/linear_models_ex_04.html",
      "scope": "Influence of C / underfit-overfit",
      "solutionUrl": "https://inria.github.io/scikit-learn-mooc/python_scripts/linear_models_sol_04.html"
    },
    "prompt": "В эксперименте автора меняют C у LogisticRegression. Что произойдёт с силой регуляризации при уменьшении C, и чем опасны крайние значения?",
    "solution": "C обратно силе регуляризации: малое C сильнее ограничивает веса, может недообучать; чрезмерно большое — повышать variance.",
    "checks": "Не выводить универсальный оптимум из одной картинки.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-knn",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-3-3",
    "module": "Классификация",
    "skill": "knn-weights",
    "title": "scikit-learn: голосование KNN",
    "minutes": 2,
    "sourceKind": "reference",
    "sourceExercise": {
      "label": "scikit-learn · Nearest Neighbors",
      "url": "https://scikit-learn.org/1.6/modules/neighbors.html",
      "scope": "Nearest Neighbors Classification / weights",
      "solutionUrl": "https://scikit-learn.org/1.6/modules/neighbors.html"
    },
    "prompt": "В документации сравниваются uniform и distance. Как различается вклад соседей в прогноз KNeighborsClassifier?",
    "solution": "uniform — равный голос каждого из k соседей; distance — более близкие получают больший вес. Масштабы признаков важны для расстояний.",
    "checks": "Вес соседей не является class_weight.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-nb",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-3-3",
    "module": "Классификация",
    "skill": "naive-bayes",
    "title": "scikit-learn: наивное предположение",
    "minutes": 2,
    "sourceKind": "reference",
    "sourceExercise": {
      "label": "scikit-learn · Naive Bayes",
      "url": "https://scikit-learn.org/1.6/modules/naive_bayes.html",
      "scope": "Conditional independence",
      "solutionUrl": "https://scikit-learn.org/1.6/modules/naive_bayes.html"
    },
    "prompt": "Какое предположение в описании Naive Bayes называется наивным и почему оно упрощает оценку вероятностей?",
    "solution": "Признаки условно независимы при заданном классе; совместное правдоподобие факторизуется в произведение по признакам.",
    "checks": "Не утверждать, что признаки независимы вообще.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-mixed",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-6-1",
    "module": "Классификация",
    "skill": "mixed-features",
    "title": "scikit-learn: разные типы признаков",
    "minutes": 3,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "scikit-learn · Column Transformer with Mixed Types",
      "url": "https://scikit-learn.org/1.6/auto_examples/compose/plot_column_transformer_mixed_types.html",
      "scope": "Selecting columns by names",
      "solutionUrl": "https://scikit-learn.org/1.6/auto_examples/compose/plot_column_transformer_mixed_types.html"
    },
    "prompt": "В оригинальном Titanic-примере вспомни, какие преобразования применены к числовым и категориальным колонкам до LogisticRegression.",
    "solution": "Числа: median SimpleImputer + StandardScaler. Категории: OneHotEncoder(handle_unknown='ignore') и SelectPercentile(chi2). Объединить ColumnTransformer, затем модель в Pipeline.",
    "checks": "Не масштабировать категории как непрерывные числа; fit только на train.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-weight",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-3-4",
    "module": "Классификация",
    "skill": "class-weight",
    "title": "scikit-learn: веса классов",
    "minutes": 2,
    "sourceKind": "reference",
    "sourceExercise": {
      "label": "scikit-learn · LogisticRegression",
      "url": "https://scikit-learn.org/1.6/modules/generated/sklearn.linear_model.LogisticRegression.html",
      "scope": "class_weight balanced",
      "solutionUrl": "https://scikit-learn.org/1.6/modules/generated/sklearn.linear_model.LogisticRegression.html"
    },
    "prompt": "По документации объясни, как balanced назначает веса редкому и частому классу и отличается ли это от изменения threshold после обучения.",
    "solution": "Вес класса n_samples/(n_classes*n_class); редкий класс получает больший вес. Меняется оптимизация при fit, тогда как порог меняет только решения.",
    "checks": "Частоты использовать из train; выигрыш не гарантирован.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-metrics",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-4-1",
    "module": "Оценка и валидация",
    "skill": "multi-scorer",
    "title": "INRIA M7.03: несколько метрик CV",
    "minutes": 3,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "INRIA · Exercise M7.03",
      "url": "https://inria.github.io/scikit-learn-mooc/python_scripts/metrics_ex_02.html",
      "scope": "Final cross_validate step",
      "solutionUrl": "https://inria.github.io/scikit-learn-mooc/python_scripts/metrics_sol_02.html"
    },
    "prompt": "Автор просит посчитать R² и MAE за один вызов CV с KFold 10. Напиши вызов с правильными именами scorer и восстанови знак MAE.",
    "solution": "results = cross_validate(model, X, y, cv=KFold(n_splits=10), scoring=['r2','neg_mean_absolute_error'])\nmae = -results['test_neg_mean_absolute_error'].mean()",
    "checks": "CV scores оценивают на folds; знак только у neg MAE.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-precision",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-4-2",
    "module": "Оценка и валидация",
    "skill": "precision-recall",
    "title": "Google MLCC: precision и recall",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "Google MLCC · Accuracy, recall, precision",
      "url": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall",
      "scope": "Check your understanding / formulas",
      "solutionUrl": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall"
    },
    "prompt": "В двух первых проверочных вопросах автора надо выбрать правильные знаменатели для recall и precision. Запиши обе формулы и смысл знаменателей.",
    "solution": "recall=TP/(TP+FN) — доля найденных реальных положительных; precision=TP/(TP+FP) — доля верных среди predicted positive.",
    "checks": "Разные знаменатели; нулевой знаменатель надо оговорить.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-multiclass",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-4-2",
    "module": "Оценка и валидация",
    "skill": "multiclass-averaging",
    "title": "scikit-learn: отчёт по классам",
    "minutes": 2,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "scikit-learn · Recognizing hand-written digits",
      "url": "https://scikit-learn.org/1.6/auto_examples/classification/plot_digits_classification.html",
      "scope": "Classification report / averages",
      "solutionUrl": "https://scikit-learn.org/1.6/auto_examples/classification/plot_digits_classification.html"
    },
    "prompt": "В отчёте классификации цифр есть macro avg и weighted avg. Как они усредняют метрики по 10 классам и зачем различать их?",
    "solution": "Macro — одинаковый вес каждого класса; weighted — вес по support класса. Macro лучше показывает проблемы редких классов.",
    "checks": "Не подменять per-class precision/recall только общей accuracy.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-roc",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-4-3",
    "module": "Оценка и валидация",
    "skill": "roc-auc",
    "title": "Google MLCC: смысл площади ROC",
    "minutes": 2,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "Google MLCC · ROC and AUC",
      "url": "https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc",
      "scope": "Area under the curve (AUC)",
      "solutionUrl": "https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc"
    },
    "prompt": "В авторском разъяснении AUC=1 у идеального ранжировщика. Как интерпретировать AUC=0,5 и какие оси ROC?",
    "solution": "ROC: FPR по X, TPR по Y; AUC=0.5 соответствует случайному по парам ранжированию (с половинным учётом ties).",
    "checks": "AUC не равна accuracy при одном пороге.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-cv-time",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-4-4",
    "module": "Оценка и валидация",
    "skill": "time-ordered-cv",
    "title": "scikit-learn: временная CV",
    "minutes": 3,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "scikit-learn · TimeSeriesSplit",
      "url": "https://scikit-learn.org/1.6/modules/generated/sklearn.model_selection.TimeSeriesSplit.html",
      "scope": "Examples / six samples",
      "solutionUrl": "https://scikit-learn.org/1.6/modules/generated/sklearn.model_selection.TimeSeriesSplit.html"
    },
    "prompt": "В примере документации 6 объектов и TimeSeriesSplit(n_splits=5), gap=0. Назови train/test индексы первого и последнего fold.",
    "solution": "Первый: train [0], test [1]. Последний: train [0,1,2,3,4], test [5].",
    "checks": "Тренировка только на прошлом; test не перемешивается.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-calibration",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-4-5",
    "module": "Оценка и валидация",
    "skill": "probability-calibration",
    "title": "scikit-learn: калибровка",
    "minutes": 2,
    "sourceKind": "reference",
    "sourceExercise": {
      "label": "scikit-learn · Probability calibration",
      "url": "https://scikit-learn.org/1.6/modules/calibration.html",
      "scope": "Calibration curves",
      "solutionUrl": "https://scikit-learn.org/1.6/modules/calibration.html"
    },
    "prompt": "Что измеряют оси reliability diagram? Что означает, если в группе средняя предсказанная вероятность 0.8, а доля положительных 0.5?",
    "solution": "X — средняя прогнозная вероятность, Y — эмпирическая доля положительных. В этом bin модель переоценивает вероятность.",
    "checks": "Калибровка не то же самое, что ранжирование.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-tree",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-5-1",
    "module": "Деревья и Random Forest",
    "skill": "tree-explain",
    "title": "INRIA M5.01: проверить дерево",
    "minutes": 3,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "INRIA · Exercise M5.01",
      "url": "https://inria.github.io/scikit-learn-mooc/python_scripts/trees_ex_01.html",
      "scope": "Visualize the tree / decision boundary",
      "solutionUrl": "https://inria.github.io/scikit-learn-mooc/python_scripts/trees_sol_01.html"
    },
    "prompt": "Вспомни визуализацию дерева из авторского упражнения: как прочитать условие первого узла и выбрать ветвь?",
    "solution": "В корне проверяется условие по признаку; левая ветвь — если условие выполнено, правая — иначе. Для визуализации используется plot_tree.",
    "checks": "Читать признак, порог и ветвь; не кодировать правило по памяти из чужих данных.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-tree-extrap",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-5-2",
    "module": "Деревья и Random Forest",
    "skill": "tree-extrapolation",
    "title": "INRIA M5.02: экстраполяция",
    "minutes": 2,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "INRIA · Exercise M5.02",
      "url": "https://inria.github.io/scikit-learn-mooc/python_scripts/trees_ex_02.html",
      "scope": "Compare prediction outside training range",
      "solutionUrl": "https://inria.github.io/scikit-learn-mooc/python_scripts/trees_sol_02.html"
    },
    "prompt": "В оригинальном эксперименте линейная регрессия и дерево depth=3 учатся на ограниченном диапазоне X. Как ведут себя предсказания за его границами?",
    "solution": "Линейная модель продолжает линейную зависимость; регрессионное дерево возвращает константу соответствующего крайнего листа.",
    "checks": "Экстраполяция линейной модели возможна, но точность не гарантируется.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-forest",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-5-3",
    "module": "Деревья и Random Forest",
    "skill": "forest-averaging",
    "title": "INRIA M6.02: лес против деревьев",
    "minutes": 2,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "INRIA · Exercise M6.02",
      "url": "https://inria.github.io/scikit-learn-mooc/python_scripts/ensemble_ex_02.html",
      "scope": "Individual tree predictions and forest",
      "solutionUrl": "https://inria.github.io/scikit-learn-mooc/python_scripts/ensemble_sol_02.html"
    },
    "prompt": "В эксперименте автора сравниваются предсказания отдельных деревьев и всего RandomForestRegressor. Как лес вычисляет итоговый прогноз и зачем усреднять?",
    "solution": "Среднее предсказаний деревьев. Декорреляция и усреднение обычно снижают variance по сравнению с одним деревом.",
    "checks": "Регрессор усредняет числовые прогнозы; не голосование классов.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-pipeline",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-6-2",
    "module": "Признаки и Pipeline",
    "skill": "preprocessing-leakage",
    "title": "scikit-learn: неверный preprocessing",
    "minutes": 3,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "scikit-learn · Common pitfalls",
      "url": "https://scikit-learn.org/1.6/common_pitfalls.html",
      "scope": "Inconsistent preprocessing",
      "solutionUrl": "https://scikit-learn.org/1.6/common_pitfalls.html"
    },
    "prompt": "В исходном примере StandardScaler обучен на X_train, но X_test передали модели необработанным. Как исправить код с Pipeline?",
    "solution": "model = make_pipeline(StandardScaler(), LinearRegression())\nmodel.fit(X_train, y_train)\ny_pred = model.predict(X_test)",
    "checks": "fit только на train; тот же transform применяется к test.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-poly",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-6-3",
    "module": "Признаки и Pipeline",
    "skill": "polynomial-features",
    "title": "PolynomialFeatures: число признаков",
    "minutes": 3,
    "sourceKind": "reference",
    "sourceExercise": {
      "label": "scikit-learn · PolynomialFeatures",
      "url": "https://scikit-learn.org/1.6/modules/generated/sklearn.preprocessing.PolynomialFeatures.html",
      "scope": "Examples / two features, degree 2; recall variant without bias",
      "solutionUrl": "https://scikit-learn.org/1.6/modules/generated/sklearn.preprocessing.PolynomialFeatures.html"
    },
    "prompt": "В примере документации PolynomialFeatures использует два признака. В варианте повторения без bias перечисли выходные признаки степени 2.",
    "solution": "x1, x2, x1², x1*x2, x2² — пять столбцов.",
    "checks": "Не включать константу; взаимодействие учитывается один раз.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-tuning",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-6-4",
    "module": "Признаки и Pipeline",
    "skill": "randomized-search",
    "title": "INRIA M3.02: бюджет поиска",
    "minutes": 2,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "INRIA · Exercise M3.02",
      "url": "https://inria.github.io/scikit-learn-mooc/python_scripts/parameter_tuning_ex_03.html",
      "scope": "RandomizedSearchCV vs GridSearchCV",
      "solutionUrl": "https://inria.github.io/scikit-learn-mooc/python_scripts/parameter_tuning_sol_03.html"
    },
    "prompt": "Автор задаёт n_iter=20. Что ограничивает этот параметр, чем поиск отличается от GridSearchCV и почему используется neg_mean_absolute_error?",
    "solution": "20 конфигураций, а не 20 folds. Grid перебирает все комбинации. Search максимизирует score, поэтому MAE отрицательна; для отчёта сменить знак.",
    "checks": "Не подбирать на итоговом test.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-permutation",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-6-4",
    "module": "Признаки и Pipeline",
    "skill": "permutation-importance",
    "title": "scikit-learn: важность перестановкой",
    "minutes": 2,
    "sourceKind": "reference",
    "sourceExercise": {
      "label": "scikit-learn · Permutation feature importance",
      "url": "https://scikit-learn.org/1.6/modules/permutation_importance.html",
      "scope": "Held-out set / model dependence",
      "solutionUrl": "https://scikit-learn.org/1.6/modules/permutation_importance.html"
    },
    "prompt": "В документации перемешивают один столбец и снова считают score. Почему желательно делать это на validation и почему результат не является причинностью?",
    "solution": "Падение score оценивает зависимость конкретной модели от признака на отложенных данных; корреляции между признаками и контекст модели влияют на результат.",
    "checks": "Важность не равна причинному эффекту.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-boost",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-7-1",
    "module": "Gradient Boosting и CatBoost",
    "skill": "boosting-overfit",
    "title": "INRIA M6.03: число деревьев",
    "minutes": 2,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "INRIA · Exercise M6.03",
      "url": "https://inria.github.io/scikit-learn-mooc/python_scripts/ensemble_ex_03.html",
      "scope": "Validation curve / number of trees",
      "solutionUrl": "https://inria.github.io/scikit-learn-mooc/python_scripts/ensemble_sol_03.html"
    },
    "prompt": "В авторском сравнении строят validation curve по n_estimators для Random Forest и Gradient Boosting. Как выбрать разумное число деревьев по MAE и чему служит early stopping?",
    "solution": "Выбрать число по validation MAE (меньше лучше, neg score меняет знак); у бустинга остановка может предотвратить дальнейшее переобучение.",
    "checks": "Не выбирать по test; не считать больше деревьев универсально лучше.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-cat-categories",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-7-2",
    "module": "Gradient Boosting и CatBoost",
    "skill": "catboost-native-categorical",
    "title": "CatBoost: категории",
    "minutes": 2,
    "sourceKind": "reference",
    "sourceExercise": {
      "label": "CatBoost · Categorical features",
      "url": "https://catboost.ai/docs/en/features/categorical-features",
      "scope": "Warning: preprocessing",
      "solutionUrl": "https://catboost.ai/docs/en/features/categorical-features"
    },
    "prompt": "Как следует передавать категориальные признаки CatBoost, учитывая предупреждение автора о предварительном one-hot?",
    "solution": "Передавать исходные категории и указать cat_features; самостоятельно one-hot не обязателен и не рекомендуется в документации.",
    "checks": "Не кодировать произвольные категории порядковыми числами; CatBoost иногда внутренне использует one-hot.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-early",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-7-3",
    "module": "Gradient Boosting и CatBoost",
    "skill": "early-stopping",
    "title": "CatBoost: остановка обучения",
    "minutes": 2,
    "sourceKind": "reference",
    "sourceExercise": {
      "label": "CatBoost · Overfitting detector",
      "url": "https://catboost.ai/docs/en/concepts/overfitting-detector",
      "scope": "Iter",
      "solutionUrl": "https://catboost.ai/docs/en/concepts/overfitting-detector"
    },
    "prompt": "Что делает overfitting detector Iter и почему eval_set нельзя заменять итоговым test?",
    "solution": "Останавливает обучение после заданного числа итераций без улучшения выбранной validation-метрики; test при такой настройке загрязнится.",
    "checks": "Заранее выбрать метрику и независимый validation.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-clusters",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-8-1",
    "module": "Unsupervised Learning",
    "skill": "silhouette-k",
    "title": "scikit-learn: silhouette и k",
    "minutes": 2,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "scikit-learn · Silhouette analysis on KMeans",
      "url": "https://scikit-learn.org/1.6/auto_examples/cluster/plot_kmeans_silhouette_analysis.html",
      "scope": "Silhouette plots / interpretation",
      "solutionUrl": "https://scikit-learn.org/1.6/auto_examples/cluster/plot_kmeans_silhouette_analysis.html"
    },
    "prompt": "В авторском примере silhouette близкие к 1, 0 и отрицательные значения имеют разный смысл. Назови его и объясни, почему количество кластеров нельзя выбирать только по inertia.",
    "solution": "1 — хорошо отделён, 0 — около границы, отрицательный — возможно ближе к другому кластеру. Inertia не растёт с k, поэтому сама по себе не выбирает k.",
    "checks": "Silhouette сравнивать без меток для выбора k.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-pca",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-8-2",
    "module": "Unsupervised Learning",
    "skill": "pca-variance",
    "title": "ISLP Ch12: PCA и масштаб",
    "minutes": 2,
    "sourceKind": "example",
    "sourceExercise": {
      "label": "ISLP · Chapter 12 Lab",
      "url": "https://islp.readthedocs.io/en/latest/labs/Ch12-unsup-lab.html",
      "scope": "Principal Components Analysis / USArrests",
      "solutionUrl": "https://islp.readthedocs.io/en/latest/labs/Ch12-unsup-lab.html"
    },
    "prompt": "В лабораторной USArrests признаки имеют разные шкалы. Что сделать до PCA и что означает explained_variance_ratio_?",
    "solution": "Стандартизировать показатели; доля дисперсии, объяснённая каждой главной компонентой. Сумма первых k — доля дисперсии в k компонентах.",
    "checks": "Fit scaler/PCA только на train в предсказательном эксперименте.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-group-holdout",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-8-3",
    "module": "Unsupervised Learning",
    "skill": "group-holdout",
    "title": "HAR: независимые участники",
    "minutes": 2,
    "sourceKind": "reference",
    "sourceExercise": {
      "label": "UCI · HAR / official split",
      "url": "https://archive.ics.uci.edu/dataset/240/human%2Bactivity%2Brecognition%2Busing%2Bsmartphones",
      "scope": "Dataset Information / train-test subjects",
      "solutionUrl": "https://archive.ics.uci.edu/dataset/240/human%2Bactivity%2Brecognition%2Busing%2Bsmartphones"
    },
    "prompt": "В UCI HAR много наблюдений каждого участника. Почему случайная разбивка строк может завысить качество и что проверять в official split?",
    "solution": "Наблюдения одного участника коррелируют; проверить, что множества subject_train и subject_test не пересекаются, выбирать параметры только на train subjects.",
    "checks": "Не применять shuffle по отдельным строкам.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-bank-contract",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-9-1",
    "module": "Итоговый проект",
    "skill": "feature-availability",
    "title": "UCI Bank: утечка через duration",
    "minutes": 2,
    "sourceKind": "reference",
    "sourceExercise": {
      "label": "UCI · Bank Marketing dataset",
      "url": "https://archive.ics.uci.edu/dataset/222/bank%2Bmarketing",
      "scope": "Variable duration",
      "solutionUrl": "https://archive.ics.uci.edu/dataset/222/bank%2Bmarketing"
    },
    "prompt": "В описании UCI duration — длительность последнего звонка. Можно ли использовать её для решения, кому звонить до первого контакта?",
    "solution": "Нет: длительность ещё неизвестна; модель получила бы постфактум информацию. Исключить признак по заранее заданному feature contract.",
    "checks": "При другом моменте решения доступность может отличаться.",
    "reviewMode": "source_based_recall"
  },
  {
    "id": "r2-bank-final",
    "courseId": "ml-classical",
    "lessonId": "ml-classical-9-4",
    "module": "Итоговый проект",
    "skill": "frozen-test-report",
    "title": "Google MLCC: подозрительно низкий test loss",
    "minutes": 2,
    "sourceKind": "exercise",
    "sourceExercise": {
      "label": "Google MLCC · Dividing datasets",
      "url": "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets",
      "scope": "Check your intuition / second question",
      "solutionUrl": "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets"
    },
    "prompt": "Во втором вопросе автора после перемешивания и разбиения test loss неожиданно слишком низкий. Назови наиболее вероятную из предложенных причин и практическую проверку.",
    "solution": "Дубликаты или пересекающиеся объекты в train и test. Проверить идентификаторы/дубликаты, при необходимости групповой или временной split. Не настраивать модель по test.",
    "checks": "Не считать удивительно низкий loss гарантией успеха.",
    "reviewMode": "source_based_recall"
  }
];
