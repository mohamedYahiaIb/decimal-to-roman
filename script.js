const numberInput = document.getElementById("number");
const convert = document.getElementById("convert-btn");
const result = document.getElementById("output");


const romans = [
    {number: 1000, value: "M"},
    {number: 900, value: "CM"},
    {number: 500, value: "D"},
    {number: 400, value: "CD"},
    {number: 100, value: "C"},
    {number: 90, value: "XC"},
    {number: 50, value: "L"},
    {number: 40, value: "XL"},
    {number: 10, value: "X"},
    {number: 9, value: "IX"},
    {number: 5, value: "V"},
    {number: 4, value: "IV"},
    {number: 1, value: "I"}
]

const calculate = () => {

    const num = parseInt(numberInput.value);
    
    if(num === "" || isNaN(num)) {
        result.textContent = "Please enter a number...";
        result.style.color = "red";
        return;
    } else if (num <= 0 || num > 3999) {
        result.textContent = "Please enter a number from 1 to 3999...";
        result.style.color = "red";
        return;
    }

    let N = num;
    let roman = "";

    for (const {number, value} of romans) {
        while (N >= number) {
            roman += value;
            N -= number;
        }
    }

    result.textContent = roman;
    result.style.color = "blue";

}

convert.addEventListener("click", calculate);
numberInput.addEventListener("keydown", (e) => {
    if(e.key === "Enter") {
        calculate();
        e.preventDefault();
    }
});
