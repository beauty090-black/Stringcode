import { useState } from "react";

function Addition(){
    const [formDate, setForm]= useState({
        number1: " ",
        number2: " ",

    });
    const[errors,setErrrors]=useState({ });
    const[result,setResult]=useState(null);

    const handleChange= (e)=>{}
    const {name,value}= e.target;

    setForm((prev)=>({
        ...prev,
        [name]: value,
    }));

    return(
        <div>
            <h1>Add Two Numbers</h1>
            <form onSubmit={handleSubmission}>
                <div className="form-group">
                    <label>First Number</label>
                    <input
                    type="text"
                    name="number1"
                    value={FormData.number1}
                    placeholder="Enter the first number"
                    onChange={handleChange}
                    
                    >
                    </input>
                </div>
            </form>
        </div>
    )
}
export default Addition