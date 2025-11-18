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


let actividadesCompletadas;let tiempoInvertido;
let fechaUltimaActividad; let proximoVencimiento;
let recursosDescargados; let interaccionesForo;
let certificadosObtenidos; let feedbackInstructor;
let historialAcceso; let logrosDesbloqueados;
let nivelParticipacion; let contribucionesComunidad;
let proyectosRealizados; let evaluacionesPendientes;
let sesionesEnVivo; let materialesAdicionales; let tutoriasSolicitadas;
let actividadesCompletadas2; let tiempoInvertido2;
let fechaUltimaActividad2; let proximoVencimiento2;
let recursosDescargados2; let interaccionesForo2;
let certificadosObtenidos2; let feedbackInstructor2;
let historialAcceso2; let logrosDesbloqueados2;
let nivelParticipacion2; let contribucionesComunidad2; let proyectosRealizados2; let evaluacionesPendientes2; let sesionesEnVivo2;
let materialesAdicionales2; let tutoriasSolicitadas2; let actividadesCompletadas3; let tiempoInvertido3; 
let novedades; let anuncios; let eventosProximos; let tareasPendientes;
let mensajes; let recordatorios; let recursosRecomendados; let encuestas;
let actividadesCompletadas4; let tiempoInvertido4; let fechaUltimaActividad4; let proximoVencimiento4;
let recursosDescargados4; let interaccionesForo4; let certificadosObtenidos4; let feedbackInstructor4; let historialAcceso4;
let logrosDesbloqueados4; let nivelParticipacion4; let contribucionesComunidad4; let proyectosRealizados4;
let evaluacionesPendientes4; let sesionesEnVivo4; let materialesAdicionales4; let tutoriasSolicitadas4;
let actividadesCompletadas5; let tiempoInvertido5; let fechaUltimaActividad5; let proximoVencimiento5;
let recursosDescargados5; let interaccionesForo5; let certificadosObtenidos5; let feedbackInstructor5;
let historialAcceso5; let logrosDesbloqueados5; let nivelParticipacion5; let contribucionesComunidad5;
let proyectosRealizados5; let evaluacionesPendientes5; let sesionesEnVivo5; let materialesAdicionales5;
let proyectosRealizados6; let evaluacionesPendientes6; let sesionesEnVivo6; let materialesAdicionales6; let tutoriasSolicitadas6;
let actividadesCompletadas6; let tiempoInvertido6; let fechaUltimaActividad6; let proximoVencimiento6;
let recursosDescargados6; let interaccionesForo6; let certificadosObtenidos6; let feedbackInstructor6;
let historialAcceso6; let logrosDesbloqueados6; let nivelParticipacion6; let contribucionesComunidad6;
let proyectosRealizados7; let evaluacionesPendientes7; let sesionesEnVivo7; let materialesAdicionales7; let tutoriasSolicitadas7;
let actividadesCompletadas8; let tiempoInvertido8; let fechaUltimaActividad8; let proximoVencimiento8; let recursosDescargados8; let interaccionesForo8;
let certificadosObtenidos9; let feedbackInstructor9; let historialAcceso9; let logrosDesbloqueados9; let nivelParticipacion9; let contribucionesComunidad9;
let proyectosRealizados9; let evaluacionesPendientes9; let sesionesEnVivo9; let materialesAdicionales9; let tutoriasSolicitadas9; let interaccionesForo9;
let certificadosObtenidos10; let feedbackInstructor10; let historialAcceso10; let logrosDesbloqueados10; let nivelParticipacion10; let contribucionesComunidad10;
let proyectosRealizados10; let evaluacionesPendientes10;  let sesionesEnVivo10; let materialesAdicionales10; let tutoriasSolicitadas10;
let actividadesCompletadas11; let tiempoInvertido11; let fechaUltimaActividad11; let proximoVencimiento11; let recursosDescargados11; let interaccionesForo11;
let certificadosObtenidos12; let feedbackInstructor12; let historialAcceso12; let logrosDesbloqueados12; let nivelParticipacion12; let contribucionesComunidad12;
let proyectosRealizados12; let evaluacionesPendientes12; let sesionesEnVivo12; let materialesAdicionales12; let tutoriasSolicitadas12;
let proyectosRealizados13; let evaluacionesPendientes13; let sesionesEnVivo13; let materialesAdicionales13; let tutoriasSolicitadas13; let actividadesCompletadas13; let tiempoInvertido13;
let fechaUltimaActividad14; let proximoVencimiento14; let recursosDescargados14; let interaccionesForo14; let certificadosObtenidos14; let feedbackInstructor14; let historialAcceso14; let logrosDesbloqueados14; let nivelParticipacion14; let contribucionesComunidad14;
let proytectosRealizados14; let evaluacionesPendientes14; let sesionesEnVivo14; let interaccionesForo15; let certificadosObtenidos15; let feedbackInstructor15; let historialAcceso15; let logrosDesbloqueados15; let nivelParticipacion15; let contribucionesComunidad15;
let proyectosRealizados15; let evaluacionesPendientes15; let sesionesEnVivo15; let materialesAdicionales15; let tutoriasSolicitadas15; let actividadesCompletadas15; let tiempoInvertido15; let fechaUltimaActividad15; let proximoVencimiento15; 
let recursosDescargados15; let interaccionesForo16; let certificadosObtenidos16; let feedbackInstructor16; let tutoriasSolicitadas16; let historialAcceso16; let logrosDesbloqueados16; let nivelParticipacion16; let contribucionesComunidad16;
let proyectosRealizados16; let evaluacionesPendientes16; let sesionesEnVivo16; let materialesAdicionales16; let tutoriasSolicitadas17; let actividadesCompletadas17; let tiempoInvertido17; let fechaUltimaActividad17; let proximoVencimiento17;
let recursosDescargados17; let interaccionesForo17; let certificadosObtenidos17; let feedbackInstructor17; let historialAcceso17; let logrosDesbloqueados17; let nivelParticipacion17; let contribucionesComunidad17;
let proyectosRealizados17; let evaluacionesPendientes17; let sesionesEnVivo17; let materialesAdicionales17; let tutoriasSolicitadas18; let actividadesCompletadas18; let tiempoInvertido18; let fechaUltimaActividad18; let proximoVencimiento18;
let recursosDescargados18; let interaccionesForo18; let certificadosObtenidos18; let feedbackInstructor18; let historialAcceso18; let logrosDesbloqueados18; let nivelParticipacion18; let contribucionesComunidad18;
let proyectosRealizados18; let evaluacionesPendientes18; let sesionesEnVivo18; let materialesAdicionales18; let tutoriasSolicitadas19; let actividadesCompletadas19; let tiempoInvertido19; let fechaUltimaActividad19; let proximoVencimiento19;
let recursosDescargados19; let interaccionesForo19; let certificadosObtenidos19; let feedbackInstructor19; let historialAcceso19; let logrosDesbloqueados19; let nivelParticipacion19; let contribucionesComunidad19;
let proyectosRealizados19; let evaluacionesPendientes19; let sesionesEnVivo19; let materialesAdicionales19; let tutoriasSolicitadas20; let actividadesCompletadas20; let tiempoInvertido20; let fechaUltimaActividad20; let proximoVencimiento20;
let recursosDescargados20; let interaccionesForo20; let certificadosObtenidos20; let feedbackInstructor20; let historialAcceso20; let logrosDesbloqueados20; let nivelParticipacion20; let contribucionesComunidad20; let proximoVencimiento21; let contribucionesComunidad21; let nivelParticipacion21; let logrosDesbloqueados21; let historialAcceso21;
let feedbackInstructor21; let certificadosObtenidos21; let interaccionesForo21; let recursosDescargados21; let proximoVencimiento22; let contribucionesComunidad22; let nivelParticipacion22; let logrosDesbloqueados22; let historialAcceso22; let feedbackInstructor22;
let certificadosObtenidos22; let interaccionesForo22; let recursosDescargados22; let proximoVencimiento23; let contribucionesComunidad23; let nivelParticipacion23; let logrosDesbloqueados23; let historialAcceso23; let feedbackInstructor23; let certificadosObtenidos23; let interaccionesForo23; let recursosDescargados23; let proximoVencimiento24; let contribucionesComunidad27;
let proyectosRealizados20; let evaluacionesPendientes20; let sesionesEnVivo20; let materialesAdicionales20; let tutoriasSolicitadas21; let actividadesCompletadas21; let tiempoInvertido21; let fechaUltimaActividad21; let proximoVencimiento25; let recursosDescargados24; let interaccionesForo24; let certificadosObtenidos24; let feedbackInstructor24; let historialAcceso24; let logrosDesbloqueados24; let nivelParticipacion24; let contribucionesComunidad24;
let proyectosRealizados21; let evaluacionesPendientes21; let sesionesEnVivo21; let materialesAdicionales21; let tutoriasSolicitadas22; let actividadesCompletadas22; let tiempoInvertido22; let fechaUltimaActividad22; let proximoVencimiento26; let recursosDescargados25; let interaccionesForo25;
let certificadosObtenidos25; let feedbackInstructor25; let historialAcceso25; let logrosDesbloqueados25; let nivelParticipacion25; let contribucionesComunidad25; let proyectosRealizados22; let evaluacionesPendientes22; let sesionesEnVivo22; let materialesAdicionales22; let tutoriasSolicitadas23; let actividadesCompletadas23; let tiempoInvertido23; let fechaUltimaActividad23; let proximoVencimiento27; let recursosDescargados26; let interaccionesForo26; let certificadosObtenidos26; let feedbackInstructor26; let historialAcceso26; let logrosDesbloqueados26; let nivelParticipacion26; let contribucionesComunidad26;
let proyectosRealizados23; let evaluacionesPendientes23; let sesionesEnVivo23; let materialesAdicionales23; let tutoriasSolicitadas24; let actividadesCompletadas24; let tiempoInvertido24; let fechaUltimaActividad24; let proximoVencimiento28; let recursosDescargados27; let interaccionesForo27; let certificadosObtenidos27; let feedbackInstructor27; let historialAcceso27; let logrosDesbloqueados27; let nivelParticipacion27; let contribucionesComunidad28;
let proyectosRealizados24; let evaluacionesPendientes24; let sesionesEnVivo24; let materialesAdicionales24; let tutoriasSolicitadas25; let actividadesCompletadas25; let tiempoInvertido25; let fechaUltimaActividad25; let proximoVencimiento29; let recursosDescargados28; let interaccionesForo28; let certificadosObtenidos28; let feedbackInstructor28; let historialAcceso28; let logrosDesbloqueados28; let nivelParticipacion28; let contribucionesComunidad29;
let proyectosRealizados25; let evaluacionesPendientes25; let sesionesEnVivo25; let materialesAdicionales25; let tutoriasSolicitadas26; let actividadesCompletadas26; let tiempoInvertido26; let fechaUltimaActividad26; let proximoVencimiento30; let recursosDescargados29; let interaccionesForo29; let certificadosObtenidos29; let feedbackInstructor29; let historialAcceso29; let logrosDesbloqueados29; let nivelParticipacion29; let contribucionesComunidad30;
let proyectosRealizados26; let evaluacionesPendientes26; let sesionesEnVivo26; let materialesAdicionales26; let tutoriasSolicitadas27; let actividadesCompletadas27; let tiempoInvertido27; let fechaUltimaActividad27; let proximoVencimiento31; let recursosDescargados30; let interaccionesForo30; let certificadosObtenidos30; let feedbackInstructor30; let historialAcceso30; let logrosDesbloqueados30; let nivelParticipacion30; let contribucionesComunidad31;
let proyectosRealizados27;   