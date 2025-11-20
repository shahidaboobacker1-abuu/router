import React from 'react'
import {Link} from "react-router-dom";


 function Registar() {
  return (
    <div className='reg-container'>
        <h2>From Registaration</h2>
        <h2>CakeSo</h2>
        

        <label>First Name: </label>
        <input type="text" placeholder='Enter your first name..'/>
        <br/>
        <br/>

        <label>Second Name: </label>
        <input type='text' placeholder='Enter your second name...'/>
        <br/>
        <br/>

        <label>Email Address: </label>
        <br/>
        <br/>

        <Link to="/Login">
            <button>Submit</button>
        </Link>
    </div>
  )
}
export default Registar