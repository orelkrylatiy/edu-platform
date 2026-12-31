# ML Engineer — этап 3: Engineering, PyTorch & MLOps

**Статус:** проект учебного маршрута, `reviewed:false`, НЕ публиковать в `content/courses` до закрытия gate. Подробный source audit — [ml-stage-3-source-audit.md](../guides/ml-stage-3-source-audit.md). Из существующих этапов не менять ни ID, ни completion records.

## Цель и prerequisites

Вход: `ml-classical` v8, практические навыки pandas, SQL, Git, holdout/CV, pipeline, sklearn/CatBoost и честного сравнения моделей. Опциональную математику Stage 1 нельзя превращать в скрытый gate. Выход: воспроизводимое обучение PyTorch и инженерный путь к batch/online inference, model registry, Docker, автоматическим тестам и наблюдаемости, реализованные в одном авторском end-to-end проекте. Не обещать уровень middle и трудоустройство.

**Оценка 160 часов**, предварительная, пока без замера самостоятельных авторских PyTorch/serving/monitoring labs. Не заполнять бюджет искусственными assignments. Если упражнения не найдены, отдельно оставить пробел и пересмотреть объём с владельцем.

## Маршрут и источники

| Порядок | Раздел | Бюджет для проработки | Практика (точный авторский объём) |
|---|---|---:|---|
| 1 | Инженерный Python: проект, тестируемый код, CLI | 7 ч | [Zoomcamp 2025, HW6](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/cohorts/2025/06-best-practices/homework.md) — **целое** Q1–Q6, выполнять позднее в связке с batch deployment; сейчас теория [pytest](https://docs.pytest.org/en/stable/getting-started.html) и [GitHub Actions](https://docs.github.com/en/actions). Не дублировать задание. |
| 2 | PyTorch tensors, autograd, Dataset/DataLoader, nn.Module, training loop, MLP | 40 ч | Теория [PyTorch Basics](https://docs.pytorch.org/tutorials/beginner/basics/intro.html), [What is torch.nn really?](https://docs.pytorch.org/tutorials/beginner/nn_tutorial). [Dive into Deep Learning, Automatic Differentiation §1.5.6 Exercises](https://d2l.ai/chapter_preliminaries/autograd.html#exercises): пункты **1–4** как одно авторское упражнение на autograd. Для Dataset/DataLoader и training loop отдельный scope не подтверждён; повторение готовых ячеек не засчитывать. |
| 3 | Одна DL специализация, по умолчанию CV | 13 ч | Источник для изучения: [fastbook](https://github.com/fastai/fastbook). [Stanford CS231n 2025 Assignment 2](https://cs231n.github.io/assignments2025/assignment2/#q4-pytorch-on-cifar-10): **Q4 полностью**, `PyTorch.ipynb`, самостоятельная CNN на CIFAR-10. Starter notebook и версии требуют проверки перед публикацией. |
| 4 | MLflow tracking и registry, aliases | 10 ч | [Zoomcamp 2025, HW2](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/cohorts/2025/02-experiment-tracking/homework.md) Q3 и Q5; Q1–Q2 только setup. Q6 **не брать**: автор выбирает модель по test RMSE. Теория [MLflow aliases](https://mlflow.org/docs/latest/ml/model-registry/workflow/). |
| 5 | Orchestration/training pipeline | 6 ч | [Zoomcamp 2025, HW3](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/cohorts/2025/03-orchestration/homework.md) Q3–Q6; Q1–Q2 только setup. |
| 6 | Batch inference, скрипт, output contract | 6 ч | [Zoomcamp 2025, HW4](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/cohorts/2025/04-deployment/homework.md) Q1–Q5, затем Q6 вместе с Docker. |
| 7 | API и валидация входных данных | 10 ч | [FastAPI tutorial](https://fastapi.tiangolo.com/tutorial/) — теория; независимый author lab **не найден**. API также может быть выбран как тип сервиса в end-to-end проекте. |
| 8 | Docker и inference environment | 6 ч | [Zoomcamp 2025, HW4](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/cohorts/2025/04-deployment/homework.md) Q6. Старый image Python 3.10.13 и pipenv требуют runtime проверки. |
| 9 | Unit/integration tests, CI, LocalStack | 7 ч | [Zoomcamp 2025, HW6](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/cohorts/2025/06-best-practices/homework.md) Q1–Q6 **одним учебным заданием** после HW4; не повторять сдачу Q1–Q3 из начала курса. |
| 10 | Monitoring, data drift, качество, latency | 12 ч | [Evidently docs](https://docs.evidentlyai.com/) — чтение; [Zoomcamp 2025 HW5](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/cohorts/2025/05-monitoring/homework.md) содержит устаревший ColumnQuantileMetric. Нужен свежий авторский lab. |
| 11 | Rollback, policy, ML system design | 5 ч | [MLflow model registry workflow](https://mlflow.org/docs/latest/ml/model-registry/workflow/) — изучение, применение только в финальном проекте; без отдельного выдуманного артефакта. |
| 12 | Один end-to-end проект | 35 ч | [DataTalksClub Course Project](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/07-project/README.md): **полный** авторский `Problem statement` и `Evaluation Criteria`: dataset→train/track→pipeline→batch/web/streaming deployment→monitoring→best practices. Не создавать дополнительные отчёты и защиты. |
| 13 | Финальная оценка существующего проекта | 3 ч | Применить [Evaluation Criteria](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/07-project/README.md#evaluation-criteria) к тому же проекту; не новая сдача. |
| **Итого** | | **160 ч** | Части HW4 и HW6 указаны на нескольких этапах для ориентирования, но **выполняются один раз**. |

## Редакторское решение о карточках повторения

Пока **не создавать** обязательный review bank: назначить дополнительные упражнения только для обнаруженных конкретных пробелов после проверки original exercises и проекта, причём не повторять упражнения этапов 1/2, HW4/HW6 или один и тот же проект. Напоминание/объяснение не является практическим упражнением. Единственная финальная rubric должна оценивать уже принятый end-to-end проект, не требуя устной защиты или второго отчёта.

## Перед переносом в published manifest

Проверить starter notebook CS231n Q4, самостоятельные задания по Dataset/DataLoader и MLP; live compatibility всех исходных MLOps homework, API Docker/MLflow/Evidently; устранить несоответствие Q6 с test-based model selection; пройти три источниковых редакторских прохода и локальный CI против точной content ревизии. Затем запросить owner review. Никакой `content.lock` advance / main merge / deploy до разрешения.
