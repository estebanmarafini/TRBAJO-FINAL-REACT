import React, { useContext } from 'react'

import { ContactListContext } from '../../Context/ContactListContext'
import ContactSearchForm from '../../Components/ContactSearchForm/ContactSearchForm'

export default function ChatScreen() {


  return (
    <div >
        <h1>Pantalla de contactos</h1>
        <ContactSearchForm/>
    </div>
  )
}
