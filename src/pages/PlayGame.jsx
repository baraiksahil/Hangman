import {
  Link,
  useLocation /*useSearchParams*/,
  /* useParams*/
} from "react-router-dom";
import MaskedText from "../components/MasketText/MaskedText";

function PlayGame() {
  const { state } = useLocation();
  // const name = location.state.name;

  // using query params
  // const [searchParams] = useSearchParams();
  // console.log(searchParams.get("text"));

  // const { text } = useParams();
  return (
    <>
      {/* <h1>Play Game</h1>
      <div>Name:{name}</div> */}
      <h1>Play Games {state.wordSelected}</h1>
      <MaskedText text={state.wordSelected} guessedLetter={[]} />
      <Link className="text-blue-400" to={"/start"}>
        Start Game link
      </Link>
    </>
  );
}

export default PlayGame;
