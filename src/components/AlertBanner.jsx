import clsx from "clsx"
import styles from '../styles/alertbanner.module.css'

export default function AlertBanner({variant, children, onClick = () => {}, icon = undefined}){


    const className = clsx(
        styles['banner'],
        styles[`banner_${variant}`])

    return (<>
        <div className={className}>
            <div className={styles['left-side']}>
                {icon && <img className={styles['icon']} src={'/icons/'+icon+'.svg'} />}
                <div className={styles['banner_content']}>
                 {children}
                </div>
            </div>
            <img className={styles['icon']} src='/icons/cross.svg' aria-label="Close" onClick={onClick}/>
        </div>
    </>)
}