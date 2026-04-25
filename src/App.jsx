import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Count from "../views/Counter.jsx"
import Login from '../views/Login.jsx'
import Users from '../views/Users.jsx'
// import Appbar from './components/Appbar.jsx'
import ResponsiveAppBar from './components/AppbarMiu.jsx'
import FooterMiu from './components/FooterMiu.jsx'
import { useState } from 'react'
import Box from '@mui/material/Box'

const API_URL = "http://localhost:3000"

function App() {
  const [isLogin, setIsLogin] = useState(false)
  const login = async (user)=>{
    const res = await fetch(API_URL+"/login", {
      method:"post",
      headers:{"content-Type":"application/json"},
      body:JSON.stringify(user)
    })
    const data = await res.json()
    setIsLogin(data.isLogin)
    return data
  }

  const logout = ()=>{
    setIsLogin(false)
  }

  return (
    <>
      {/* <Count name={"Luis"}/>
      <Count name={"Hugo"}/>
      <Count name={"1231"}/> */}
      <BrowserRouter>
        {isLogin && <ResponsiveAppBar logout={logout}/>}
        {/* <Appbar /> */}
        <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Box component="main" sx={{ flexGrow: 1 }}>
            <Routes>
              <Route path='/' element={ <Login login={login} /> } />
              <Route path='/count' element={ <Count /> } />
              <Route path='/users' element={ <Users /> } />
            </Routes>
          </Box>
          <FooterMiu />
        </Box>
      </BrowserRouter>
    </>
  )
}

export default App
