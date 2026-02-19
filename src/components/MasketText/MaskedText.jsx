import { getMaskedString } from "./MaskedTextUtils.js";

function MaskedText({ text, guessedLetter }) {
  const maskedString = getMaskedString(text, guessedLetter);
  return (
    <>
      {maskedString.map((letter, index) => (
        <span className="mx-1" key={index}>
          {letter}
        </span>
      ))}
    </>
  );
}

export default MaskedText;
