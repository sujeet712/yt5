import React from "react";

const Button = ({ name }) => {
  // const  = ;
  return (
    <div>
      <button className="px-2 py-2 m-5 bg-gray-400 rounded-lg">{name}</button>
    </div>
  );
};

export default Button;
