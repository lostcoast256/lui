import Counter from "./Counter"
import Button from "./components/Button"
import AlertBanner from "./components/AlertBanner"
import DialoguesSample from "./DialoguesSample"
import InputSample from "./InputSample"

export default function App() {

  return (<>
  <AlertBanner icon="warning" variant="warning" onClick={() => console.log("Banner is \"closed\"")}>Work in progress, as usual</AlertBanner>
  <AlertBanner variant="error">ERROR: This is unusable.</AlertBanner>
  
  <h1>LUI: a barebones UI-kit</h1>
  <h2>Coming from the brightest mind in Ravenholm</h2>
  <p>Insert Lorem Ipsum</p>
  <div>
    <Button title="Primary button"/>
    <Button title="Disabled button" disabled/>
    <Button type="outline" title="Outline button"/>
    <Button type="outline" title="Disabled outline button" disabled/>
  </div>
  <Counter />
  <div>
    <h2> Inputs sample </h2>
    <InputSample />
  </div>
  <div>
    <h2>Modal sample</h2>
    <DialoguesSample/>
  </div>
  </>)
}