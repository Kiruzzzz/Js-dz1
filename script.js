var userName = prompt('Введите своё имя: ');
console.log(`Вас зовут: ${userName}`);

var userAge = prompt('Введите свой возраст: ');
console.log(`Вам: ${userAge} лет`);

var example1 = prompt('Решите пример 5 + 5 = ?: ');
console.log(`Ваш ответ: ${example1} Правильный "10"`);

var example2 = prompt('Решите пример 10 - 5 = ?: ');
console.log(`Ваш ответ: ${example2} Правильный "5"`);

var example3 = prompt('Решите пример 5 * 5 = ?: ');
console.log(`Ваш ответ: ${example3} Правильный "25"`);

var example4 = prompt('Решите пример 5 / 5 = ?: ');
console.log(`Ваш ответ: ${example4} Правильный "1"`);

alert ('Загляни в консоль теперь');


var X = prompt ('Введите число Х:');
var Y = prompt ('Введите число Y:');
var Z = prompt ('Введите число Z:');

var X1 = parseInt(X);
var Y1 = parseInt(Y);
var Z1 = parseInt(Z);

let res = (X1 + Y1 + Z1 / 3); 

alert('Среднее арифметическая чисел равна: ' + res); 
