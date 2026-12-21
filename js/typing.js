/**
 * 타이핑 효과 (보너스)
 * Hero 문구를 타자기처럼 한 글자씩 입력하고 지우기를 반복한다.
 */
(() => {
  const target = document.querySelector('#typing-text');
  const words = ['프론트엔드 개발자', '문제 해결을 즐기는 개발자', '꾸준히 성장하는 개발자'];
  const TYPE_SPEED = 120; // ms
  const DELETE_SPEED = 60; // ms
  const HOLD_TIME = 1600; // 단어를 다 쓴 뒤 멈춰 있는 시간

  // 움직임 줄이기 설정 사용자는 첫 단어를 고정으로 보여준다
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const state = { wordIndex: 0, charIndex: 0, deleting: false };

  const tick = () => {
    const { wordIndex, charIndex, deleting } = state;
    const word = words[wordIndex];

    state.charIndex = deleting ? charIndex - 1 : charIndex + 1;
    target.textContent = word.slice(0, state.charIndex);

    let delay = deleting ? DELETE_SPEED : TYPE_SPEED;

    if (!deleting && state.charIndex === word.length) {
      state.deleting = true;
      delay = HOLD_TIME;
    } else if (deleting && state.charIndex === 0) {
      state.deleting = false;
      state.wordIndex = (wordIndex + 1) % words.length;
      delay = TYPE_SPEED * 3;
    }

    setTimeout(tick, delay);
  };

  target.textContent = '';
  tick();
})();
