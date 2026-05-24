import Button from './Button'

function Body() {
  return (
    <>  
     
        <div className="container">
            <div className="p-5 text-center bg-light-dark rounded">
                <h1 className="text-light">BookingYourTicket</h1>
                <h1 className="text-light">BookingYourTicket</h1>
                <h1 className="text-light">BookingYourTicket</h1>
                <p className='text-light lead'>BookingYourTicket is a user-friendly platform that allows customers to browse, book, and manage their travel tickets effortlessly. Enjoy a seamless experience with secure payments and instant booking confirmation.</p>
                <Button text="Login" class="btn-outline-info" url="/login"/>
            </div>

        </div>

        
      
    </>
  )
}

export default Body