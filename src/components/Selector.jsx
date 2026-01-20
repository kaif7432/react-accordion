 import {useState} from 'react'

function Selector({selection,setSelection}){

      
    const changeSelection = ()=>{
        
        setSelection(selection==="single"?"multi":"single") ;
    }
      return (
        <>
           {selection==="single" && <button  className="bg-green-500 mx-150 my-10 p-3 rounded-2xl" onClick={changeSelection} >Enable multiple selection </button>  }   
           {selection==="multi" && <button  className="bg-red-500 mx-150 my-10 p-3 rounded-2xl"  onClick={changeSelection}>Enable single selection </button> } 
        </>
      )
} 

export default Selector ;