import clsx from "clsx"
import styles from '../styles/alertbanner.module.css'

export default function AlertBanner({variant, children, onClick = () => {}, icon = undefined}){


    const className = clsx(
        styles['banner'],
        styles[`banner_${variant}`])

    return (<>
        <div className={className}>
            {icon && <img src={'/icons/'+icon+'.svg'} />} {children}
            <img src='/icons/close.svg' aria-label="Close" onClick={onClick}/>
        </div>
    </>)
}