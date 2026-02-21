// Завдання 4: Кінотеатр (творче та додаткове завдання) ⭐

// Створіть власну функцію обробки списку фільмів, яка може застосовувати різні дії до кожного фільму у колекції.

// Створіть функцію processMovies(movies, action)
// Пройдіться по масиву фільмів циклом for або for...of
// Для кожного фільму викличте action(movie, index) (передайте фільм та його номер)
// Створіть мінімум 3 різні колбек-функції для обробки фільмів
// Протестуйте всі варіанти
const movies = [
  "Один в дома",
  "Декстер",
  "Дуже дивні речі",
  "Бійцовський клуб",
  "Жива сталь",
];

const processMovies = function (movies, action) {
  let index = 0;

  for (const movie of movies) {
    action(movie, index);
    index++;
  }
};
const showMovie = (movie, index) => {
  console.log(index + 1 + ". " + movie);
};
const longOfMovie = (movies) => {
  console.log(movies[4].length + 1);
};
longOfMovie(movies, 4);
const longAndShowMovie = (movie, index) => {
  console.log(index + 1 + ". " + movie + ", довжина: " + (movie.length + 1));
};
longAndShowMovie(movies[2], 2);
