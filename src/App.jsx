import{BrowserRouter,Routes,Route} from "react-router-dom";
import Login from "./Login";
import Buses from "./Buses";

function App() {

  return (
    <BrowserRouter>
    
    <Routes>

      <Route path="/" element={<Login/>}/>
      <Route path="/buses" element={<Buses/>}/>

    </Routes>
      </BrowserRouter>
    
    
  )
}

export default App
