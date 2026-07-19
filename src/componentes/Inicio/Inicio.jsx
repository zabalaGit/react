import ItemListContainer from "../productos/ItemListContainer";

function Inicio(){
    return (
        <>
            <h2>Gran barata!!!</h2>
            <ItemListContainer Mensaje={"solo por hoy.."} Destacados={true} />
        </>
    );
}

export default Inicio;