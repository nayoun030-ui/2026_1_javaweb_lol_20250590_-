const loginForm = document.querySelector("#loginForm");
const loginMessage = document.querySelector("#loginMessage");
const authToast = document.querySelector("#authToast");

const showAuthToast = (message, state = "success") => {
  if (!authToast) {
    return;
  }

  authToast.textContent = message;
  authToast.dataset.state = state;
  authToast.hidden = false;

  window.setTimeout(() => {
    authToast.hidden = true;
  }, 2400);
};

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    const username = document.querySelector("#username")?.value.trim() ?? "";
    const password = document.querySelector("#password")?.value ?? "";

    if (!username || !password) {
      event.preventDefault();
      if (loginMessage) {
        loginMessage.textContent = "아이디와 비밀번호를 모두 입력해 주세요.";
        loginMessage.dataset.state = "error";
      }
      showAuthToast("로그인 정보를 확인해 주세요.", "error");
      return;
    }

    if (loginMessage) {
      loginMessage.textContent = "로그인 정보를 확인 중입니다.";
      loginMessage.dataset.state = "success";
    }
  });
}
