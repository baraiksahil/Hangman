import { Route, Routes } from "react-router-dom";
import "./App.css";
import StartGame from "./pages/StartGame";
import PlayGame from "./pages/PlayGame";

function App() {
  return (
    <Routes>
      <Route path="/play" element={<PlayGame />} />
      {/*By using path*/}
      {/* <Route path="/play/:text" element={<PlayGame />} /> */}
      <Route path="/start" element={<StartGame />} />
    </Routes>
  );
}

export default App;
