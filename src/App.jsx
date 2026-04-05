import React from "react";
import Learning from "./components/Learning";
import NestedList from "./components/NestedList";
import ChemicalList from "./components/ChemicalList";   
import MathFormulas from "./components/MathFormulas";
import RegisterForm from "./components/ResgisterForm";
import "./App.css"; 
function App() {
  return (
    <div>
      <Learning />
      <NestedList/>
      <ChemicalList/>
      <MathFormulas/>
      <RegisterForm/>
    </div>
  );
}

export default App;
