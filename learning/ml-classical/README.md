# Classical ML — практикумы этапа 2

Этот каталог обслуживает самостоятельные проекты и не является источником внешних авторских упражнений. Вводный урок содержит настройку окружения и первое оригинальное упражнение Kaggle. Оригинальные задания Kaggle, INRIA, mlcourse.ai, Google MLCC и университетских курсов выполняй в указанном объёме; разобранные примеры и документация — материал, а не практика. Не открывай авторские решения до самостоятельной попытки.

Python 3.12, scikit-learn 1.10.0, CatBoost 1.2.10. Документация sklearn: [версия 1.10](https://scikit-learn.org/1.10/). В основной среде используй alpha вместо устаревшего C у LogisticRegression, старые задания INRIA запускаются отдельно. Создай и активируй виртуальное окружение, затем из корня проекта:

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
