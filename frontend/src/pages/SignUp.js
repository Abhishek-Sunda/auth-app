import React from 'react'
import { Link } from 'react-router-dom'
import {ToastContainer} from 'react-toastify'

function Signup()
{
    return (
        <div className='container'>
            <h1>SignUp</h1>
            <form>
                <div>
                    <label htmlFor='name'>Name</label>
                    <input type="text" name='name'  placeholder='Enter Your Name' autoFocus/>
                </div>
                <div>
                    <label htmlFor='email'>Email</label>
                    <input type="email" name='email'  placeholder='Enter Your Email' autoFocus />
                </div>
                <div>
                    <label htmlFor='password'>Password</label>
                    <input type="password" name='password'  placeholder='Enter Your Password' autoFocus />
                </div>
                <button>SignUp</button>
                <span>
                    Already have an Account ?
                    <Link to="/login">Login</Link>
                </span>
            </form>
            <ToastContainer />
        </div>
    )
}

export default Signup