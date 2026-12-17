import { useState } from "react"
import InputArea from "./components/InputTextArea"

export default function InoputSample() {
  const [inputState, changeInputState] = useState("idle")
    
    function errorOut(e) {
      if (e.target.value.length === 0) {
        changeInputState('idle')
      }
      else {
      changeInputState('error')}
    }
  
  return (<>
  <div>
    <InputArea id="foo" state={inputState} placeholder={"placeholder text"} labelText="Error state check" onChange={errorOut}/>
    <InputArea id="bar" placeholder={"This input does not change."}/>
  </div>
  </>)
}