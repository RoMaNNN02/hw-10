// Завдання 3: Генератор повідомлень 💬

// Створіть функцію, яка повторює певну дію задану кількість разів, використовуючи колбек-функцію для генерації повідомлень.

// Створіть функцію repeatMessage(times, messageCreator)
// Створіть цикл for від i = 0 до i < times
// На кожній ітерації викликайте messageCreator(i)
// Протестуйте з різними колбеками
const repeatMessage = function (times, messageCreator) {
  for (let i = 0; i < times; i++) {
    messageCreator(i);
  }
};
repeatMessage(3, (i) => {
  console.log("квадрат з", (i = i * i));
});
