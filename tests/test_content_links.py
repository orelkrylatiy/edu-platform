import json
from unittest.mock import patch

from scripts.check_content_links import check, collect_links


def test_collect_public_links_deduplicates_and_decodes_json(tmp_path):
    courses = tmp_path / "content/courses"
    courses.mkdir(parents=True)
    source = tmp_path / "content/system-analyst"
    source.mkdir(parents=True)
    private = tmp_path / "content/private"
    private.mkdir(parents=True)
    url = "https://example.org/%D0%93"
    (courses / "a.json").write_text(
        json.dumps({"lessons": [{"body": f"[Link]({url})\nhttps://example.org/b"}]}),
        encoding="utf-8",
    )
    (source / "guide.md").write_text(f"[Again]({url})\n", encoding="utf-8")
    (private / "secret.md").write_text("https://private.example.org/", encoding="utf-8")
    links = collect_links(tmp_path)
    assert links == {
        url: {"content/courses/a.json.lessons[0].body", "content/system-analyst/guide.md:1"},
        "https://example.org/b": {"content/courses/a.json.lessons[0].body"},
    }


def test_check_classifies_http_and_curl_failures():
    url = "https://example.org/"
    for responses, expected in [
        ([(0, 200, 1, url)], "OK"),
        ([(0, 404, 0, url), (0, 410, 0, url)], "BROKEN"),
        ([(0, 404, 0, url), (0, 200, 0, url)], "OK"),
        ([(0, 404, 0, url), (6, 0, 0, url)], "UNVERIFIED"),
        ([(6, 0, 0, url), (6, 0, 0, url)], "UNVERIFIED"),
        ([(0, 403, 0, url)], "UNVERIFIED"),
        ([(0, 429, 0, url), (0, 429, 0, url)], "UNVERIFIED"),
        ([(0, 503, 0, url), (0, 503, 0, url)], "UNVERIFIED"),
        ([(28, 200, 0, url), (28, 200, 0, url)], "UNVERIFIED"),
    ]:
        with (
            patch("scripts.check_content_links.request", side_effect=responses),
            patch("scripts.check_content_links.time.sleep"),
        ):
            assert check(url) == (expected, responses)

 
def test_collect_review_bank_public_source_links(tmp_path):
    (tmp_path / "content/courses").mkdir(parents=True)
    (tmp_path / "content/system-analyst").mkdir(parents=True)
    bank = tmp_path / "src/features/review/review-bank.js"
    bank.parent.mkdir(parents=True)
    bank.write_text('export const reviewBank = [{"sourceExercise":{"url":"https://example.org/review"}}];\n', encoding="utf-8")
    assert collect_links(tmp_path) == {
        "https://example.org/review": {"src/features/review/review-bank.js:1"},
    }
