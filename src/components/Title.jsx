import React from "react";

const Title = ({ children }) => {
  return (
    <div>
      <h2 className="text-5xl font-bold my-10">{children}</h2>
    </div>
  );
};

export default Title;
