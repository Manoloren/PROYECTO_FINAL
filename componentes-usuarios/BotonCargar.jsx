import React from 'react';

const estiloBoton = {
    backgroundColor: '#1D4ED8',
    color: '#FFFFFF',
    border: 'none',
    borderRadius: '8px',
    padding: '12px 24px',
    minHeight: '44px',
    fontSize: '16px',
    fontWeight: 600,
    cursor: 'pointer'
};

export function BotonCargar({ onCargar, texto = 'Mostrar usuarios' }) {
    return (
        <button style={estiloBoton} onClick={onCargar}>
            {texto}
        </button>
    );
}