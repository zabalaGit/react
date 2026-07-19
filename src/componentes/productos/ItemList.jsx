import Item from "./Item";

function ItemList({ productos }) {
  const disponibles = productos.filter((producto) => producto.stock>0);

  if (disponibles.length === 0) {
    return <p>No hay productos disponibles</p>;
  }

  //id, nombre, precio, stock, imagen
  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
      {disponibles.map((producto) => (
        <Item key={producto.id}  {...producto} />
      ))}
    </div>
  );
}

export default ItemList;