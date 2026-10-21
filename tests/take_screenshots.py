"""README 스크린샷을 headless 크롬으로 다시 찍는다 (창이 뜨지 않는다).

실행(Playwright 가 설치된 파이썬에서):
    python tests/take_screenshots.py            # docs/screenshots/ 에 저장
- 데스크톱·모바일·다크·성공 상태는 진짜 GitHub API 를 부른다(2회 — 시간당 60회 한도 안).
- 로딩·빈·에러·레이트 리밋 상태는 ?demo= 로 만들어 GitHub 을 부르지 않는다.
- 움직임 줄이기(reduced motion)로 찍어 타이핑·등장 애니메이션 중간 모습이 찍히지 않게 한다.
"""

from __future__ import annotations

import functools
import os
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import Browser, Page, sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "docs" / "screenshots"
CHROME_PATH = os.environ.get("CHROME_PATH", "/usr/lib/chromium/chromium")
DESKTOP = {"width": 1440, "height": 900}
MOBILE = {"width": 390, "height": 844}


class _QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args: object) -> None:  # noqa: A002
        pass


def _open(browser: Browser, url: str, viewport: dict[str, int], scale: float = 1) -> Page:
    ctx = browser.new_context(viewport=viewport, device_scale_factor=scale, reduced_motion="reduce")
    page = ctx.new_page()
    page.goto(url, wait_until="networkidle")
    page.evaluate("document.fonts.ready")
    page.wait_for_function(
        "() => !['idle', 'loading'].includes(document.querySelector('#projects').dataset.state)"
        " || location.search.includes('demo=loading')"
    )
    return page


def _save(page: Page, name: str, **kwargs: object) -> None:
    path = OUT / name
    page.screenshot(path=str(path), **kwargs)
    print(f"saved {path.relative_to(ROOT)}  state={page.locator('#projects').get_attribute('data-state')}")


def _save_section(page: Page, label: str) -> None:
    """Projects 섹션만 잘라 state-<label>.png 로 저장한다."""
    path = OUT / f"state-{label}.png"
    page.locator("#projects").screenshot(path=str(path))
    print(f"saved {path.relative_to(ROOT)}  state={page.locator('#projects').get_attribute('data-state')}")


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    server = ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(_QuietHandler, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_address[1]}/"
    try:
        with sync_playwright() as pw:
            launch: dict[str, object] = {"headless": True}
            if Path(CHROME_PATH).exists():
                launch["executable_path"] = CHROME_PATH
            browser = pw.chromium.launch(**launch)

            page = _open(browser, base, DESKTOP)  # 진짜 API 1
            _save(page, "desktop-hero.png")
            _save(page, "desktop.png", full_page=True)
            _save_section(page, "success")
            # 섹션 캡처가 페이지를 내려 놓았다 → 맨 위로 돌려야 고정 헤더가 중간에 찍히지 않는다
            page.evaluate("window.scrollTo(0, 0)")
            page.wait_for_function("() => window.scrollY === 0")
            page.locator("#theme-toggle").click()
            page.wait_for_timeout(300)
            _save(page, "dark.png", full_page=True)
            page.context.close()

            page = _open(browser, base, MOBILE)  # 진짜 API 2
            _save(page, "mobile.png", full_page=True)
            page.locator("#nav-burger").click()
            _save(page, "mobile-menu.png")
            page.context.close()

            for demo in ("loading", "empty", "error", "ratelimit"):
                page = _open(browser, f"{base}?demo={demo}", DESKTOP)
                _save_section(page, demo)
                page.context.close()

            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
