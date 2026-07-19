import { useEffect, useState } from 'react';
import TarjetaContacto from './TarjetaContacto';

import { getFirestore, collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";

function Directorio() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

    useEffect(() => {
        const nosotrosDB = collection(db, "nosotros"); //importante: aca va el nombre de la collection..
        getDocs(nosotrosDB).then((resp) => {
            setUsuarios(
                resp.docs.map((doc) => {
                    return { ...doc.data()};
                }),
            );
            setCargando(false);
        });
    }, []);

  if (cargando) return <p>Cargando equipo...</p>;
  
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="row">
      {usuarios.map(user => (
        <TarjetaContacto key={user.id} {...user} />
      ))}
    </div>
  );
}

export default Directorio;