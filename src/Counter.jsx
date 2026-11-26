import { useState } from "react";
import Button from "./components/Button";

export default function Counter() {
    const [count, setCount] = useState(0);

    return (<>
    <Button title={count + " clicks"} variant="primary" onClick={() => setCount((prev) => prev + 1) }/>
    </>);
}