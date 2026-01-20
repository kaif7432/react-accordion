 import {useState} from 'react'


function Options({selection}){
   const   contents = [
                  {question : "What are accordion components?",answer:"Accordion components are user interface elements used for organizing and presenting content in a collapsible manner. They typically consist of a header, content, and an expand/collapse action.",id:1} ,

                   {question : "What are they used for?",answer:"They are commonly employed in various contexts, including FAQs, product descriptions, navigation menus, settings panels, and data tables, to save screen space and provide a structured and user-friendly interface for presenting information or options.",id:2} ,

                   {question : "Accordion as a musical instrument",answer:"The accordion is a musical instrument with a keyboard and bellows. It produces sound by air passing over reeds when the player expands or compresses the bellows, used in various music genres.",id:3} 
                    
                       ] ;

    const [multiple,setMultiple] = useState([])     ;             
     const [selected, setSelected] = useState(null) ;
     const handleSingleSelected = (getContentId)=>{
            setSelected(selected!==getContentId?getContentId:null)
     }

     const handleMultiple =(getContentId)=>{
         let copy_multiple = [...multiple]
         let currentIndex = copy_multiple.indexOf(getContentId)

         if(currentIndex === -1)copy_multiple.push(getContentId) ;
         else copy_multiple.splice(currentIndex,1) ;

         setMultiple(copy_multiple) ;
     }

    return (
        <>
        <div className="max-w-2xl mx-auto px-4">
                  {
            contents.map((content)=>{
                return(
                       <div key={content.id}>
                  <button  onClick={()=>selection!=="multi"?handleSingleSelected(content.id):handleMultiple(content.id)} className="bg-yellow-400 p-3 rounded-2xl m-3 "  >
                    <p><b>{content.question}</b></p>
                {selection==="multi"?
                 multiple.indexOf(content.id) !==-1 && <p>{content.answer}</p> : selected===content.id && <p>{content.answer}</p>
                 }
                 
                </button>
                </div>
                )
               
              
            })
          }
        </div>
        
              
        </>
    )
}
export default Options;