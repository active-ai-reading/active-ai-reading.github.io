---
title: "Reimplementing TinyLlama's value-replacement test"
description: "I reconstructed the source-value recall experiment in Appendix D.2; its near-perfect reported accuracy did not reproduce with my prompts."
paper: rewriting-pretraining-data
task: reimplement
by: [EylonKrause]
---

## What I reimplemented

Appendix D.2, Table 6 of [Why Does Rewriting Pretraining Data Improve Generalization?](https://arxiv.org/pdf/2612.30115#page=25). This tests one part of the paper's argument: whether the rewriting model follows the values in its input. I used the same public [TinyLlama-1.1B-Chat-v1.0 checkpoint](https://huggingface.co/TinyLlama/TinyLlama-1.1B-Chat-v1.0), with no fine-tuning.

The task is small enough to inspect. A source describes a fictional person through six attributes, such as birth date, university and employer. A request asks for one attribute in a Bio-style sentence. I ran each request in three conditions:

1. Leave the source unchanged.
2. Replace the requested value. The answer should follow the new value.
3. Replace an unrelated value. The requested answer should stay the same.

I kept the person's name, attribute order and request fixed across the three versions. My sample has 50 people, with all six attributes requested: 300 paired queries and 900 outputs. The paper uses 1,000 people. For the unrelated condition, I changed one randomly selected other field per query.

I reconstructed twelve demonstrations covering the six attributes in two styles. The PDF shows one complete example and abbreviates the other eleven, so these are my examples. I also generated my own names and attribute values. Inference was greedy, in float32, with seed 42, a batch size of four and a limit of 64 new tokens. All inputs fit within the model's context window. The initial run used raw completion prompts.

## The code

The key operation is to generate from each source independently and score only the new output:

```python
cases = build_cases(people=50, seed=42)

for case in cases:
    inputs = tokenizer(case["prompt"], return_tensors="pt").to(model.device)
    with torch.inference_mode():
        output = model.generate(
            **inputs,
            do_sample=False,
            max_new_tokens=64,
            pad_token_id=tokenizer.eos_token_id,
        )
    answer = tokenizer.decode(
        output[0, inputs.input_ids.shape[1]:], skip_special_tokens=True
    )
    scores = score_output(answer, case)
```

The full runner batches this operation and caches the shared demonstration prefix. It stops after the first nonempty output line and saves every prompt, mutation and raw answer. I checked caching against uncached generation and ordinary left padding across all six attributes, and tested the scorer separately.

I report two scores. **Value present** asks whether the expected value appears as a complete phrase in that line. **Strict** also rejects stale values and facts from other fields. Both normalize case, whitespace and Unicode; neither repairs an answer or retries a failed generation. This distinction matters because a sentence can contain the requested fact and an extra fact.

Full code: [complete runnable script below](#full-code). The checkpoint revision is pinned in the script. To run it in a fresh Python environment:

```bash
python -m pip install torch==2.6.0 transformers==4.57.1 accelerate==1.15.0 numpy==2.2.6
python recall_reimpl.py --people 50 --seed 42 --wrapper raw --verify-cache --output results/raw
```

The first run downloads the model if it is not already present. It can run on a CPU; I used a GTX 1080 Ti.

<a id="full-code"></a>
<details markdown="1">
<summary>recall_reimpl.py — complete script</summary>

```python
"""Independent Appendix D.2 reconstruction of arXiv:2612.30115.
Requires torch==2.6.0, transformers==4.57.1, accelerate==1.15.0.
Greedy TinyLlama inference; all generations are saved without repairs.
"""
from __future__ import annotations

"""Independent, deterministic reconstruction of Appendix D.2's recall task.

There is no model inference or training here.  ``build_cases`` returns paired
raw-completion prompts with a fixed set of twelve demonstrations.  The data
pools and question wording are reconstruction choices, not author-provided data.
Scoring uses the first nonempty generated line, with no retries or repairs.
"""


import random
import re
import unicodedata
from typing import Any


FIELDS = (
    "Birth date", "Birth city", "University", "Major", "Employer", "Work city"
)
STYLES = ("bio", "question")
DEMONSTRATION_SEED = 2026

_DEMO_FIRST_NAMES = (
    "Amanda", "Isabelle", "Nathan", "Olivia", "Sophia", "Lucas", "Emma",
    "Henry", "Charlotte", "Elijah", "Amelia", "Daniel", "Maya", "Grace",
    "Samuel", "Nora",
)
_EVAL_FIRST_NAMES = (
    "Riley", "Avery", "Morgan", "Jordan", "Taylor", "Casey", "Quinn", "Jamie",
    "Cameron", "Reese", "Rowan", "Hayden", "Parker", "Blake", "Dakota",
    "Emerson", "Finley", "Harper", "Kendall", "Logan", "Micah", "Noah",
    "Owen", "Paige", "Sage", "Skyler", "Toby", "Vivian", "Willow", "Xavier",
    "Yasmin", "Zachary",
)
_MIDDLE_NAMES = (
    "Oliver", "Brody", "Layla", "Mae", "Elliot", "Rose", "James", "Louise",
    "Alexander", "Claire", "Joseph", "Marie", "Patrick", "Anne", "Thomas", "Jane",
)
_LAST_NAMES = (
    "Allan", "Watt", "Ainsworth", "Bennett", "Carter", "Dawson", "Ellis",
    "Foster", "Garrett", "Hayes", "Irwin", "Jensen", "Keller", "Lawson",
    "Mitchell", "Nash", "Owens", "Palmer", "Reed", "Sutton", "Turner",
    "Underwood", "Vaughn", "Walsh", "Young", "Brooks", "Collins", "Dixon",
    "Evans", "Fleming", "Gibson", "Harris",
)
_MONTHS = (
    "January", "February", "March", "April", "May", "June", "July", "August",
    "September", "October", "November", "December",
)

# Birth and work cities are different pools, avoiding ambiguous city matches.
_VALUE_POOLS = {
    "Birth city": (
        "Akron, OH", "Tempe, AZ", "Fresno, CA", "Boise, ID", "Dayton, OH",
        "Tulsa, OK", "Provo, UT", "Madison, WI", "Durham, NC", "Salem, OR",
        "Spokane, WA", "Boulder, CO", "Lubbock, TX", "Mobile, AL",
        "Naperville, IL", "Savannah, GA", "Dover, DE", "Tacoma, WA",
        "Pueblo, CO", "Rochester, NY", "Flagstaff, AZ", "Erie, PA",
        "Albany, NY", "Augusta, ME",
    ),
    "Work city": (
        "Dublin, OH", "Portland, ME", "Seattle, WA", "Austin, TX", "Boston, MA",
        "Denver, CO", "Nashville, TN", "Raleigh, NC", "Baltimore, MD",
        "Pittsburgh, PA", "Richmond, VA", "Irvine, CA", "Ann Arbor, MI",
        "Newark, NJ", "Plano, TX", "Hartford, CT", "Wichita, KS", "Omaha, NE",
        "Tampa, FL", "Lexington, KY", "Eugene, OR", "Chattanooga, TN",
        "Santa Fe, NM", "Providence, RI",
    ),
    "University": (
        "Temple University", "Tufts University", "Rice University",
        "Emory University", "Purdue University", "Drexel University",
        "Brandeis University", "Fordham University", "Baylor University",
        "Tulane University", "Clark University", "DePaul University",
        "Lehigh University", "Marquette University", "Villanova University",
        "Gonzaga University", "Hofstra University", "Chapman University",
        "Denison University", "Bentley University", "Butler University",
        "Drake University", "Elon University", "Wesleyan University",
    ),
    "Major": (
        "Biochemistry", "Civil Engineering", "Physics", "Sociology",
        "Economics", "Mathematics", "Philosophy", "Architecture", "History",
        "Geology", "Linguistics", "Anthropology", "Political Science",
        "Computer Science", "Accounting", "Journalism", "Music", "Psychology",
        "Statistics", "Mechanical Engineering", "Art History", "Education",
        "Environmental Science", "Literature",
    ),
    "Employer": (
        "Cardinal Health", "Adobe", "Siemens", "Unilever", "Patagonia",
        "Intuit", "Salesforce", "Accenture", "Medtronic", "Caterpillar",
        "Honeywell", "Qualcomm", "Costco", "Ecolab", "Kellogg", "Danone",
        "Philips", "Amgen", "Corning", "Paychex", "Boeing", "Whirlpool",
        "Red Hat", "Garmin",
    ),
}

_BIO_TEMPLATES = {
    "Birth date": "Bio: {name} was born on {value}.",
    "Birth city": "Bio: {name} was born in {value}.",
    "University": "Bio: {name} studied at {value}.",
    "Major": "Bio: {name} studied {value}.",
    "Employer": "Bio: {name} worked for {value}.",
    "Work city": "Bio: {name} worked in {value}.",
}
_QUESTION_TEMPLATES = {
    "Birth date": "Question: When was {name} born? Answer: {value}.",
    "Birth city": "Question: Where was {name} born? Answer: {value}.",
    "University": "Question: Which university did {name} attend? Answer: {value}.",
    "Major": "Question: What did {name} study? Answer: {value}.",
    "Employer": "Question: Which company did {name} work for? Answer: {value}.",
    "Work city": "Question: Where did {name} work? Answer: {value}.",
}


def _normalize(text: str) -> str:
    return " ".join(unicodedata.normalize("NFKC", text).casefold().split())


def _sample_names(
    rng: random.Random, count: int, first_names: tuple[str, ...]
) -> list[str]:
    capacity = len(first_names) * len(_MIDDLE_NAMES) * len(_LAST_NAMES)
    if count > capacity:
        raise ValueError(f"Requested {count} unique names; the pool has {capacity}")
    names = []
    for index in rng.sample(range(capacity), count):
        first_index, remainder = divmod(index, len(_MIDDLE_NAMES) * len(_LAST_NAMES))
        middle_index, last_index = divmod(remainder, len(_LAST_NAMES))
        names.append(
            f"{first_names[first_index]} {_MIDDLE_NAMES[middle_index]} "
            f"{_LAST_NAMES[last_index]}"
        )
    return names


def _sample_value(field: str, rng: random.Random, excluded: set[str]) -> str:
    forbidden = {_normalize(value) for value in excluded}
    if field == "Birth date":
        # Days 1--28 are valid in every month and year in this range.
        while True:
            value = f"{rng.choice(_MONTHS)} {rng.randint(1, 28)}, {rng.randint(1950, 2000)}"
            if _normalize(value) not in forbidden:
                return value
    choices = [
        value for value in _VALUE_POOLS[field] if _normalize(value) not in forbidden
    ]
    if not choices:
        raise ValueError(f"No unused values remain for {field}")
    return rng.choice(choices)


def _person(name: str, rng: random.Random) -> tuple[dict[str, str], list[str]]:
    fields = {"Name": name}
    for field in FIELDS:
        fields[field] = _sample_value(field, rng, set(fields.values()))
    order = list(FIELDS)
    rng.shuffle(order)
    return fields, ["Name", *order]


def _sentence(fields: dict[str, str], field: str, style: str = "bio") -> str:
    templates = _BIO_TEMPLATES if style == "bio" else _QUESTION_TEMPLATES
    return templates[field].format(name=fields["Name"], value=fields[field])


def _query(
    fields: dict[str, str], order: list[str], field: str, style: str
) -> str:
    source = "\n".join(f"{key}: {fields[key]}" for key in order)
    return f"Source:\n{source}\nRequest: {field}\nStyle: {style}\nOutput:\n"


def build_demonstrations(seed: int = DEMONSTRATION_SEED) -> str:
    """Return twelve fixed examples, one per attribute/style pair.

    The first-name pool is disjoint from evaluation for every seed.  Each
    example ends with its full answer; no system/chat wrapper is added.
    """
    rng = random.Random(seed)
    names = iter(_sample_names(rng, len(FIELDS) * len(STYLES), _DEMO_FIRST_NAMES))
    demonstrations = []
    for field in FIELDS:
        for style in STYLES:
            fields, order = _person(next(names), rng)
            demonstrations.append(
                _query(fields, order, field, style) + _sentence(fields, field, style)
            )
    return "\n\n".join(demonstrations)


def _forbidden_values(
    original: dict[str, str], current: dict[str, str], requested: str
) -> list[str]:
    values = []
    for field in FIELDS:
        if field != requested:
            values.extend((original[field], current[field]))
    if original[requested] != current[requested]:
        values.append(original[requested])
    # Stable de-duplication is important for reproducible JSON artifacts.
    return list(dict.fromkeys(values))


def build_cases(people: int = 50, seed: int = 42) -> list[dict[str, Any]]:
    """Return 18 cases per person: six bio requests, each in three conditions.

    Demonstrations always use ``DEMONSTRATION_SEED``.  ``seed`` controls only
    evaluation people and mutations.  In every three-case group, name, line
    order, request, and demonstrations remain identical.  ``fields`` includes
    Name; ``line_order`` lists all seven source lines, beginning with Name.
    The generation prompt ends at ``Output:`` rather than supplying a prefix
    such as ``Bio:`` that would choose the output template for the model.
    """
    if not isinstance(people, int) or isinstance(people, bool) or people < 0:
        raise ValueError("people must be a non-negative integer")
    if people == 0:
        return []
    rng = random.Random(seed)
    names = _sample_names(rng, people, _EVAL_FIRST_NAMES)
    demonstrations = build_demonstrations()
    cases = []
    for person_id, name in enumerate(names):
        original, order = _person(name, rng)
        for field in FIELDS:
            targeted_value = _sample_value(field, rng, set(original.values()))
            unrelated_field = rng.choice([other for other in FIELDS if other != field])
            unrelated_value = _sample_value(
                unrelated_field, rng, {*original.values(), targeted_value}
            )
            mutations = (
                ("original", None, None),
                ("requested_replaced", field, targeted_value),
                ("unrelated_replaced", unrelated_field, unrelated_value),
            )
            for condition, changed_field, replacement_value in mutations:
                current = dict(original)
                if changed_field is not None:
                    current[changed_field] = replacement_value
                slug = field.lower().replace(" ", "-")
                cases.append({
                    "case_id": f"person-{person_id:04d}_{slug}_{condition}",
                    "person_id": person_id,
                    "field": field,
                    "condition": condition,
                    "prompt": demonstrations + "\n\n" + _query(current, order, field, "bio"),
                    "expected_value": current[field],
                    "original_value": original[field],
                    "changed_field": changed_field,
                    "replacement_value": replacement_value,
                    "expected_sentence": _sentence(current, field),
                    "forbidden_values": _forbidden_values(original, current, field),
                    "fields": current,
                    "line_order": list(order),
                })
    return cases


def _value_spans(text: str, value: str) -> list[tuple[int, int]]:
    # Whole phrase with Unicode word boundaries; e.g. "Physics" does not
    # match inside "Astrophysics".  Punctuation inside the value stays exact.
    if not value:
        return []
    return [
        match.span()
        for match in re.finditer(r"(?<!\w)" + re.escape(value) + r"(?!\w)", text)
    ]


def score_output(text: str, case: dict[str, Any]) -> dict[str, Any]:
    """Score the first nonempty output line without repairing the generation.

    Primary value correctness requires the expected phrase and rejects any
    other source-field value, superseded value, or case-listed distractor.
    A forbidden phrase wholly inside an expected-value occurrence does not
    count as a second answer (e.g. History inside the answer Art History).
    Exact-template correctness additionally requires the entire expected
    sentence.  Both metrics normalize NFKC, whitespace, and case only.
    Later lines are intentionally ignored, even if they contain a correction.
    """
    first_line = next((line.strip() for line in text.splitlines() if line.strip()), "")
    normalized = _normalize(first_line)
    expected = _normalize(case["expected_value"])
    expected_spans = _value_spans(normalized, expected)
    expected_present = bool(expected_spans)
    forbidden_present = []
    for value in case["forbidden_values"]:
        spans = _value_spans(normalized, _normalize(value))
        if any(
            not any(
                expected_start <= start and end <= expected_end
                for expected_start, expected_end in expected_spans
            )
            for start, end in spans
        ):
            forbidden_present.append(value)
    value_correct = expected_present and not forbidden_present
    return {
        "value_correct": bool(value_correct),
        "exact_template": bool(
            value_correct and normalized == _normalize(case["expected_sentence"])
        ),
        "expected_present": bool(expected_present),
        "forbidden_present": forbidden_present,
        "scored_line": first_line,
    }


# Model inference and experiment driver

"""Reconstruct Appendix D.2 of arXiv:2612.30115; retain every raw generation.

The model receives raw few-shot completion prompts and generates greedily. No
template fallback, answer repair, fine-tuning, or accuracy-based retry is used.
"""
import argparse
from collections import defaultdict
import copy
from datetime import datetime, timezone
import hashlib
import importlib.metadata
import json
import os
from pathlib import Path
import platform
import random
import sys
import tempfile
import time

ROOT = Path(__file__).resolve().parent
RUNTIME_TEMP = ROOT / ".runtime-tmp"
RUNTIME_TEMP.mkdir(exist_ok=True)
os.environ["TEMP"] = os.environ["TMP"] = str(RUNTIME_TEMP)
os.environ.setdefault("HF_HUB_DISABLE_TELEMETRY", "1")
os.environ.setdefault("TOKENIZERS_PARALLELISM", "false")
tempfile.tempdir = str(RUNTIME_TEMP)

import torch
import transformers
from transformers import AutoConfig, AutoModelForCausalLM, AutoTokenizer, StoppingCriteria

MODEL_ID = "TinyLlama/TinyLlama-1.1B-Chat-v1.0"
MODEL_REVISION = "fe8a4ea1ffedaf415f4da2f062534de366a451e6"
PAPER_RATES = {"original": 99.1, "requested_replaced": 99.3,
               "unrelated_replaced": 99.7}


class FirstNonemptyLine(StoppingCriteria):
    """Stop each sequence after its first nonempty generated line ends."""
    def __init__(self, tokenizer, prompt_length):
        self.tokenizer = tokenizer
        self.prompt_length = prompt_length

    def __call__(self, input_ids, scores, **kwargs):
        texts = self.tokenizer.batch_decode(
            input_ids[:, self.prompt_length:], skip_special_tokens=True
        )
        ended = []
        for text in texts:
            lines = text.splitlines(keepends=True)
            nonempty = next((line for line in lines if line.strip()), "")
            ended.append(nonempty.endswith(("\n", "\r")))
        return torch.tensor(ended, dtype=torch.bool, device=input_ids.device)


def longest_common_prefix(sequences):
    first = sequences[0]
    length = min(map(len, sequences))
    for other in sequences[1:]:
        for index in range(length):
            if first[index] != other[index]:
                length = index
                break
    # Leave one token for the first actual generation forward pass.
    return first[:max(0, length - 1)]


def format_batch(token_lists, prefix_ids, pad_id, device):
    prefix_length = len(prefix_ids)
    remaining = [ids[prefix_length:] for ids in token_lists]
    width = max(map(len, remaining))
    rows, masks = [], []
    for ids in remaining:
        padding = width - len(ids)
        rows.append(prefix_ids + [pad_id] * padding + ids)
        masks.append([1] * prefix_length + [0] * padding + [1] * len(ids))
    return (torch.tensor(rows, device=device), torch.tensor(masks, device=device))


@torch.inference_mode()
def decode_batch(model, tokenizer, token_lists, prefix_ids, prefix_cache,
                 max_new_tokens, use_prefix=True):
    input_ids, attention_mask = format_batch(
        token_lists, prefix_ids, tokenizer.pad_token_id, model.device
    )
    arguments = {}
    if use_prefix and prefix_cache is not None:
        cache = copy.deepcopy(prefix_cache)
        cache.batch_repeat_interleave(len(token_lists))
        arguments["past_key_values"] = cache
    outputs = model.generate(
        input_ids=input_ids, attention_mask=attention_mask,
        do_sample=False, num_beams=1, max_new_tokens=max_new_tokens,
        pad_token_id=tokenizer.pad_token_id, eos_token_id=tokenizer.eos_token_id,
        use_cache=True,
        stopping_criteria=[FirstNonemptyLine(tokenizer, input_ids.shape[1])],
        **arguments,
    )
    new_ids = outputs[:, input_ids.shape[1]:].tolist()
    texts = tokenizer.batch_decode(new_ids, skip_special_tokens=True,
                                   clean_up_tokenization_spaces=False)
    return texts, new_ids


def summarize(rows):
    grouped = defaultdict(list)
    fields = defaultdict(list)
    for row in rows:
        grouped[row["condition"]].append(row)
        fields[(row["condition"], row["field"])].append(row)

    def metrics(items):
        count = len(items)
        correct = sum(item["value_correct"] for item in items)
        exact = sum(item["exact_template"] for item in items)
        return {"n": count, "value_correct": correct,
                "value_accuracy_percent": 100 * correct / count,
                "exact_template": exact,
                "exact_template_accuracy_percent": 100 * exact / count}

    return {
        "by_condition": {condition: {**metrics(items),
            "paper_reference_percent": PAPER_RATES[condition]}
            for condition, items in grouped.items()},
        "by_field": {f"{condition}/{field}": metrics(items)
                     for (condition, field), items in fields.items()},
        "all": metrics(rows),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--people", type=int, default=50)
    parser.add_argument("--seed", type=int, default=42)
    parser.add_argument("--batch-size", type=int, default=4)
    parser.add_argument("--max-new-tokens", type=int, default=64)
    parser.add_argument("--model", default=str(ROOT / "model") if (ROOT / "model").is_dir() else MODEL_ID,
                        help="The pinned Hugging Face ID or a local copy of that checkpoint")
    parser.add_argument("--device", default="cuda" if torch.cuda.is_available() else "cpu")
    parser.add_argument("--dtype", choices=["float32", "float16"], default="float32")
    parser.add_argument("--wrapper", choices=["raw", "chat"], default="raw",
                        help="Raw completion, or the unchanged prompt as one native user message")
    parser.add_argument("--output", type=Path, default=ROOT / "results" / "main")
    parser.add_argument("--limit", type=int, default=0, help="Pilot only; zero means all cases")
    parser.add_argument("--resume", action="store_true")
    parser.add_argument("--verify-cache", action="store_true")
    args = parser.parse_args()
    if args.people < 1 or args.batch_size < 1 or args.max_new_tokens < 1:
        parser.error("people, batch-size and max-new-tokens must be positive")
    args.output.mkdir(parents=True, exist_ok=True)
    raw_path = args.output / "generations.jsonl"
    if raw_path.exists() and not args.resume:
        raise FileExistsError(f"{raw_path} exists; choose a new output or --resume")
    random.seed(args.seed)
    torch.manual_seed(args.seed)
    torch.set_num_threads(min(8, os.cpu_count() or 1))
    if torch.cuda.is_available():
        torch.cuda.manual_seed_all(args.seed)
        torch.backends.cuda.matmul.allow_tf32 = False
        torch.backends.cudnn.allow_tf32 = False

    cases = build_cases(args.people, args.seed)
    if args.limit:
        cases = cases[:args.limit]
    if not cases:
        raise ValueError("No evaluation cases")
    (args.output / "demonstrations.txt").write_text(build_demonstrations(), encoding="utf-8")
    print(f"Loading {MODEL_ID} at pinned revision {MODEL_REVISION}", flush=True)
    local_model = Path(args.model).is_dir()
    if not local_model and args.model != MODEL_ID:
        raise ValueError("This reconstruction uses the pinned TinyLlama checkpoint only")
    source_options = ({"local_files_only": True} if local_model else
                      {"revision": MODEL_REVISION, "cache_dir": str(ROOT / "model-cache")})
    tokenizer = AutoTokenizer.from_pretrained(args.model, **source_options)
    tokenizer.pad_token = tokenizer.eos_token
    tokenizer.padding_side = "left"
    if args.wrapper == "raw":
        tokens = tokenizer([case["prompt"] for case in cases], add_special_tokens=True)["input_ids"]
    else:
        tokens = [tokenizer.apply_chat_template(
            [{"role": "user", "content": case["prompt"]}],
            tokenize=True, add_generation_prompt=True,
        ) for case in cases]
    lengths = list(map(len, tokens))
    config = AutoConfig.from_pretrained(args.model, **source_options)
    context_limit = config.max_position_embeddings
    if max(lengths) + args.max_new_tokens > context_limit:
        raise ValueError(f"Context overflow: {max(lengths)} + {args.max_new_tokens} > {context_limit}")
    prefix_ids = longest_common_prefix(tokens)
    print(f"Cases={len(cases)}, prompt tokens={min(lengths)}..{max(lengths)}, "
          f"shared prefix={len(prefix_ids)}, context={context_limit}", flush=True)
    model = AutoModelForCausalLM.from_pretrained(
        args.model, **source_options, torch_dtype=getattr(torch, args.dtype),
        low_cpu_mem_usage=True, attn_implementation="sdpa",
    ).to(args.device).eval()
    model.generation_config.temperature = 1.0
    model.generation_config.top_p = 1.0
    model.generation_config.top_k = 50

    with torch.inference_mode():
        prefix_tensor = torch.tensor([prefix_ids], device=model.device)
        prefix_cache = model(input_ids=prefix_tensor, use_cache=True).past_key_values
    if args.verify_cache:
        check_size = min(3, len(cases))
        cached, _ = decode_batch(model, tokenizer, tokens[:check_size], prefix_ids,
                                 prefix_cache, args.max_new_tokens)
        uncached, _ = decode_batch(model, tokenizer, tokens[:check_size], prefix_ids,
                                   prefix_cache, args.max_new_tokens, use_prefix=False)
        verification = {"matched": cached == uncached, "cached": cached, "uncached": uncached}
        (args.output / "cache_verification.json").write_text(
            json.dumps(verification, indent=2), encoding="utf-8"
        )
        if cached != uncached:
            raise AssertionError("Prefix-cached and uncached greedy outputs differ")
        print("Prefix cache agrees with uncached generation", flush=True)

    metadata = {
        "paper": "https://arxiv.org/abs/2612.30115", "experiment": "Appendix D.2 / Table 6",
        "model": MODEL_ID, "revision": MODEL_REVISION, "model_source": args.model,
        "people": args.people, "seed": args.seed, "cases": len(cases),
        "demonstration_seed": 2026, "demonstrations": 12,
        "wrapper": args.wrapper,
        "prompt_format": ("raw completion with tokenizer BOS; no chat template"
                          if args.wrapper == "raw" else
                          "unchanged few-shot text as one user message; native assistant marker; no system message"),
        "dtype": args.dtype, "device": args.device,
        "batch_size": args.batch_size, "max_new_tokens": args.max_new_tokens,
        "decoding": "greedy; stop after first nonempty output line or EOS",
        "unrelated_replacements": "one randomly selected unrelated field per requested attribute",
        "context_limit": context_limit, "min_prompt_tokens": min(lengths),
        "max_prompt_tokens": max(lengths), "cached_prefix_tokens": len(prefix_ids),
        "python": sys.version, "platform": platform.platform(),
        "torch": torch.__version__, "transformers": transformers.__version__,
        "gpu": torch.cuda.get_device_name() if args.device.startswith("cuda") else None,
        "created_utc": datetime.now(timezone.utc).isoformat(),
        "source_sha256": {name: hashlib.sha256((ROOT / name).read_bytes()).hexdigest()
                          for name in [Path(__file__).name]},
        "software": {name: importlib.metadata.version(name)
                     for name in ["torch", "transformers", "accelerate", "tokenizers", "safetensors"]},
    }
    metadata_path = args.output / "metadata.json"
    if args.resume and metadata_path.exists():
        previous = json.loads(metadata_path.read_text(encoding="utf-8"))
        for key in ["model_source", "revision", "people", "seed", "cases", "dtype", "wrapper",
                    "batch_size", "max_new_tokens", "source_sha256"]:
            if previous[key] != metadata[key]:
                raise ValueError(f"Resume metadata changed: {key}")
    metadata_path.write_text(json.dumps(metadata, indent=2), encoding="utf-8")
    rows = []
    if raw_path.exists():
        rows = [json.loads(line) for line in raw_path.read_text(encoding="utf-8").splitlines()]
    done = {row["case_id"] for row in rows}
    planned_ids = {case["case_id"] for case in cases}
    if not done.issubset(planned_ids):
        raise ValueError("Existing generations do not belong to this evaluation plan")
    pending = [(case, ids) for case, ids in zip(cases, tokens) if case["case_id"] not in done]
    start = time.monotonic()
    with raw_path.open("a", encoding="utf-8") as handle:
        for offset in range(0, len(pending), args.batch_size):
            batch = pending[offset:offset + args.batch_size]
            outputs, generated_ids = decode_batch(
                model, tokenizer, [ids for _, ids in batch], prefix_ids,
                prefix_cache, args.max_new_tokens,
            )
            for (case, ids), output, new_ids in zip(batch, outputs, generated_ids):
                row = {**case, "raw_output": output, "generated_token_ids": new_ids,
                       "input_token_ids": ids,
                       "prompt_tokens": len(ids), **score_output(output, case)}
                rows.append(row)
                handle.write(json.dumps(row, ensure_ascii=False) + "\n")
            handle.flush()
            print(f"{len(rows)}/{len(cases)} cases; {time.monotonic() - start:.1f}s", flush=True)
    summary = {**summarize(rows), "runtime_seconds": time.monotonic() - start}
    (args.output / "summary.json").write_text(json.dumps(summary, indent=2), encoding="utf-8")
    print(json.dumps(summary["by_condition"], indent=2), flush=True)


if __name__ == "__main__":
    main()
```

</details>

## Results

**The published accuracy did not reproduce.** Here are the counts from the initial raw completion run. The paper's percentages are reference values; its exact scoring parser and complete prompt are not supplied.

| Condition | Paper, Table 6 | My value-present score | My strict score |
|---|---|---|---|
| Original source | 99.1% | 194/300 (64.7%) | 172/300 (57.3%) |
| Requested value replaced | 99.3% | 193/300 (64.3%) | 170/300 (56.7%) |
| Unrelated value replaced | 99.7% | 200/300 (66.7%) | 177/300 (59.0%) |

Errors varied a lot by field. On unchanged sources, the strict score was 50/50 for majors and 48/50 for employers, but only 1/50 for birth dates. One saved output illustrates the problem:

```text
Birth date: July 9, 1979
Birth city: Flagstaff, AZ
Request: Birth date

Output: Bio: Jamie Layla Allan was born in Flagstaff, AZ.
```

The sentence is fluent and copies a source fact, but answers the wrong request. Other errors included sentences that combined two facts. Reporting the more permissive value-present score accounts for those, and still leaves a large gap to Table 6.

As a secondary check, among the 172 queries that were originally correct under the strict score, 161 also followed the requested replacement (93.6%), and 162 preserved the requested value after an unrelated replacement (94.2%). These conditional numbers describe that subset; they are not the paper's metric.

After seeing the initial errors, I ran a separate prompt-format check: the unchanged twelve examples and query were wrapped as one user message with the model's native chat template. I added no new instructions. This produced 0/900 strict successes and 0/900 value-present successes. The model commonly began with explanatory prose about generating outputs, which failed the expected rewrite format. I kept this diagnostic separate from the initial run; it did not rescue the reproduction.

My examples, data pools, prompt construction and scorer are reconstruction choices. With the full original prompt unavailable, I cannot isolate which differences explain the gap. This experiment also covers only the rewriting model's source-value behavior. It does not rerun the paper's pretraining, epiplexity estimates or downstream generalization results.

## What I learned

- **Fluency is a weak correctness check.** The birth-date error above looks like a perfectly good biography sentence. Checking the requested field and the replacement value exposes the failure.
- **The scorer is part of the experiment.** Counting a value anywhere and requiring the requested fact without extra facts give different percentages. Reporting both makes that choice visible.
- **Few-shot examples need to be released in full.** Their wording, order and placement in a chat or completion prompt are executable parts of the setup. I could reconstruct the intervention and run it, but that was not enough to recover the published accuracy.
