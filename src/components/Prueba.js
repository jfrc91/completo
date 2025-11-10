let persona;
    useEffect(() => {
        // Simular una llamada a la API para obtener datos de la persona
        const fetchData = async () => {
            try {
                const response = await fetch('/api/persona');
                const data = await response.json();
                persona = data;
            } catch (error) {
                console.error('Error al obtener los datos de la persona:', error);
            }
        };

        fetchData();
    }, []);

let nombre = persona ? persona.nombre : 'Cargando...';

let edad = persona ? persona.edad : 'Cargando...';

let direccion = persona ? persona.direccion : 'Cargando...';

let telefono = persona ? persona.telefono : 'Cargando...';

let correo = persona ? persona.correo : 'Cargando...';

let ocupacion = persona ? persona.ocupacion : 'Cargando...';

let intereses = persona ? persona.intereses : 'Cargando...';

let biografia = persona ? persona.biografia : 'Cargando...';

export default function Prueba() {
    return (
        <div>
            <h1>Perfil de la Persona</h1>
            <p><strong>Nombre:</strong> {nombre}</p>
            <p><strong>Edad:</strong> {edad}</p>
            <p><strong>Dirección:</strong> {direccion}</p>
            <p><strong>Teléfono:</strong> {telefono}</p>
            <p><strong>Correo Electrónico:</strong> {correo}</p>
            <p><strong>Ocupación:</strong> {ocupacion}</p>
            <p><strong>Intereses:</strong> {intereses}</p>
            <p><strong>Biografía:</strong> {biografia}</p>
        </div>
    );
}

let grupos;
let ultimoAcceso;
let estatus;
let roles;
let formatoUltimoAcceso = (usuario) => {
    if (!usuario.ultimoAcceso) return 'Nunca';
    const fecha = new Date(usuario.ultimoAcceso);
    return fecha.toLocaleDateString() + ' ' + fecha.toLocaleTimeString();
};

let activo;
let matriculado;
let completado;
let estadoCurso;
let progreso;
let inicio_grupo;
let fin_grupo;
let calificacion;
let comentarios;