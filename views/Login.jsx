import React, { useState } from 'react'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import { useNavigate } from "react-router-dom"

const Login = ({login}) => {
  const navigate = useNavigate()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const onsubmit = async (e)=>{
    e.preventDefault()
    if(!username || !password){
      alert("campos vacios")
      return
    }
    const res = await login({username:username, password:password})
    if(res.isLogin === true){
      navigate("/count")
    }else{
      alert("credenciales incorrectas")
    }
  }
  return (
    <form onSubmit={onsubmit}>
        <TextField value={username} onChange={(e)=>setUsername(e.target.value)} variant="outlined" placeholder='Username'></TextField>
        {username}
        <TextField onChange={(e)=>setPassword(e.target.value)} value={password} type='password' variant="outlined" placeholder='Password'></TextField>
        <Button type='submit' variant="outlined">LOGIN</Button>
    </form>
  )
}

export default Login
