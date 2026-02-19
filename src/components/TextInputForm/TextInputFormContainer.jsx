import { useState } from "react";
import TextInputForm from "./TextInputForm";
import { useNavigate } from "react-router-dom";

function TextInputFormContainer() {
  const [inputType, setInputType] = useState("text");
  const [value, setValue] = useState("");
  const navigate = useNavigate("");
  function handleFormSubmit(event) {
    event.preventDefault();
    console.log("Form Submit", value);
    setTimeout(() => {
      // to sent data from url in form of query params
      // if (value) navigate(`/play?text=${value}`);
      // to sent data using path params
      // navigate(`/play/${value}`);
      // normal routing
      // navigate("/play");
      // by using useNavigator
      navigate("/play", { state: { wordSelected: value } });
    }, 2000);
  }

  function handleTextInputChange(event) {
    console.log("Text input change");
    console.log(event.target.value);
    setValue(event.target.value);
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
