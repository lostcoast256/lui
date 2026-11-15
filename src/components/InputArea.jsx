import clsx from "clsx";

export default function InputArea({id, placeholder, state="idle", required = false,}){
    const className = clsx(
        "input-text", `input-${state}`
    )
    
    return (<>
        <input className={className} type="text" name={id} id={id} placeholder={placeholder} required={required} />
    </>)
}