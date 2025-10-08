import React from 'react'
import Button from './Button'

function Header() {
  return (
    <>
    <nav className="navbar container  align-items-start">
        <a className="navbar-brand text-light" href="# ">BookYourTicket</a>

        <div>
            <Button text="Login" class="btn-outline-info"/>
             &nbsp;
            <Button text="Register" class="btn-info"/>
        </div>
    </nav>
    </>
  )
}

export default Header