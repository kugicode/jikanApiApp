import { useState } from 'react'
import './App.css'

function App() {
const [input, setInput] = useState('');
const [name, setName] = useState('');

const click =  async () => {
  setName(input);
  const data = await fetch(`https://api.jikan.moe/v4/anime?q=${input}`);
  const response = await data.json();
  console.log(response);
  setInput('');
}

  return (
   <>
  <h1>fuApp</h1>
  <input type="text" value={input} onChange={(e) => setInput(e.target.value)}/>
  <button onClick={click}>Search</button>
  <p>Searching for: {name}</p>
   </>
  )
}

export default App