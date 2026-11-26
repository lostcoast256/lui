import clsx from "clsx"
import styles from "../styles/button.module.css"

export default function Button({title, type="primary", onClick, disabled=false}){
    

    const className = clsx(
        styles["button"],
        styles[`button_${type}`],
    )

    return (<>
        <button className={className} onClick={onClick} disabled={disabled}>{title}</button>
    </>)
}