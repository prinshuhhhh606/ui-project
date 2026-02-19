import React from "react";
import Section1 from "./Components/Section1/Section1";
import Section2 from "./Components/Section2/Section2";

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
      <Section2 />
    </>
  );
};

export default App;
