import './App.css'
import Laskuri from './Laskuri'
import Viesti from './Viesti'
import Posts from './Posts'
import CustomerList from './CustomerList'
import UserList from './UserList'
import Message from './Message'
import { useState, useEffect } from 'react'
import Navbar from 'react-bootstrap/Navbar'
import Nav from 'react-bootstrap/Nav'
import 'bootstrap/dist/css/bootstrap.min.css'
import CustomerService from './services/Customer'
import Products from './Products'

import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Login from './Login'

const App = () => {

  // App state
  const [x, setX] = useState("")
  const [showLaskuri, setShowLaskuri] = useState(false)

  const [showMessage, setShowMessage] = useState(false)
  const [message, setMessage] = useState('')
  const [isPositive, setIsPositive] = useState(false)
  const [loggedInUser, setLoggedInUser] = useState(
          localStorage.getItem("username"))
  const [count, setCount] = useState(0)
  const [accesslevelId, setAccesslevelId] = useState(
  parseInt(localStorage.getItem("accesslevelId"))
)

 useEffect(() => {
    const token = localStorage.getItem("token")

    if (token) {
      CustomerService.setToken(token)
    }
  }, [])

  const logout = () => {
    localStorage.clear()
    setLoggedInUser('')
    setAccesslevelId(null)
    }

  return (
    <div className="App">

      
      

      <Router>
        <Navbar bg="dark" variant="dark">
          <Nav className="mr-auto">
            <Nav.Link href='/customers'>Customers</Nav.Link>
            {accesslevelId === 1 &&
            <Nav.Link href='/users'>Users</Nav.Link>}
            <Nav.Link href='/posts'>Typicode posts</Nav.Link>
            <Nav.Link href='/laskuri'>Laskuri</Nav.Link>
            <Nav.Link href='/products'>Products</Nav.Link>
            <button onClick={() => logout()}>Logout</button>
          </Nav>
        </Navbar>

        <div className="content">
          <h1>Northwind Corporation</h1>

          {loggedInUser && (
            <p>Logged in as: {loggedInUser}</p>
          )}

          {showMessage && (
            <Message message={message} isPositive={isPositive} />
          )}

          <Routes>
            <Route path="/customers"
              element={
                <CustomerList  setMessage={setMessage} setIsPositive={setIsPositive}  setShowMessage={setShowMessage} />
              }
            />

            <Route path="/users"
                element={
                  accesslevelId === 1
                ? <UserList
                    setMessage={setMessage}
                    setIsPositive={setIsPositive}
                    setShowMessage={setShowMessage}
                />
                : <p>You do not have permission to view users.</p>
                }
              />
            
            <Route path="/products"
              element={
                <Products setMessage={setMessage} setIsPositive={setIsPositive} setShowMessage={setShowMessage} />
              }
            />
              
            <Route path="/posts" element={<Posts />} />

            <Route path="/laskuri" element={<Laskuri />} />
          </Routes>
        </div>
      </Router>
        
        {!loggedInUser &&
        <Login 
        setMessage={setMessage} 
        setIsPositive={setIsPositive} 
        setShowMessage={setShowMessage}
        setLoggedInUser={setLoggedInUser}
        setAccesslevelId={setAccesslevelId}
      /> }

    </div>
  )
}

export default App