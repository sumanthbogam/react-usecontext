import React, { useState} from 'react'
import { AppContext } from './AppContext';




export const AppValid = ({children}) => {

    const[user,setUser]=useState(null);
    const[buses,setBus]=useState([]); 

    const addBus=(bus)=>{
        setBus([...buses,bus]);
    }

    const login=(name)=>{
        setUser(name);
    }


  return (
    <AppContext.Provider value={{user,login,buses,addBus}}>
        {children}
    </AppContext.Provider>
  )
}


