import { useState } from "react";
import TextInputForm from "./TextInputForm";

function TextInputFormContainer() {
  const [inputType, setInputType] = useState("text");
  function handleFormSubmit(event) {
    event.preventDefault();
    console.log("Form Submit");
  }

  function handleTextInputChange(event) {
    console.log("Text input change");
    console.log(event.target.value);
  }

  function handleShowHideClick() {
    if (inputType === "password") {
      setInputType("text");
    } else {
      setInputType("password");
    }
  }

  return (
    <TextInputForm
      inputType={inputType}
      handleFormSubmit={handleFormSubmit}
      handleTextInputChange={handleTextInputChange}
      handleShowHideClick={handleShowHideClick}
    />
  );
}

export default TextInputFormContainer;

/**
 * Design pattern presenter container patter
 * if any component we should visualise in two layer
 * 1. Presentation layer -> It should only focus only only UI
 * 2. Logical / Container layer ->  what will be the logic it should be handle by this layer
 *
 * how it will work -> logical layer will call ----> to presentation layer
 *
 * we can have 1 presentation layer and multiple logical layer and logical layer will call to presentation layer
 *
 */
