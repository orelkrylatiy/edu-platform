# EDU Platform — учебные материалы

Ветка `content` — канонический источник образовательных материалов. Код приложения находится в `main`. Репозиторий публичный: не добавляй сюда личные заметки, прогресс, контакты, приватные Wiki-экспорты или секреты.

## Работа в отдельном worktree

```bash
git fetch origin
git worktree add ../edu-materials content
# Если локальной ветки ещё нет:
# git worktree add -b content ../edu-materials origin/content
```

## Структура

- `content/courses/<slug>.json` — публикуемые курсы.
- `content/system-analyst/source/*.md` — исходники специального SA-адаптера.
- `content/drafts/` — непубликуемые черновики (English Speaking пока здесь).

## Добавление курса

1. Создай JSON по примеру `content/courses/frontend.json` и [контракту v1](https://github.com/orelkrylatiy/edu-platform/blob/main/docs/content.md).
2. Курс: id, title, description, skills, lessons. Урок: id, title, module, minutes, body (Markdown), tasks. Задание: id, text (Markdown), type (theory, practice, assessment, gate), optional (boolean). Для практики — массив practice; для справочных документов — documents; для критериев — rubric с max=2. Каждому уроку/практике нужно хотя бы одно задание.
3. ID уникальны во всех курсах и неизменны после публикации. Не меняй порядок старых чекбоксов SA без миграции. Не сохраняй персональные отметки в исходниках.
4. Черновики держи в drafts; переноси в courses только после проверки. Универсального импорта произвольного Markdown пока нет. Только SA использует явный source_adapter: system-analyst-v1; default_enrollment — необязательный признак стартового курса владельца.
5. Изменения ветки content сами по себе не публикуются. Приложение использует явно выбранную ревизию материалов; следуй инструкции в main/docs/content.md. Перед релизом проверь diff, схему, тесты и публичность содержимого.

## Редакторская проверка учебных материалов

Существующий согласованный план и его источники — основа курса. Карточка урока должна вести к конкретному оригинальному разделу или заданию, а не к придуманной мини-проверке. Не добавлять искусственные рапорты, задания ради количества, непроверенные диапазоны букв или лишние темы. Если доступ закрыт, указать точный путь в оригинальном курсе и зафиксировать границы проверки в отдельном редакторском файле, не в тексте задания.

Перед публикацией обязательны три прохода: сверка с исходным планом, проверка всех ссылок и реальных условий/уровня, независимая вычитка карточек и синхронизации JSON/гайда. Проверить стабильность ID и CI приложения на точной ревизии. См. правила в AGENTS.md. Редакторские ограничения не означают, что ученик должен сам придумывать, что решать.

Для ML Engineer, этап 1: [маршрут](content/guides/ml-stage-1.md), [редакторский журнал](content/guides/ml-stage-1-editorial-notes.md). Этапы 2 и 3 — черновики, не расширять их в рамках правок этапа 1.

### Integrated practice
See `AGENTS.md` and the application branch's `docs/course-authoring.md` / `docs/content.md` for course design, route anchors (`route_after`), optionality, documented reuse (`reuse_task_id`), and publication checks.
