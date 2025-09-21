import React from "react";

function Title({first, second}) {
  return (
    <h2 className="text-center text-white text-5xl font-bold">
        {first} <span className="text-[#00acf4]"> {second}</span>
      </h2>
  );
}

export default Title;
