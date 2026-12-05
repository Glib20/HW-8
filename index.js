const bob = document.getElementById("bob");

fetch("./db.json")
  .then(res => res.json())
  .then(movies => {
    bob.innerHTML = movies
      .map(
        (movie, i) => `
      <div class="bob" onclick="location.href='product.html?id=${i}'">
        <img src="${movie.image}" alt="${movie.title}" width="180">
        <h2>${movie.title}</h2>
        <button type="button">${movie.button}</button>
      </div>
    `
      )
      .join("");
  });