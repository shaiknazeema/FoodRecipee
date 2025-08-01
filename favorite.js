function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites")) || [];
}

function removeFromFavorites(id) {
  let favs = getFavorites();
  favs = favs.filter(item => item.idMeal !== id);
  localStorage.setItem("favorites", JSON.stringify(favs));
  displayFavorites();
}

function displayFavorites() {
  const grid = document.getElementById("favoritesGrid");
  const favs = getFavorites();

  if (favs.length === 0) {
    grid.innerHTML = "<p>No favorite recipes yet.</p>";
    return;
  }

  grid.innerHTML = "";
  favs.forEach(meal => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
      <div class="card-content">
        <h3>${meal.strMeal}</h3>
        <p><strong>Category:</strong> ${meal.strCategory}</p>
        <button onclick="removeFromFavorites('${meal.idMeal}')">❌ Remove</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

displayFavorites();
