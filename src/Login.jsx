import React from 'react'
import { useState ,useContext} from 'react';
// import { AppValid } from './context/AppValid';
import { useNavigate } from 'react-router-dom';
import { AppContext } from './context/AppContext';

const Login = () => {

    const{login}=useContext(AppContext);

    const navigate=useNavigate()

    


    const[name,setName]=useState("");
    const handleClick=()=>{
        login(name);
        navigate("/buses")

    }

  return (
    <div>
        <form>
            <input type="text" placeholder='enter name' value={name} onChange={(e)=>setName(e.target.value)}/>

            <button onClick={handleClick}>submit </button>
        </form>
      
    </div>
  )
}

export default Login
 