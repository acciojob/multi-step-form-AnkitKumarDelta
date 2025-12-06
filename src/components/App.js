import React, { useState } from "react";
import './../styles/App.css';
import Car from "./Car";
import Payment from "./Payment";
import Customer from "./Customer";

const App = () => {
  const[isprev, setIsprev] = useState(false);
  const[isnext, setIsnext] = useState(true);
  const[submit, setSubmit] = useState(false);
  const[counter, setCounter] = useState(0);

  function handlePrev(){
    let newcounter = counter-1;
    if(newcounter == 0){
      setCounter(newcounter);
      setIsprev(false);
      setSubmit(false);
      setIsnext(true);
      return;
    }
    setCounter(newcounter);
    setIsnext(true);
    setSubmit(false);
    setIsprev(true);
  }

  function handleNext(){
    let newcounter = counter + 1;
    if(newcounter == 2){
      setCounter(newcounter);
      setIsnext(false);
      setIsprev(true);
      setSubmit(true);
      return;
    }
    setCounter(newcounter);
    setIsprev(true);
    setIsnext(true);
    setSubmit(false);
  }

  function handleSubmit(){
    console.log('hii');
  }

  return (
    <>
    {
      counter==0 &&
      <Customer prev={isprev} next={isnext} submit={submit} handleSubmit={handleSubmit} handlenext={handleNext} handleprev={handlePrev}/>
    }
    {
      counter==1 &&
      <Car prev={isprev} next={isnext} submit={submit} handleSubmit={handleSubmit} handlenext={handleNext} handleprev={handlePrev}/>
    }
    {
      counter==2 &&
      <Payment prev={isprev} next={isnext} submit={submit} handleSubmit={handleSubmit} handlenext={handleNext} handleprev={handlePrev}/>
    }
    </>
  )
}

export default App;