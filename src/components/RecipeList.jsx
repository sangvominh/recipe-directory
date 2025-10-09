import { Link } from "react-router-dom";
import { useTheme } from "../hooks/useTheme";
import { projectFirestore } from "../firebase/config";

import "./RecipeList.css";
import trash from "../assets/trash.svg";

export default function RecipeList({ recipes }) {
  const { mode } = useTheme();

  if (recipes.length === 0) {
    return <div>No recipe to load ...</div>;
  }

  const handleDelete = (id) => {
    projectFirestore.collection("recipes").doc(id).delete()
  };

  return (
    <div className="recipe-list">
      {recipes.map((recipe) => (
        <div key={recipe.id} className={`card ${mode}`}>
          <h3>{recipe.title}</h3>
          <p>{recipe.cookingTime} to make.</p>
          <div>{recipe.method.substring(0, 100)}...</div>
          <Link to={`/recipe/${recipe.id}`}>Cook This</Link>
          <img src={trash} alt="" className="delete" onClick={() => handleDelete(recipe.id)} />
        </div>
      ))}
    </div>
  );
}
