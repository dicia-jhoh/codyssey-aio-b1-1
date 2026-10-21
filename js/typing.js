/* ==========================================================================
   typing.js — (보너스) Hero 타이핑 효과: 문장을 한 글자씩 쓰고 지우기를 반복
   화면 읽기 프로그램은 옆의 .sr-only 문장을 읽고, 바뀌는 글자(aria-hidden)는 건너뛴다.
   ========================================================================== */
{
  const typingEl = document.querySelector('#typing-text');
  const phrases = [
    '웹 프론트엔드를 배우는 학습자',
    'AI 올인원 과정 수강생',
    '이벤트 → 상태 → 화면을 연습 중',
  ];
  const TYPE_MS = 90;
  const DELETE_MS = 45;
  const HOLD_MS = 1600;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (typingEl && !reduceMotion) {
    let phraseIndex = 0;
    let charCount = 0;
    let deleting = false;

    const tick = () => {
      const phrase = phrases[phraseIndex];
      charCount += deleting ? -1 : 1;
      typingEl.textContent = phrase.slice(0, charCount);

      let delay = deleting ? DELETE_MS : TYPE_MS;
      if (!deleting && charCount === phrase.length) {
        deleting = true;
        delay = HOLD_MS;
      } else if (deleting && charCount === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = TYPE_MS * 4;
      }
      setTimeout(tick, delay);
    };

    typingEl.textContent = '';
    setTimeout(tick, 400);
  }
}
