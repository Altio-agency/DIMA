"use strict";
const loaded = Date.now();

/* The only request this site makes: our own /api/subscribe. */
async function send(data) {
  const response = await fetch("/api/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, elapsed: Date.now() - loaded }),
  });
  if (!response.ok) throw new Error(String(response.status));
}
const problem = (error) => error.message === "429"
  ? "Too many tries. Please wait a few minutes."
  : "That did not work. Please try again in a moment.";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = {
  get() { try { return JSON.parse(sessionStorage.getItem("dima-signup")); } catch { return null; } },
  set(value) { try { sessionStorage.setItem("dima-signup", JSON.stringify(value)); } catch { /* private window */ } }
};

$$("[data-art]").forEach((el) => { el.innerHTML = ART[el.dataset.art]; });

function confetti(box, count = 36) {
  if (calm) return;
  const layer = document.createElement("div");
  layer.className = "bits";
  layer.setAttribute("aria-hidden", "true");
  const colors = ["#ffc23d", "#2fb988", "#3b82f6", "#ff7a59", "#8b69e6"];
  for (let i = 0; i < count; i++) {
    const bit = document.createElement("i");
    bit.style.cssText = `left:${Math.random() * 96}%;top:${Math.random() * 30}%;background:${colors[i % 5]};animation-delay:${Math.random() * .3}s`;
    layer.appendChild(bit);
  }
  box.appendChild(layer);
  setTimeout(() => layer.remove(), 1800);
}

/* header, reveal on scroll, mobile button */
const top_ = $(".top");
const dock = $(".dock");
function onScroll() {
  top_?.classList.toggle("stuck", scrollY > 8);
  if (!dock) return;
  const nearForm = $$(".join").some((f) => { const r = f.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; });
  dock.classList.toggle("show", scrollY > 420 && !nearForm);
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();
if ("IntersectionObserver" in window) {
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
  }), { threshold: .12 });
  $$(".reveal").forEach((el) => seen.observe(el));
} else $$(".reveal").forEach((el) => el.classList.add("in"));

/* hero: try one habit */
const habits = $$(".habit");
if (habits.length) {
  const buddy = $(".buddy"), art = $(".art", buddy), line = $(".say", buddy);
  habits.forEach((habit) => habit.addEventListener("click", () => {
    const on = habit.getAttribute("aria-pressed") !== "true";
    habit.setAttribute("aria-pressed", on);
    habits.forEach((h) => h.classList.remove("pulse"));
    const done = habits.filter((h) => h.getAttribute("aria-pressed") === "true").length;
    $(".meter i").style.width = `${Math.round(done / habits.length * 100)}%`;
    const state = done === habits.length ? "proud" : done ? "cheer" : "idle";
    art.innerHTML = ART[state];
    line.textContent = done === habits.length ? "All done. That is the whole game." : on ? "That counts!" : done ? "No problem. Change it any time." : "Ready when you are.";
    buddy.classList.remove("jump"); void buddy.offsetWidth;
    if (on) { buddy.classList.add("jump"); confetti($(".device"), done === habits.length ? 60 : 20); }
  }));
}

/* streak against days shown up: 30 days done, then the visitor edits the last 14 */
const days = $(".days");
if (days) {
  for (let i = 1; i <= 14; i++) {
    const day = document.createElement("button");
    day.type = "button";
    day.textContent = i;
    day.setAttribute("aria-pressed", "false");
    day.setAttribute("aria-label", `Day ${i}: tap to mark as missed`);
    day.onclick = () => { day.setAttribute("aria-pressed", day.getAttribute("aria-pressed") !== "true"); count(); };
    days.appendChild(day);
  }
  function count() {
    let streak = 0, total = 0;
    const history = Array(30).fill(true).concat($$("button", days).map((d) => d.getAttribute("aria-pressed") !== "true"));
    history.forEach((done) => {
      streak = done ? streak + 1 : 0;
      total += done ? 1 : 0;
    });
    $("#streak").textContent = streak;
    $("#total").textContent = total;
  }
  count();
  $("#miss").onclick = () => { const d = $$("button", days)[11]; d.setAttribute("aria-pressed", d.getAttribute("aria-pressed") !== "true"); count(); };
}

/* sign-up forms */
$$("form.join").forEach((form) => {
  const email = $("input[type=email]", form), agree = $("input[name=agree]", form), error = $(".err", form);
  const button = $("button[type=submit]", form);
  const fail = (message, field) => { error.textContent = message; field.setAttribute("aria-invalid", "true"); field.focus(); };
  agree.addEventListener("change", () => { if (agree.checked) { error.textContent = ""; agree.removeAttribute("aria-invalid"); } });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (button.disabled) return;
    error.textContent = "";
    $$("[aria-invalid]", form).forEach((el) => el.removeAttribute("aria-invalid"));
    const address = email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(address)) return fail("Please enter a valid email address.", email);
    if (!agree.checked) return fail("Please tick the box to join.", agree);
    button.disabled = true;
    send({ type: "join", email: address, agree: true, website: $("input[name=website]", form).value })
      .then(() => { store.set({ email: address }); location.href = "thank-you.html"; })
      .catch((e) => { error.textContent = problem(e); button.disabled = false; });
  });
});

/* thank-you page */
const thanks = $("#thanks");
const about = $("#about");
if (thanks) {
  const signup = store.get();
  if (signup?.email) { $("#sentTo").textContent = signup.email; confetti(thanks, 70); }
  else about.hidden = true;
}

/* optional answers after joining */
if (about) about.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = $("button[type=submit]", about), out = $("#saved");
  button.disabled = true;
  send({
    type: "details",
    email: store.get().email,
    goals: $$("input[name=goal]:checked", about).map((g) => g.value),
    name: $("#first").value.trim().slice(0, 40),
    news: $("input[name=news]", about).checked,
  })
    .then(() => { out.textContent = "Sent. Thank you for helping."; })
    .catch((e) => { out.textContent = problem(e); button.disabled = false; });
});

/* share */
const share = $("#share");
if (share) {
  const link = new URL("index.html", location.href).href;
  share.addEventListener("click", async () => {
    const out = $("#shared");
    try {
      if (navigator.share) await navigator.share({ title: "Dima", text: "A habit app that never starts you over.", url: link });
      else { await navigator.clipboard.writeText(link); out.textContent = "Link copied."; }
    } catch (e) {
      if (e.name !== "AbortError") out.textContent = `Copy this link: ${link}`;
    }
  });
}
