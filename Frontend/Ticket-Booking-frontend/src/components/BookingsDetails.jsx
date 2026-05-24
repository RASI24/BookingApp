import { useEffect, useState } from "react";

function BookingsDetails() {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("accesstoken");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/bookings/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setBookings(data))
      .catch(() => setMessage("Failed to load bookings"));
  }, []);

  const cancelBooking = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;

    const res = await fetch(`http://127.0.0.1:8000/api/bookings/${id}/`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      setBookings(bookings.filter((b) => b.id !== id));
      setMessage("Booking cancelled!");
    } else {
      setMessage("Failed to cancel booking.");
    }
  };

  return (
    <div className="container py-4 text-light">
      <h2>Your Bookings</h2>
      {message && <p>{message}</p>}
      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <div className="row">
          {bookings.map((b) => (
            <div key={b.id} className="col-md-4 mb-3">
              <div className="card bg-dark text-light p-3">
                <h5>{b.movie}</h5>
                <p>Seats Booked: {b.seats_booked}</p>
                <p>Booked On: {new Date(b.created_at).toLocaleString()}</p>
                <button
                  className="btn btn-danger"
                  onClick={() => cancelBooking(b.id)}
                >
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BookingsDetails;
