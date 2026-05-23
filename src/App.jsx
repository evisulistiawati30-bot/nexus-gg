import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './Dashboard'
import Games from './Games'
import Earnings from './Earnings'
import Marketplace from './Marketplace'

export default function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Dashboard />} />
      <Route path='/games' element={<Games />} />
      <Route path='/earnings' element={<Earnings />} />
      <Route path='/marketplace' element={<Marketplace />} />
      </Routes>
      </BrowserRouter>
  )
}