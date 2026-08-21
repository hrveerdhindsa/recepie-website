// ==========================
// LET'S COOK BUTTON
// ==========================
const letsCookBtn = document.getElementById("letsCook");

if (letsCookBtn) {
    letsCookBtn.addEventListener("click", () => {
        window.location.href = "home.html";
    });
}


// ==========================
// CART
// ==========================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
    const cartCount = document.getElementById("cartCount");
    if (cartCount) {
        cartCount.innerText = cart.length;
    }
}

updateCartCount();


// ==========================
// SAMPLE RECIPES
// ==========================
const recipes = {
    "Paneer Butter Masala": {
        ingredients: [
            "250g Paneer",
            "2 Tomatoes",
            "1 Onion",
            "Butter",
            "Cream",
            "Spices"
        ],
        steps: [
            "Heat butter in a pan.",
            "Cook onions until golden.",
            "Add tomatoes and spices.",
            "Blend into smooth gravy.",
            "Add paneer cubes.",
            "Cook for 5 minutes.",
            "Serve hot."
        ]
    },

    "Chicken Biryani": {
        ingredients: [
            "Chicken",
            "Rice",
            "Onion",
            "Curd",
            "Biryani Masala"
        ],
        steps: [
            "Marinate chicken.",
            "Cook rice separately.",
            "Prepare masala.",
            "Layer rice and chicken.",
            "Cook on dum for 20 minutes."
        ]
    },

    "Veg Pizza": {
        ingredients: [
            "Pizza Base",
            "Cheese",
            "Capsicum",
            "Onion",
            "Corn"
        ],
        steps: [
            "Spread pizza sauce.",
            "Add vegetables.",
            "Cover with cheese.",
            "Bake for 15 minutes."
        ]
    }
};


// ==========================
// RIGHT SIDE RECIPE PANEL
// ==========================
const recipePanel = document.getElementById("recipePanel");
const recipeTitle = document.getElementById("recipeTitle");
const ingredientList = document.getElementById("ingredientList");
const stepList = document.getElementById("stepList");
const closeRecipe = document.getElementById("closeRecipe");


// Open Recipe
document.querySelectorAll(".view-recipe").forEach(button => {

    button.addEventListener("click", function () {

        const recipeName = this.dataset.recipe;

        const recipe = recipes[recipeName];

        if (!recipe) {
            alert("Recipe not found");
            return;
        }

        recipeTitle.innerText = recipeName;

        ingredientList.innerHTML = "";
        stepList.innerHTML = "";

        recipe.ingredients.forEach(item => {

            const li = document.createElement("li");

            li.innerText = item;

            ingredientList.appendChild(li);

        });

        recipe.steps.forEach(step => {

            const li = document.createElement("li");

            li.innerText = step;

            stepList.appendChild(li);

        });

        recipePanel.classList.add("show");

    });

});


// Close Panel
if (closeRecipe) {

    closeRecipe.addEventListener("click", () => {

        recipePanel.classList.remove("show");

    });

}



// ==========================
// ADD TO CART
// ==========================
document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", function () {

        const card = this.closest(".card");

        const name = card.querySelector("h3").innerText;

        cart.push(name);

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

        alert(name + " added to cart!");

    });

});