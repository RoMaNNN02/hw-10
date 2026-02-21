//1(з Файлу) Створіть функцію processArray(array, callback), яка приймає масив та функцію-колбек.
// Викличте processArray з різними масивами та функціями-колбеками, щоб виконати наступні операції:
// Порахувати суму всіх елементів масиву.
// Знайти мінімальний елемент масиву.
// Знайти максимальний елемент масиву.
// Перепишіть колбек-функції на стрілки
const processArray = (array, callback) => {
  return callback(array);
};
const getSum = function (arr) {
  return arr.reduce((acc, curr) => acc + curr);
};
const getMin = function (arr) {
  return Math.min(...arr);
};
const getMax = function (arr) {
  return Math.max(...arr);
};

const nums = [2, 1, 55, 3, 4, 9];

console.log(processArray(nums, getSum));
console.log(processArray(nums, getMin));
console.log(processArray(nums, getMax));
