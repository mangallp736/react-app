import { useState } from "react";

function Form() {
    const [name, setName] = useState("");

    return (
        <div>
            <input type="text" 
            placeholder="Enter Name" 
            value={name} 
            onChange={(e) => setName(e.target.value)}
             />

             <p>You typed: {name}</p>
        </div>
    );
}

export default Form;