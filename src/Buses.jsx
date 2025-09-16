import React, { useState } from 'react'
import { useContext } from 'react'
// import { AppValid } from './context/AppValid'
import { AppContext } from './context/AppContext'

const Buses = () => {
    const {addBus,buses} =useContext(AppContext);
    const[load,setLoad]=useState(false);

    const busses=[{id:1,name:"luxury"},
        {id:2,name:"superluxury"},
        {id:3,name:"express"}
    ]

    const handleBook=()=>{

        setLoad((prev)=>!prev);

    }
  return (
    <div>

<ul>
    {busses.map((bus)=>(
            <li key={bus.id}>{bus.name} 
            <button onClick={()=>addBus(bus)}>book</button>
            </li>
      
            
        ))}

</ul>

<button onClick={handleBook}>my bookings</button>
{load&&<ul>{
    
    buses.map((bus)=>(
    <li key={bus.id}>{bus.name}</li>
))}</ul>}
        




        

      
    </div>
  )
}

export default Buses
