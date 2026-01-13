import React, { useContext } from 'react'
import { ContactDetailContext } from '../../Context/ContactDetailContext'
import './MessagesList.css'
import { BiCheckDouble } from "react-icons/bi";

const MessagesList = () => {

    const {contactSelected} = useContext(ContactDetailContext)
  return (
    <>
    <div className='contenedor-mensajes'>
    {
        contactSelected.messages.map((contact) => {
            return (
                
                <div key={contact.messages_id} className={contact.send_by_me == true?'mje-enviado':'mje-recibido'}>
                    <p className='mensaje-texto'>{contact.message_content}</p>
                    <div className='mensaje-hora'>
                    <p >{`${contact.message_created_at.getHours()}:${contact.message_created_at.getMinutes()}`}</p>
                    <BiCheckDouble className='icono-tilde'/>
                    </div>
                </div>
                
            );
        })
    }
    </div>
    </>
  )
}

export default MessagesList