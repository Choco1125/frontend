import React from 'react'

// Components
import {BrowserRouter, Routes, Route} from 'react-router'
import Home from './pages/home'

function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default Router