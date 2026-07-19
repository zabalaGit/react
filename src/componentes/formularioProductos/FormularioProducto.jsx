// Por ahora, es un componente súper simple. Solo muestra el HTML.

function FormularioProducto({ datosForm, manejarCambio, manejarCambioImagen, manejarEnvio, modoEdicion }) {

  const formStyle = {
    display: "flex",
    flexDirection: "column",
    maxWidth: "24rem",
    margin: "3rem auto",
    padding: "1.5rem",
    border: "1px solid #ddd",
    borderRadius: "8px",
    gap: "16px",
  };
  
  return (
    <form style={formStyle}  onSubmit={manejarEnvio}>
      <h3>{modoEdicion
        ? "Editar Producto"
        : "Agregar Nuevo Producto"}</h3>
      
      <div>
        <label>SKU del producto:</label>
        <input 
          type="number" 
          name="id"
          value={datosForm.id}
          onChange={manejarCambio}
        />
      </div>      
      
      <div>
        <label>Nombre del Producto:</label>
        <input 
          type="text" 
          placeholder="Ej: Teclado Mecánico" 
          name="nombre"
          value={datosForm.nombre}
          onChange={manejarCambio}
        />
      </div>
      <div>
        <label>Precio:</label>
        <input 
          type="number" 
          placeholder="Ej: 95" 
          name="precio"
          value={datosForm.precio}
          onChange={manejarCambio}          
        />
      </div>
      <div>
        <label>Stock:</label>
        <input 
          type="number" 
          placeholder="Ej: 5" 
          name="stock"
          value={datosForm.stock}
          onChange={manejarCambio}
        />
      </div>
      <div>
        <label>Imagen:</label>
        <input 
          type="file"
          placeholder="https://..."
          onChange={manejarCambioImagen}        
        />
      </div>
      <button type="submit">
        {
        modoEdicion
          ? "Actualizar Producto"
          : "Guardar Producto"        
        }
      </button>
    </form>
  )
}

export default FormularioProducto;
