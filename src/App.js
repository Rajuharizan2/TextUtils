
import { useState } from 'react';
import './App.css';
import About from './components/About';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';

function App() {
  const [mode, setMode] = useState('light');  //wheather my dark mode is enabled or not
  
  const toggelMode = ()=>{
    if(mode === 'light'){
      setMode('dark')
      document.body.style.backgroundColor = 'light';
    }
    else{
      setMode('light')
      document.body.style.backgroundColor = 'dark';
    }
  }

  return (
    <>
      <Navbar title="TextUtils" aboutText="About Us" mode={mode} toggleMode={toggelMode}/>
      <div className="container my-3" mode={mode} toggleMode={toggelMode}>
      <TextForm heading="Enter the text to analyze below"/>
      </div>
      {/* <About /> */}

    </>
  );
}

export default App;
