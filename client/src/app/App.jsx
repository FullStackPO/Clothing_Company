import React from 'react'
import './App.css'
import { route } from './app.routes.jsx'
import { RouterProvider } from 'react-router'
import { Provider } from 'react-redux'
import { store } from './app.store.js'

const App = () => {
  return (
    <Provider store={store}>
      <RouterProvider router={route} />
    </Provider>
  )
}

export default App
