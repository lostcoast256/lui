import { useState } from "react";
import Modal from "./components/Modal";
import Button from "./components/Button";

export default function DialoguesSample() {
    const [open, setOpen] = useState(false)
    
    const handleOpen =()=> {
        setOpen(true)
    }

    const handleClose =()=>{
        setOpen(false)
    }

    return(<>
    <Button title="Demo Modal" onClick={handleOpen}/>
            <Modal isOpen={open} onClose={handleClose}>
                <h3>Are you sure you want to exit?</h3>
                <hr />
                <p>Any unsaved changes wont be saved</p>
            </Modal>
    </>)
}