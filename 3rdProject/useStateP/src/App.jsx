import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(15)

  // let counter = 15;

  const addValue = () => {
    if(count != 20){
      setCount(count + 1);
    }
    else{
      stop;
    }
    
  }
  
  const removeValue = () => {
    if(count != 0){
      setCount(count - 1);
    }
    else{
      stop;
    }
  }
  return (
    <>
    <h1>Hello world</h1>
    <br />
    <h2>hello duniya {count}</h2>
    <button onClick={addValue}>Add counter {count}</button>
    <br />
    <button onClick={removeValue}>Remove counter {count}</button>
    </>
  )
}

export default App
