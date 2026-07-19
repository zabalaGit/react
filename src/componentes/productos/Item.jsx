import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
/*import { Contador } from '../contador/Contador';*/

function Item({ id, nombre, precio, stock, imagen  }) {//
  const [favorito, setFavorito] = useState(false);
  
  const producto = { id, nombre, precio, stock, imagen };  

  const [cantidad, setCantidad] = useState(1); 
  
  const incrementar = () => {
    if (cantidad < stock) {
      setCantidad(cantidad+1);
    }
  };
  
 
  const decrementar = () => {
    if (cantidad > 1) {
      setCantidad(cantidad - 1);
    }
  };
   


  // Lógica del Carrito 
  const { addToCart, getCantidadActual } = useCart(); // Traemos la función del contexto 
 
  const handleAddToCart = () => { 
    addToCart(producto, cantidad); 
    alert(`Agregaste ${cantidad} unidades de ${nombre} al carrito.`); 
  }; 

  const cantidadActual = getCantidadActual(producto.id); 



  return (
    <div style={{ border: "1px solid gray", padding: "10px", width: "300px" }}>
      <img src={imagen} width="100%" height="150px" />

      <h3>{nombre}</h3>
      <p>$: {precio}</p>
      <p>disponibles: {stock}</p>
      <p><Link to={`/productos/${id}`}>Ver mas info</Link></p>

      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '10px 0' }}>
      <button onClick={decrementar}>-</button>
      <p style={{ margin: '0 10px' }}>Cantidad: {cantidad}</p>
      <button onClick={incrementar}>+</button>
      </div>

      <button className="btn btn-primary" onClick={handleAddToCart}> 
        Agregar al carrito 
      </button>


      <p style={{ cursor: "pointer", fontSize: "20px" }}
        onClick={() => setFavorito(!favorito)}
      >
        {favorito ? "⭐" : "☆"}
      </p>
    
      <h5>agregaste {cantidadActual} unidades al carrito</h5>
    </div>
    
  );
}

export default Item;