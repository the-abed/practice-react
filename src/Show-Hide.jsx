import { useState } from "react"

export default function ShowHide (){

    const [text,setText] = useState(null)

    const showTextHandler = ()=>{
        const text = <h2>Hello, React Learner</h2>
        setText(text)
    }
    const hideTextHandler = ()=>{
        const text = "";
        setText(text)
    }

    return (
        <div>
            <h4>{text}</h4>
            <button onClick={showTextHandler}>Show</button>
            <button onClick={hideTextHandler}>Hide</button>
        </div>
    )
}