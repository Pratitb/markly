import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Settings from './pages/Settings'
import Layout from './Layout'

const App = () => {

  return (
    <Layout>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/settings' element={<Settings />} />
      </Routes>
    </Layout>
  )
}

export default App
