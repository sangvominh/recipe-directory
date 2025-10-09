import { useState, useEffect } from "react";
// styles
import "./Home.css";
// components
import RecipeList from "../../components/RecipeList";
import { projectFirestore } from "../../firebase/config";

export default function Home() {
  const [data, setData] = useState(null);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsPending(true);

    const unsub = projectFirestore.collection("recipes").onSnapshot(
      (snapshot) => {
        if (snapshot.empty) {
          setData(null)
          setError("No recipes to load");
          setIsPending(false);
        } else {
          let results = [];
          snapshot.docs.forEach((result) => {
            results.push({ id: result.id, ...result.data() });
          });
          setData(results);
          setIsPending(false);
        }
      },
      (err) => {
        setError(err.message);
        setIsPending(false);
      }
    );

    return () => unsub()

  }, []);

  return (
    <>
      {error && <div className="error">{error}</div>}
      {isPending && <div className="loading">Loading ...</div>}
      {data && <RecipeList recipes={data} />}
    </>
  );
}
