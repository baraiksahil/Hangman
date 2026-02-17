import Buttons from "../Buttons/Buttons";
import TextInput from "../TextInput/TextInput";

function TextInputForm({
  inputType,
  handleFormSubmit,
  handleTextInputChange,
  handleShowHideClick,
}) {
  return (
    <form onSubmit={handleFormSubmit}>
      <div>
        <TextInput
          type={inputType}
          lable="Enter a word or a phrase"
          placeholder="Enter a word or a phrase here..."
          onchangeHandler={handleTextInputChange}
        />
      </div>
      <div>
        <Buttons
          styleType="warning"
          text={inputType === "password" ? "Show" : "Hide"}
          onclickHandler={handleShowHideClick}
        />
      </div>
      <div>
        <Buttons styleType="primary" text="submit" type="submit" />
      </div>
    </form>
  );
}

export default TextInputForm;

/**
 * Single Responsibility Principle
 * our module, class or function should handle one reposnibilty to change
 *
 *
 */
