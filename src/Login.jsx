import './App.css'
import React, { useState } from 'react'
import CustomerService from './services/Customer'
import LoginService from './services/Auth'
import md5 from 'md5'

const Login = ({ setIsPositive, setMessage, setShowMessage, setLoggedInUser, setAccesslevelId }) => {

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    const userForAuth = {
      userName: username,
      password: md5(password)
    }

    LoginService.authenticate(userForAuth)
      .then(response => {

        console.log("LOGIN RESPONSE FULL:", response)

        if (!response || !response.data) {
          throw new Error("No response from server")
        }

        const data = response.data

        console.log("LOGIN DATA:", data)

        const token = data.token
        const user = data.userName
        const accesslevelId = data.accesslevelId

        if (!token) {
          throw new Error("Token missing from backend response")
        }

        //  localStorage
        localStorage.setItem("token", token)
        localStorage.setItem("username", user)
        localStorage.setItem("accesslevelId", accesslevelId)

        // axios header
        CustomerService.setToken(token)

        //  app state
        setLoggedInUser(user)
        setAccesslevelId(accesslevelId)
        setMessage(`Logged in as: ${user}`)
        setIsPositive(true)
        setShowMessage(true)

        setTimeout(() => {
          setShowMessage(false)
        }, 5000)

      })
      .catch(error => {

        console.log("LOGIN ERROR FULL:", error)

        setMessage(error.message || "Login failed")
        setIsPositive(false)
        setShowMessage(true)

        setTimeout(() => {
          setShowMessage(false)
        }, 6000)
      })
  }

  const emptyFields = () => {
    setUsername('')
    setPassword('')
  }

  return (
    <div id="loginWindow">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>

        <div>
          <input
            type="text"
            value={username}
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div>
          <input
            type="password"
            value={password}
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <input type="submit" value="Login" />
        <input type="button" value="Empty" onClick={emptyFields} />

      </form>
    </div>
  )
}

export default Login