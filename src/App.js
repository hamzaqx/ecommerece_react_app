import "./app.css"
import Home from "./pages/Home"
import Favortie from './pages/Favorite'
import NavBar from './components/NavBar'
import {Routes, Route} from 'react-router-dom'
import { PhotoContextProvier } from "./context/photoContext"

function App() {

  return (
    <>
      <PhotoContextProvier>
        <NavBar />
        <div>
          <Routes>
            <Route 
              path="/"
              element={<Home />}
            />
            <Route 
              path="/favorite"
              element={<Favortie />}
            />
        </Routes>
        </div>
      </PhotoContextProvier>
    </>
  );
}

export default App;
