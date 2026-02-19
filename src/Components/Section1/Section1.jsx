import React from "react";
import Navbar from "./Navbar";
import Page1Content from "./Page1Content";
import './Section1.css'

const Section1 = (props) => {
    
  
 
  return (
    <div className="section1">
      <Navbar />
      <Page1Content users={props.user} />
    </div>
  );
};

export default Section1;
