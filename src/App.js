import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TitleSlide from './components/TitleSlide';
import Games from './components/Games';
import Quiz from './components/Quiz';
import Quiz_1 from './components/Quiz_1';
import Quiz_2 from './components/Quiz_2';
import Quiz_2_1 from './components/Quiz_2_1';
import Quiz_3 from './components/Quiz_3';
import Quiz_4 from './components/Quiz_4';
import Quiz_5 from './components/Quiz_5';
import Quiz_6 from './components/Quiz_6';
import Quiz_7 from './components/Quiz_7';
import Quiz_8 from './components/Quiz_8';
import History_dev from './components/History_dev';
import Slide_1 from './components/Slide_1';
import Slide_2 from './components/Slide_2';
import History from './components/History';
import Address from './components/Address';
import Guests from './components/Guests';
import Events from './components/Events';
import PushkinHouse from './components/PushkinHouse';
import PushkinHouse_1 from './components/PushkinHouse_1';
import PushkinHouse_2 from './components/PushkinHouse_2';
import PushkinHouse_3 from './components/PushkinHouse_3';
import PushkinHouse_4 from './components/PushkinHouse_4';
// import Slide2 from './components/Slide2/Slide2';
import './assets/styles//index.css';
import './assets/styles/font.css';

function App() {


  return (
    <Router>
      <Routes>
        <Route path="/" element={<TitleSlide />} />
        <Route path="/Games" element={<Games />} />
        <Route path="/History" element={<History />} />
        <Route path="/Address" element={<Address />} />
        <Route path="/Guests" element={<Guests />} />
        <Route path="/Events" element={<Events />} />
        <Route path="/PushkinHouse" element={<PushkinHouse />} />
        <Route path="/PushkinHouse_1" element={<PushkinHouse_1 />} />
        <Route path="/PushkinHouse_2" element={<PushkinHouse_2 />} />
        <Route path="/PushkinHouse_3" element={<PushkinHouse_3 />} />
        <Route path="/PushkinHouse_4" element={<PushkinHouse_4 />} />
        <Route path="/Quiz" element={<Quiz />} />
        <Route path="/Quiz_1" element={<Quiz_1 />} />
        <Route path="/Quiz_2" element={<Quiz_2 />} />
        <Route path="/Quiz_2_1" element={<Quiz_2_1 />} />
        <Route path="/Quiz_3" element={<Quiz_3 />} />
        <Route path="/Quiz_4" element={<Quiz_4 />} />
        <Route path="/Quiz_5" element={<Quiz_5 />} />
        <Route path="/Quiz_6" element={<Quiz_6 />} />
        <Route path="/Quiz_7" element={<Quiz_7 />} />
        <Route path="/Quiz_8" element={<Quiz_8 />} />
        <Route path="/Slide_1" element={<Slide_1 />} />
        <Route path="/Slide_2" element={<Slide_2 />} />
        
        <Route path="/History_dev" element={<History_dev />} />
     
      </Routes>
    </Router>
  );
}

export default App;