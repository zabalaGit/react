import React, { useState, useEffect } from 'react'; 
import { getFirestore, collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";

const ProductosBD = () => {
    const [productos, setProductos] = useState([]);
    
    useEffect(() => {
        const prodDB = collection(db, "productos"); //importante: aca va el nombre de la collection..
        getDocs(prodDB).then((resp) => {
            setProductos(
                resp.docs.map((doc) => {
                    return { ...doc.data(), id: doc.id };
                }),
            );
        });
    }, []);

  return (
    <div>
        <h2>Productos de la BD</h2>
        <div className="lista-productos"> 
            {productos.map(prod => ( 
                <div key={prod.id} > 
                    <img src={prod.imagen} alt={prod.nombre} style={{ width: '100px' }} /> 
                    <h3>{prod.nombre}</h3> 
                    <p>Categoría: {prod.categoria}</p> 
                    <p>Precio: ${prod.precio}</p> 
                    <p>Stock: {prod.stock} unidades</p> 
                    <hr /> 
                </div> 
            ))} 
        </div> 
    </div> 
  );
};

export default ProductosBD;
