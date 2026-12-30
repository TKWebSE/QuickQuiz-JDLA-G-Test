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


def exercise_proximity(browser):
    """Real pointer input: near > middle > far; no hit-box or answer changes."""
    root = Path(__file__).resolve().parents[1]
    page = browser.new_page(viewport={"width": 1280, "height": 900}, offline=True,
                            reduced_motion="no-preference")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto((root / "index.html").as_uri())
    page.get_by_role("button", name="練習を始める", exact=True).click()
    mascot = page.get_by_role("button", name="ほしぐがちゃんと踊る")
    expect(mascot).to_be_visible()
    # All sprites share visual scale; the button retains its original dimensions.
    sprite_scale = lambda: float(mascot.evaluate("""e => {
        const sprite = [...e.children].find(c => !c.hidden);
        const value = getComputedStyle(sprite).scale;
        return value === 'none' ? '1' : value.split(' ')[0];
    }"""))
    box = mascot.bounding_box()
    assert box and box["width"] > 40
    floor = page.locator(".dance-floor").bounding_box()
    assert floor
    center_x, center_y = box["x"] + box["width"]/2, box["y"] + box["height"]/2
    page.mouse.move(floor["x"] + 5, center_y)
    page.wait_for_timeout(400)
    far = sprite_scale()
    page.mouse.move(center_x + box["width"] * .62, center_y)
    page.wait_for_timeout(420)
    middle = sprite_scale()
    page.mouse.move(center_x, center_y)
    page.wait_for_timeout(420)
    near = sprite_scale()
    assert 1 <= far < 1.015 < middle < near <= 1.101, (far,middle,near)
    assert middle > 1.035 and near > 1.09, (far,middle,near)
    assert mascot.bounding_box() == box, ("button bounds changed",box,mascot.bounding_box())
    if os.getenv("QUIZ_MOTION_SCREENSHOTS"):
        out = root/"docs"/"motion"
        out.mkdir(parents=True, exist_ok=True)
        page.screenshot(path=str(out/"mascot-proximity.jpg"),type="jpeg",quality=86,
                        animations="disabled",full_page=True)
    page.mouse.move(2, 2)
    page.wait_for_timeout(75)
    settling = sprite_scale()
    assert 1.005 < settling < near, settling
    page.wait_for_timeout(400)
    assert sprite_scale() < 1.015
    page.mouse.move(center_x, center_y)
    page.wait_for_timeout(420)
    assert sprite_scale() > 1.09
    page.emulate_media(reduced_motion="reduce")
    assert sprite_scale() == 1
    expect(mascot).to_have_css("transform","none")
    page.mouse.move(center_x-3, center_y)
    page.wait_for_timeout(100)
    assert sprite_scale() == 1
    prior = mascot.get_attribute("data-pose")
    mascot.focus()
    page.keyboard.press("Space")
    assert mascot.get_attribute("data-pose") != prior
    page.locator("[data-choice]").first.click()
    expect(page.locator(".answer-feedback")).to_be_visible()
    assert not errors, errors
    page.close()
    print(f"PASS mascot motion: Gaussian far={far:.4f} middle={middle:.4f} near={near:.4f}; stable target, reduced motion and keyboard")

    touch = browser.new_page(viewport={"width":360,"height":800},offline=True,
                             has_touch=True,is_mobile=True,reduced_motion="no-preference")
    touch.goto((root/"index.html").as_uri())
    touch.get_by_role("button",name="練習を始める",exact=True).tap()
    button = touch.locator(".dancer")
    if button.is_hidden():
        # The app intentionally hides the dancer when long choices need the room.
        # Preserve that behavior; use a taller synthetic viewport to test touch.
        assert button.evaluate("e => e.style.getPropertyValue('--guga-proximity')") == ""
        top = touch.locator(".dance-floor").evaluate("e => e.getBoundingClientRect().top + scrollY")
        touch.set_viewport_size({"width":360,"height":max(1000,int(top)+220)})
    expect(button).to_be_visible()
    pose = button.get_attribute("data-pose")
    button.tap()
    assert button.get_attribute("data-pose") != pose
    assert button.evaluate("e => e.style.getPropertyValue('--guga-proximity')")=="" 
    touch.locator("[data-choice]").first.tap()
    expect(touch.locator(".answer-feedback")).to_be_visible()
    touch.close()
    print("PASS direct touch input without pointer-near effects")

if __name__=='__main__':
    bank=data()
    bank_check(bank)
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('QUIZ_CHROMIUM'))
        exercise(browser,bank,360,640)
        exercise(browser,bank,1280,900)
        exercise_proximity(browser)
        browser.close()

