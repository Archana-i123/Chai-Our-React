import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card7 from './component/Card'

function App() {
  const [count, setCount] = useState(0)
  let myObj ={
    usernname: "Archana",
    age: 21
  }

  return (
    <>
     <h1 className='bg-green-400 text-black p-4 rounded-xl'>tailwind</h1>

    <Card7 channel="chaiourcode" someObj={myObj}/>
     <Card7/>

    
    </>
  )
}

export default App
