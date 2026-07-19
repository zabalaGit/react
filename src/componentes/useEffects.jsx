import { useState, useEffect } from "react"; // Importamos los hooks juntos! 

function Contador() { 
    const [contador, setContador] = useState(0); 
    useEffect(() => { 
        //console.log("El componente se renderizó o el contador cambió."); 
    }, [contador]); // <-- la variable contador, es una dependencia para useEffect... puedo tener varios, es un array

    return ( 
        <div style={{ margin: "20px", padding: "15px", border: "1px solid black" }}> 
            <h3>Ejemplo sencillo de useEffect</h3> 
            <p>Valor actual: {contador}</p> 
            <button onClick={() => setContador(contador + 1)}>Sumale +1</button> 
            <button onClick={() => setContador(contador - 1)}>Restale -1</button> 
        </div>
    );
}
export default Contador; 