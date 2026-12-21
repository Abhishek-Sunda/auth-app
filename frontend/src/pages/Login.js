import React from 'react'

function Login()
{
    return (
        <div className='container'>
            <h1>Login</h1>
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
            </form>
        </div>
    )
}

export default Login