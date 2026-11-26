(() => {
  "use strict";
  const demo = document.querySelector("[data-score-demo]");
  if (!demo) return;
  const form = demo.querySelector("form");
  const options = [...form.querySelectorAll("input[name='rating']")];
  const submit = form.querySelector("button");
  const result = demo.querySelector("[data-result]");
  const summary = demo.querySelector("[data-summary]");
  const followUp = demo.querySelector("[data-question]");
  const reset = demo.querySelector("[data-reset]");
  const simulation = Object.freeze({ prediction: 5, threshold: 4 });
  let committed = false;

  function startRound() {
    committed = false;
    form.reset();
    for (const option of options) {
      option.checked = false;
      option.disabled = false;
    }
    submit.disabled = true;
    result.hidden = true;
    reset.hidden = true;
    summary.textContent = "";
    followUp.textContent = "";
    followUp.hidden = true;
  }

  form.addEventListener("change", () => {
    if (!committed) submit.disabled = !options.some(option => option.checked);
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    const selected = options.find(option => option.checked);
    if (!selected || committed) return;
    committed = true;
    const score = Number(selected.value);
    const gap = Math.abs(simulation.prediction - score);
    for (const option of options) option.disabled = true;
    submit.disabled = true;
    const ask = gap > simulation.threshold;
    summary.textContent = "Your score was " + score + "/10. The preset prediction was " +
      simulation.prediction + "/10. The absolute gap is " + gap + (gap === 1 ? " point." : " points.");
    followUp.textContent = ask
      ? (score > simulation.prediction
        ? "Which feature made the title a closer fit for your audience than the estimate suggested?"
        : "Which feature made the title a poorer fit for your audience than the estimate suggested?")
      : "The gap is within four points. The protocol moves to the next reference.";
    followUp.hidden = false;
    result.hidden = false;
    reset.hidden = false;
    result.focus();
  });
  reset.addEventListener("click", () => {
    startRound();
    options[0].focus();
  });
  window.addEventListener("pageshow", startRound);
  startRound();
  demo.hidden = false;
})();
