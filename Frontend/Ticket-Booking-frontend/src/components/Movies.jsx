import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Button from "./Button";
import "../components/css/movie.css";

function Movies() {
    const [movies, setMovies] = useState([]);
    const navigate = useNavigate();
    const location = useLocation(); // Detect route changes

    // Function to fetch movies from backend
    const fetchMovies = () => {
        fetch("http://127.0.0.1:8000/api/movies/")
            .then((res) => res.json())
            .then((data) => setMovies(data))
            .catch((err) => console.log("Error fetching movies:", err));
    };

    // Fetch movies on mount and every time the route changes
    useEffect(() => {
        fetchMovies();
    }, [location]); // re-run fetch whenever the route changes

    return (
        <div className="container py-5">
            <h2 className="text-center mb-4 text-light">🎬 Available Movies</h2>

            <div className="row">
                {movies.length > 0 ? (
                    movies.map((movie) => (
                        <div key={movie.movie_id} className="col-md-4 mb-4">
                            <div className="card bg-dark text-light shadow-sm border-0 h-100">
                                <div className="card-body d-flex flex-column">
                                    <img
                                        src={
                                            movie.poster ||
                                            "https://via.placeholder.com/300x450?text=No+Image"
                                        }
                                        alt={movie.title}
                                        className="card-img-top"
                                        style={{ height: "300px", objectFit: "cover" }}
                                    />

                                    <h5 className="card-title">{movie.title}</h5>
                                    <p>
                                        <strong>Genre:</strong> {movie.genre}
                                    </p>
                                    <p>
                                        <strong>Show Time:</strong>{" "}
                                        {new Date(movie.show_time).toLocaleString()}
                                    </p>
                                    <p>
                                        <strong>Available Seats:</strong>{" "}
                                        {movie.seat_rows * movie.seat_cols -
                                            (movie.booked_seats || 0)}
                                    </p>

                                    <button
                                        className="btn btn-info mt-auto"
                                        onClick={() => navigate(`/book/${movie.movie_id}`)}
                                    >
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-light">No movies found</p>
                )}
            </div>
        </div>
    );
}

export default Movies;
