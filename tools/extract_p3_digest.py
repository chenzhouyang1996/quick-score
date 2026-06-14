from __future__ import annotations

import json
import re
from dataclasses import dataclass
from pathlib import Path

from pypdf import PdfReader


ROOT = Path(__file__).resolve().parents[1] / "P3_papers"
YEAR_RE = re.compile(r"^20\d{2}$")
QUESTION_RE = re.compile(r"(?:^|\n)\s*(\d+)\.\s")
TOTAL_MARKS_RE = re.compile(r"\((\d+)\s+marks\)", re.IGNORECASE)


@dataclass
class QuestionDigest:
    question: int
    marks: int | None
    snippet: str


def extract_text(pdf_path: Path) -> str:
    reader = PdfReader(str(pdf_path))
    parts: list[str] = []
    for page in reader.pages:
        parts.append(page.extract_text() or "")
    text = "\n".join(parts)
    text = text.replace("\xa9", " ")
    return text


def normalize_snippet(text: str) -> str:
    text = text.replace("\r", "\n")
    lines = [line.strip() for line in text.splitlines()]
    lines = [line for line in lines if line and "DO NOT WRITE IN THIS AREA" not in line]
    joined = " ".join(lines)
    joined = re.sub(r"\s+", " ", joined)
    return joined[:280]


def split_questions(text: str) -> list[tuple[int, str]]:
    matches = list(QUESTION_RE.finditer(text))
    results: list[tuple[int, str]] = []
    for index, match in enumerate(matches):
        question_no = int(match.group(1))
        start = match.end()
        end = matches[index + 1].start() if index + 1 < len(matches) else len(text)
        results.append((question_no, text[start:end]))
    return results


def extract_marks(ms_text: str) -> dict[int, int]:
    marks: dict[int, int] = {}
    block_re = re.compile(
        r"(?:^|\n)\s*(\d+)(?:\s|$)(.*?)(?=(?:\n\s*\d+(?:\s|$))|\Z)",
        re.DOTALL,
    )
    for match in block_re.finditer(ms_text):
        question_no = int(match.group(1))
        block = match.group(2)
        totals = TOTAL_MARKS_RE.findall(block)
        if totals:
            marks[question_no] = int(totals[-1])
    return marks


def build_digest(year_dir: Path) -> dict[str, object]:
    qps = sorted(year_dir.glob("*Question Paper.pdf"))
    digest_papers: list[dict[str, object]] = []
    for qp in qps:
        ms = year_dir / qp.name.replace("Question Paper", "Mark Scheme")
        qp_text = extract_text(qp)
        ms_text = extract_text(ms) if ms.exists() else ""
        marks_map = extract_marks(ms_text)
        questions = []
        for question_no, body in split_questions(qp_text):
            questions.append(
                QuestionDigest(
                    question=question_no,
                    marks=marks_map.get(question_no),
                    snippet=normalize_snippet(body),
                ).__dict__
            )
        digest_papers.append(
            {
                "paper": qp.stem,
                "questions": questions,
            }
        )
    return {"year": year_dir.name, "papers": digest_papers}


def main() -> None:
    digests = []
    for year_dir in sorted(path for path in ROOT.iterdir() if path.is_dir() and YEAR_RE.match(path.name)):
        if int(year_dir.name) < 2021:
            continue
        digests.append(build_digest(year_dir))
    output_path = ROOT / "p3_digest.json"
    output_path.write_text(json.dumps(digests, indent=2), encoding="utf-8")
    print(output_path)


if __name__ == "__main__":
    main()
