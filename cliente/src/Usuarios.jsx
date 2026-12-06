// Componente principal: usa los tres componentes del paquete componentes-usuarios
import { useUsuarios, BotonCargar, ListaUsuarios } from 'componentes-usuarios';

function Usuarios() {
    // El hook carga los usuarios y nos da la función para lanzarlo
    const { usuarios, cargarUsuarios } = useUsuarios();

    return (
        <div style={{ padding: '56px 64px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '24px' }}>
            <h2 style={{ margin: 0, fontSize: '32px', fontWeight: 700, color: '#111827' }}>
                Listado de usuarios
            </h2>

            <BotonCargar onCargar={cargarUsuarios} />

            <ListaUsuarios usuarios={usuarios} />
        </div>
    );
}

export default Usuarios;