# Этап 3 — source-first аудит (31.12.2026)

Статус: **редакторский черновик, не опубликован**. `reviewed: false`; `content.lock` не менять до полного прохождения gate и отдельного одобрения владельца.

## Проверенные prerequisite и границы

- `ml-foundations`, v15: 33 урока, 4000 минут; Python/NumPy/pandas, SQL, статистика, Git, EDA; факультативные математические упражнения.
- `ml-classical`, v8: 42 урока, 6000 минут (100 ч), 23 external original exercises, 17 частей самостоятельных UCI-проектов, 3 review assessments, одна факультативная математическая диагностика. Уже покрыты baseline, validation, leakage, pipelines, linear/logistic models, trees/RF, boosting/CatBoost, PCA/K-Means, Bank Marketing.
- В обоих манифестах `reviewed:false`. Editorial notes Stage 2 v8: авторские ноутбуки не запускались, а 37 карточек повторения не были полностью повторно проверены. Не заявлять, что содержательный аудит всех задач Stage 1/2 завершён.
- Stage 3 outcome: инженерно воспроизводимый ML-сервис и основы PyTorch. Не дублировать Stage 2 model selection и Bank Marketing. Рекомендованная глубина 140–180 часов, бюджет будет утверждён после проверки самостоятельных lab.

## Оригинальные задания, условия которых открыты

1. [MLOps Zoomcamp 2025, Homework 2 — Experiment Tracking](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/cohorts/2025/02-experiment-tracking/homework.md): Q3 — изменить `train.py` и включить autologging; Q5 — изменить `hpo.py` и записать параметры/validation RMSE. Q1–Q2 — установка и подготовка, **не самостоятельная ML-практика**. Q6 нельзя брать без изменения самой учебной цели: автор выбирает модель по RMSE на test и этим расходует тест для model selection. Не выдавать такую практику за корректный final holdout.
2. [Homework 3 — Orchestration](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/cohorts/2025/03-orchestration/homework.md): Q3–Q6 — загрузка Yellow Taxi March 2023, data preparation, training, MLflow registration внутри orchestration pipeline. Q1–Q2 — среда.
3. [Homework 4 — Deployment](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/cohorts/2025/04-deployment/homework.md): Q1–Q5 — batch scoring notebook→script→CLI→parquet output; Q6 — Docker. Есть привязка к image на Python 3.10.13 и pipenv: проверить возможность запуска, не подменять условие самодельной задачей.
4. [Homework 6 — Best Practices](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/cohorts/2025/06-best-practices/homework.md): Q1–Q3 — refactoring + unit test; Q4–Q6 — LocalStack S3 и integration test. Задание **одно связное**, его предпочтительно назначить целиком после введения deployment, без повторных сдач по главам.
5. [Course Project — DataTalksClub](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/07-project/README.md): полный `Problem statement` и `Evaluation Criteria`: собственный dataset, training/tracking, pipeline, один из batch/web/streaming deployment, monitoring, best practices. Проект не нуждается в добавленных нами отчётах/защитах. У автора есть cloud criteria, но допускаются локальные варианты.

## Дополнительные оригинальные упражнения для PyTorch (открыто авторское условие)

- [Dive into Deep Learning, Automatic Differentiation, §1.5.6 Exercises](https://d2l.ai/chapter_preliminaries/autograd.html#exercises): пункты **1–4** (detached gradients, ручной parameter update и вычислительный граф, градиент вектора, производные негладких функций). Самостоятельно поставленные автором задачи, а не воспроизведение кода из основного текста; при включении сверить активную нумерацию и исходный PyTorch environment.
- [Stanford CS231n, Assignment 2, Q4: PyTorch on CIFAR-10](https://cs231n.github.io/assignments2025/assignment2/#q4-pytorch-on-cifar-10): **одна полная Q4**, включая самостоятельную CNN на CIFAR-10 в `PyTorch.ipynb`. Условие Q4 открыто; доступность starter archive/notebook и совместимость пока не верифицированы. Не назначать Q1–Q3 как скрытые prerequisite или дополнительные сдачи без отдельного аудита.

## Известные несовместимости и неподтверждённые упражнения

- [PyTorch Basics](https://docs.pytorch.org/tutorials/beginner/basics/intro.html), [What is torch.nn really?](https://docs.pytorch.org/tutorials/beginner/nn_tutorial): официальные completed-code tutorials, **не самостоятельные exercises**. Для autograd и CNN есть кандидаты выше. Покрытие Dataset/DataLoader и самостоятельного training loop проверить по starter notebook; для MLP подобрать реальное авторское упражнение, если Q4 не закрывает цель. Ничего не придумывать взамен.
- [FastAPI tutorial](https://fastapi.tiangolo.com/tutorial/): материалы для изучения, не самостоятельный API lab. Независимое упражнение того же уровня не проверено; применение допустимо в end-to-end проекте.
- [Evidently docs](https://docs.evidentlyai.com/): 2025 [Monitoring Homework 5](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/cohorts/2025/05-monitoring/homework.md) использует устаревший `evidently.metrics.ColumnQuantileMetric`. Проверить текущие API и выбрать живое авторское условие, а не незаметно придумывать новое.
- [MLflow Registry Workflow](https://mlflow.org/docs/latest/ml/model-registry/workflow/): aliases/tags пришли на смену deprecated stages; сверить зависимости и registry URI. Сохранить честную схему validation→заморозка→один test.
- [fastai/fastbook](https://github.com/fastai/fastbook): оригинальный материал возможен как reading; точные авторские вопросы и разрешённость использования без перепечатки требуют дополнительной проверки.

## Структура кандидата (план, не валидированный курс)

1. Инженерный Python, тесты, воспроизводимость.
2. PyTorch: tensors/autograd→Dataset/DataLoader→training loop→MLP→одна архитектура (CV по умолчанию).
3. MLflow: experiment tracking, registry aliases, pipeline/orchestration.
4. Batch/online inference, API validation, Docker.
5. Unit/integration tests, CI, monitoring, rollback, system design.
6. Один end-to-end проект из оригинального Course Project с критериями автора.

Бюджет **проектный 160 часов**, пока не утверждён: инженерная часть и PyTorch требуют оценки реальных авторских упражнений. Самостоятельные задачи не приписывать теоретическим карточкам, упражнение Homework 6 не разбивать на две независимые сдачи. Короткие карточки повторения добавлять только на новую учебную цель и с другим оригинальным упражнением; проектное доказательство не засчитывать повторно.

## Границы проверки / release checklist

- Проверены `main/AGENTS.md`, `content/AGENTS.md`, `main/docs/course-authoring.md`, `main/docs/content.md`, манифесты Stage 1/2 и их журналы, действующая схема `server/content.py`, репозиторий курса DataTalksClub и перечисленные реальные условия Homework 2/3/4/6 и Project.
- Не проверены все исходные задания Stage 1/2 повторно, живое выполнение ноутбуков, current PyTorch/Evidently/API в совместимом окружении, 37 карточек повторения Stage 2, полная link audit и лицензии всех ресурсов.
- Для публикации нужны: проверка каждого оригинального задания с точным scope; замена gaps реальными упражнениями; ревизия всех source URLs и выбранных версий; независимый review learner-facing manifest/guide; schema и acceptance tests; CI для **точной** pinned content revision; явное согласие владельца на изменение `content.lock` и на публикацию в main. Нельзя объявлять зелёный CI доказательством педагогической полноты.
