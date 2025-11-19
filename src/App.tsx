import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GameProvider } from './context/GameContext';
import MainPage from './components/MainPage';
import MissionDetail from './components/MissionDetail';
import MissionCompleteCard from './components/MissionCompleteCard';
import GiftFindingGame from './components/GiftFindingGame';
import QRMission from './components/QRMission';
import './App.css';

function App() {
  return (
    <GameProvider>
      <BrowserRouter>
        <div className="App">
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/mission/:id" element={<MissionDetail />} />
            <Route path="/complete" element={<MissionCompleteCard />} />
            <Route path="/game/:roomId/:taskId" element={<GiftFindingGame />} />
            <Route path="/game/:roomId/:taskId/:subTaskId/:giftType" element={<GiftFindingGame />} />
            <Route path="/qr/:roomId/:taskId" element={<QRMission />} />
          </Routes>
        </div>
      </BrowserRouter>
    </GameProvider>
  );
}

export default App;
