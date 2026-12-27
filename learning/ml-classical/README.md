# Classical ML — практикумы этапа 2

Этот каталог обслуживает самостоятельные проекты, а не является источником авторских упражнений. Вводный урок использует [scikit-learn 1.6 Getting Started](https://scikit-learn.org/1.6/getting_started.html), раздел Fitting and predicting: estimator basics. Не добавляй собственный setup notebook или контрольные условия. Для INRIA, ISLP и CatBoost следуй инструкциям авторов в отдельных окружениях. Повторение не должно повторять задания курса.

Python 3.12. Создай и активируй виртуальное окружение, затем из корня проекта:

```sh
python -m pip install -r learning/ml-classical/requirements.txt
python learning/ml-classical/data.py all --out data
python -m jupyter lab
```

Можно скачивать по одному набору (`wine`, `german`, `adult`, `har`, `bank`) перед соответствующим уроком. Сохраняются оригинальные байты и SHA-256 каждого файла. При ручной загрузке используй официальную кнопку Download, те же имена и порядок строк. В собственном .gitignore добавь data/, .venv/, artifacts/ и .ipynb_checkpoints/. Коммить код, описание split, версии, ссылки и агрегированные результаты, не сырые данные.

| Набор | Папка и файлы | Источник, лицензия CC BY 4.0 |
|---|---|---|
| Wine Quality | data/wine/winequality-white.csv | [Cortez et al. (2009)](https://archive.ics.uci.edu/dataset/186/wine%2Bquality) |
| German Credit | data/german/german.data, german.doc | [Hofmann (1994)](https://archive.ics.uci.edu/dataset/144/statlog-german-credit-data) |
| Adult | data/adult/adult.data, adult.test, adult.names | [Becker, Kohavi (1996)](https://archive.ics.uci.edu/dataset/2/adult) |
| Human Activity Recognition | data/har/train/ и test/; X_*.txt, y_*.txt, subject_*.txt; README и features | [Anguita et al. (2012)](https://archive.ics.uci.edu/dataset/240/human%2Bactivity%2Brecognition%2Busing%2Bsmartphones) |
| Bank Marketing | data/bank/bank-additional-full.csv, bank-additional-names.txt | [Moro, Rita, Cortez (2014)](https://archive.ics.uci.edu/dataset/222/bank%2Bmarketing) |

Не смешивай учебные и эксплуатационные данные. German Credit и Bank Marketing — только исторические учебные примеры; никакого принятия реальных решений по человеку. Официальные test выборки не используй для выбора модели. В CI `check.py` запускает независимые небольшие smoke-эксперименты (не эталонные ответы к задачам и не production model). Не открывай их результаты вместо собственной работы.
