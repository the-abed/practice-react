import { useState } from "react"

export default function Count(){

    const [count,setCount] = useState(0);

const addNumber = ()=>{
   const newNumber = count + 1 ;
   return setCount(newNumber);
    
}
const subtractNumber = ()=>{
    if(count >=1){
         const newNumber = count - 1 ;
   return setCount(newNumber);
    }
}
const resetNumber = () =>{
    const newNumber = 0;
    setCount(newNumber);
}
    return (
        <div className="box">
            <h4 className="box">{count}</h4>
            <button onClick={addNumber}>Add</button>
            <button onClick={subtractNumber}>subtract</button>
            <button onClick={resetNumber}>Reset</button>
        </div>
    )
}