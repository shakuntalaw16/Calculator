document.addEventListener("DOMContentLoaded", () => {
    const [a, b] = document.querySelectorAll("input[type=text]");
    const result = document.querySelector("h3");

    document.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", () => {
            const x = Number(a.value), y = Number(b.value), op = btn.textContent;

            if (!a.value.trim() || !b.value.trim() || isNaN(x) || isNaN(y))
                return result.textContent = "Result: Enter valid numbers";

            const ans = op === "+" ? x + y
                      : op === "-" ? x - y
                      : op === "*" ? x * y
                      : y !== 0 ? x / y : "Cannot divide by 0";

            result.textContent = "Result: " + ans;
        });
    });

    document.querySelector("input[type=button]").addEventListener("click", () => {
        a.value = b.value = "";
        result.textContent = "Result: 0";
    });
});
























































































































// function calculator(operation) {
//   let a = Number(document.querySelector("#a").value);
//   let b = Number(document.querySelector("#b").value);
//   let result = 0;

//   if (operation === '+') {
//     result = a + b;
//   } else if (operation === '-') {
//     result = a - b;
//   } else if (operation === '*') {
//     result = a * b;
//   } else if (operation === '/') {
//     if (b === 0) {
//       result = "Cannot divide by zero";
//     } else {
//       result = a / b;
//     }
//   } else {
//     result = "Invalid operation";
//   }

//   document.querySelector(".result").innerText = "Result: " + result;
// }

// function clearCalc() {
//   document.querySelector("#a").value = "";
//   document.querySelector("#b").value = "";
//   document.querySelector(".result").innerText = "Result: 0";
// }
