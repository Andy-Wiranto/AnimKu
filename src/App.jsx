import React from 'react'
import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import AnimeList from './pages/AnimeList'
import Recommendation from './pages/Recommendation'

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/AnimeList' element={<AnimeList />} />
        <Route path='/Recommendation' element={ <Recommendation/>} />
      </Routes>
    </>
  )
}

export default App