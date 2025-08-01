async function searchRecipes() {
  const query = document.getElementById("searchInput").value.trim();
  const recipesGrid = document.getElementById("recipesGrid");
  recipesGrid.innerHTML = "";

  if (query === "") {
    alert("Please enter a search term.");
    return;
  }

  try {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const data = await res.json();

    if (!data.meals) {
      recipesGrid.innerHTML = "<p>No recipes found.</p>";
      return;
    }

    data.meals.forEach(meal => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
        <div class="card-content">
          <h3>${meal.strMeal}</h3>
          <p><strong>Category:</strong> ${meal.strCategory}</p>
          <button onclick="showModal('${meal.idMeal}')">View Recipe</button>
          <button class="fav-btn" onclick='addToFavorites(${JSON.stringify(meal)})'>❤️ Favorite</button>
        </div>
      `;
      recipesGrid.appendChild(card);
    });
  } catch (err) {
    console.error("Error fetching recipes:", err);
    recipesGrid.innerHTML = "<p>Failed to fetch recipes. Try again later.</p>";
  }
}

function addToFavorites(meal) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  if (!favorites.find(item => item.idMeal === meal.idMeal)) {
    favorites.push(meal);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    alert(`${meal.strMeal} added to favorites!`);
  } else {
    alert(`${meal.strMeal} is already in favorites.`);
  }
}

async function showModal(id) {
  const modal = document.getElementById("modal");
  const modalBody = document.getElementById("modalBody");
  modal.style.display = "block";
  modalBody.innerHTML = "Loading...";

  try {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    const data = await res.json();
    const meal = data.meals[0];

    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ing = meal[`strIngredient${i}`];
      const meas = meal[`strMeasure${i}`];
      if (ing && ing.trim()) ingredients.push(`${meas} ${ing}`);
    }

    modalBody.innerHTML = `
      <h2>${meal.strMeal}</h2>
      <img src="${meal.strMealThumb}" style="width:100%; max-height:300px; object-fit:cover;" />
      <p><strong>Category:</strong> ${meal.strCategory}</p>
      <p><strong>Area:</strong> ${meal.strArea}</p>
      <h3>Ingredients</h3>
      <ul>${ingredients.map(i => `<li>${i}</li>`).join("")}</ul>
      <h3>Instructions</h3>
      <p>${meal.strInstructions}</p>
    `;
  } catch (err) {
    modalBody.innerHTML = "Failed to load recipe details.";
  }
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}
