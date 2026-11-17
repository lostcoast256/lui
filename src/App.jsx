import { useState } from "react"
import Counter from "./Counter"
import Button from "./components/Button"
import InputArea from "./components/InputTextArea"
import AlertBanner from "./components/AlertBanner"

export default function App() {
  const [count, setCount] = useState(0)
  
  return (<>
  <h1>LUI: a barebones UI-kit</h1>
  <AlertBanner variant="warning" onClick={() => console.log("Banner is \"closed\"")}>Work in progress, as usual</AlertBanner>
  <h2>Coming from the brightest mind in Ravenholm</h2>
  <p>Insert Lorem Ipsum</p>
  <Button title="untitled" disabled/>
  <Counter />
  <div>
  <InputArea id={"foo"} placeholder={"placeholder text"} />
  <InputArea id={"foo"} placeholder={"placeholder text"} />
  </div>
  </>)
}