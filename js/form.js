/* ==========================================================================
   form.js — 문의 폼 검증 (실제 전송은 하지 않는다)
   흐름: [input · 칸 벗어남(focusout) · submit] → formState 변경 → renderForm()
   에러는 그 칸 바로 아래 <p class="field-error"> 에 보인다.
   ========================================================================== */
{
  const { validateContact, hasErrors } = PortfolioUtils;
  const form = document.querySelector('#contact-form');
  const successEl = document.querySelector('#form-success');
  const FIELDS = ['name', 'email', 'message'];

  const emptyFlags = () => ({ name: false, email: false, message: false });

  /* ---- 상태(state) ---------------------------------------------------- */
  const formState = {
    values: { name: '', email: '', message: '' },
    errors: { name: '', email: '', message: '' },
    touched: emptyFlags(), // 한 번이라도 건드린 칸만 에러를 보여 준다(처음부터 빨간 글씨 방지)
    submitted: false,
  };

  /* ---- 렌더링: 상태 → 화면 --------------------------------------------- */
  const renderForm = () => {
    FIELDS.forEach((field) => {
      const input = form.elements[field];
      const wrapper = input.closest('.form-field');
      const errorEl = form.querySelector(`#contact-${field}-error`);
      const message = formState.touched[field] ? formState.errors[field] : '';

      errorEl.textContent = message;
      if (message) wrapper.classList.add('has-error');
      else wrapper.classList.remove('has-error');
      input.setAttribute('aria-invalid', String(Boolean(message)));
    });

    successEl.textContent = formState.submitted
      ? '✅ 메시지가 접수되었습니다. 감사합니다! (연습용 폼이라 실제로 전송되지는 않습니다)'
      : '';
  };

  const syncValues = () => {
    FIELDS.forEach((field) => {
      formState.values[field] = form.elements[field].value;
    });
    formState.errors = validateContact(formState.values);
  };

  /* ---- 이벤트 → 상태 변경 ---------------------------------------------- */
  form.addEventListener('input', ({ target }) => {
    if (!FIELDS.includes(target.name)) return;
    syncValues();
    formState.submitted = false;
    renderForm();
  });

  form.addEventListener('focusout', ({ target }) => {
    if (!FIELDS.includes(target.name)) return;
    formState.touched[target.name] = true;
    syncValues();
    renderForm();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault(); // 페이지가 새로고침되며 다른 주소로 넘어가는 기본 동작을 막는다
    syncValues();
    formState.touched = { name: true, email: true, message: true };

    if (hasErrors(formState.errors)) {
      formState.submitted = false;
      renderForm();
      const firstInvalid = FIELDS.find((field) => formState.errors[field]);
      form.elements[firstInvalid].focus();
      return;
    }

    form.reset();
    syncValues();
    formState.touched = emptyFlags();
    formState.submitted = true;
    renderForm();
  });
}
