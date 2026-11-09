import clsx from "clsx"
/* cn: Critical, warning, success */

export default function AlertBanner({text, variant, closeWindow = () => {}, icon = null}){
    const className = clsx(
        'banner',
        `banner-${variant}`)

    return (<>
        <div className={className}>
            {icon && <img src={'/public/icons/'+icon+'.svg'} />} {text}
            <img src='/public/icons/close.svg' alt="close button" onClick={closeWindow}/>
        </div>
    </>)
}