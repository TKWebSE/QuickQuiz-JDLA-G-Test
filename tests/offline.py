"""Offline tests for any independently packaged Quick Quiz question bank."""
import os, json, math
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
def data():
    text = (ROOT / 'quiz.js').read_text(encoding='utf-8-sig').strip()
    assert text.startswith('window.quiz = ')
    return json.loads(text[len('window.quiz = '):].rstrip(';').strip())
def bank_check(bank):
    assert bank['id'] and bank['title'] and bank['questions']
    seen = set()
    for q in bank['questions']:
        assert q['id'] and q['id'] not in seen
        seen.add(q['id'])
        assert q['subject'] and q['question'] and q['explanation']
        assert len(q['choices']) == 4 and len(set(q['choices'])) == 4
        assert q['choices'].count(q['answer']) == 1
        assert q.get('source'), f"Missing source: {q['id']}"

def exercise(browser, bank, width, height):
    mobile = width == 360
    page = browser.new_page(viewport={'width':width,'height':height}, offline=True,
                            has_touch=mobile,is_mobile=mobile,reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto((ROOT / 'index.html').as_uri())
    expect(page.locator('h1')).to_have_text(bank['title'])
    capture = os.getenv('QUIZ_SCREENSHOTS')
    if capture:
        out = ROOT/'docs'/'screens-current'
        out.mkdir(parents=True,exist_ok=True)
        def screenshot(name):
            page.screenshot(path=str(out/f'{name}-{width}.png'), full_page=True, animations='disabled')
        screenshot('home')
    else:
        def screenshot(name): pass
    def button(name):
        return page.get_by_role('button',name=name,exact=True)
    def advance():
        page.wait_for_timeout(310)
        page.locator('.action').click()
    first = bank['questions'][0]
    qs = [q for q in bank['questions'] if q['subject']==first['subject']] if mobile else bank['questions']
    if mobile:
        page.locator('.subjects button').filter(has_text=first['subject']).first.click()
    button('練習を始める').click()
    screenshot('question')
    for i, q in enumerate(qs):
        expect(page.locator('h1')).to_have_text(q['question'])
        choices=page.locator('[data-choice]')
        expect(choices).to_have_count(4)
        for j, v in enumerate(q['choices']):
            expect(choices.nth(j)).to_have_accessible_name(f'選択肢{j+1}番、{v}')
        correct=q['choices'].index(q['answer'])
        chosen=(correct+1)%4 if i==0 else correct
        choices.nth(chosen).click()
        expect(choices.nth(correct)).to_have_class('good')
        if i==0:
            expect(choices.nth(chosen)).to_have_class('bad')
            expect(page.locator('.answer-feedback')).to_contain_text(q['explanation'])
            screenshot('feedback')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        advance()
    expected=math.floor(100*(len(qs)-1)/len(qs)+.5)
    expect(page.locator('.score')).to_have_text(f'{expected}%')
    screenshot('result')
    button('成績表を見る').click()
    page.locator('summary').click()
    expect(page.locator('.entry')).to_have_count(1)
    page.reload()
    page.locator('.weak').click()
    expect(page.locator('h1')).to_have_text(first['question'])
    page.locator('[data-choice]').nth(first['choices'].index(first['answer'])).click()
    advance()
    expect(page.locator('section')).to_contain_text('すべてクリア')
    assert not errors,errors
    page.close()
    print(f'PASS {bank["id"]} {width}x{height}: {len(qs)} items, review and history verified')

if __name__=='__main__':
    bank=data()
    bank_check(bank)
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('QUIZ_CHROMIUM'))
        exercise(browser,bank,360,640)
        exercise(browser,bank,1280,900)
        browser.close()

