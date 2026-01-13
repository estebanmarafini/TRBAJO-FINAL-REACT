import React from 'react'
import ContactList from '../ContactList/ContactList'
import ContactListFiltered from '../ContactList/ContactListFiltered'
import './ContactSearchForm.css'
import { useState } from 'react'
import { IoIosSearch } from "react-icons/io";


export default function ContactSearchForm() {

  const [nombre, setNombre] = useState()
  const [noBuscar, setNoBuscar] = useState(true)

  function retornaContactoBuscado(event){

    setNombre( event.target.value)
    setNoBuscar (false)

  }

  const limpiaInput = ()=> setNombre('');

  return (
    <>
    
    <form className='form-busqueda'>
      <IoIosSearch  className='icono-busqueda'/>
      <input type="text"  value={nombre}  onChange={retornaContactoBuscado} className='input-busqueda' placeholder='
      Escribe para Buscar o Agregar un contacto' />
    </form>

    {noBuscar ? <ContactList/> :
    !(nombre) ? <ContactList/> : <ContactListFiltered PropNombre={nombre} limpiar={limpiaInput}/>}
    
    </>
  )
}
