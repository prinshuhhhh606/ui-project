import React from "react";
import Section1 from "./Components/Section1/Section1";


const App = () => {
  const users = [
    {
      img: "",
      tag: "",
    },
    { 
      img: "",
      tag: "" },
    { 
      img: "", 
      tag: ""
     }];

  return (
    <>
      <Section1  users={users} />
     
    </>
  );
};

export default App;
