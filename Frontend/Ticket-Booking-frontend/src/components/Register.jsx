import React, { useState } from 'react'
import axios from "axios"

function Register() {

    const [username,setUsername]=useState("")
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    
    const [errors,setErrors]=useState({})
    const [success,setSuccess]=useState(false)
    const [loading,setLoading]=useState(false)

    const handleRegistration=async(e)=>{
        e.preventDefault();
         setLoading(true)

        const userdata={
            username,email,password
        }
        try {
            const response=await axios.post("http://127.0.0.1:8000/api/register/",userdata)
            console.log("response data==>",response.data)
            console.log("rLogin successful")
            setErrors({})
            setSuccess(true)
        } catch (error) {
            setErrors(error.response.data)
            console.log("registration error",error.response.data)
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
                    <h3 className="text-light text-center  mb-4">Create a Account</h3>
                    <form onSubmit={handleRegistration}>
                        <div className="mb-3">
                            <input type="text" className="form-control " placeholder="Enter name here" value={username} onChange={(e)=>setUsername(e.target.value)}/>
                            <div className=" text-danger">{errors.username}</div>
                        </div>
                        <div className="mb-3">
                             <input type="email" className="form-control " placeholder="Enter email here" value={email} onChange={(e)=>setEmail(e.target.value)}/>
                        </div>
                        <div className="mb-3">
                            <input type="password" className="form-control " placeholder="Enter password here" value={password} onChange={(e)=>setPassword(e.target.value)}/>
                             <div className=" text-danger">{errors.password}</div>
                        </div>
                        {success && <div className='alert alert-success'>Registrtion successful</div>}
                        {loading ? (<button type="submit" className="btn btn-info d-block mx-auto " disabled>Pls Wait...</button>)
                        :(<button type="submit" className="btn btn-info d-block mx-auto ">Register</button>)
                        }
                        
                        
                    </form>
                </div>
            </div>
        </div>
    </>
    
  )
}

export default Register