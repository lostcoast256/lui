import clsx from "clsx";
import styles from '../styles/inputtextarea.module.css'

export default function InputArea({id, placeholder, name = id, state="idle", required = false,}){
    const className = clsx(
        "input-text", `input-${state}`
    )
    
    return (<>
        <input className={className} type="text" name={name} id={id} placeholder={placeholder} required={required} />
    </>)
}