import { useState } from 'react'
import Selector from "./components/Selector.jsx"
import Options from "./components/Options.jsx"
import './App.css'

function App() {
  const [selection,setSelection] =  useState("single") ;

  return (
    <>
      <Selector selection={selection} setSelection={setSelection}/>
      <Options selection={selection}/>
    </>
  )
}

export default App
