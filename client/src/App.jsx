import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router"
import { DashboardComponent } from './components/DashboardComponent'
import { AccountComponent } from "./components/AccountComponent"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<DashboardComponent/>}/>
          <Route path='/account' element={<AccountComponent/>}/>
        </Routes>
      </BrowserRouter>
      {/* <DashboardComponent/> */}
    </>
  )
}

export default App
