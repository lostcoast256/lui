import clsx from "clsx";

export default function InputArea({id, placeholder, handleChange, required = false,}){
    const className = clsx(
        "input-text", `input-${variant}`
    )
    
    return (<>
        <input className={className} type="text" name={id} id={id} placeholder={placeholder} required={required} onChange={handleChange} />
    </>)
}