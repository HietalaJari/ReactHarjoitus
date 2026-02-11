import { useState } from 'react'
import './App.css'
import Laskuri from './Laskuri'
import Viesti from './Viesti'
import Posts from './Posts'
import CustomerList from './CustomerList'

const App = () => {

  //App komponentin tila
  const[x, setX] = useState("")
  const[showLaskuri, setShowLaskuri] = useState(false)
  

  const huomio= () => {
    alert("Huomio!")
  }


  const [count, setCount] = useState(0)

  return (
    <>
      <div>
       <h1>Hello from React</h1>

       <CustomerList />

       <Posts />

       {showLaskuri && <Laskuri huomio={huomio} />}
       <br></br>
       {showLaskuri && <button onClick={() => setShowLaskuri(!showLaskuri)}>Piilota laskuri</button>}
       {!showLaskuri && <button onClick={() => setShowLaskuri(!showLaskuri)}>Näytä laskuri</button>}

       <Viesti teksti="Tervehdys app komponentista" />
      </div>
      
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
      
      
    </>
  )
}

export default App
