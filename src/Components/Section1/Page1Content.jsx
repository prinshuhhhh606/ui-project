import React from "react";
import LeftContent from "./LeftContent";
import RightContent from "./RightContent";
import './Page1Content.css'

const Page1Content = (props) => {


  return (
    <>
      <div className="pc">
        
        <LeftContent />

       
        <RightContent users={props.users}/>
        
       
      </div>
    </>
  );
};

export default Page1Content;
