


import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './Pages/Homepage/Home';
import Buy from './Pages/Buypage/Buy';
import Rent from './Pages/Rentpage/Rent';
import Properties from './Pages/Propertiespage/Properties';
import Contact from './Pages/Contactpage/Contact';



function App() {
  return (

    <Routes>
      <Route path="/Home" element={<Home />} />
      <Route path="/Buy" element={<Buy />} />
      <Route path="/Rent" element={<Rent />} />
      <Route path="/Properties" element={<Properties />} />
      <Route path="/Contact" element={<Contact />} />

    </Routes>

  );
}

export default App;