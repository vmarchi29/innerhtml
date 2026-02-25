let input = document.getElementById("inputtext");
let btn = document.getElementById("btn");
let cleardivp = document.getElementById("cleardivp");

btn.addEventListener("click", () => {
    cleardivp.innerHTML = input.value;
});



 