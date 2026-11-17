import clsx from "clsx"
import styles from '../styles/alertbanner.module.css'

export default function AlertBanner({variant, children, onClick = () => {}, icon = null}){
    const className = clsx(
        styles.banner,
        styles.banner_variant)

    return (<>
        <div className={className}>
            {icon && <img src={'/public/icons/'+icon+'.svg'} />} {children}
            <img src='/public/icons/close.svg' aria-label="Close" onClick={onClick}/>
        </div>
    </>)
}