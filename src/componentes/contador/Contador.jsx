import { useState } from 'react';

export function Contador() {

    //const [NombreVariable, NombrefunciónCambiaEstado] = useState(valor Inicial)
    const [contador, setContador] = useState(0);

    const incrementar = () => {
        setContador(contador + 1); //¡Usamos la función para actualizar el estado!
    };

    const decrementar = () => {
        if (contador===0){
            setContador(0)
        } else {
            setContador(contador - 1)
        }
    };

    return (
        <div>
            <span>Cantidad: {contador}</span>
            <button onClick={decrementar}>-1</button>
            <button onClick={incrementar}>+1</button>
        </div>
    );

}