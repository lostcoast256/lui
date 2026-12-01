import Button from './Button'

export default function Modal({isOpen, onClose, children}) {
    if (!isOpen) return null

    return (<>
        <div className="modalWindow-container">
            {children}
            <Button title="Close me" onClick={onClose} />
        </div>
    </>)
}