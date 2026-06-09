const toHex = (buffer) =>
  Array.from(new Uint8Array(buffer))
    .map((value) => value.toString(16).padStart(2, "0"))
    .join("");

window.createSha256Hash = async (value) => {
  if (!window.crypto?.subtle) {
    return value;
  }

  const data = new TextEncoder().encode(value);
  const digest = await window.crypto.subtle.digest("SHA-256", data);
  return toHex(digest);
};

window.prepareHashedPassword = async (form) => {
  const passwordInput = form?.querySelector("#password");
  const hashedPasswordInput = form?.querySelector("#hashedPassword");

  if (!passwordInput || !hashedPasswordInput) {
    return;
  }

  hashedPasswordInput.value = await window.createSha256Hash(passwordInput.value);
};
