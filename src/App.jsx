import React from 'react'
import Home from "./Pages/Home/Home"
import { Route, Routes } from 'react-router-dom'
import Details from "./Components/Details/Details"
import { Toaster } from 'react-hot-toast'
import MyAds from "./Pages/MyAds/MyAds"
function App() {
    
  return (
    <>
        <Toaster position="top-right" reverseOrder={false} />
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/details' element={<Details/>}/>
            <Route path="/my-ads" element={<MyAds />} />
        </Routes>
    </>
  )
}

export default App 
