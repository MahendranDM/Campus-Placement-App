import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AddRegistration from './components/AddRegistration'
import SearchRegistration from './components/SearchRegistration'
import DeleteRegister from './components/DeleteRegister'
import ViewRegistration from './components/ViewRegistration'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <AddRegistration/>
<SearchRegistration/>
<DeleteRegister/>
<ViewRegistration/>


    </>
  )
}

export default App
