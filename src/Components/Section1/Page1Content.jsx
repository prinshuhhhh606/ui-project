import React from "react";
import LeftContent from "./LeftContent";
import RightContent from "./RightContent";
import './Page1Content.css'

const Page1Content = () => {
  return (
    <>
      <div className="pc">
        
        <LeftContent />
        <RightContent />
      </div>
    </>
  );
};

export default Page1Content;
