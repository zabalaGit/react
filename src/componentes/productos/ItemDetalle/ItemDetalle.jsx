import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Item from "../Item";


import { doc, getDocs, query, collection, where } from "firebase/firestore"; 
import { db } from "../../../firebase/config"; 

const ItemDetalle = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);

  useEffect(() => {
    if (!id) return;

    //para buscar por el id del campo de la coleccion..
    const consultaId = query(
      collection(db, "productos"),
      where("id", "==", Number(id)) 
    );

    getDocs(consultaId)
      .then((resp) => {
        if (resp.empty) {
          console.log("no se encontró el producto")
          return;
        }

        const productoEncontrado = resp.docs[0];
        setProducto({...productoEncontrado.data(), idFirestore: productoEncontrado.id});

      })
      .catch((error) => console.log(error));
  }, [id]);


  if (!producto) {
    return <h2>Cargando detalle del producto...</h2>;
  }

  if (!producto.id) {
    return <h2>Producto no encontrado.</h2>;
  }

  return (
    <div>
      <h2>Detalle del Producto</h2>
      <Item {...producto} ></Item>
    </div>
  );
};

export default ItemDetalle;
