import {useFetch} from "../../hooks/useFetch"
// styles
import './Home.css'
// components
import RecipeList from "../../components/RecipeList"

export default function Home() {
  const {data: recipes, isPending, error} = useFetch("http://localhost:3000/recipes")
  return (
    <>
      {error && <div className="error">{error}</div>}
      {isPending && <div className="loading">Loading ...</div>}
      {recipes && <RecipeList recipes={recipes} />}
    </>
  )
}
