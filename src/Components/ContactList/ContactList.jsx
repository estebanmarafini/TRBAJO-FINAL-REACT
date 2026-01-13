import React, { useContext } from 'react'
import './ContactList.css'
import { Link } from 'react-router'
import { ContactListContext } from '../../Context/ContactListContext'

export default function ContactList() {
    const {
        contactState,
        loadingContactsState
    } = useContext(ContactListContext)

    if(loadingContactsState){
        return (
            <div>Cargando contactos...</div>
        )
    }

    if(contactState.length === 0){
        return (
            <div>No hay contactos</div>
        )
    }
  return (
    <div className='contactList'>
        {
            contactState.map(
                function (contact){
                    return (
                        <Link className='contact-item' key={contact.contact_id} to={'/chat/' + contact.contact_id + '/messages'}>
                            
                                <img className='contact-avatar' src={contact.contact_avatar} alt={contact.contact_name} />
                                <h2 className='nombre-contacto'>{contact.contact_name}</h2>
                            
                            
                                <p className='ultimo-mje'>{contact.last_message_content}</p>
                                <p className='fecha'>{`${contact.last_message_created_at.getDate()}/${contact.last_message_created_at.getMonth()+1}/${contact.last_message_created_at.getFullYear()}`}</p>
                                {
                                    contact.contact_unseen_messages > 0 &&
                                    <span className='no-leidos'>{contact.contact_unseen_messages}</span>
                                }
                                
                            
                        </Link>
                    )
                }
            )
        }
    </div>
  )
}
