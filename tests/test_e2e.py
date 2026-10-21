"""브라우저 자동 점검 — 사람이 클릭해 볼 인터랙션을 headless 크롬이 대신 눌러 보고 단언한다.

실행(README 「자동 점검」 절): Playwright 가 설치된 파이썬에서
    python -m unittest discover -s tests -v
- 이 파일이 스스로 정적 서버를 빈 포트에 띄웠다가 끝나면 내린다.
- GitHub API 는 기본적으로 가짜 응답(tests/fixtures/repos.json)으로 바꿔 끼운다.
  시간당 60회 제한을 쓰지 않고 로딩·성공·빈·에러 상태를 마음대로 만들기 위해서다.
- 진짜 API 까지 한 번 부르려면 LIVE_GITHUB=1 을 붙인다(test_live_github).
- 크롬 경로는 CHROME_PATH 로 바꿀 수 있다(기본: 시스템 chromium).
"""

from __future__ import annotations

import functools
import os
import re
import threading
import unittest
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import Page, Route, expect, sync_playwright

ROOT = Path(__file__).resolve().parent.parent
FIXTURE = (ROOT / "tests" / "fixtures" / "repos.json").read_text(encoding="utf-8")
API_PATTERN = "https://api.github.com/**"
CHROME_PATH = os.environ.get("CHROME_PATH", "/usr/lib/chromium/chromium")
MOBILE = {"width": 390, "height": 844}
DESKTOP = {"width": 1280, "height": 900}


class _QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args: object) -> None:  # noqa: A002 - 부모 시그니처
        pass


# 진짜 GitHub 처럼 CORS 헤더를 붙인다 — 없으면 브라우저가 x-ratelimit-* 헤더를 JS 에 숨긴다
GITHUB_CORS = {
    "access-control-allow-origin": "*",
    "access-control-expose-headers": "X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset",
}


def _json(route: Route, body: str, status: int = 200, headers: dict[str, str] | None = None) -> None:
    route.fulfill(
        status=status,
        body=body,
        content_type="application/json",
        headers={**GITHUB_CORS, **(headers or {})},
    )


class PortfolioE2E(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        handler = functools.partial(_QuietHandler, directory=str(ROOT))
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
        cls.base = f"http://127.0.0.1:{cls.server.server_address[1]}/"
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.pw = sync_playwright().start()
        launch: dict[str, object] = {"headless": True}
        if Path(CHROME_PATH).exists():
            launch["executable_path"] = CHROME_PATH
        cls.browser = cls.pw.chromium.launch(**launch)

    @classmethod
    def tearDownClass(cls) -> None:
        cls.browser.close()
        cls.pw.stop()
        cls.server.shutdown()
        cls.server.server_close()

    def setUp(self) -> None:
        self.contexts: list = []
        self.api_calls = 0

    def tearDown(self) -> None:
        for ctx in self.contexts:
            ctx.close()

    # ---- 도우미 ---------------------------------------------------------
    def open(
        self,
        api=None,
        *,
        query: str = "",
        viewport: dict[str, int] = DESKTOP,
        color_scheme: str = "light",
        reduced_motion: str = "no-preference",
    ) -> Page:
        """새 브라우저 창(저장소 비어 있음)을 열고, GitHub API 응답을 api 함수로 바꿔 끼운다."""
        ctx = self.browser.new_context(
            viewport=viewport, color_scheme=color_scheme, reduced_motion=reduced_motion
        )
        self.contexts.append(ctx)
        page = ctx.new_page()
        self.errors: list[str] = []
        page.on("pageerror", lambda exc: self.errors.append(str(exc)))

        def handle(route: Route) -> None:
            self.api_calls += 1
            (api or (lambda r: _json(r, FIXTURE)))(route)

        page.route(API_PATTERN, handle)
        page.goto(self.base + query)
        return page

    def projects_state(self, page: Page, state: str) -> None:
        expect(page.locator("#projects")).to_have_attribute("data-state", state)

    # ---- 2. HTML 구조 ----------------------------------------------------
    def test_semantic_structure_alt_and_labels(self) -> None:
        page = self.open()
        self.projects_state(page, "success")
        for tag in ("header", "nav", "main", "footer"):
            self.assertGreaterEqual(page.locator(tag).count(), 1, tag)
        for section_id in ("hero", "about", "skills", "projects", "contact"):
            self.assertEqual(page.locator(f"section#{section_id}").count(), 1, section_id)
        self.assertGreaterEqual(page.locator("article").count(), 6 + 3)  # 기술 6 + 카드 3
        nav_hrefs = page.locator(".nav__menu a").evaluate_all("els => els.map(a => a.getAttribute('href'))")
        self.assertEqual(nav_hrefs, ["#about", "#skills", "#projects", "#contact"])
        alts = page.locator("img").evaluate_all("els => els.map(i => i.getAttribute('alt') || '')")
        self.assertTrue(alts and all(len(a.strip()) >= 4 for a in alts), alts)
        pairs = page.locator("label[for]").evaluate_all(
            "els => els.map(l => [l.htmlFor, !!document.getElementById(l.htmlFor)])"
        )
        self.assertEqual(len(pairs), 3)
        self.assertTrue(all(found for _, found in pairs), pairs)
        self.assertEqual(self.errors, [])

    # ---- 3. 반응형 + 5-1 햄버거 ------------------------------------------
    def test_hamburger_toggles_menu_on_mobile(self) -> None:
        page = self.open(viewport=MOBILE)
        menu, burger = page.locator("#nav-menu"), page.locator("#nav-burger")
        expect(burger).to_be_visible()
        expect(menu).to_be_hidden()

        burger.click()
        expect(menu).to_be_visible()
        expect(menu).to_have_class(re.compile(r"\bactive\b"))
        expect(burger).to_have_attribute("aria-expanded", "true")

        burger.click()
        expect(menu).to_be_hidden()
        expect(burger).to_have_attribute("aria-expanded", "false")

    def test_desktop_shows_menu_without_hamburger(self) -> None:
        page = self.open(viewport=DESKTOP)
        expect(page.locator("#nav-burger")).to_be_hidden()
        expect(page.locator("#nav-menu")).to_be_visible()
        display = page.locator(".nav").evaluate("el => getComputedStyle(el).display")
        self.assertEqual(display, "flex")
        self.projects_state(page, "success")
        columns = page.locator("#projects-grid").evaluate("el => getComputedStyle(el).gridTemplateColumns")
        self.assertEqual(len(columns.split()), 3, columns)  # 1120px 폭에서 260px 이상 카드 3열

    # ---- 5-2 부드러운 스크롤 -----------------------------------------------
    def test_nav_link_scrolls_smoothly_to_section(self) -> None:
        page = self.open(viewport=MOBILE)
        page.locator("#nav-burger").click()
        page.locator('.nav__menu a[href="#contact"]').click()
        # 순간 이동이면 클릭 직후 이미 도착해 있다 → 잠깐 뒤에는 아직 가는 중이어야 한다
        page.wait_for_timeout(60)
        mid = page.evaluate("window.scrollY")
        page.wait_for_function(
            "() => Math.abs(document.querySelector('#contact').getBoundingClientRect().top - 64) < 4"
        )
        end = page.evaluate("window.scrollY")
        self.assertLess(mid, end)
        self.assertTrue(page.url.endswith("#contact"))
        expect(page.locator("#nav-menu")).to_be_hidden()  # 메뉴를 누르면 닫힌다

    def test_back_button_returns_to_previous_position(self) -> None:
        # OCR 지적 재현: 스크롤 뒤에 pushState 하면 '이전 기록'에 도착 위치가 저장돼 뒤로 가기가 제자리였다
        for motion in ("reduce", "no-preference"):
            with self.subTest(reduced_motion=motion):
                page = self.open(reduced_motion=motion)
                page.locator('.nav__menu a[href="#contact"]').click()
                page.wait_for_function(
                    "() => Math.abs(document.querySelector('#contact').getBoundingClientRect().top - 64) < 4"
                )
                page.go_back()
                page.wait_for_function("() => window.scrollY < 5")
                self.assertFalse(page.url.endswith("#contact"))

    # ---- 5-3 스크롤 탑 · 5-4 내비 배경 --------------------------------------
    def test_scroll_thresholds_nav_background_and_scroll_top(self) -> None:
        page = self.open(reduced_motion="reduce")
        header, top_btn = page.locator("#site-header"), page.locator("#scroll-top")

        def scroll_to(y: int) -> None:
            page.evaluate(f"window.scrollTo(0, {y})")
            page.wait_for_function(f"() => Math.round(window.scrollY) === {y}")
            page.wait_for_timeout(50)  # requestAnimationFrame 한 번

        scroll_to(59)
        expect(header).not_to_have_class(re.compile("is-scrolled"))
        scroll_to(60)
        expect(header).to_have_class(re.compile("is-scrolled"))
        scroll_to(299)
        expect(top_btn).not_to_have_class(re.compile("is-visible"))
        scroll_to(300)
        expect(top_btn).to_have_class(re.compile("is-visible"))

        top_btn.click()
        page.wait_for_function("() => window.scrollY === 0")
        expect(top_btn).not_to_have_class(re.compile("is-visible"))
        expect(header).not_to_have_class(re.compile("is-scrolled"))

    # ---- 5-5 다크 모드 + 보너스 4 ------------------------------------------
    def test_dark_mode_toggle_persists_after_reload(self) -> None:
        page = self.open()
        html, toggle = page.locator("html"), page.locator("#theme-toggle")
        expect(html).to_have_attribute("data-theme", "light")
        toggle.click()
        expect(html).to_have_attribute("data-theme", "dark")
        self.assertEqual(page.evaluate("localStorage.getItem('portfolio-theme')"), "dark")
        # 배경색은 0.25초 transition 뒤에 다크 값(#11131c)이 된다
        page.wait_for_function("() => getComputedStyle(document.body).backgroundColor === 'rgb(17, 19, 28)'")

        page.reload()
        expect(html).to_have_attribute("data-theme", "dark")
        expect(toggle).to_have_attribute("aria-pressed", "true")
        toggle.click()
        page.reload()
        expect(html).to_have_attribute("data-theme", "light")

    def test_system_dark_preference_is_detected(self) -> None:
        page = self.open(color_scheme="dark")
        expect(page.locator("html")).to_have_attribute("data-theme", "dark")
        self.assertIsNone(page.evaluate("localStorage.getItem('portfolio-theme')"))

    def test_system_dark_css_fallback_matches_dark_tokens(self) -> None:
        # OCR 지적 재현: JS 가 data-theme 을 붙이기 전(운영체제 다크)에도 에러·성공색·그림자가 다크 값이어야 한다
        page = self.open(color_scheme="dark")
        page.evaluate("document.documentElement.removeAttribute('data-theme')")
        names = ["--color-danger", "--color-success", "--shadow-card", "--shadow-card-hover", "--color-bg"]
        read = f"() => {names!r}.map(n => getComputedStyle(document.documentElement).getPropertyValue(n).trim())"
        fallback = page.evaluate(read)
        page.evaluate("document.documentElement.setAttribute('data-theme', 'dark')")
        self.assertEqual(fallback, page.evaluate(read))

    # ---- 5-6 스크롤 애니메이션 ---------------------------------------------
    def test_reveal_on_scroll_with_intersection_observer(self) -> None:
        page = self.open()
        form = page.locator("#contact-form")
        expect(page.locator("html")).to_have_class(re.compile("reveal-ready"))
        expect(form).not_to_have_class(re.compile("is-visible"))
        self.assertEqual(form.evaluate("el => getComputedStyle(el).opacity"), "0")
        form.scroll_into_view_if_needed()
        expect(form).to_have_class(re.compile("is-visible"))

    # ---- 6. 폼 UX -------------------------------------------------------
    def test_form_shows_errors_near_fields_then_success(self) -> None:
        page = self.open()
        submit = page.locator(".contact-form__submit")
        submit.scroll_into_view_if_needed()
        url_before = page.url
        submit.click()
        for field, text in (("name", "이름을 입력해"), ("email", "이메일을 입력해"), ("message", "메시지를 입력해")):
            error = page.locator(f"#contact-{field}-error")
            expect(error).to_contain_text(text)
            # 에러 문구는 그 입력칸과 같은 .form-field 안(바로 아래)에 있다
            same_box = error.evaluate(
                f"el => el.closest('.form-field') === document.querySelector('#contact-{field}').closest('.form-field')"
            )
            self.assertTrue(same_box, field)
        expect(page.locator("#form-success")).to_have_text("")
        self.assertEqual(page.url, url_before)  # preventDefault — 페이지 이동 없음

        page.fill("#contact-name", "코디세이")
        page.fill("#contact-email", "not-an-email")
        expect(page.locator("#contact-email-error")).to_contain_text("올바른 이메일 형식이 아닙니다")
        expect(page.locator("#contact-name-error")).to_have_text("")  # input 이벤트로 바로 사라짐

        page.fill("#contact-email", "learner@example.com")
        page.fill("#contact-message", "포트폴리오 잘 봤습니다. 같이 공부해요!")
        submit.click()
        expect(page.locator("#form-success")).to_contain_text("메시지가 접수되었습니다")
        expect(page.locator(".form-field.has-error")).to_have_count(0)
        expect(page.locator("#contact-name")).to_have_value("")
        self.assertEqual(page.url, url_before)

    # ---- 8. API 4상태 -----------------------------------------------------
    def test_api_loading_state_shows_spinner(self) -> None:
        held: list[Route] = []
        page = self.open(held.append)  # 응답을 붙잡아 두면 계속 로딩 중
        self.projects_state(page, "loading")
        expect(page.locator("#projects .spinner")).to_be_visible()
        expect(page.locator("#projects-status")).to_contain_text("로딩 중...")
        expect(page.locator("#projects-grid")).to_have_attribute("aria-busy", "true")
        _json(held[0], FIXTURE)  # 풀어 주면 성공으로 넘어간다
        self.projects_state(page, "success")
        expect(page.locator("#projects .spinner")).to_have_count(0)

    def test_api_success_renders_cards_without_forks(self) -> None:
        page = self.open()
        self.projects_state(page, "success")
        cards = page.locator(".project-card")
        expect(cards).to_have_count(3)  # 4개 중 포크 1개 제외
        names = page.locator(".project-card__name").all_inner_texts()
        self.assertEqual(names, ["codyssey-a1-3", "codyssey-a1-1", "codyssey-b1-1"])  # 최근 수정 순
        expect(cards.first).to_contain_text("Stars: 3")
        # 저장소 설명 속 <script> 는 글자로만 보이고 실제 태그가 되지 않는다
        self.assertEqual(page.locator("#projects-grid script").count(), 0)
        expect(cards.first).to_contain_text("<script>alert('xss')</script>")
        self.assertEqual(self.errors, [])

    def test_api_more_than_100_repos_is_announced(self) -> None:
        # OCR 지적 재현: 100개 넘는 계정은 1페이지만 받는다 → 잘린 사실을 화면에 알린다
        link = '<https://api.github.com/user/1/repos?per_page=100&page=2>; rel="next"'
        page = self.open(lambda r: _json(r, FIXTURE, headers={
            "link": link, "access-control-expose-headers": "Link, X-RateLimit-Remaining"}))
        self.projects_state(page, "success")
        expect(page.locator(".projects-note")).to_contain_text("최근 수정된 3개만 보여 줍니다")

        plain = self.open()  # 다음 페이지가 없으면 안내도 없다
        self.projects_state(plain, "success")
        expect(plain.locator(".projects-note")).to_have_count(0)

    def test_api_empty_state(self) -> None:
        page = self.open(lambda r: _json(r, "[]"))
        self.projects_state(page, "empty")
        expect(page.locator("#projects-status")).to_contain_text("표시할 프로젝트가 없습니다.")
        expect(page.locator(".project-card")).to_have_count(0)

    def test_api_error_then_retry_succeeds(self) -> None:
        responses = iter([(500, '{"message":"Server Error"}'), (200, FIXTURE)])

        def flaky(route: Route) -> None:
            status, body = next(responses)
            _json(route, body, status)

        page = self.open(flaky)
        self.projects_state(page, "error")
        status = page.locator("#projects-status")
        expect(status).to_contain_text("프로젝트를 불러올 수 없습니다")
        expect(status).to_contain_text("HTTP 500")
        retry = page.get_by_role("button", name="다시 시도")
        expect(retry).to_be_visible()
        retry.click()
        self.projects_state(page, "success")
        expect(page.locator(".project-card")).to_have_count(3)
        self.assertEqual(self.api_calls, 2)

    def test_api_rate_limit_403_shows_error_ui(self) -> None:
        headers = {"x-ratelimit-remaining": "0", "x-ratelimit-reset": "1792587070"}
        page = self.open(lambda r: _json(r, '{"message":"API rate limit exceeded"}', 403, headers))
        self.projects_state(page, "error")
        status = page.locator("#projects-status")
        expect(status).to_contain_text("프로젝트를 불러올 수 없습니다")
        expect(status).to_contain_text("요청 한도")
        expect(page.get_by_role("button", name="다시 시도")).to_be_visible()

    def test_api_rate_limit_detected_from_body_when_headers_hidden(self) -> None:
        # 헤더를 못 읽는 경우(CORS 노출 없음)에도 본문 message 로 레이트 리밋을 알아본다
        def hidden(route: Route) -> None:
            route.fulfill(status=403, body='{"message":"API rate limit exceeded for 1.2.3.4."}',
                          content_type="application/json")

        page = self.open(hidden)
        self.projects_state(page, "error")
        expect(page.locator("#projects-status")).to_contain_text("요청 한도")

    def test_api_network_failure_shows_error_ui(self) -> None:
        page = self.open(lambda r: r.abort())
        self.projects_state(page, "error")
        expect(page.locator("#projects-status")).to_contain_text("네트워크에 연결할 수 없습니다")

    def test_demo_query_reproduces_states_without_network(self) -> None:
        cases = {
            "?demo=loading": ("loading", "로딩 중..."),
            "?demo=empty": ("empty", "표시할 프로젝트가 없습니다."),
            "?demo=error": ("error", "프로젝트를 불러올 수 없습니다"),
            "?demo=ratelimit": ("error", "요청 한도"),
        }
        for query, (state, text) in cases.items():
            with self.subTest(query=query):
                page = self.open(query=query)
                self.projects_state(page, state)
                expect(page.locator("#projects-status")).to_contain_text(text)
        self.assertEqual(self.api_calls, 0)  # 데모는 GitHub 을 부르지 않는다

    # ---- 보너스 1: 언어 필터 ----------------------------------------------
    def test_language_filter_buttons(self) -> None:
        page = self.open()
        self.projects_state(page, "success")
        filters = page.locator(".filter-btn")
        self.assertEqual(
            [re.sub(r"\s+", "", t) for t in filters.all_inner_texts()],
            ["전체3", "JavaScript1", "Python1", "기타1"],
        )
        page.locator('.filter-btn[data-filter="Python"]').click()
        expect(page.locator(".project-card")).to_have_count(1)
        expect(page.locator(".project-card")).to_contain_text("codyssey-a1-1")
        expect(page.locator('.filter-btn[data-filter="Python"]')).to_have_attribute("aria-pressed", "true")
        page.locator('.filter-btn[data-filter="all"]').click()
        expect(page.locator(".project-card")).to_have_count(3)

    # ---- 보너스 2: 타이핑 --------------------------------------------------
    def test_typing_effect_types_characters(self) -> None:
        page = self.open()
        typing = page.locator("#typing-text")
        page.wait_for_function("() => document.querySelector('#typing-text').textContent.length >= 3")
        first = typing.text_content() or ""
        page.wait_for_timeout(400)
        self.assertNotEqual(first, typing.text_content())

    # ---- 진짜 GitHub API (선택) --------------------------------------------
    @unittest.skipUnless(os.environ.get("LIVE_GITHUB") == "1", "LIVE_GITHUB=1 일 때만 진짜 API 호출")
    def test_live_github(self) -> None:
        ctx = self.browser.new_context(viewport=DESKTOP)
        self.contexts.append(ctx)
        page = ctx.new_page()
        page.goto(self.base)
        expect(page.locator("#projects")).to_have_attribute(
            "data-state", re.compile("success|empty|error"), timeout=15000
        )
        state = page.locator("#projects").get_attribute("data-state")
        count = page.locator(".project-card").count()
        print(f"\n  live: state={state}, cards={count}")
        self.assertIn(state, {"success", "empty", "error"})


if __name__ == "__main__":
    unittest.main()
