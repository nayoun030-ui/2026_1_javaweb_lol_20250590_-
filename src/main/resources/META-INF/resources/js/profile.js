const profileToast = document.querySelector("#profileToast");
const profileLoadStatus = document.querySelector("#profileLoadStatus");
const profileRetryButton = document.querySelector("#profileRetryButton");

const showProfileToast = (message, state = "success") => {
  if (!profileToast && typeof window.showSiteToast !== "function") {
    return;
  }

  if (!profileToast) {
    window.showSiteToast(message, state);
    return;
  }

  profileToast.textContent = message;
  profileToast.dataset.state = state;
  profileToast.hidden = false;

  window.setTimeout(() => {
    profileToast.hidden = true;
  }, 2600);
};

const setProfileMessage = (selector, message, state = "success") => {
  const element = document.querySelector(selector);

  if (!element) {
    return;
  }

  element.textContent = message;
  element.dataset.state = state;
};

const assignValue = (selector, value) => {
  const element = document.querySelector(selector);

  if (element && value != null) {
    element.value = value;
  }
};

const setProfileLoadStatus = (message, state = "loading") => {
  if (!profileLoadStatus) {
    return;
  }

  const title = profileLoadStatus.querySelector("strong");
  const copy = profileLoadStatus.querySelector("p");

  profileLoadStatus.hidden = false;
  profileLoadStatus.dataset.state = state;

  if (title) {
    title.textContent = state === "loading"
      ? "프로필 정보를 불러오는 중입니다."
      : "프로필 정보를 불러오지 못했습니다.";
  }

  if (copy) {
    copy.textContent = message;
  }

  if (profileRetryButton) {
    profileRetryButton.hidden = state === "loading";
  }
};

const hideProfileLoadStatus = () => {
  if (profileLoadStatus) {
    profileLoadStatus.hidden = true;
  }
};

const loadProfileInfo = async () => {
  const isProfilePage = Boolean(document.querySelector("#profileUpdateForm"));

  try {
    if (isProfilePage) {
      setProfileLoadStatus("계정 정보를 확인하고 입력창에 반영합니다.", "loading");
    }

    const response = await fetch("/profile/info");

    if (!response.ok) {
      if (isProfilePage) {
        const message = response.status >= 500
          ? "서버에서 프로필 정보를 가져오지 못했습니다. 잠시 후 다시 시도해 주세요."
          : "로그인 정보가 없거나 세션이 만료되었습니다. 다시 로그인해 주세요.";

        setProfileLoadStatus(message, "error");
        setProfileMessage("#profileUpdateMessage", message, "error");
        showProfileToast("프로필 정보를 불러오지 못했습니다.", "error");
      }

      return;
    }

    const profile = await response.json();
    assignValue("#username", profile.username);
    assignValue("#summonerName", profile.summonerName);
    assignValue("#email", profile.email);

    const displayName = profile.summonerName || profile.username;
    const dashboardSummonerName = document.querySelector("#dashboardSummonerName");

    if (dashboardSummonerName && displayName) {
      dashboardSummonerName.textContent = displayName;
    }

    const profileNavLink = document.querySelector("#profileNavLink");
    if (profileNavLink && displayName) {
      profileNavLink.setAttribute("aria-label", `${displayName} 프로필로 이동`);
    }

    const summary = document.querySelector("#profileSummary");
    if (summary && profile.summonerName) {
      summary.textContent = `${profile.summonerName}님의 계정 정보를 관리하세요.`;
    }

    const imagePreview = document.querySelector("#profileImagePreview");
    if (imagePreview && profile.profileImageUrl) {
      imagePreview.src = profile.profileImageUrl;
    }

    hideProfileLoadStatus();
  } catch {
    if (isProfilePage) {
      setProfileLoadStatus("네트워크 상태를 확인한 뒤 다시 시도해 주세요.", "error");
      setProfileMessage("#profileUpdateMessage", "프로필 정보를 불러오지 못했습니다. 네트워크 상태를 확인해 주세요.", "error");
      showProfileToast("프로필 정보를 불러오지 못했습니다.", "error");
    }
  }
};

window.validateAndUpdate = () => {
  const summonerName = document.querySelector("#summonerName")?.value.trim() ?? "";
  const email = document.querySelector("#email")?.value.trim() ?? "";

  if (!summonerName || !email.includes("@")) {
    setProfileMessage("#profileUpdateMessage", "소환사명과 이메일을 확인해 주세요.", "error");
    showProfileToast("개인정보 입력값을 확인해 주세요.", "error");
    return false;
  }

  setProfileMessage("#profileUpdateMessage", "개인정보 변경 요청을 전송합니다.");
  return true;
};

window.validateAndChangePassword = () => {
  const currentPassword = document.querySelector("#currentPassword")?.value ?? "";
  const newPassword = document.querySelector("#newPassword")?.value ?? "";
  const newPasswordConfirm = document.querySelector("#newPasswordConfirm")?.value ?? "";

  if (!currentPassword || !newPassword || newPassword !== newPasswordConfirm) {
    setProfileMessage("#passwordMessage", "비밀번호 입력값을 확인해 주세요.", "error");
    showProfileToast("비밀번호 변경 정보를 확인해 주세요.", "error");
    return false;
  }

  setProfileMessage("#passwordMessage", "비밀번호 변경 요청을 전송합니다.");
  return true;
};

const profileImageInput = document.querySelector("#profileImage");
const profileImagePreview = document.querySelector("#profileImagePreview");

if (profileImageInput && profileImagePreview) {
  profileImageInput.addEventListener("change", () => {
    const file = profileImageInput.files?.[0];

    if (!file) {
      return;
    }

    profileImagePreview.src = URL.createObjectURL(file);
  });
}

profileRetryButton?.addEventListener("click", () => {
  showProfileToast("프로필 정보를 다시 불러옵니다.", "success");
  loadProfileInfo();
});

loadProfileInfo();
