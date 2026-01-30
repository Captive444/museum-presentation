import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import VideoOverlay from './components/VideoOverlay';
import TitleSlide from './components/TitleSlide';
import Games from './components/Games';
import Quiz from './components/Quiz';
import Quiz_1 from './components/Quiz_1';
import Quiz_111 from './components/Quiz_111';
import Quiz_1_2 from './components/Quiz_1_2';
import Quiz_1_3 from './components/Quiz_1_3';
import Quiz_1_4 from './components/Quiz_1_4';
import Quiz_1_5 from './components/Quiz_1_5';
import Quiz_1_6 from './components/Quiz_1_6';
import Quiz_1_7 from './components/Quiz_1_7';
import Quiz_1_8 from './components/Quiz_1_8';
import Quiz_1_9 from './components/Quiz_1_9';
import Quiz_1_10 from './components/Quiz_1_10';
import Quiz_2 from './components/Quiz_2';
import Quiz_2_1 from './components/Quiz_2_1';
import Quiz_2_2 from './components/Quiz_2_2';
import Quiz_2_3 from './components/Quiz_2_3';
import Quiz_2_4 from './components/Quiz_2_4';
import Quiz_2_5 from './components/Quiz_2_5';
import Quiz_2_6 from './components/Quiz_2_6';
import Quiz_2_7 from './components/Quiz_2_7';
import Quiz_2_8 from './components/Quiz_2_8';
import Quiz_2_9 from './components/Quiz_2_9';
import Quiz_2_10 from './components/Quiz_2_10';
import Quiz_2_11 from './components/Quiz_2_11';
import Quiz_2_1_1 from './components/Quiz_2_1_1';
import Quiz_2_1_2 from './components/Quiz_2_1_2';
import Quiz_2_1_3 from './components/Quiz_2_1_3';
import Quiz_2_1_4 from './components/Quiz_2_1_4';
import Quiz_2_1_5 from './components/Quiz_2_1_5';
import Quiz_2_1_6 from './components/Quiz_2_1_6';
import Quiz_2_1_7 from './components/Quiz_2_1_7';
import Quiz_2_1_8 from './components/Quiz_2_1_8';
import Quiz_2_1_9 from './components/Quiz_2_1_9';
import Quiz_2_2_1 from './components/Quiz_2_2_1';
import Quiz_2_2_2 from './components/Quiz_2_2_2';
import Quiz_2_2_3 from './components/Quiz_2_2_3';
import Quiz_2_2_4 from './components/Quiz_2_2_4';
import Quiz_2_2_5 from './components/Quiz_2_2_5';
import Quiz_2_2_6 from './components/Quiz_2_2_6';
import Quiz_2_2_7 from './components/Quiz_2_2_7';
import Quiz_2_2_8 from './components/Quiz_2_2_8';
import Quiz_2_2_9 from './components/Quiz_2_2_9';
import Quiz_2_2_10 from './components/Quiz_2_2_10';
import Quiz_3 from './components/Quiz_3';
import Quiz_3_2 from './components/Quiz_3_2';
import Quiz_4 from './components/Quiz_4';
import Quiz_5 from './components/Quiz_5';
import Quiz_6 from './components/Quiz_6';
import Quiz_7 from './components/Quiz_7';
import Quiz_8 from './components/Quiz_8';
import History_dev from './components/History_dev';
import Slide_1 from './components/Slide_1';
import Slide_2 from './components/Slide_2';
import Tabs3D from './components/Tabs3D';

import SwiperSlider from './components/SwiperSlider';

import History from './components/History';
import Address from './components/Address';
import Address_2 from './components/Address_2';
import Address_3 from './components/Address_3';
import Address_4 from './components/Address_4';
import Guests from './components/Guests';
import Guests_2 from './components/Guests_2';
import Events from './components/Events';
import PushkinHouse from './components/PushkinHouse';
import PushkinHouse_test from './components/PushkinHouse_test';
import PushkinHouse_1 from './components/PushkinHouse_1';
import PushkinHouse_2 from './components/PushkinHouse_2';
import PushkinHouse_3 from './components/PushkinHouse_3';
import PushkinHouse_4 from './components/PushkinHouse_4';
import History_Name from './components/History_Name';
import History_createVL from './components/History_createVL';
// import Slide2 from './components/Slide2/Slide2';
import './assets/styles//index.css';
import './assets/styles/font.css';

function App() {
  return (
    <Router>
      <div className="App">
        <VideoOverlay />
        <Routes>
          <Route path="/" element={<TitleSlide />} />
          <Route path="/Games" element={<Games />} />
          <Route path="/History" element={<History />} />
          <Route path="/Address" element={<Address />} />
          <Route path="/Address_2" element={<Address_2 />} />
          <Route path="/Address_3" element={<Address_3 />} />
          <Route path="/Address_4" element={<Address_4 />} />
          <Route path="/Guests" element={<Guests />} />
          <Route path="/Guests_2" element={<Guests_2 />} />
          <Route path="/Events" element={<Events />} />
          <Route path="/PushkinHouse" element={<PushkinHouse />} />
          <Route path="/PushkinHouse_test" element={<PushkinHouse_test />} />
          <Route path="/PushkinHouse_1" element={<PushkinHouse_1 />} />
          <Route path="/PushkinHouse_2" element={<PushkinHouse_2 />} />
          <Route path="/PushkinHouse_3" element={<PushkinHouse_3 />} />
          <Route path="/PushkinHouse_4" element={<PushkinHouse_4 />} />
          <Route path="/Quiz" element={<Quiz />} />
          <Route path="/Quiz_111" element={<Quiz_111 />} />
          <Route path="/Quiz_1" element={<Quiz_1 />} />
          <Route path="/Quiz_1_2" element={<Quiz_1_2 />} />
          <Route path="/Quiz_1_3" element={<Quiz_1_3 />} />
          <Route path="/Quiz_1_4" element={<Quiz_1_4 />} />
          <Route path="/Quiz_1_5" element={<Quiz_1_5 />} />
          <Route path="/Quiz_1_6" element={<Quiz_1_6 />} />
          <Route path="/Quiz_1_7" element={<Quiz_1_7 />} />
          <Route path="/Quiz_1_8" element={<Quiz_1_8 />} />
          <Route path="/Quiz_1_9" element={<Quiz_1_9 />} />
          <Route path="/Quiz_2_1" element={<Quiz_2_1 />} />
          <Route path="/Quiz_2_2" element={<Quiz_2_2 />} />
          <Route path="/Quiz_2_3" element={<Quiz_2_3 />} />
          <Route path="/Quiz_2_4" element={<Quiz_2_4 />} />
          <Route path="/Quiz_2_5" element={<Quiz_2_5 />} />
          <Route path="/Quiz_2_6" element={<Quiz_2_6 />} />
          <Route path="/Quiz_2_7" element={<Quiz_2_7 />} />
          <Route path="/Quiz_2_8" element={<Quiz_2_8 />} />
          <Route path="/Quiz_2_9" element={<Quiz_2_9 />} />
          <Route path="/Quiz_2_10" element={<Quiz_2_10 />} />
          <Route path="/Quiz_2_11" element={<Quiz_2_11 />} />
          <Route path="/Quiz_1_10" element={<Quiz_1_10 />} />
          <Route path="/Quiz_2" element={<Quiz_2 />} />
          <Route path="/Quiz_2_1" element={<Quiz_2_1 />} />
          <Route path="/Quiz_2_1_1" element={<Quiz_2_1_1 />} />
          <Route path="/Quiz_2_1_2" element={<Quiz_2_1_2 />} />
          <Route path="/Quiz_2_1_3" element={<Quiz_2_1_3 />} />
          <Route path="/Quiz_2_1_4" element={<Quiz_2_1_4 />} />
          <Route path="/Quiz_2_1_5" element={<Quiz_2_1_5 />} />
          <Route path="/Quiz_2_1_6" element={<Quiz_2_1_6 />} />
          <Route path="/Quiz_2_1_7" element={<Quiz_2_1_7 />} />
          <Route path="/Quiz_2_1_8" element={<Quiz_2_1_8 />} />
          <Route path="/Quiz_2_1_9" element={<Quiz_2_1_9 />} />
          <Route path="/Quiz_2_2_1" element={<Quiz_2_2_1 />} />
          <Route path="/Quiz_2_2_2" element={<Quiz_2_2_2 />} />
          <Route path="/Quiz_2_2_3" element={<Quiz_2_2_3 />} />
          <Route path="/Quiz_2_2_4" element={<Quiz_2_2_4 />} />
          <Route path="/Quiz_2_2_5" element={<Quiz_2_2_5 />} />
          <Route path="/Quiz_2_2_6" element={<Quiz_2_2_6 />} />
          <Route path="/Quiz_2_2_7" element={<Quiz_2_2_7 />} />
          <Route path="/Quiz_2_2_8" element={<Quiz_2_2_8 />} />
          <Route path="/Quiz_2_2_9" element={<Quiz_2_2_9 />} />
          <Route path="/Quiz_2_2_10" element={<Quiz_2_2_10 />} />
          <Route path="/Quiz_3" element={<Quiz_3 />} />
          <Route path="/Quiz_3_2" element={<Quiz_3_2 />} />
          <Route path="/Quiz_4" element={<Quiz_4 />} />
          <Route path="/Quiz_5" element={<Quiz_5 />} />
          <Route path="/Quiz_6" element={<Quiz_6 />} />
          <Route path="/Quiz_7" element={<Quiz_7 />} />
          <Route path="/Quiz_8" element={<Quiz_8 />} />
          <Route path="/Slide_1" element={<Slide_1 />} />
          <Route path="/Slide_2" element={<Slide_2 />} />
          <Route path="/Tabs3D" element={<Tabs3D />} />
          
          <Route path="/History_dev" element={<History_dev />} />
          <Route path="/History_Name" element={<History_Name />} />
          <Route path="/History_createVL" element={<History_createVL />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;