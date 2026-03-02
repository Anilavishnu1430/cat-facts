
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Headers from './components/Headers'
import LandingPage from './pages/LandingPage'
import Cat from './pages/Cat';

function App() {
 

  return (
    <>
      <Headers/>
      <Routes>
         <Route path='/' element={<LandingPage/>}/>
         <Route path='/cat' element={<Cat/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
