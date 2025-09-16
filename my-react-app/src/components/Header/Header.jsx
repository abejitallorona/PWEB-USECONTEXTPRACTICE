import React from "react";
import { useContext } from "react";
import { useState } from "react";
import { NameContext } from "../../context/NameContext";

const Header = () => {
  const { name, setName } = useContext(NameContext);

  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setName(inputValue);
    console.log(inputValue);
  };

  return (
    <div>
      <h1>Hello, {name}! i'm the header :3</h1>
      <form onSubmit={(handleSubmit) => {}}>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button onClick={handleSubmit}>Change name!</button>
      </form>
    </div>
  );
};

export default Header;
