import React from 'react'
import ReactDOM from 'react-dom/client'
import {BrowserRouter, Routes, Route,} from 'react-router-dom'
import './index.css'
import { HelmetProvider }from "react-helmet-async"
import Home from './pages/Home'
import Report from './pages/Report'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/report/:shareId" element={<Report />} />
      </Routes>
    </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
)