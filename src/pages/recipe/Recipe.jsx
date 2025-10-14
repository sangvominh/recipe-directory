import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useTheme } from "../../hooks/useTheme";
import { projectFirestore } from "../../firebase/config";
import "./Recipe.css";

export default function Recipe() {
  const { id } = useParams();
  const { mode } = useTheme();
  const Navigate = useNavigate();

  const [recipe, setRecipe] = useState(null);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsPending(true);

    projectFirestore
      .collection("recipes")
      .doc(id)
      .onSnapshot(
        (doc) => {
          if (doc.exists) {
            setRecipe({ id: doc.id, ...doc.data() });
            setIsPending(false);
          } else {
            setError("recipe not found");
            setIsPending(false);
          }
        },
        (err) => {
          setError(err.message);
          setIsPending(false);
        }
      );
  }, [id]);

  useEffect(() => {
    if (error) {
      setTimeout(() => {
        Navigate("/");
      }, 2000);
    }
  }, [error, Navigate]);

  const handleClick = () => {
    projectFirestore.collection("recipes").doc(id).update({
      title: "title differently",
    });
  };

  return (
    <div className={`recipe ${mode}`}>
      {error && <div>{error}</div>}
      {isPending && <div>Loading ...</div>}
      {recipe && (
        <>
          <h2 className="page-title">{recipe.title}</h2>
          <p>Takes {recipe.cookingTime} to cook.</p>
          <ul>
            {recipe.ingredients.map((ing) => (
              <li key={ing}>{ing}</li>
            ))}
          </ul>
          <p className="method">{recipe.method}</p>
          <button onClick={handleClick}>Update title</button>
        </>
      )}
    </div>
  );
}
