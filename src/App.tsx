import { BrowserRouter, Routes, Route } from "react-router-dom";
import Form from "./Components/Form";
import PokemonPage from "./pages/pokemonPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/pokemon" element={<PokemonPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// import Form from "./Components/Form"

// function App(){
//   return <>
//   <Form></Form>
//   </>
// }

// export default App