import React from 'react'
import { Link } from 'react-router-dom'

 function Login() {
  return (
    <div className='log-container'>

        <h1>Login Page</h1>

        <label>Username: </label>
        <input type="text" placholder='Enter a username...' />
        <br/><br/>

        <label>Password: </label>
        <input type="text" placholder='Enter a Password...' />
        <br/><br/>

        <Link to='/Home'>
            <button>Submit</button>
        </Link>
    </div>
  )
}
export default Login