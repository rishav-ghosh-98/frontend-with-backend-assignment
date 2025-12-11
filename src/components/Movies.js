import { useState } from "react";
import useFetch from "../useFetch";

const Movies = () => {
  const [successMsg, setSuccessMsg] = useState("");
  const { data, loading, error } = useFetch("http://localhost:5000/movies");

  const handleDelete = async (movieId) => {
    try {
      const response = await fetch(`http://localhost:5000/movies/${movieId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete the movie");
      }
      setSuccessMsg("Movie deleted successfully");
      window.location.reload()
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <ul>
        {data?.map((movie) => (
          <li key={movie._id}>
            {movie.title}{" "}
            <button
              type="button"
              onClick={() => handleDelete(movie._id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      <p>{successMsg}</p>
    </div>
  );
};

export default Movies;
