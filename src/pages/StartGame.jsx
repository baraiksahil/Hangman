import { Link } from "react-router-dom";
import TextInputFormContainer from "../components/TextInputForm/TextInputFormContainer";

function StartGame() {
  // const data = {
  //   name: "Sahil",
  // };
  return (
    <>
      <h1>Start Games</h1>
      <TextInputFormContainer />
      <Link className="text-blue-400" /*state={data}*/ to="/play">
        Play Game link
      </Link>
    </>
  );
}

export default StartGame;
