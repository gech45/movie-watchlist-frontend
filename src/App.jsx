import { useState, useEffect } from 'react'
import './App.css'


function App() {

const [searchTitle, setSearchTitle] = useState('');
const [movies, setMovies] = useState([]);

useEffect(() => {
    fetch("http://localhost:5000/movies")
    .then(response => response.json())
    .then(data => {
            setMovies(data);
        });
}, []);

 const handleAddMovie = async (e) => {
    const newTitle = prompt("Enter the new movie title:");
    const newYear = prompt("Enter the new published year:");

    if (newTitle === null || newYear === null) {
        return;
    }

    const response = await fetch("http://localhost:5000/movies", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
      title: newTitle,
      year_of_publish: newYear,
    }),
    });

    const data = await response.json();

    if (response.ok) {
      setMovies((prevMovies) => [...prevMovies, data]);
    } else {
      alert(data.error || "Failed to add movie");
    }
  };

  const handleSearch = async () => {
  if (!searchTitle.trim()) {
    return;
  }

  const response = await fetch(
    `http://localhost:5000/movies/search?title=${encodeURIComponent(searchTitle)}`
  );

  const data = await response.json();

  setMovies(data);
};

const handleWatchedChange = async (id, Watched) => {
    const newWatched = Watched === 1 ? 0 : 1;

    const response=await fetch(`http://localhost:5000/movies/${id}/watched`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            watched: newWatched
        })
    });
    const data= await response.json();
    console.log(data);

    setMovies(prevMovies =>
    prevMovies.map(movie =>
        movie.id === id
            ? { ...movie, watched: newWatched }
            : movie
    )
);
};

const handleEditMovie = async (id) => {
    const newTitle = prompt("Enter the new movie title:");
    const newYear = prompt("Enter the new published year:");

    if (newTitle === null || newYear === null) {
        return;
    }

    const response = await fetch(`http://localhost:5000/movies/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            title: newTitle,
            year_of_publish: newYear
        })
    });
     const data = await response.json();
    if (response.ok) {
        setMovies(movies.map(movie =>
            movie.id === id
                ? {
                    ...movie,
                    title: newTitle,
                    year_of_publish: newYear
                }
                : movie
        ));
    }else {
        alert(data.error || "Failed to update movie");
    }
};

const handleDelete = async (id) => {
    const response = await fetch(`http://localhost:5000/movies/${id}`, {
        method: 'DELETE'
    });

    if (response.ok) {
        setMovies((currentMovies) =>
            currentMovies.filter((movie) => movie.id !== id)
        );
    }
};

  return (
    <>
    <div className="App">
      <h1>Movie Watchlist App</h1>
    </div>

    <div className="movie-controls">
          <button className='movie-add' onClick={handleAddMovie}>Add New Movie</button>

        <div className="movie-search" >
      <input 
        
        type="text" 
        placeholder="Enter a movie title..." 
        value={searchTitle}
        onChange={(e) => setSearchTitle(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
      </div>
    </div>

    <div className="movie-list-container"> 
      <table className="movie-list">
  <thead>
    <tr>
      <th>Movie Title</th>
      <th>Year</th>
      <th>Watched</th>
      <th>Edit</th>
      <th>Delete</th>
    </tr>
  </thead>

  <tbody>
    {movies.map(movie => (
      <tr key={movie.id}>
        <td>{movie.title}</td>

        <td>{movie.year_of_publish}</td>

        <td>
          <input
            type="checkbox"
            checked={movie.watched === 1}
            onChange={() =>
              handleWatchedChange(movie.id, movie.watched)
            }
          />
        </td>

        <td>
          <button onClick={() => handleEditMovie(movie.id)}>
            Edit Movie
          </button>
        </td>

        <td>
          <button onClick={() => handleDelete(movie.id)}>
            Delete
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>
    </div>
    </>
  )
  
}

export default App
