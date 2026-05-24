import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "../components/css/BookingSeats.css";

function BookingSeats() {
    const { movieId } = useParams();

    const [movie, setMovie] = useState(null);
    const [seats, setSeats] = useState([]);
    const [selectedCount, setSelectedCount] = useState(0);
    const [loading, setLoading] = useState(true);

    // Fetch movie details (with booked seats)
    const fetchMovie = async () => {
        try {
            const res = await fetch(`http://127.0.0.1:8000/api/movies/${movieId}/`);
            const data = await res.json();
            setMovie(data);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching movie:", err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMovie();
    }, [movieId]);

    // Build seat layout dynamically
    useEffect(() => {
        if (!movie) return;

        const initialSeats = Array.from({ length: movie.seat_rows }, (_, r) =>
            Array.from({ length: movie.seat_cols }, (_, c) =>
                movie.booked_seats?.some(([br, bc]) => br === r && bc === c)
                    ? "booked"
                    : "available"
            )
        );

        setSeats(initialSeats);
        setSelectedCount(0);
    }, [movie]);

    const toggleSeat = (r, c) => {
        if (seats[r][c] === "booked") return;

        const updated = seats.map((row, i) =>
            row.map((seat, j) =>
                i === r && j === c
                    ? seat === "selected"
                        ? "available"
                        : "selected"
                    : seat
            )
        );

        setSeats(updated);
        setSelectedCount(updated.flat().filter((s) => s === "selected").length);
    };

    const handleBooking = async () => {
        if (selectedCount === 0) return alert("Select at least one seat");

        const token = localStorage.getItem("accesstoken");

        try {
            const response = await fetch("http://127.0.0.1:8000/api/bookings/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    movie: movie.movie_id,
                    seats_booked: selectedCount,
                }),
            });

            if (response.ok) {
                alert("🎟️ Booking successful!");

                // ✅ Re-fetch the movie data from backend (updated booked seats)
                await fetchMovie();
            } else {
                const data = await response.json();
                alert(`Booking failed: ${data.detail || "Try again later"}`);
            }
        } catch (err) {
            console.error(err);
            alert("Server error");
        }
    };

    if (loading) return <p>Loading movie...</p>;
    if (!movie) return <p>Movie not found.</p>;

    return (
        <div className="container py-4">
            <h2 className="mb-3">🎬 Booking for: {movie.title}</h2>
            <div className="d-flex flex-column flex-md-row">
                {/* Poster */}
                <div className="me-md-4 mb-4 mb-md-0">
                    <img src={movie.poster} alt={movie.title} className="poster" />
                </div>

                {/* Seats */}
                <div>
                    <p>Selected Seats: {selectedCount}</p>
                    <div className="seat-map">
                        {seats.map((row, r) => (
                            <div key={r} className="seat-row">
                                <span className="row-label">{String.fromCharCode(65 + r)}</span>
                                {row.map((seat, c) => (
                                    <div
                                        key={c}
                                        className={`seat ${seat}`}
                                        onClick={() => toggleSeat(r, c)}
                                    >
                                        {c + 1}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>

                    <button className="btn btn-success mt-3" onClick={handleBooking}>
                        Book Selected Seats
                    </button>
                </div>
            </div>
        </div>
    );
}

export default BookingSeats;
