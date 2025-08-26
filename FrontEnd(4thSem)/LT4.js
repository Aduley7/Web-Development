function getValidNumber() {
    const input = document.getElementById("numInput").value.trim();
    const num = parseInt(input);
    if (!/^\d+$/.test(input) || isNaN(num) || num < 1 || num > 10) {
    alert("Please enter a valid whole number between 1 and 10.");
    return null;
    }
    return num;
    }
    // Fibonacci using WHILE loop
    function generateFibonacci() {
    const n = getValidNumber();
    if (n === null) return;
    let output = "Fibonacci series (While loop):<br>";
    let a = 0, b = 1, count = 0;
    while (count < n) {
    output += a + " ";
    let next = a + b;
    a = b;
    b = next;
    count++;
    }
    document.getElementById("output").innerHTML = output;
    }
    // Factorial using DO-WHILE loop
    function calculateFactorial() {
    const n = getValidNumber();
    if (n === null) return;
    let factorial = 1;
    
    let i = 1;
    do {
    factorial *= i;
    i++;
    } while (i <= n);
    document.getElementById("output").innerHTML =
    `Factorial of ${n} (Do-While loop):<br>${factorial}`;
    }