import { Routes, Route } from "react-router-dom";
import Desempenho from "./pages/desempenho";
import Folgas from "./pages/folgas";
import Defeitos from "./pages/defeitos";
import Home from "./pages/Home";
import Carros from "./pages/carros";




function App(){
  return(
  <Routes>
   <Route path="/" element={<Home />}/>
   <Route path="/folgas" element={<Folgas />}/>
   <Route path="/desempenho" element={<Desempenho />}/>
   <Route path="/defeitos" element={<Defeitos />}/>
   <Route path="/carros" element={<Carros />}/>


  </Routes>
    
  )
}



export default App;