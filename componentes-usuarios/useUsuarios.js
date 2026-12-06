// Hook personalizado que se encarga de la carga de usuarios desde la API
import { useState } from 'react';

export function useUsuarios(url = 'http://localhost:3000/api/usuarios') {
    // Estado con la lista de usuarios que llega de la API
    const [usuarios, setUsuarios] = useState([]);

    // Petición GET a la API y guardado del resultado en el estado
    function cargarUsuarios() {
        fetch(url)
            .then(res => res.json())
            .then(datos => setUsuarios(datos));
    }

    // Devuelve los datos y la función para que los use el componente principal
    return { usuarios, cargarUsuarios };
}