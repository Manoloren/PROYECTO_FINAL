// Componente que dibuja la lista de usuarios que recibe por props
import React from 'react';

const estiloLista = {
    listStyle: 'none',
    margin: 0,
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
};

const estiloFila = {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    width: '520px',
    boxSizing: 'border-box',
    padding: '12px 16px',
    backgroundColor: '#F9FAFB',
    border: '1px solid #D1D5DB',
    borderRadius: '8px'
};

const estiloImagen = {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    objectFit: 'cover'
};

export function ListaUsuarios({ usuarios = [] }) {
    return (
        <ul style={estiloLista}>
            {usuarios.map(u => (
                <li key={u.id} style={estiloFila}>
                    <img src={u.urlImagen} alt={`Foto de ${u.nombre} ${u.apellidos}`} style={estiloImagen} />
                    <div>
                        <div style={{ fontSize: '18px', fontWeight: 600, color: '#111827' }}>
                            {u.nombre} {u.apellidos}
                        </div>
                        <div style={{ fontSize: '16px', color: '#4B5563' }}>
                            Fecha de nacimiento: {u.fechaNacimiento}
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    );
}