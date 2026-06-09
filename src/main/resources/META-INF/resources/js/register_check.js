const registerToast = document.querySelector("#authToast");

const setFieldMessage = (id, message = "", state = "error") => {
  const element = document.querySelector(`#${id}`);

  if (!element) {
    return;
  }

  element.textContent = message;
  element.dataset.state = state;
};

const showRegisterToast = (message, state = "success") => {
  if (!registerToast) {
    return;
  }

  registerToast.textContent = message;
  registerToast.dataset.state = state;
  registerToast.hidden = false;

  window.setTimeout(() => {
    registerToast.hidden = true;
  }, 2600);
};

window.validateAndShowModal = (event) => {
  const form = event?.target ?? document.querySelector("#registerForm");

  if (!form) {
    return true;
  }

  const username = form.querySelector("#username")?.value.trim() ?? "";
  const email = form.querySelector("#email")?.value.trim() ?? "";
  const password = form.querySelector("#password")?.value ?? "";
  const passwordConfirm = form.querySelector("#passwordConfirm")?.value ?? "";
  const message = document.querySelector("#registerMessage");
  let valid = true;

  setFieldMessage("usernameError");
  setFieldMessage("emailError");

  if (username.length < 4) {
    setFieldMessage("usernameError", "아이디는 4자 이상 입력해 주세요.");
    valid = false;
  }

  if (!email.includes("@")) {
    setFieldMessage("emailError", "올바른 이메일 주소를 입력해 주세요.");
    valid = false;
  }

  if (!password || password !== passwordConfirm) {
    if (message) {
      message.textContent = "비밀번호와 비밀번호 확인이 일치하지 않습니다.";
      message.dataset.state = "error";
    }
    valid = false;
  }

  if (!valid) {
    showRegisterToast("회원가입 입력값을 확인해 주세요.", "error");
    return false;
  }

  if (message) {
    message.textContent = "입력값을 확인했습니다. 계정을 생성합니다.";
    message.dataset.state = "success";
  }

  if (event && window.prepareHashedPassword) {
    event.preventDefault();
    window.prepareHashedPassword(form).finally(() => {
      HTMLFormElement.prototype.submit.call(form);
    });
    return false;
  }

  return true;
};
