import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ProfileCard from "./ProfileCard";

function App() {
  return (
    <div>
      <h1>This is My User Profile</h1>
      <ProfileCard 
        name="Renuka Mewada" 
        role="Full Stack Developer" 
        image = "https://img.freepik.com/premium-photo/anime-woman-exudes-determination-office-attire-glasses-framing-her-intense-focused-gaze_952778-15980.jpg"

  />
    </div>
  );
}

export default App;
