import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import PropertyListing from './pages/PropertyListing.jsx'
import PropertyDetail from './pages/PropertyDetail.jsx'
import Contact from './pages/Contact.jsx'
import About from './pages/About.jsx'
import NotFound from './pages/NotFound.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route index element={<Home />} />
          <Route path="proprieta" element={<PropertyListing />} />
          <Route path="proprieta/:slug" element={<PropertyDetail />} />
          <Route path="contatti" element={<Contact />} />
          <Route path="chi-siamo" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
