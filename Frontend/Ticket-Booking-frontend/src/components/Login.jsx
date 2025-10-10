import React, { useState } from 'react'
import axios from "axios"
import {useNavigate} from "react-router-dom"
import { useContext } from 'react'
import {AuthContext} from "../AuthProvider"


function Login() {

    const [username,setUsername]=useState("")
    const [password,setPassword]=useState("")
    const [errors,setErrors]=useState("")
    // const [success,setSuccess]=useState(false)
    const [loading,setLoading]=useState(false)
    const navigate=useNavigate()
    const {isLoggedin,setLoggedin}=useContext(AuthContext)


    const handlelogin=async(e)=>{
        e.preventDefault();
         setLoading(true)

        const userdata={
            username,password
        }
        try {
            const response=await axios.post("http://127.0.0.1:8000/api/token/",userdata)
            localStorage.setItem("accesstoken",response.data.access)
            localStorage.setItem("refreshtoken",response.data.refresh)
            setLoggedin(true)
            navigate('/')
            
        } catch (error) {
          
            
            setErrors("Invalid Credentials")
            
        }
        finally{
           setLoading(false)
        }
        
    }
  return (
    <>
        <div className="container">
            <div className="row justify-content-center ">
                <div className="col-md-6 bg-light-dark p-5 rounded">
                    <h3 className="text-light text-center  mb-4">Welcome To Login Page</h3>
                    <form onSubmit={handlelogin}>
                        <div className="mb-3">
                            <input type="text" className="form-control " placeholder="Enter name here" value={username} onChange={(e)=>setUsername(e.target.value)}/>
                         </div>
                       
                        <div className="mb-3">
                            <input type="password" className="form-control " placeholder="Enter password here" value={password} onChange={(e)=>setPassword(e.target.value)}/>
                        </div>
                        {errors && <div className="text-danger">{errors}</div>}
                        {loading ? (<button type="submit" className="btn btn-info d-block mx-auto " disabled>Pls Wait Login....</button>)
                        :(<button type="submit" className="btn btn-info d-block mx-auto ">Login</button>)
                        }
                        
                        
                    </form>
                </div>
            </div>
        </div>
    </>
    
  )
}

export default Login