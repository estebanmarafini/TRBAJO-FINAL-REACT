import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router'
import './MessagesScreen.css'
import { getContactById } from '../../services/contactService'
import { ContactDetailContext } from '../../Context/ContactDetailContext'
import { ContactListContext } from '../../Context/ContactListContext'
import AddNewMessage from '../../Components/AddNewMessage/AddNewMessage'
import MessagesList from '../../Components/MessagesList/MessagesList'
import ContactSearchForm from '../../Components/ContactSearchForm/ContactSearchForm'
import { HiOutlineVideoCamera } from "react-icons/hi2";
import { CgChevronDown } from "react-icons/cg"
import { IoIosSearch } from "react-icons/io";
import { CiMenuKebab } from "react-icons/ci";
import { PiChatTextLight } from "react-icons/pi";
import { IoLogoWhatsapp } from "react-icons/io5";
import { BsFillChatRightTextFill } from "react-icons/bs";
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import { BsPeople } from "react-icons/bs";
import { MdOutlinePhotoLibrary } from "react-icons/md";
import { FiSettings } from "react-icons/fi";



export default function MessagesScreen() {

    const {
        contactSelected
    } = useContext(ContactDetailContext)


    const { loadingContactsState } = useContext(ContactListContext)
    return (
        <>
            <div className='contenedor-izquierdo'>
                <div className='iconos-izquierdo'>
                    <BsFillChatRightTextFill />
                    <IoChatbubbleEllipsesOutline />
                    <BsPeople />
                </div>
                   
                <div className='iconos-izquierdo'>
                     <MdOutlinePhotoLibrary />
                    <FiSettings />
                    <img className='foto-perfil' src="https://images.immediate.co.uk/production/volatile/sites/3/2017/12/yoda-the-empire-strikes-back-28a7558.jpg" alt="foto-perfil" />
                </div>
            </div>
            <div className='contenedor-medio'>
                
                <div className='contenedor-logo'>
                    <img src="../../../whatsapp-wordmark.svg" alt="logo"  className='logo'/>
                    <div className='iconos-logo'>
                        <PiChatTextLight />
                        <CiMenuKebab />
                    </div>
                </div>
                <ContactSearchForm />
            </div>

            {
                loadingContactsState
                    ? <div>Cargando..</div>
                    : <div className='pantalla-mensajes'>

                        {
                            !contactSelected
                                ? <div className='no-seleccionado' ><IoLogoWhatsapp className='logo-no' />Ningún Contacto Seleccionado</div>
                                : <>
                                    <div className='contacto-seleccionado'>
                                        <div className='foto-nombre'>
                                            <img className='contacto-avatar' src={contactSelected.contact_avatar} alt={contactSelected.contact_name} />
                                            <h2 className='contacto-nombre'> {contactSelected.contact_name}</h2>
                                        </div>
                                        <div className='seleccionado-iconos'>
                                            <HiOutlineVideoCamera />
                                            <CgChevronDown />
                                            <IoIosSearch />
                                            <CiMenuKebab />

                                        </div>
                                    </div>
                                    <MessagesList />
                                    <AddNewMessage />

                                </>
                        }
                    </div>
            }


        </>
    )
}
