import { Link } from "react-router-dom";
import { useCart } from '../../context/CartContext'; 
import { useAuth } from '../../context/AuthContext';


function Header() {

  const { getCartQuantity } = useCart();  
  const { user, logout } = useAuth();

  const totalItems = getCartQuantity(); 

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <a className="navbar-brand" href="#">Mini React Shop</a>

        <ul className="navbar-nav ms-auto">
          <li className="nav-item"><Link className="nav-link" to="/">Inicio</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/productos">Productos</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/carrito">Carrito: {totalItems > 0 && <span>{totalItems}</span>}</Link></li>
        
          {user ? (
            <>{/* Mostrar Gestion SOLO si el usuario es admin */}
              {user.rol === 'admin' && (
                <li className="nav-item"><Link className="nav-link" to="/gestion">Gestión Productos</Link></li>)}
              <span>¡Hola, {user.email}!</span>
              <button onClick={logout}>Cerrar Sesión</button>
            </>
          ) : (
            <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
          )}        
        
        </ul>
      </div>
    </nav>
  );
}

export default Header;