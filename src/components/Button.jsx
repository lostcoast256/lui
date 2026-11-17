import clsx from "clsx"
import styles from "../styles/button.module.css"

export default function Button({title, onClick, disabled=false}){
    

    const className = clsx(
        styles.button,
        styles.button_primary,
    )

    return (<>
        <button className={className} onClick={onClick} disabled={disabled}>{title}</button>
    </>)
}