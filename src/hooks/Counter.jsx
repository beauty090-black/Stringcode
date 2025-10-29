import React, { useState } from "react";
function Counter(){
    const [counter,setCount]=useState(50);
    const [color,setColor]=useState("Red");

    return(
        <>
        <p>The current value for counter is {counter}</p>
        <button onClick={()=> setCount(counter + 5)}>Add +</button>
        <button onClick={()=> setCount(counter - 1)}>minus 1</button>

        <h2>The color is {color}</h2>
        <button onClick={()=> setColor("Blue")}>change color</button>
        
        </>
    );
}
    export default Counter
