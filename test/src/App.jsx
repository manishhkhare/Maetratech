
import { createContext, useState } from 'react';
import './App.css'

import UserRoutes from './routes/UserRoutes'
export const AuthContext = createContext();

function App() { 
  const isLoggin = true; 
  const [cart, setCart] = useState({});
  const [order, setOrder] = useState(null);

  return<>
    <AuthContext.Provider value={{ isLoggin, cart, setCart, order, setOrder }}>
      <UserRoutes />;
    </AuthContext.Provider>
  </>

}
  export default App;
