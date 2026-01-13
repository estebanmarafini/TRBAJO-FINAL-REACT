import { useState } from "react"
import ContactSearchForm from "./Components/ContactSearchForm/ContactSearchForm"
import { Route, Routes } from "react-router"
import ChatScreen from "./Screens/ChatScreen/ChatScreen"
import MessagesScreen from "./Screens/MessagesScreen/MessagesScreen"
import './global.css'
import ContactListContextProvider from "./Context/ContactListContext"
import ContactDetailContextProvider from "./Context/ContactDetailContext"


function App() {

  return (
    <>


      <Routes>
        {/* Cuando estemos en la ruta contact mostrar el h1 */}
        <Route
          element={<ContactListContextProvider />}
        >
          <Route
            path="/"
            element={
              <ContactDetailContextProvider />
            }
          >
            <Route index element={<MessagesScreen />} />
          </Route>
          <Route
            path="/chat/:contact_id"
            element={
              <ContactDetailContextProvider />
            }
          >
            <Route
              path="/chat/:contact_id/messages"
              element={
                <MessagesScreen />
              }
            />
          </Route>
        </Route>

        <Route
          path="/login"
          element={
            <h1>Soy el login</h1>
          }
        />
      </Routes>

    </>
  )
}

export default App

