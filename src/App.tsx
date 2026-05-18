
import { RouterProvider } from 'react-router-dom'
import './App.css'
import { router } from './Routes'
import {ToastContainer} from 'react-toastify'

function App() {


  return (
   <>
   <ToastContainer/>
   <RouterProvider router={router}/>
   </>
  )
}

export default App
