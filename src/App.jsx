import { Outlet } from 'react-router'
import './App.css'
import Footer from './components/footer/Footer'
import Navbar from './components/navbar/Navbar'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {

  return (
    <div>
        <div className='flex flex-col min-h-screen'>
          <Navbar></Navbar>
          <div className='flex-1 mx-auto w-full'>
            <Outlet key={location.pathname}></Outlet>
          </div>
          <Footer></Footer>
        </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  )
}

export default App
