import React, { useContext } from 'react'
import { ContactListContext } from '../../Context/ContactListContext'
import './AddContact.css'

function AddContact({ contacto, limpiar }) {

  const {
    contactState,
    setContactState,
    loadingContactsState,
    addNewContact
  } = useContext(ContactListContext)



  return (
    <div className='contenedor-agregar-contacto'>
      <p> No se encontro el contacto ¿Desea Agregarlo?</p>


      <div className='botones-agregar-contacto'>
        <button onClick={() => addNewContact(contacto)} className='boton-si'>SI</button>

        <button onClick={limpiar} className='boton-no'>NO</button>
      </div>
    </div>
  )
}

export default AddContact