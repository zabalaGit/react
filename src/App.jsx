import Layout from './componentes/layout/Layout';
import ItemListContainer from './componentes/productos/ItemListContainer';

import { Routes, Route } from 'react-router-dom';
import Inicio from './componentes/Inicio/Inicio';
import ItemDetalle from './componentes/productos/ItemDetalle/ItemDetalle';
import Cart from './componentes/cart/cart';
//import ProductosBD from './componentes/productosBD/ProductosBD';
import Gestion from './componentes/GestionProductos/GestionProductos';
import Login from './componentes/login/login';
import Registro from './componentes/registro/registro';
import ProtectedRoute from './componentes/ProtectedRoute/ProtectedRoute';

function App() {

  return (
    <Routes>
      <Route element={<Layout />} >
        <Route path="/" element={<Inicio/>} />
        <Route path="/productos" element={<ItemListContainer Mensaje={"Catalogo completo de productos"} />} /> 
        <Route path="/productos/:id" element={<ItemDetalle />} />

        <Route path="/carrito" element={<Cart />} />
        <Route path='/login' element={<Login />} />
        <Route path='/registro' element={<Registro />} />
        <Route path="*" element={<h1>404 - Página no encontrada</h1>} />

        <Route path="/gestion" 
          element={ 
            <ProtectedRoute rolesPermitidos={['admin']}> 
              <Gestion /> 
            </ProtectedRoute> 
          } 
        /> 
      </Route>
    </Routes>
  )
}

export default App
