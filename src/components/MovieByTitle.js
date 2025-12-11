import useFetch from "../useFetch";
const MovieByTitle = ({ title }) => {
    const {data,loading,error} = useFetch(`http://localhost:5000/movies/${title}`)
    console.log(data)
    return (
       
         data ? (
            <div>
            <h2>{data.title}</h2>
            <p>Director: {data.director}</p>
            <p>Country: {data.country}</p>
            <p>Release Year:{data.releaseYear}</p>
            <p>Rating: {data.rating}</p>
            <p>Actors: {data.actors.join(", ")}</p>
            <p>Awards: {data.awards}</p>
            <img src={data.posterUrl} alt="poster image"/>
            </div>
         ) : loading && <p>loading</p>
       
    )
}

export default MovieByTitle;