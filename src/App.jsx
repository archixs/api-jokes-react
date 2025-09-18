import { useState } from 'react'
import './App.css'

function App() {
  const [joke, setJoke] = useState({
    setup: "", 
    delivery: ""
  })

  async function generateJoke() {
    const res = await fetch('https://v2.jokeapi.dev/joke/Any?type=twopart')
    const data = await res.json()

    setJoke(data)
  }

  return (
    <>
      <h1>Jokes API</h1>
      <div className="card">
        <p>{joke.setup}</p>
        <p>{joke.delivery}</p>
        <button onClick={generateJoke}>Generate joke</button>
      </div>

    </>
  )
}

export default App
