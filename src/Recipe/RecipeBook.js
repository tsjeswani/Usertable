import React, { useState } from "react";

function RecipeBook() {
  const [recipes, setRecipes] = useState([]);
  const [recipeName, setRecipeName] = useState("");
  const [recipeDetails, setRecipeDetails] = useState("");

  const addRecipe = (e) => {
    e.preventDefault();

    if (recipeName.trim() === "" || recipeDetails.trim() === "") {
      alert("Please fill all fields");
      return;
    }

    const newRecipe = {
      id: Date.now(),
      name: recipeName,
      details: recipeDetails
    };

    setRecipes([...recipes, newRecipe]);
    setRecipeName("");
    setRecipeDetails("");
  };

  const deleteRecipe = (id) => {
    const updatedRecipes = recipes.filter((recipe) => recipe.id !== id);
    setRecipes(updatedRecipes);
  };

  return (
    <div style={{ width: "400px", margin: "auto", padding: "20px" }}>
      <h2> Recipe Book</h2>

      <form onSubmit={addRecipe}>

        <input
          type="text"
          placeholder="Recipe Name"
          value={recipeName}
          onChange={(e) => setRecipeName(e.target.value)}
        />

        <textarea
          placeholder="Recipe Details"
          value={recipeDetails}
          onChange={(e) => setRecipeDetails(e.target.value)}
        />

        <button type="submit">Add Recipe</button>
      </form>

      <h3>🍲 All Recipes</h3>

      {recipes.length === 0 ? (
        <p>No recipes added yet.</p>
      ) : (
        recipes.map((recipe) => (
          <div
            key={recipe.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px"
            }}
          >
            <h4>{recipe.name}</h4>
            <p>{recipe.details}</p>

            <button onClick={() => deleteRecipe(recipe.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default RecipeBook;
