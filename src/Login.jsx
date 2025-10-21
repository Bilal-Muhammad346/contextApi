import React, {useState, useContext} from 'react';
import UserContext from "./UserContext";


function login() {
const [username,setusername]=useState('')
const [password,setpassword]=useState('')
const {setuser}=useContext(UserContext)
const handlesubmit=(e)=>{
e.preventDefault()
setuser({username,password})

}

  return (
    <div>
        <h2>login</h2>
        <input type="text" placeholder="name" 
        value={username} onChange={(e)=>setusername(e.target.value)} />
        <input type="text" placeholder="password"
        value={password} onChange={(e)=>setpassword(e.target.value)}
        />
        <button  type="toggle" onClick={handlesubmit}>submit</button>
    </div>
  )
}

export default login