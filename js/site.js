"use strict";

/* Make the call: one decision at a time, the visitor answers first */
(function () {
  const panel = document.querySelector(".calls");
  if (!panel) return;

  const box = panel.querySelector(".calls-in");
  const intro = panel.querySelector(".calls-head p");
  const calls = [...panel.querySelectorAll(".call")];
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

  function finish() {}

  show(0, false);
})();
