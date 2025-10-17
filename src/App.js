import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Table from "./componentes/newtable";
import PokemonDetail from "./componentes/PokemonDetails";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Table />} />
        <Route path="/pokemon/:name" element={<PokemonDetail />} />
      </Routes>
    </Router>
  );
}

export default App;