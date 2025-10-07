import { useFetch } from "../../hooks/useFetch";
import { useLocation } from "react-router-dom";
import RecipeList from "../../components/RecipeList";
import "./Search.css";

export default function Search() {
  const queryString = useLocation().search;
  const queryParams = new URLSearchParams(queryString);
  const query = queryParams.get("q");

  const url = "http://localhost:3000/recipes?q=" + query;
  const { data: recipe, isPending, error } = useFetch(url);
  console.log(recipe);

  return (
    <div>
      <h2 className="page-title">Recipes include {query}</h2>
      {isPending && <div>Loading ...</div>}
      {error && <div>{error}</div>}
      {recipe && <RecipeList recipes={recipe} />}
    </div>
  );
}
