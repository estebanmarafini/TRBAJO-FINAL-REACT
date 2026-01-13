import React, {  useContext } from 'react'
import { ContactDetailContext } from '../../Context/ContactDetailContext'
import './AddNewMessage.css'
import { IoMdSend } from "react-icons/io";

export default function AddNewMessage() {
    const {addNewMessage} = useContext(ContactDetailContext)

    function handleSubmitNewMessage (event){
        event.preventDefault()
        const message = event.target.mensaje.value
        addNewMessage(message)

    }
    return (
        <form onSubmit={handleSubmitNewMessage} className='form-agregar-mje'>
            
            <textarea id='mensaje' className='campo-mje' placeholder='Escribe un mensaje'></textarea>
            <button className='boton-mensaje'><IoMdSend  className='icono-enviar'/></button>
        </form>
    )
}
