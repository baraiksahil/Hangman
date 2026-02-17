import { Link } from "react-router-dom";
import TextInputFormContainer from "../components/TextInputForm/TextInputFormContainer";

function StartGame() {
  return (
    <>
      <h1>Start Games</h1>
      <TextInputFormContainer />
      <Link className="text-blue-400" to="/play">
        Play Game link
      </Link>
    </>
  );
}

export default StartGame;
