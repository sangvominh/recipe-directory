import { useState, useRef, useEffect } from "react";
import { useHistory } from "react-router-dom"
// styles
import "./Create.css";
import { useFetch } from "../../hooks/useFetch";

export default function Create() {
  const [title, setTitle] = useState("");
  const [NewIngredient, setNewIngredient] = useState("");
  const [ingredients, setIngredients] = useState([]);
  const [method, setMethod] = useState("");
  const [cookingTime, setCookingTime] = useState("");
  const ingredientInput = useRef(null);
  const { postData, data } = useFetch("http://localhost:3000/recipes", "POST");
  const history = useHistory()

  const handleSubmit = (e) => {
    e.preventDefault();
    postData({ title, ingredients, method, cookingTime: cookingTime + " minutes" });
    resetForm();
  };

  useEffect(() => {
    if(data) {
      history.push("/")
    }
  }, [data, history])

  const handleAddIngredient = (e) => {
    e.preventDefault();
    console.log(NewIngredient);
    const ing = NewIngredient.trim();
    if (ingredients && !ingredients.includes(ing)) {
      setIngredients((prev) => [...prev, NewIngredient]);
    }
    setNewIngredient("");
    // focus on input box when enter
    ingredientInput.current.focus();
  };

  const resetForm = () => {
    setTitle("");
    setIngredients([]);
    setMethod("");
    setCookingTime("");
  };

  return (
    <div className="create">
      <h2 className="page-title">Add a New Recipe</h2>
      <form onSubmit={handleSubmit}>
        {/* title */}
        <label htmlFor="title">
          <span>Title</span>
          <input
            type="text"
            name="text"
            id="title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
            required
          />
        </label>
        {/* ingredients */}
        <label htmlFor="">
          <span>ingredients</span>
          <div className="ingredients">
            <input
              type="text"
              value={NewIngredient}
              onChange={(e) => {
                setNewIngredient(e.target.value);
              }}
              ref={ingredientInput}
            />
            <button onClick={handleAddIngredient}>Add</button>
          </div>
          <p>
            Current ingredients:{" "}
            {ingredients.map((item) => (
              <em key={item}>{item}, </em>
            ))}{" "}
          </p>
        </label>
        {/* method */}
        <label htmlFor="method">
          <span>method</span>
          <input
            type="text"
            name="text"
            id="method"
            value={method}
            onChange={(e) => {
              setMethod(e.target.value);
            }}
            required
          />
        </label>
        {/* cooking time */}
        <label htmlFor="">
          <span>cookingTime</span>
          <input
            type="number"
            name="text"
            id="cookingTime"
            value={cookingTime}
            onChange={(e) => {
              setCookingTime(e.target.value);
            }}
            required
          />
        </label>
        <button>Create</button>
      </form>
    </div>
  );
}
