async function submitAsyncForm(form) {
  const errorEl = form.querySelector(".form-error");
  const successEl = form.querySelector(".form-success");
  if (errorEl) errorEl.textContent = "";
  if (successEl) successEl.textContent = "";

  const method = form.dataset.method || form.method || "POST";
  const action = form.action;

  const formData = new FormData(form);
  const body = Object.fromEntries(formData.entries());

  for (const [k, v] of Object.entries(body)) {
    if (typeof v === "string") body[k] = v.trim();
    if (body[k] === "") delete body[k];
  }

  const res = await fetch(action, {
    method: method.toUpperCase(),
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = data?.error || "Request failed";
    if (errorEl) errorEl.textContent = msg;
    return;
  }

  if (successEl) successEl.textContent = "Saved";

  const redirect = form.dataset.successRedirect;
  if (redirect) {
    window.location.assign(redirect);
  }
}

document.addEventListener("submit", (e) => {
  const form = e.target;
  if (!(form instanceof HTMLFormElement)) return;
  if (!form.dataset.async) return;
  e.preventDefault();
  submitAsyncForm(form);
});

async function toggleFollow(btn) {
  const handle = btn.dataset.handle;
  const followerCountEl = document.querySelector("[data-follower-count]");
  const wasFollowing = btn.dataset.following === "true";

  btn.disabled = true;
  btn.dataset.following = wasFollowing ? "false" : "true";
  btn.textContent = wasFollowing ? "Follow" : "Unfollow";

  if (followerCountEl) {
    const count = Number(followerCountEl.textContent || "0");
    followerCountEl.textContent = String(wasFollowing ? count - 1 : count + 1);
  }

  const method = wasFollowing ? "DELETE" : "POST";
  const res = await fetch(`/api/follow/${encodeURIComponent(handle)}`, { method });

  if (!res.ok) {
    // revert
    btn.dataset.following = wasFollowing ? "true" : "false";
    btn.textContent = wasFollowing ? "Unfollow" : "Follow";
    if (followerCountEl) {
      const count = Number(followerCountEl.textContent || "0");
      followerCountEl.textContent = String(wasFollowing ? count + 1 : count - 1);
    }
  } else {
    const data = await res.json().catch(() => null);
    if (data?.profile && followerCountEl) {
      followerCountEl.textContent = String(data.profile.followerCount);
    }
  }

  btn.disabled = false;
}

document.addEventListener("click", (e) => {
  const target = e.target;
  if (!(target instanceof HTMLElement)) return;

  const btn = target.closest("[data-follow-button]");
  if (!(btn instanceof HTMLButtonElement)) return;

  e.preventDefault();
  toggleFollow(btn);
});
