import { Routes, Route } from 'react-router-dom';
import Registerform from './Components/Register/Registerfrom'
import Loginform from './Components/Login/Loginform';
import Home from './Components/Home/Home';
import About from './Components/About/About';


// const Home = React.lazy(()=> import('./Components/Home/Home'))

function App() {
   
  return (

 
    <Routes>
      <Route path="/" element={<Registerform />} />
      <Route path="/login" element={<Loginform />} />
      <Route path="/home" element={<Home />} />
      {/* <Route path="/home" element={<Suspense fallback={<div>Loading....</div>}><Home /></Suspense>} /> */}
      <Route path="/about" element={<About />} />
      {/* <Route path="/Pratise" element={<Pratise />} /> */}
    </Routes>
   

  );
}

export default App;
