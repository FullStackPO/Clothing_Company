import './App.css'
import React from 'react'
import { route } from './app.routes.jsx'
import { RouterProvider } from 'react-router'
import { useAuth } from '../feature/auth/hooks/useAuth.js'
import { useEffect } from 'react'

const App = () => {

  const { handleGetme } = useAuth()

  useEffect(() => {
    handleGetme()
  }, [])

  return (
      <RouterProvider router={route} />
  )
}

export default App
