import React from 'react';
import { Routes, Route } from 'react-router'
import Home from './pages/Home/Home';
import Create from './pages/Create/Create';
import Update from './pages/Update/Update';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/create' element={<Create />} />
        <Route path='/update/:id' element={<Update />} />
      </Routes>
    </div>
  )
}

export default App