
// import './App.css'
import './assets/css/style.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Body from './components/Body'
import Login from './components/login'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Register from './components/Register'
import AuthProvider from './AuthProvider'
import Movies from './components/Movies'
import BookingsDetails from './components/BookingsDetails'
import BookingSeats from './components/BookingSeats'

function App() {

  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Body />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path='/Movies' element={<Movies />} />
            
            <Route path="/bookings" element={<BookingsDetails />} />

            {/* Booking Seats page */}
            <Route path="/book/:movieId" element={<BookingSeats />} />
            <Route />
          </Routes>
          <Footer />
        </BrowserRouter>
      </AuthProvider>
    </>
  )
}

export default App
