import { useState } from "react";

import axios from "axios";
const Insert=()=>{
    const [input,setinput]=useState({});
    
    const handleinput=(e)=>{
        let name=e.target.name;
        let value=e.target.value;
        setinput(value=>({...value, [name]:value}));
    }
     
    const handlesubmit=async()=>{
let api = "http://localhost:8000/employees/DataSave";   
 const response=await axios.post(api,input);
 console.log(response.data)
 console.log(input)
 
}
return(
    <>

    <h2>welcome to the insert</h2>
    Enter Name : <input type="text" name="np"  onChange={handleinput}/><br /><br />
    Enter RoolNo : <input type="text" name="Rn"  onChange={handleinput}/><br /><br />
    Enter Fees : <input type="text" name="Fs"  onChange={handleinput}/><br /><br />
    Enter City : <input type="text" name="Ct"  onChange={handleinput}/><br /><br />

<button onClick={handlesubmit}>Data Save</button>
    </>
)
}
export default Insert;