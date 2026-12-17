import clsx from "clsx";
import styles from '../styles/inputtextarea.module.css';

export default function InputArea({id, placeholder, name = id, state="idle", required = false, labelText = undefined, onChange = undefined}){
    const className = clsx(
        styles["input-text"], styles[`input_${state}`]
    )
    const labelClass = clsx(
        styles["input-label"]
    )

    return (<>
        <div className="form-input">
            { labelText && <label className={labelClass} htmlFor={id}>{labelText}</label>}
            <input className={className} type="text" name={name} id={id} placeholder={placeholder} required={required} onChange={onChange}/>
        </div>
    </>)
}