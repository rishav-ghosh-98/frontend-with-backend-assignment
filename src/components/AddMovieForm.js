import { useState } from "react";

const AddMovieForm = () => {
  const [formData, setFormData] = useState({
    title: "",
    releaseYear: "",
    genre: "",
    director: "",
    actors: "",
    language: "",
    country: "",
    rating: "",
    plot: "",
    awards: "",
    posterUrl: "",
    trailerUrl: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevState) => ({
      ...prevState,
      [name]:
        name === "releaseYear" || name === "rating"
          ? value === ""
            ? ""
            : parseInt(value, 10)
          : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/movies", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
       console.log(response)
       if(!response.ok){
        // eslint-disable-next-line no-throw-literal
        throw "Failed to add movie"
       }
       const data = await response.json();
       console.log("Added movie", data)
    } catch (error) {
      console.log(error);
    }
    setFormData({
      title: "",
      releaseYear: "",
      genre: "",
      director: "",
      actors: "",
      language: "",
      country: "",
      rating: "",
      plot: "",
      awards: "",
      posterUrl: "",
      trailerUrl: "",
    });
  };

  return (
    <div className="add-movie-container">
      <h2>Add New Movie</h2>
      <form className="movie-form" onSubmit={handleSubmit}>
        <div className="form-control">
          <label htmlFor="title">Title:</label>
          <input
            id="title"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
          />
        </div>

        <div className="form-control">
          <label htmlFor="releaseYear">Release Year:</label>
          <input
            id="releaseYear"
            type="number"
            name="releaseYear"
            value={formData.releaseYear}
            onChange={handleChange}
          />
        </div>

        <div className="form-control">
          <label htmlFor="genre">Genre:</label>
          <input
            id="genre"
            type="text"
            name="genre"
            value={formData.genre}
            onChange={handleChange}
          />
        </div>

        <div className="form-control">
          <label htmlFor="director">Director:</label>
          <input
            id="director"
            type="text"
            name="director"
            value={formData.director}
            onChange={handleChange}
          />
        </div>

        <div className="form-control">
          <label htmlFor="actors">Actors:</label>
          <input
            id="actors"
            type="text"
            name="actors"
            value={formData.actors}
            onChange={handleChange}
          />
        </div>

        <div className="form-control">
          <label htmlFor="language">Language:</label>
          <input
            id="language"
            type="text"
            name="language"
            value={formData.language}
            onChange={handleChange}
          />
        </div>

        <div className="form-control">
          <label htmlFor="country">Country:</label>
          <input
            id="country"
            type="text"
            name="country"
            value={formData.country}
            onChange={handleChange}
          />
        </div>

        <div className="form-control">
          <label htmlFor="rating">Rating:</label>
          <input
            id="rating"
            type="number"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
          />
        </div>

        <div className="form-control">
          <label htmlFor="plot">Plot:</label>
          <input
            id="plot"
            type="text"
            name="plot"
            value={formData.plot}
            onChange={handleChange}
          />
        </div>

        <div className="form-control">
          <label htmlFor="awards">Awards:</label>
          <input
            id="awards"
            type="text"
            name="awards"
            value={formData.awards}
            onChange={handleChange}
          />
        </div>

        <div className="form-control">
          <label htmlFor="posterUrl">Poster URL:</label>
          <input
            id="posterUrl"
            type="text"
            name="posterUrl"
            value={formData.posterUrl}
            onChange={handleChange}
          />
        </div>

        <div className="form-control">
          <label htmlFor="trailerUrl">Trailer URL:</label>
          <input
            id="trailerUrl"
            type="text"
            name="trailerUrl"
            value={formData.trailerUrl}
            onChange={handleChange}
          />
        </div>

        <button className="submit-btn" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
};

export default AddMovieForm;
