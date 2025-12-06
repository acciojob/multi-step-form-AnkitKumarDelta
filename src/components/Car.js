import React, { useState } from "react";

export default function Car({prev, next, submit, handleSubmit, handlenext, handleprev}){
    const[price, setPrice] = useState("");
    const[model, setModel] = useState("");
    return(
        <div id="step2" style={{backgroundColor:"#C8ECF7", width:"250px", height:"250px",margin:"20px", borderRadius:"30px",padding:"20px"}}>
            <h2 style={{color:"#467082"}}>Car Details</h2>
        <form style={{display:"flex",flexDirection:"column"}}>
            <p style={{display:"block", color:"#598293ff"}}>Price:</p>
                <input type="number" id="car_price" value={price} onChange={(e)=>setPrice(e.target.value)} style={{width:"150px"}}/> 
           <p style={{display:"block", color:"#598293ff"}}>Model:</p>
                <input type="text" id="model" value={model} onChange={(e)=>setModel(e.target.value)} style={{width:"150px"}}/>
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