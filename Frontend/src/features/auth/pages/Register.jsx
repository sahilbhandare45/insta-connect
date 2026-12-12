import { useState } from 'react'
import React from 'react'
import '../style/form.scss'
import {Link, useNavigate} from 'react-router'
import { useAuth } from '../hooks/useAuth'

const Register = () => {

    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const {user,loading, handleRegister} = useAuth()
    
    const navigate = useNavigate()

   const handleSubmit = async (e) =>{
        e.preventDefault()

        await handleRegister(username,email,password)

        console.log("User Registered");

        navigate('/login')
   }

   if(loading){
    return(
        <main>
            <h1>Loading...</h1>
        </main>
    )
   }



  return (
    <main>
        <div className="form-container">
            <h1>Register</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" 
                className='username' 
                id='username' 
                placeholder='Enter Username'
                onInput={(e)=>{setUsername(e.target.value)}} 
                />

                <input type='email' 
                className='email'
                 id='email'
                 placeholder='Enter Email' 
                  onInput={(e)=>{setEmail(e.target.value)}} 
                 />

                <input type="text" 
                className='password' 
                id='password' 
                placeholder='Enter Password' 
                 onInput={(e)=>{setPassword(e.target.value)}} 
                />

                <button className='button primary-button'>Register</button>
            </form>
            <p>Already have an account? <Link to='/login'>Login</Link></p>
        </div>
    </main>
  )
}

export default Register