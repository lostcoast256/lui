import clsx from "clsx"
import styles from "../styles/button.module.css"

export default function Button({title, disabled, handleClick}){
    

    const className = clsx(
        styles.button,
        styles.button_primary,
    )

    return (<>
        <button className={className} disabled={disabled} onClick={handleClick}>{title}</button>
    </>)
}