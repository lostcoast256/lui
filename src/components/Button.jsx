import React  from "react"
import clsx from "clsx"
import styles from "../styles/button.modules.css"

export default function Button({title, disabled, variant, handleClick}){
    
    const className = clsx(styles.button, {
        variant: `button-${variant}`,
        disabled: "button-disabled"
    })
    
    return (<>
        <button className={className} disabled={disabled} onClick={handleClick}>{title}</button>
    </>)
}