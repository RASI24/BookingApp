import {useContext} from 'react'
import Button from './Button'
import {AuthContext} from "../AuthProvider"


import { Link,useNavigate} from 'react-router-dom'


function Header() {

   const {isLoggedin,setLoggedin}=useContext(AuthContext)
   const navigate=useNavigate();

   const handleLogout=()=>{
      localStorage.removeItem("accesstoken")
      localStorage.removeItem("refreshtoken")
      setLoggedin(false)
      navigate("/")
   }


  return (
    <>
    <nav className="navbar container  align-items-start">
        <Link className="navbar-brand text-light" to="/">BookYourTicket</Link>

        <div>
          {isLoggedin ? (
            <>
            <Link className='btn btn-info me-2' to={"/movies"}>Movies</Link>
             <Link className='btn btn-info me-2' to={"/movies"}>Movies</Link>
              <Link className='btn btn-info me-2' to={"/movies"}>Movies</Link>
            <Link className='btn btn-info me-2' to={"/bookings"}>Bookings</Link>
            <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
            </>
          ):(
            <>
             <Button text="Login" class="btn-outline-info" url="/login" />
             &nbsp;
            <Button text="Register" class="btn-info" url="/register"/>
        
            </>
          )}
           </div> 
    </nav>
    </>
  )
}

export default Header