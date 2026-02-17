import { Link } from "react-router-dom";

function PlayGame() {
  return (
    <>
      <h1>Play Game</h1>
      <Link className="text-blue-400" to={"/start"}>
        Start Game link
      </Link>
    </>
  );
}

export default PlayGame;
