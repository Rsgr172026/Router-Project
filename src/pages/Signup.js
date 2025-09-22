import React from 'react'
import Template from '../Components/Template'
import signupImg from "../assets/signup.png"
const Signup = ({setIsloggedIn}) => {
  return (
    <Template
    title="Join the millions learning to code with StudyNotion for free"
    desc1 ="Build skills for today tommorow and beyound."
    description=" Education to future-proof your carrer"
    image={signupImg}
 formType="signup"
 setIsloggedIn={setIsloggedIn}    
    />
  )
}

export default Signup