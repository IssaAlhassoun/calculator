const display = document.getElementById("display");
const container = document.getElementById("btnsContainer");

// الضغط على الأزرار
container.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const val = btn.dataset.val;
  const action = btn.dataset.action;
  const id = btn.id;

  if (val) appendValue(val);
  else if (action) handleScientific(action);
  else if (id === "clear") clearDisplay();
  else if (id === "back") backspace();
  else if (id === "equal") calculate();
});

document.addEventListener("keydown", (e) => {
  const key = e.key;

  // الأرقام والعمليات الأساسية
  if (/[0-9\.\+\-\*\/\(\)\%]/.test(key)) {
    appendValue(key);
  } else if (key === "Enter") {
    e.preventDefault(); // منع سلوك الإدخال الافتراضي
    calculate();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === "Escape" || key === "c" || key === "C") {
    clearDisplay();
  }
  // دعم الأسس من الكيبورد (علامة ^)
  else if (key === "^") {
    appendValue("**");
  }
});

// إدخال
function appendValue(val) {
  if (display.value === "0" || display.value === "Error") {
    display.value = val;
  } else {
    display.value += val;
  }
}

// مسح
function clearDisplay() {
  display.value = "0";
}

// حذف
function backspace() {
  display.value = display.value.slice(0, -1) || "0";
}

// حساب
function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

// factorial
function factorial(n) {
  if (n < 0) return "Error";
  let result = 1;
  for (let i = 1; i <= n; i++) result *= i;
  return result;
}

// العمليات العلمية
function handleScientific(action) {
  try {
    // ✅ الثوابت (هنا كان الخطأ عندك)
    if (action === "pi") {
      appendValue(Math.PI);
      return;
    }

    if (action === "e") {
      appendValue(Math.E);
      return;
    }

    let current = parseFloat(display.value);

    if (isNaN(current)) {
      display.value = "Error";
      return;
    }

    switch (action) {
      case "sqrt":
        display.value = Math.sqrt(current);
        break;

      case "pow2":
        display.value = Math.pow(current, 2);
        break;

      case "pow10":
        display.value = Math.pow(10, current);
        break;

      case "inv":
        display.value = 1 / current;
        break;

      case "abs":
        display.value = Math.abs(current);
        break;

      case "log":
        display.value = Math.log10(current);
        break;

      case "ln":
        display.value = Math.log(current);
        break;

      case "exp":
        display.value = Math.exp(current);
        break;

      case "neg":
        display.value = current * -1;
        break;

      case "fact":
        display.value = factorial(current);
        break;
    }
  } catch {
    display.value = "Error";
  }
}
