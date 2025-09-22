import React from 'react'
import Template from '../Components/Template'
import loginImg from "../assets/login.png"

const Login = ({setIsloggedIn}) => {
  return (
    <Template
    title= "Welecome Back"
    desc1= "Build skill for today, tomorrow , and beyound."
    desc2="Education is future- proof your carrer."
    image={loginImg}
    formType = "login"
    setIsloggedIn={ setIsloggedIn}

    
    
    />
  )
}

export default Login