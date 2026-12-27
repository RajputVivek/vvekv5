"use strict";

/* Make the call: one decision at a time, the visitor answers first */
(function () {
  const panel = document.querySelector(".calls");
  if (!panel) return;

  const box = panel.querySelector(".calls-in");
  const intro = panel.querySelector(".calls-head p");
  const calls = [...panel.querySelectorAll(".call")];
  const introText = intro.textContent;
  let at = 0;
  let agreed = 0;

  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  };

  const foot = make("div", "calls-foot");
  const count = make("p");
  foot.append(count);
  box.append(foot);

  calls.forEach((call) => {
    const choose = make("div", "choose");
    ["no", "yes"].forEach((word) => {
      const button = make("button", "", word === "no" ? "No" : "Yes");
      button.type = "button";
      button.value = word;
      button.addEventListener("click", () => answer(call, word));
      choose.append(button);
    });
    call.querySelector("h3").after(choose);

    const said = call.querySelector(".said");
    const face = make("img");
    face.src = "images/vivek-face.webp";
    face.alt = "";
    face.width = 96;
    face.height = 96;
    said.prepend(face);
    said.tabIndex = -1;
  });

  function show(index, focus) {
    at = index;
    panel.classList.remove("answered");
    if (at > 0) intro.textContent = `Next one. We agree on ${agreed} so far.`;
    calls.forEach((call, i) => call.classList.toggle("now", i === at));
    count.textContent = `${at + 1} of ${calls.length}`;
    foot.querySelector(".button")?.remove();
    if (focus) calls[at].querySelector(".choose button").focus({ preventScroll: true });
  }

  function answer(call, word) {
    const same = word === call.dataset.answer;
    if (same) agreed += 1;

    panel.dataset.world = call.dataset.product;
    panel.classList.add("answered");
    intro.textContent = same ? `You said ${word}. So did I.` : `You said ${word}.`;

    const last = at === calls.length - 1;
    const next = make("button", "button", last ? "See how we compare" : "Next decision");
    next.type = "button";
    next.addEventListener("click", () => (last ? finish() : show(at + 1, true)));
    foot.append(next);
    call.querySelector(".said").focus({ preventScroll: true });
  }

  function finish() {
    const all = calls.length;
    panel.dataset.world = "end";
    calls.forEach((call) => call.classList.remove("now"));
    foot.querySelector(".button").remove();
    count.textContent = "";
    intro.textContent = `That was all ${all === 6 ? "six" : all}.`;

    const end = make("div", "call-end");
    const score = make("p", "said", agreed === 0 ? "We don’t agree on one." : `We agree on ${agreed} of ${all}.`);
    score.tabIndex = -1;
    const talk = make("p", "", agreed === all
      ? "We should get on well. What’s the next decision in your own project?"
      : "The others would make a good first talk. What’s the next decision in your own project?");
    const act = make("a", "button", "Tell me about your project");
    act.href = "#contact";
    end.append(score, talk);
    box.insertBefore(end, foot);

    const again = make("button", "again", "Answer again");
    again.type = "button";
    again.addEventListener("click", () => {
      end.remove();
      act.remove();
      again.remove();
      agreed = 0;
      intro.textContent = introText;
      show(0, true);
    });
    foot.append(again, act);
    score.focus({ preventScroll: true });
  }

  show(0, false);
})();

/* The contact form: checked here, sent with EmailJS */
(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const EMAILJS_USER_ID = "ibdPGGKPPyd5cSbLS";
  const EMAILJS_SERVICE_ID = "service_dgfsxuv";
  const EMAILJS_TEMPLATE_ID = "template_j4ruanv";

  const button = document.getElementById("form-btn");
  const status = document.getElementById("form-status");
  const fields = [...form.querySelectorAll("[required]")];

  const good = (field) => field.value.trim() !== "" && field.validity.valid;

  function mark(field) {
    const ok = good(field);
    if (ok) field.removeAttribute("aria-invalid");
    else field.setAttribute("aria-invalid", "true");
    document.getElementById(`${field.id}-error`).hidden = ok;
    return ok;
  }

  fields.forEach((field) => {
    field.addEventListener("input", () => {
      if (field.hasAttribute("aria-invalid")) mark(field);
    });
  });

  function loadEmailJS() {
    if (window.emailjs) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
      script.onload = resolve;
      script.onerror = () => reject(new Error("EmailJS did not load"));
      document.head.append(script);
    });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const wrong = fields.filter((field) => !mark(field));
    if (wrong.length) {
      wrong[0].focus();
      return;
    }

    button.disabled = true;
    button.textContent = "Sending…";
    status.textContent = "";
    try {
      await loadEmailJS();
      window.emailjs.init(EMAILJS_USER_ID);
      await window.emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, "#contact-form");
      form.reset();
      status.textContent = "Message sent. I’ll reply within 24 hours.";
      try { window.turnstile?.reset(); } catch { /* the check never loaded, and the message has gone */ }
    } catch (error) {
      console.error("Contact form:", error);
      status.textContent = "That didn’t go through. Please write to hello@vvek.dev, your text is still here.";
    }
    button.disabled = false;
    button.textContent = "Send message";
  });
})();
