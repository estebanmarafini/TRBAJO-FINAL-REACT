import React, { useContext } from 'react'
import { Link } from 'react-router'
import { ContactListContext } from '../../Context/ContactListContext'
import AddContact from '../AddContact/AddContact'

function ContactListFiltered({ PropNombre, limpiar }) {

    

    const {
        contactState
    } = useContext(ContactListContext)

    const listaFiltrada = contactState.filter(function (contact) { return contact.contact_name.includes(PropNombre) })

    return (
        <>
            {listaFiltrada.length > 0 ?
                listaFiltrada.map(
                    function (contact) {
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
                : <AddContact contacto={PropNombre} limpiar={limpiar}/>}
        </>
    )




}

export default ContactListFiltered