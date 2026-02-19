/**
 *
 * @param {The words which is given as input and is expected to be guessed} originalWord
 * @param {Letters which is already guessed by the user} guessedLetter
 * Ex: originalWord: HUMBLE
 * gueesedLetter: -> ["H","M","E"]
 * return -> "H_M__E"
 */

export function getMaskedString(originalWord, guessedLetter) {
  guessedLetter = guessedLetter.map((letter) => letter.toUpperCase()); // ["h","M","e"] -> ["H","M","E"];

  const guessedLetterSet = new Set(guessedLetter);

  const result = originalWord
    .toUpperCase()
    .split("")
    .map((char) => {
      if (guessedLetterSet.has(char)) {
        return char;
      } else {
        return "_";
      }
    });
  return result;
}
