// Get DOM elements
const recipeForm = document.getElementById('recipeForm');
const recipeList = document.getElementById('recipeList');

// Load recipes from localStorage
let recipes = JSON.parse(localStorage.getItem('recipes')) || [];

// Function to display recipes
function displayRecipes() {
    recipeList.innerHTML = '';
    recipes.forEach((recipe, index) => {
        const recipeCard = document.createElement('div');
        recipeCard.className = 'recipe-card';
        recipeCard.innerHTML = `
            ${recipe.imageURL ? `<img src="${recipe.imageURL}" alt="${recipe.title}">` : ''}
            <h3>${recipe.title}</h3>
            <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
            <p><strong>Instructions:</strong> ${recipe.instructions}</p>
            <button onclick="deleteRecipe(${index})">Delete</button>
        `;
        recipeList.appendChild(recipeCard);
    });
}

// Function to add a recipe
recipeForm.addEventListener('submit', function(e){
    e.preventDefault();
    const newRecipe = {
        title: document.getElementById('title').value,
        ingredients: document.getElementById('ingredients').value,
        instructions: document.getElementById('instructions').value,
        imageURL: document.getElementById('imageURL').value
    };
    recipes.push(newRecipe);
    localStorage.setItem('recipes', JSON.stringify(recipes));
    recipeForm.reset();
    displayRecipes();
});

// Function to delete a recipe
function deleteRecipe(index){
    recipes.splice(index, 1);
    localStorage.setItem('recipes', JSON.stringify(recipes));
    displayRecipes();
}

// Initial display
displayRecipes();
