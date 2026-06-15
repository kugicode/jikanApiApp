import { useState } from 'react'
import './App.css'

function App() {
const [input, setInput] = useState('');
const [name, setName] = useState('');

const click = () => {
  setName(input);
}

  return (
   <>
  <h1>fuApp</h1>
  <input type="text" value={input} onChange={(e) => setInput(e.target.value)}/>
  <button onClick={() => click()}>Search</button>
  {name}

   </>
  )
}

export default App