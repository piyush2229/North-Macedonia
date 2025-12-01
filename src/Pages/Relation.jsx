import React from 'react';
import Path from "../Components/Biletral_Relation/Path.jsx";
import "./Relation.css";
import Option from '../Components/Biletral_Relation/Option.jsx';

function Relation() {
  return (
    <div className="relation">
      <Path />
      <Option />
    </div>
  );
}

export default Relation;
