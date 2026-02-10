import { useState } from 'react'
import './App.css'

const Laskuri = (props) => {

    //Komponentin tilan määritys
    const[luku, setLuku] = useState(0)

  return (
    <>
        <h3>{luku}</h3>

      <button onClick={() => setLuku((luku) => luku + 1)}>+</button>
      
      <button onClick={() => setLuku((luku) => luku - 1)}>-</button>
      <br></br>
      <button onClick={() => setLuku((luku) => luku = 0)}>Reset</button>

      <button onClick={props.huomio}>Huomio</button>
    </>
  )
}

export default Laskuri