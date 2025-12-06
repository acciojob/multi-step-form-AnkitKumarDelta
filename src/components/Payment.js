import React, { useState } from "react";

export default function Payment({prev, next, submit, handleSubmit, handlenext, handleprev}){
    const[cardNumber, setCardNumber] = useState('');
    const[expiry, setExpiry] = useState("");
    return(
        <div id="step3" style={{backgroundColor:"#C8ECF7", width:"250px", height:"250px",margin:"20px", borderRadius:"30px",padding:"20px"}}>
            <h2 style={{color:"#467082"}}>Payment Details</h2>
        <form style={{display:"flex",flexDirection:"column"}}>
            <p style={{display:"block", color:"#598293ff"}}>Credit Card Number:</p>
                <input type="number" id="card_info" value={cardNumber} onChange={(e)=>setCardNumber(e.target.value)}/>
            <p style={{display:"block", color:"#598293ff"}}>Expiry Date:</p>
                <input type="date" id="expiry_date" value={expiry} onChange={(e)=>setExpiry(e.target.value)}/>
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