const bob2 = document.getElementById("bob2");
const id = new URLSearchParams(location.search).get("id");

fetch("./db.json")
  .then(res => res.json())
  .then(movies => {
    const movie = movies[id] || movies[0];

    bob2.innerHTML = `
      <img src="${movie.image}" alt="${movie.title}" width="200">
      <h1>${movie.title}</h1>
      <p>${movie.originalTitle || ""}</p>
      <p>Жанр: ${movie.genre || ""}</p>
      <p>Час: ${movie.duration || ""}</p>
      <p>Мова показу: ${movie.language || ""}</p>
      <p>Прем'єра: ${movie.premiere || ""}</p>
      <p>Рік: ${movie.year || ""}</p>
      <p>Країна: ${movie.country || ""}</p>
      <p>У ролях: ${movie.cast || ""}</p>
      <p>Режисер: ${movie.director || ""}</p>
      <p>Сценарій: ${movie.scenario || ""}</p>
      <p>${movie.description || ""}</p>
    `;
  });