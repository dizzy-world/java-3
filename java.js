let numB = +prompt("Введите число");
if (numB === 1) {
    alert("1 banana");
} else if (numA > 1) {
    alert(numB + " bananas");
}










let numW = +prompt("Введите сколько раз будет работать цикл");
let sum = 0;
let i = 2;
while (i < numW) {
    sum = sum + i;
    i = i + 2;
}
console.log("Сумма четных чисел " + sum);








let num1 = +prompt("Введите число");
let num2 = +prompt("Введите степень");
let result = 1;
i = 0;
while (i < num2) {
    result = result * num1;
    i = i + 1;
}
alert(result);
console.log(result);

