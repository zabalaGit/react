import React, { useState, useEffect } from 'react'; 
import { db } from '../../firebase/config'; 
import { collection, getDocs, deleteDoc, doc, addDoc, updateDoc } from "firebase/firestore"; 
import FormularioProducto from '../formularioProductos/FormularioProducto';

const Gestion = () => { 
    const [productos, setProductos] = useState([]); 

    const estadoInicialForm = {
        id: "",
        nombre: "",
        categoria: "",
        precio: "",
        stock: "",
        detalle: "",
        imagen: "",
        destacado: false
    };
    const [datosForm, setDatosForm] = useState(estadoInicialForm);  

    const [loading, setLoading] = useState(false);

    const [imagenFile, setImagenFile] = useState(null);

    const manejarCambio = (evento) => {
        const { name, value } = evento.target;
        setDatosForm({
            ...datosForm,
            [name]: value
        });
    };    

    const manejarCambioImagen = (evento) => {
        setImagenFile(evento.target.files[0]);
    }

    const cargarProductos = async () => {
      const productosRef = collection(db, "productos");
      const resp = await getDocs(productosRef);

      setProductos(resp.docs.map((doc) => ({ ...doc.data(), idFirestore: doc.id })));
    };


    useEffect(() => {
      cargarProductos();
    }, []); 


    const handleDelete = async (id) => {
      const confirmacion = window.confirm("¿Está seguro de que desea eliminar este producto?",);
      if (confirmacion) {
        const docRef = doc(db, "productos", id);
        await deleteDoc(docRef);
        // Actualizamos el estado local para reflejar el cambio en la UI inmediatamente.
        setProductos(productos.filter((prod) => prod.id !== id));
        alert("Producto eliminado.");
      }

      await cargarProductos();
    }; 

    const [productoAEditar, setProductoAEditar] = useState(null);

    const manejarEditar = (producto) => {
      setProductoAEditar(producto);
      setDatosForm(producto)
    };

    const modoEdicion = productoAEditar !== null;

    const manejarEnvio = async (evento) => {
      evento.preventDefault();
      // Validamos que el usuario haya seleccionado una imagen
      if (!imagenFile && !productoAEditar) {
        alert("Por favor, selecciona una imagen para el producto.");
        return;
      }

      setLoading(true);
      
      let urlImagen = datosForm.imagen;

      try {

        if (imagenFile) {
          console.log("Subiendo imagen a Imgbb...");

          const apiKey = "b71d87459bf36d2909210dc9accf2e54"; // ojo..
          const formData = new FormData();
          formData.append("image", imagenFile);

          const respuestaImgbb = await fetch(
            `https://api.imgbb.com/1/upload?key=${apiKey}`,
            {
              method: "POST",
              body: formData,
            },
          );

          const datosImgbb = await respuestaImgbb.json();

          if (datosImgbb.success) {
            console.log("Imagen subida con éxito. URL:", datosImgbb.data.url);
            urlImagen = datosImgbb.data.url;
          } else {
            throw new Error("La subida de la imagen a Imgbb falló.");
          }
        }

        const productoCompleto = {
          ...datosForm,
          id: Number(datosForm.id),
          imagen: urlImagen,
        };

        console.log("Enviando los datos a firebase..", productoCompleto);
        const productosCollection = collection(db, "productos");

        if (productoAEditar) {
          const docRef2 = doc(db, "productos", productoAEditar.idFirestore);

          await updateDoc(docRef2, productoCompleto);
          alert("Producto actualizado correctamente");

        } else {
          await addDoc(productosCollection, productoCompleto);
          alert("Producto guardado correctamente");

        }

        await cargarProductos();
        setDatosForm(estadoInicialForm);
        setImagenFile(null);
        setProductoAEditar(null);

      } catch (error) {
        console.error("Error en el proceso de envío:", error);
        alert("Hubo un error al subir la imagen. Por favor, intentá de nuevo.");
      }
    };



    return (
      <div>
        <h2>Gestión de Productos</h2>
        
        <hr />
        <FormularioProducto 
          datosForm={datosForm}
          manejarCambio={manejarCambio}
          manejarCambioImagen={manejarCambioImagen}  
          manejarEnvio={manejarEnvio}      
          modoEdicion={modoEdicion}
        />

        <hr />
        <h3>Lista de Productos</h3>
        <ul>
          {productos.map((prod) => (
            <li key={prod.id}>
              {prod.nombre} - ${prod.precio}
                <button onClick={() => manejarEditar(prod)}>Editar</button>
                <button onClick={() => handleDelete(prod.idFirestore)} style={{ marginLeft: '10px' }}>Eliminar</button> 
            </li>
          ))}
        </ul>
      </div>
    ); 
}; 
export default Gestion; 
