import clsx from "clsx";
import styles from '../styles/inputtextarea.module.css'

export default function InputArea({id, placeholder, name = id, state="idle", required = false,}){
    const className = clsx(
        styles["input-text"], styles[`input_${state}`]
    )
    
    return (<>
        <input className={className} type="text" name={name} id={id} placeholder={placeholder} required={required} />
    </>)
}