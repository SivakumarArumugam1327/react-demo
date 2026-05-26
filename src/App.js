import React from "react";
import "./style.css";
import {useState} from 'react';

export default function App() {

  const [classVal, setClassval]=useState("green");




function handleClick(){

  setClassval("red");

};



  return (
    <div>
      <h1 class ={classVal}>Hello StackBlitz!</h1>
      <p>Start editing to see some magic happen :)</p>
      <button onClick={handleClick}> Click </button>
    </div>
  );
}
