// 브라우저 없이 Node 만으로 도는 단위 테스트 — 실행: node --test tests/
// js/utils.js 는 브라우저용 일반 스크립트라 import 대신 vm 으로 읽어 같은 전역에서 실행한다.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const { PortfolioUtils: U, PortfolioConfig: C } = vm.runInThisContext(
  `${read('js/utils.js')}\n;({ PortfolioUtils, PortfolioConfig })`,
);
const fixture = JSON.parse(read('tests/fixtures/repos.json'));

test('설정값: README 에 적은 기준값과 같다', () => {
  assert.equal(C.NAV_SCROLL_THRESHOLD, 60);
  assert.equal(C.SCROLL_TOP_THRESHOLD, 300);
  assert.ok(C.REVEAL_THRESHOLD >= 0.2);
  assert.equal(C.REPOS_URL.split('?')[0], 'https://api.github.com/users/dicia-jhoh/repos');
});

test('escapeHTML: 태그 문자를 글자로 바꾼다', () => {
  assert.equal(U.escapeHTML(`<img src=x onerror="a('1')">&`), '&lt;img src=x onerror=&quot;a(&#39;1&#39;)&quot;&gt;&amp;');
  assert.equal(U.escapeHTML(null), '');
});

test('validateContact: 빈 칸은 필수 에러', () => {
  const errors = U.validateContact({ name: ' ', email: '', message: '' });
  assert.equal(errors.name, '이름을 입력해 주세요.');
  assert.equal(errors.email, '이메일을 입력해 주세요.');
  assert.equal(errors.message, '메시지를 입력해 주세요.');
  assert.equal(U.hasErrors(errors), true);
});

test('validateContact: 이메일 형식·길이 검사', () => {
  for (const bad of ['abc', 'a@b', 'a@b.c', 'a b@c.com', '@site.com']) {
    assert.match(U.validateContact({ name: '홍길', email: bad, message: '열 글자 이상 메시지입니다' }).email, /형식/, bad);
  }
  const short = U.validateContact({ name: '홍', email: 'a@b.co', message: '짧다' });
  assert.equal(short.name, '이름은 2자 이상 입력해 주세요.');
  assert.equal(short.message, '메시지는 10자 이상 입력해 주세요.');
  const ok = U.validateContact({ name: '홍길동', email: 'name@example.com', message: '안녕하세요, 반갑습니다!' });
  assert.equal(U.hasErrors(ok), false);
});

test('prepareRepos: 포크 제외(filter) → 카드 값(map) → 최근 수정 순', () => {
  const repos = U.prepareRepos(fixture);
  assert.deepEqual(repos.map(({ name }) => name), ['codyssey-a1-3', 'codyssey-a1-1', 'codyssey-b1-1']);
  const [first] = repos;
  assert.equal(first.url, 'https://github.com/dicia-jhoh/codyssey-a1-3');
  assert.equal(first.stars, 3);
  assert.equal(first.language, 'JavaScript');
  assert.equal(repos[2].language, null);
  assert.deepEqual(U.prepareRepos([]), []);
  assert.deepEqual(U.prepareRepos([null, 1, 'x']), []);
});

test('getLanguageFilters / filterByLanguage: 언어별 필터(보너스)', () => {
  const repos = U.prepareRepos(fixture);
  const filters = U.getLanguageFilters(repos);
  assert.deepEqual(filters.map(({ label, count }) => `${label}:${count}`), ['전체:3', 'JavaScript:1', 'Python:1', '기타:1']);
  assert.equal(U.filterByLanguage(repos, 'all').length, 3);
  assert.deepEqual(U.filterByLanguage(repos, 'Python').map(({ name }) => name), ['codyssey-a1-1']);
  assert.deepEqual(U.filterByLanguage(repos, C.NO_LANGUAGE).map(({ name }) => name), ['codyssey-b1-1']);
});

test('renderCardHTML: article 카드 + 외부 문자열은 이스케이프', () => {
  const [card] = U.prepareRepos(fixture);
  const html = U.renderCardHTML(card);
  assert.match(html, /^\s*<article class="project-card">/);
  assert.match(html, /Stars: 3/);
  assert.ok(!html.includes('<script>'));
  assert.ok(html.includes('&lt;script&gt;'));
  const evil = U.renderCardHTML({ ...card, url: 'javascript:alert(1)' });
  assert.ok(evil.includes('href="#"'));
  const blank = U.renderCardHTML({ ...card, description: '', language: null });
  assert.match(blank, /설명이 아직 없습니다/);
  assert.match(blank, /언어 정보 없음/);
});

test('describeHttpError: 403 레이트 리밋 · 403 · 404 · 500', () => {
  assert.match(U.describeHttpError(403, { remaining: '0', reset: '1792587070' }), /요청 한도.*HTTP 403/);
  assert.match(U.describeHttpError(429), /요청 한도/);
  assert.equal(U.describeHttpError(403, { remaining: '12' }), 'GitHub 이 요청을 거절했습니다. (HTTP 403)');
  // 헤더를 못 읽어도 GitHub 본문 message 로 레이트 리밋을 알아본다
  assert.match(U.describeHttpError(403, { message: 'API rate limit exceeded for 1.2.3.4.' }), /요청 한도/);
  assert.match(U.describeHttpError(404), /찾을 수 없습니다/);
  assert.match(U.describeHttpError(500), /HTTP 500/);
});

test('formatDate: 2026.10.05 모양', () => {
  assert.equal(U.formatDate('2026-10-05T09:00:00Z'), '2026.10.05');
  assert.equal(U.formatDate('not-a-date'), '날짜 정보 없음');
});

test('원문 제약: var · onclick · 인라인 style 0건, 모든 script 는 defer', () => {
  const files = ['index.html', 'css/style.css', ...readdirSync(new URL('js/', root)).map((f) => `js/${f}`)];
  const banned = [
    [/\bvar\s/, 'var'],
    [/\sonclick\s*=/i, 'onclick 속성'],
    [/\sstyle\s*=\s*["']/i, '인라인 style'],
  ];
  for (const file of files) {
    const text = read(file);
    for (const [pattern, label] of banned) assert.ok(!pattern.test(text), `${file}: ${label}`);
  }
  const html = read('index.html');
  const scripts = [...html.matchAll(/<script\b[^>]*>/g)].map(([tag]) => tag);
  assert.ok(scripts.length >= 1);
  for (const tag of scripts) assert.match(tag, /\sdefer\b/, tag);
});

test('원문 제약: 외부에서 불러오는 것은 폰트(Pretendard)와 아이콘(Font Awesome)뿐', () => {
  const html = read('index.html');
  const external = [...html.matchAll(/(?:src|href)="(https?:\/\/[^"]+)"/g)]
    .map(([, url]) => url)
    .filter((url) => !/^https:\/\/(github\.com|codyssey\.kr)/.test(url)); // 일반 링크는 제외
  assert.deepEqual(
    external.map((url) => new URL(url).hostname),
    ['cdn.jsdelivr.net', 'cdnjs.cloudflare.com'],
  );
  assert.ok(external.every((url) => /pretendard|font-awesome/.test(url)));
  for (const file of readdirSync(new URL('js/', root))) {
    const code = read(`js/${file}`);
    assert.ok(!/\bimport\s|require\(/.test(code), `js/${file}: 외부 모듈 불러오기`);
  }
});

test('배포 워크플로: 공식 Pages 액션 + 작업 시간 한도', () => {
  const workflow = read('.github/workflows/pages.yml');
  assert.match(workflow, /actions\/upload-pages-artifact@v\d/);
  assert.match(workflow, /actions\/deploy-pages@v\d/);
  assert.match(workflow, /timeout-minutes:\s*\d+/); // OCR 2차 지적 — 없으면 멈춘 작업이 6시간 러너를 잡는다
  assert.ok(readdirSync(root).includes('.nojekyll'));
});
