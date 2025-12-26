const exprEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const keys = document.querySelectorAll(".key");
const toggle = document.getElementById("themeToggle");

let expression = "";

/* BUTTON INPUT */
keys.forEach(key => {
  key.addEventListener("click", () => {
    const value = key.textContent;

    if (value === "C") {
      expression = "";
      exprEl.textContent = "";
      resultEl.textContent = "";
      return;
    }

    if (value === "=") {
      try {
        let calc = expression
          .replace(/×/g, "*")
          .replace(/÷/g, "/")
          .replace(/−/g, "-")
          .replace(/%/g, "/100");

        const result = eval(calc);
        resultEl.textContent = "= " + result;
      } catch {
        resultEl.textContent = "Error";
      }
      return;
    }

    expression += value;
    exprEl.textContent = expression;
  });
});

/* DARK MODE TOGGLE */
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");

  toggle.textContent = document.body.classList.contains("dark")
    ? "☀️"
    : "🌙";
});
