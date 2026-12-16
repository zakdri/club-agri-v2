"""Create review-only FR and Tamazight drafts from the extracted Arabic rules.

Usage: python scripts/translate-rules.py
The public Google Translate endpoint is used as a drafting aid, not legal validation.
"""
import concurrent.futures
import json
import pathlib
import time
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'assets' / 'rules-ar-2025.json'
OUTPUT = ROOT / 'assets' / 'rules-translations.json'


def translate(text, language):
    url = 'https://translate.googleapis.com/translate_a/single?' + urllib.parse.urlencode({
        'client': 'gtx', 'sl': 'ar', 'tl': language, 'dt': 't', 'q': text,
    })
    for attempt in range(5):
        try:
            request = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(request, timeout=25) as response:
                payload = json.load(response)
            result = ''.join(part[0] or '' for part in payload[0]).strip()
            if not result:
                raise ValueError('Empty translation')
            return result
        except Exception:
            if attempt == 4:
                raise
            time.sleep(2 ** attempt)


def main():
    source = json.loads(SOURCE.read_text(encoding='utf-8'))
    cache = json.loads(OUTPUT.read_text(encoding='utf-8')) if OUTPUT.exists() else {}
    jobs = []

    def queue(key, value):
        for language in ('fr', 'ber'):
            token = f'{key}:{language}'
            if token not in cache:
                jobs.append((token, value, language))

    for index, text in enumerate(source['preamble']):
        queue(f'preamble:{index}', text)
    for chapter in source['chapters']:
        queue(f'{chapter["id"]}:title', chapter['title'])
        for index, text in enumerate(chapter['paragraphs']):
            queue(f'{chapter["id"]}:paragraph:{index}', text)
        for article in chapter['articles']:
            for index, text in enumerate(article['paragraphs']):
                queue(f'{article["id"]}:paragraph:{index}', text)

    print(f'Translating {len(jobs)} fields', flush=True)
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
        futures = {pool.submit(translate, value, language): token for token, value, language in jobs}
        for index, future in enumerate(concurrent.futures.as_completed(futures), 1):
            cache[futures[future]] = future.result()
            if index % 20 == 0 or index == len(jobs):
                OUTPUT.write_text(json.dumps(cache, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
                print(f'{index}/{len(jobs)}', flush=True)


if __name__ == '__main__':
    main()
