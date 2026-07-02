
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  
  
  const [counter, setCounter] = useState(15)

  const addValue = () => {
    console.log("clicked",counter);
  //  counter=counter+1
    setCounter(counter + 1);
    
  }

  const decreaseValue = () => {
    setCounter(counter - 1);
    
  }

  return (
    <>
      <h1>chai our react</h1>
      <h2>counter value: {counter}</h2>
      <button onClick={addValue}
      >Add value {counter}</button>
      <br/>
      <button onClick={decreaseValue}>remove value {counter}</button>
      <p>footer: {counter}</p>
    </>
  )
}

export default App
