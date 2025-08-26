window.onload = function () {
    const colorSelect = document.getElementById("colorSelect");
    const fruitList = document.getElementById("fruitList");
    const output = document.getElementById("output");
    // Using Event Handler for dropdown (color)
    colorSelect.onchange = function () {
    displaySelection();
    };
    // Using Event Listener for list box (fruit)
    fruitList.addEventListener("change", function () {
    displaySelection();
    });
    function displaySelection() {
    const color = colorSelect.value;
    const fruit = fruitList.value;
    if (color && fruit) {
    output.textContent = `Selected Color: ${color}, Selected Fruit: ${fruit}`;
    } else if (color) {
    output.textContent = `Selected Color: ${color}`;
    } else if (fruit) {
    output.textContent = `Selected Fruit: ${fruit}`;
    } else {
    output.textContent = "Please select both color and fruit.";
    }
    }
    }