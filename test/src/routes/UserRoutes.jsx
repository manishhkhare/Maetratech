import React, { useContext } from 'react'
import { Routes, Route } from 'react-router-dom'
import UserLayout from '../layouts/UserLayout'
// import Home from '../pages/Menu'
import { AuthContext } from '../App';
import Login from '../auth/Login';
import Register from '../auth/Register';
import NotFound from '../components/NoteFound';
import Menu from '../pages/Menu';
import GoToMenu from '../pages/GoToMenu';
import Checkout from '../pages/Checkout';

export default function UserRoutes() {
    const {isLoggin }= useContext(AuthContext);
    console.log(isLoggin);
  return (
      <>
          <Routes> 
            
    
                      <Route path='/' element={<UserLayout />}>
                          <Route path="/" element={<GoToMenu />} />
                          <Route path="/menu" element={<Menu />} />

                          <Route path='Checkout' element={<Checkout />} /> 
                          <Route path="*" element={<NotFound />} />
                      </Route>
                 
                          <Route path='/Login' element={<Login />} />

              <Route path='/Register' element={<Register />} /> 
          
                   
              

    
            
      </Routes>
      </>
  )
}
