/**
 * Contact 폼 유효성 검사
 * 흐름: input 이벤트 → 유효성(errors) 상태 변경 → 필드 근처 에러 메시지 표시/숨김
 *      submit 이벤트 → preventDefault → 전체 검증 → 성공 메시지 표시
 */
(() => {
  const form = document.querySelector('#contact-form');
  const successEl = document.querySelector('#form-success');
  const fields = ['name', 'email', 'message'];
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const MESSAGE_MIN_LENGTH = 10;

  // 상태
  const state = {
    values: { name: '', email: '', message: '' },
    errors: { name: '', email: '', message: '' },
    touched: { name: false, email: false, message: false }, // 사용자가 한 번이라도 입력한 필드
    submitted: false,
  };

  // 필드별 검증 규칙: 에러 메시지(문자열)를 반환, 통과하면 ''
  const validators = {
    name: (value) => {
      if (!value) return '이름을 입력해주세요.';
      if (value.length < 2) return '이름은 2자 이상 입력해주세요.';
      return '';
    },
    email: (value) => {
      if (!value) return '이메일을 입력해주세요.';
      if (!EMAIL_REGEX.test(value)) return '올바른 이메일 형식이 아닙니다. (예: you@example.com)';
      return '';
    },
    message: (value) => {
      if (!value) return '메시지를 입력해주세요.';
      if (value.length < MESSAGE_MIN_LENGTH) {
        return `메시지는 ${MESSAGE_MIN_LENGTH}자 이상 입력해주세요. (현재 ${value.length}자)`;
      }
      return '';
    },
  };

  const validateField = (name) => {
    state.errors[name] = validators[name](state.values[name]);
  };

  // 렌더링: errors 상태를 화면에 반영
  const render = () => {
    fields.forEach((name) => {
      const input = form.querySelector(`#${name}`);
      const errorEl = form.querySelector(`#${name}-error`);
      const error = state.errors[name];
      const shouldShow = state.touched[name] || state.submitted;

      errorEl.textContent = shouldShow ? error : '';
      input.classList.toggle('invalid', shouldShow && Boolean(error));
      input.classList.toggle('valid', shouldShow && !error);
      input.setAttribute('aria-invalid', String(shouldShow && Boolean(error)));
    });
  };

  // 이벤트: 입력할 때마다 해당 필드 검증
  form.addEventListener('input', (event) => {
    const { name, value } = event.target;
    if (!fields.includes(name)) return;

    state.values[name] = value.trim();
    state.touched[name] = true;
    validateField(name);
    successEl.textContent = ''; // 다시 작성을 시작하면 이전 성공 메시지 숨김
    render();
  });

  // 이벤트: 제출
  form.addEventListener('submit', (event) => {
    event.preventDefault(); // 페이지 새로고침(기본 제출 동작) 방지

    state.submitted = true;
    fields.forEach(validateField);
    render();

    const firstInvalid = fields.find((name) => state.errors[name]);
    if (firstInvalid) {
      form.querySelector(`#${firstInvalid}`).focus();
      return;
    }

    const { name } = state.values;
    successEl.textContent = `${name}님, 메시지가 성공적으로 전송되었습니다. 감사합니다! 🎉`;

    // 폼과 상태 초기화
    form.reset();
    fields.forEach((field) => {
      state.values[field] = '';
      state.errors[field] = '';
      state.touched[field] = false;
    });
    state.submitted = false;
    render();
  });
})();
