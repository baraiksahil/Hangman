import getButtonStylings from "./getButtonStylings";

function Buttons({
  text,
  onclickHandler,
  styleType = "primary",
  type = "button",
}) {
  return (
    <button
      onClick={onclickHandler}
      type={type}
      className={`px-4 py-2 ${getButtonStylings(styleType)}`}
    >
      {text}
    </button>
  );
}

export default Buttons;
