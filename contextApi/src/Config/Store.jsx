import { createContext, useState } from "react";


export const MyContext  = createContext()  //STROE CREATE

export function CounterProvider({children}){

    const [count,setCount]=useState(0)
    const [email,setEmail]= useState("test")
    
    const setIncrement =()=>{
        setCount(count+1)
    }
     const setDecrement =()=>{
        setCount(count-1)
    }

     const setReset =()=>{
        setCount(0)
    }

    return(
        <MyContext.Provider
        value={{
            count,
            email,
            setIncrement,
            setDecrement,
            setReset
        }}
        >
            {children}
        </MyContext.Provider>
    )

}

