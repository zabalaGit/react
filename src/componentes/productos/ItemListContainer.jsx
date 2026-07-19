import { useEffect, useState } from "react";
import ItemList from "./ItemList";

import { getFirestore, collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";


function ItemListContainer({ Mensaje, Destacados }) {
  const [producto, setProducto] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

    useEffect(() => {
        const prodDB = collection(db, "productos"); //es el nombre de la collection..
        getDocs(prodDB).then((resp) => {
            setProducto(
                resp.docs.map((doc) => {
                    return { ...doc.data() }; 
                }),
            );
            setCargando(false);
        });
    }, []);


  if (cargando) return <p>Cargando productos..</p>;

  // Renderizado condicional
  if (error) return <p>Error: {error}</p>;

  const productosAMostrar = (Destacados) ? producto.filter(prod => prod.destacado==1) : producto;

  return (
    <>
    <div>
      <h2>{Mensaje}</h2>
      <div>
        <ItemList productos={productosAMostrar} />
      </div>
    </div>
    </>
  );
}

export default ItemListContainer;