import React from 'react';
import Homepage from './Pages/home';
import WebDev from './Pages/webDev';
import ComputerHard from './Pages/computerHard';
import Blog from './Pages/blog';
import DataAnalytics from './Pages/dataAnalytics';
import resume from'./file/Kanachi_Weli_Resume_NewGrad_2.pdf'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from './routes/navbar';



import { Document, Page } from 'react-pdf';

interface PDFViewerProps {
  file: string;
  pageNumber?: number;
}
const lockedScreenWidth = 640;
const lockedScreenHeight = 768;

// Function to check the window size and adjust if needed
function checkScreenSize() {
  const windowWidth = window.innerWidth;
  const windowHeight = window.innerHeight;
  
  if (windowWidth > lockedScreenWidth || windowHeight > lockedScreenHeight) {
    // Set the window size to the locked screen size
    window.resizeTo(lockedScreenWidth, lockedScreenHeight);
  }
}

// Call the function initially and whenever the window is resized
checkScreenSize();
window.addEventListener('resize', checkScreenSize);

function Resume() {
  return (
    <div>
      <iframe title="Resume" src={resume}  width={window.innerWidth} height={window.innerHeight}>
        <p>It appears you don't have a PDF plugin for this browser. You can <a href={resume}>click here to download the PDF file.</a></p>
    </iframe>
    </div>
  );
}


function App() {
  return (
    <div className='main_layout' style={{display:'flex', flexDirection:'column', alignItems:'center'}}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/webDev" element={<WebDev />} />
        <Route path="/computerHard" element={<ComputerHard />} />
        <Route path="/dataAnalytics" element={<DataAnalytics />} />
        <Route path="/myResume" element={<Resume/>} />
        <Route path="/Blog" element={<Blog/>} />
      </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;
