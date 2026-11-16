import Counter from "./Counter"
import Button from "./components/Button"
import InputArea from "./components/InputArea"

export default function App() {
  return (<>
  <h1>LUI: a barebones UI-kit</h1>
  <h2>Coming from the brightest mind in Ravenholm</h2>
  <p>Insert Lorem Ipsum</p>
  <Counter /> <Button title="untitled" disabled/>
  <div>
  <InputArea id={"foo"} placeholder={"placeholder text"} />
  <InputArea id={"foo"} placeholder={"placeholder text"} />
  </div>
  </>)
}