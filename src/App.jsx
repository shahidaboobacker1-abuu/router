import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Registar from './Registar'
import Login from './Login'
import Home from './Home'
import About from './About'
// import Navbar from './Navbar'
import Settings from './Settings'


function App() {

  return (
    <BrowserRouter>
      <Routes>
          <Route path='/' element={<Registar/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/home' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          {/* <Route path='/navbar' element={<Navbar/>}/> */}
          <Route path='/settings' element={<Settings/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
