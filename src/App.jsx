import { useState } from 'react'
import Invitation from './components/Invitation'
import Accepted from './components/Accepted'
import './App.css'

export default function App() {
  const [accepted, setAccepted] = useState(false)

  return accepted
    ? <Accepted />
    : <Invitation onAccept={() => setAccepted(true)} />
}
