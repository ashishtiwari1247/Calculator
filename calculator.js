// Display को select करो
let input = document.getElementById("display");

// सभी buttons को select करो
let buttons = document.querySelectorAll("button");

// Expression store करने के लिए
let expression = "";

// हर button पर click event लगाओ
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    let value = button.innerHTML;

    // Equal
    if (value === "=") {
      try {
        expression = eval(expression).toString();
        input.value = expression;
      } catch {
        input.value = "Error";
        expression = "";
      }
    }

    // All Clear
    else if (value === "AC") {
      expression = "";
      input.value = "";
    }

    // Backspace
    else if (value === "Clr") {
      expression = expression.slice(0, -1);
      input.value = expression;
    }

    // बाकी सभी buttons
    else {
      expression += value;
      input.value = expression;
    }
  });
});
