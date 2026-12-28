import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {ToastContainer} from 'react-toastify'
import { handleError } from '../utils';

function Signup()
{
            const [signupInfo, setSignupInfo] = useState({
                name : '',
                email : '',
                password : '',
            });
            const HandleChange = (e) =>{
                const {name, value} = e.target;
                console.log(name, value);
                const copySignupInfo   =  { ...signupInfo };
                copySignupInfo[name] = value;
                setSignupInfo(copySignupInfo)

            }
  
            console.log('LogInInfo ->' ,signupInfo);

            const handleSignup = async (e)=>{
                e.preventDefault(); 
                const {name, email, password} = signupInfo;
                if(!name || !email || !password){
                    return handleError('All Field are Required')
                }
                try{
                    const url = "http://localhost:8080/auth/signup";
                    const response = await fetch(url, {
                       method : "POST",
                       headers : {
                        'Content-Type' : 'application/json'
                       },
                       body:JSON.stringify(signupInfo),

                    });

                    const result = await response.json();
                    










                    

                }catch(error)
                {
                    handleError(error);
                }
             }
    return (
        <div className='container'>
            <h1>SignUp</h1>
            <form onSubmit={handleSignup}>
                <div>
                    <label htmlFor='name'>Name</label>
                    <input onChange={HandleChange} type="text" name='name'  placeholder='Enter Your Name' autoFocus/>
                </div>
                <div>
                    <label htmlFor='email'>Email</label>
                    <input onChange={HandleChange} type="email" name='email'  placeholder='Enter Your Email' autoFocus />
                </div>
                <div>
                    <label htmlFor='password'>Password</label>
                    <input onChange={HandleChange} type="password" name='password'  placeholder='Enter Your Password' autoFocus />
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