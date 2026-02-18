import { createContext, useState } from 'react'
import './App.css'
import Home from './pages/home'
import { BrowserRouter, Route, Routes } from 'react-router'
import Submit from './pages/submit'
import UsePassword from './pages/usePassword'
import AllCompitats from './pages/allCompitats'
import { useContext } from 'react'

export const UseContext = createContext()

function App() {
  return (
    <BrowserRouter>
      {/* <UseContext value={{to}}> */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/submit" element={<Submit />} />
          <Route path="/passwrd" element={<UsePassword />} />
          <Route path="/list" element={<AllCompitats />} />
        </Routes>
      {/* </UseContext> */}
    </BrowserRouter>
  )
}

export default App
