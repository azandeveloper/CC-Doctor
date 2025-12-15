const HANDLE_RE = /^[a-zA-Z0-9_]{3,20}$/;

function isValidHandle(handle) {
  return HANDLE_RE.test(handle);
}

function suggestHandleFromEmail(email) {
  const base = String(email).split("@")[0] || "user";
  return base.replace(/[^a-zA-Z0-9_]/g, "_").slice(0, 20) || "user";
}

module.exports = { isValidHandle, suggestHandleFromEmail };
