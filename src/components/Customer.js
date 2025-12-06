import React, { useState } from "react";

export default function Customer({prev, next, submit, handleSubmit, handlenext, handleprev}){
    const[fname, setFname] = useState("");
    const[lname, setLname] = useState("");
    return(
        <div id="step1" style={{backgroundColor:"#C8ECF7", width:"250px", height:"250px",margin:"20px", borderRadius:"30px",padding:"20px"}}>
            <h2 style={{color:"#084C62"}}>Customer Details</h2>
        <form style={{display:"flex",flexDirection:"column"}}>
            <p style={{display:"block", color:"#598293ff"}}>First Name:</p>
                <input type="text" id="first_name" value={fname} onChange={(e)=>setFname(e.target.value)} style={{width:"150px"}}/>
            <p style={{display:"block", color:"#598293ff"}}>Last Name:</p>
                <input type="text" id="last_name" value={lname} onChange={(e)=>setLname(e.target.value)} style={{width:"150px"}}/>
        </form>
        {
        prev &&
        <button data-testid="prev" style={{backgroundColor:"#97f4bbff", color:"#4c8462ff", border:"none", borderRadius:"10px",padding:"10px",borderRadius:"10px",width:"80px", margin:"5px"}} onClick={handleprev}>Previous</button>
        }
        {
            next &&
            <button data-testid="next" style={{backgroundColor:"#97f4bbff", color:"#4c8462ff", border:"none", borderRadius:"10px",padding:"10px",borderRadius:"10px",width:"80px", margin:"5px"}} onClick={handlenext}>Next</button>
        }
        {
            submit &&
            <button data-testid="submit" style={{backgroundColor:"#97f4bbff", color:"#4c8462ff", border:"none", borderRadius:"10px",padding:"10px",borderRadius:"10px",width:"80px", margin:"5px"}} onClick={handleSubmit}>Submit</button>
        }
        </div>  
    )
}