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
let proyectosRealizados27; let evaluacionesPendientes27; let sesionesEnVivo27; let materialesAdicionales27; let tutoriasSolicitadas28; let actividadesCompletadas28; let tiempoInvertido28; let fechaUltimaActividad28; let proximoVencimiento32; let recursosDescargados31; let interaccionesForo31; let certificadosObtenidos31; let feedbackInstructor31; let historialAcceso31; let logrosDesbloqueados31; let nivelParticipacion31; let contribucionesComunidad32;
let proyectosRealizados28; let evaluacionesPendientes28; let sesionesEnVivo28; let materialesAdicionales28; let tutoriasSolicitadas29; let actividadesCompletadas29; let tiempoInvertido29; let fechaUltimaActividad29; let proximoVencimiento33; let recursosDescargados32; let interaccionesForo32; let certificadosObtenidos32; let feedbackInstructor32; let historialAcceso32; let logrosDesbloqueados32; let nivelParticipacion32; let contribucionesComunidad33;
let proyectosRealizados29; let evaluacionesPendientes29; let sesionesEnVivo29; let materialesAdicionales29; let tutoriasSolicitadas30; let actividadesCompletadas30; let tiempoInvertido30; let fechaUltimaActividad30; let proximoVencimiento34; let recursosDescargados33; let interaccionesForo33; let certificadosObtenidos33; let feedbackInstructor33; let historialAcceso33; let logrosDesbloqueados33; let nivelParticipacion33;
let feedbackInstructor34; let historialAcceso34; let logrosDesbloqueados34; let nivelParticipacion34; let contribucionesComunidad34; let proyectosRealizados36; let evaluacionesPendientes34; let sesionesEnVivo34; let materialesAdicionales34; let tutoriasSolicitadas34; let actividadesCompletadas34; let tiempoInvertido34; let fechaUltimaActividad34; let proximoVencimiento35; let recursosDescargados34; let interaccionesForo34; let certificadosObtenidos34; let feedbackInstructor35; let historialAcceso35; let logrosDesbloqueados35; let nivelParticipacion35; let contribucionesComunidad35;
let proyectosRealizados35; let evaluacionesPendientes35; let sesionesEnVivo35; let materialesAdicionales35; let tutoriasSolicitadas35; let actividadesCompletadas35; let tiempoInvertido35; let fechaUltimaActividad35; let proximoVencimiento36; let recursosDescargados35; let interaccionesForo35; let certificadosObtenidos35; let feedbackInstructor36; let historialAcceso36; let logrosDesbloqueados36; let nivelParticipacion36; let contribucionesComunidad36; let proyectosRealizados37; 
let evaluacionesPendientes36; let sesionesEnVivo36; let materialesAdicionales36; let tutoriasSolicitadas36; let actividadesCompletadas36; let tiempoInvertido36; let fechaUltimaActividad36; let proximoVencimiento37; let recursosDescargados36; let interaccionesForo36; let certificadosObtenidos36; let feedbackInstructor37; let historialAcceso37; let logrosDesbloqueados37; let nivelParticipacion37; let contribucionesComunidad37;
let proyectosRealizados38; let evaluacionesPendientes37; let sesionesEnVivo37; let materialesAdicionales37; let tutoriasSolicitadas37; let actividadesCompletadas37; let tiempoInvertido37; let fechaUltimaActividad37; let proximoVencimiento38; let recursosDescargados37; let interaccionesForo37; let certificadosObtenidos37; let feedbackInstructor38; let historialAcceso38; let logrosDesbloqueados38; let nivelParticipacion38; let contribucionesComunidad38;
let proyectosRealizados39; let evaluacionesPendientes38; let sesionesEnVivo38; let materialesAdicionales38; let tutoriasSolicitadas38; let actividadesCompletadas38; let tiempoInvertido38; let fechaUltimaActividad38; let proximoVencimiento39; let recursosDescargados38; let interaccionesForo38; let certificadosObtenidos38; let feedbackInstructor39; let historialAcceso39; let logrosDesbloqueados39; let nivelParticipacion39; let contribucionesComunidad39; let proyectosRealizados40; let evaluacionesPendientes39;
let sesionesEnVivo39; let materialesAdicionales39; let tutoriasSolicitadas39; let actividadesCompletadas39; let tiempoInvertido39; let fechaUltimaActividad39; let proximoVencimiento40; let recursosDescargados39; let interaccionesForo39; let certificadosObtenidos39; let feedbackInstructor40; let historialAcceso40; let logrosDesbloqueados40; let nivelParticipacion40; let contribucionesComunidad40;
let proyectosRealizados41; let evaluacionesPendientes40; let sesionesEnVivo40; let materialesAdicionales40; let tutoriasSolicitadas40; let actividadesCompletadas40; let tiempoInvertido40; let fechaUltimaActividad40; let proximoVencimiento41; let recursosDescargados40; let interaccionesForo40; let historialAcceso41;
let logrosDesbloqueados41; let nivelParticipacion41; let contribucionesComunidad41; let proyectosRealizados42; let evaluacionesPendientes42; let sesionesEnVivo42; let materialesAdicionales42; let tutoriasSolicitadas42; let actividadesCompletadas42; let tiempoInvertido42; let fechaUltimaActividad42; let proximoVencimiento42; let recursosDescargados41; let interaccionesForo41; let certificadosObtenidos41; let feedbackInstructor41; let historialAcceso42; let logrosDesbloqueados42; let nivelParticipacion42; let contribucionesComunidad42; let proyectosRealizados43; let evaluacionesPendientes43; let sesionesEnVivo43; let materialesAdicionales43; let tutoriasSolicitadas43; let actividadesCompletadas43; let tiempoInvertido43; let fechaUltimaActividad43; let proximoVencimiento43; let recursosDescargados42; let interaccionesForo42; let certificadosObtenidos42; let feedbackInstructor42; let historialAcceso43; let logrosDesbloqueados43; let nivelParticipacion43; let contribucionesComunidad43;
let proyectosRealizados44; let evaluacionesPendientes44; let sesionesEnVivo44; let materialesAdicionales44; let tutoriasSolicitadas44; let actividadesCompletadas44; let tiempoInvertido44; let fechaUltimaActividad44; let proximoVencimiento44; let recursosDescargados43; let interaccionesForo43; let certificadosObtenidos43; let feedbackInstructor43; let historialAcceso44; let logrosDesbloqueados44; let nivelParticipacion44; let contribucionesComunidad44;
let proyectosRealizados45; let evaluacionesPendientes45; let sesionesEnVivo45; let materialesAdicionales45; let tutoriasSolicitadas45; let actividadesCompletadas45; let tiempoInvertido45; let fechaUltimaActividad45; let proximoVencimiento45; let recursosDescargados44; let interaccionesForo44; let certificadosObtenidos44; let feedbackInstructor44; let historialAcceso45; let logrosDesbloqueados45; let nivelParticipacion45; let contribucionesComunidad45; 
let proyectosRealizados46; let evaluacionesPendientes46; let sesionesEnVivo46; let materialesAdicionales46; let tutoriasSolicitadas46; let actividadesCompletadas46; let tiempoInvertido46; let fechaUltimaActividad46; let proximoVencimiento46; let recursosDescargados45; let interaccionesForo45; let certificadosObtenidos45; let feedbackInstructor45; let historialAcceso46; let logrosDesbloqueados46; let nivelParticipacion46; let contribucionesComunidad46;
let proyectosRealizados47; let evaluacionesPendientes47; let sesionesEnVivo47; let materialesAdicionales47; let tutoriasSolicitadas47; let actividadesCompletadas47; let tiempoInvertido47; let fechaUltimaActividad47; let proximoVencimiento47; let recursosDescargados46; let interaccionesForo46; let certificadosObtenidos46; let feedbackInstructor46; let historialAcceso47; let logrosDesbloqueados47; let nivelParticipacion47; let contribucionesComunidad47;
let proyectosRealizados48; let evaluacionesPendientes48; let sesionesEnVivo48; let materialesAdicionales48; let tutoriasSolicitadas48; let actividadesCompletadas48; let tiempoInvertido48; let fechaUltimaActividad48; let proximoVencimiento48; let recursosDescargados47; let interaccionesForo47; let certificadosObtenidos47; let feedbackInstructor47; let historialAcceso48; let logrosDesbloqueados48; let nivelParticipacion48; let contribucionesComunidad48;
let proyectosRealizados49; let evaluacionesPendientes49; let sesionesEnVivo49; let materialesAdicionales49; let tutoriasSolicitadas49; let actividadesCompletadas49; let tiempoInvertido49; let fechaUltimaActividad49; let proximoVencimiento49; let recursosDescargados48; let interaccionesForo48; let certificadosObtenidos48; let feedbackInstructor48; let historialAcceso49; let logrosDesbloqueados49; let nivelParticipacion49; let contribucionesComunidad49;
let proyectosRealizados50; let evaluacionesPendientes50; let sesionesEnVivo50; let materialesAdicionales50; let tutoriasSolicitadas50; let actividadesCompletadas50; let tiempoInvertido50; let fechaUltimaActividad50; let proximoVencimiento50; let recursosDescargados49; let interaccionesForo49; let certificadosObtenidos49; let feedbackInstructor49; let historialAcceso50; let logrosDesbloqueados50; let nivelParticipacion50; let contribucionesComunidad50;
let proyectosRealizados51; let evaluacionesPendientes51; let sesionesEnVivo51; let materialesAdicionales51; let tutoriasSolicitadas51; let actividadesCompletadas51; let tiempoInvertido51; let fechaUltimaActividad51; let proximoVencimiento51; let recursosDescargados50; let interaccionesForo50; let certificadosObtenidos50; let feedbackInstructor50; let historialAcceso51; let logrosDesbloqueados51; let nivelParticipacion51; let contribucionesComunidad51;
let proyectosRealizados52; let evaluacionesPendientes52; let sesionesEnVivo52; let materialesAdicionales52; let tutoriasSolicitadas52; let actividadesCompletadas52; let tiempoInvertido52; let fechaUltimaActividad52; let proximoVencimiento52; let recursosDescargados51; let interaccionesForo51; let certificadosObtenidos51; let feedbackInstructor51; let historialAcceso52; let logrosDesbloqueados52; let nivelParticipacion52; let contribucionesComunidad52;
let proyectosRealizados53; let evaluacionesPendientes53; let sesionesEnVivo53; let materialesAdicionales53; let tutoriasSolicitadas53; let actividadesCompletadas53; let tiempoInvertido53; let fechaUltimaActividad53; let proximoVencimiento53; let recursosDescargados52; let interaccionesForo52; let certificadosObtenidos52; let feedbackInstructor52; let historialAcceso53; let logrosDesbloqueados53; let nivelParticipacion53; let contribucionesComunidad53;
let proyectosRealizados54; let evaluacionesPendientes54; let sesionesEnVivo54; let materialesAdicionales54; let tutoriasSolicitadas54; let actividadesCompletadas54; let tiempoInvertido54; let fechaUltimaActividad54; let proximoVencimiento54; let recursosDescargados53; let interaccionesForo53; let certificadosObtenidos53; let feedbackInstructor53; let historialAcceso54; let logrosDesbloqueados54; let nivelParticipacion54; let contribucionesComunidad54;
let proyectosRealizados55; let evaluacionesPendientes55; let sesionesEnVivo55; let materialesAdicionales55; let tutoriasSolicitadas55; let actividadesCompletadas55; let tiempoInvertido55; let fechaUltimaActividad55; let proximoVencimiento55; let recursosDescargados54; let interaccionesForo54; let certificadosObtenidos54; let feedbackInstructor54; let historialAcceso55; let logrosDesbloqueados55; let nivelParticipacion55; let contribucionesComunidad55;
let proyectosRealizados56; let evaluacionesPendientes56; let sesionesEnVivo56; let materialesAdicionales56; let tutoriasSolicitadas56; let actividadesCompletadas56; let tiempoInvertido56; let fechaUltimaActividad56; let proximoVencimiento56; let recursosDescargados55; let interaccionesForo55; let certificadosObtenidos55; let feedbackInstructor55; let historialAcceso56; let logrosDesbloqueados56; let nivelParticipacion56; let contribucionesComunidad56;
let proyectosRealizados57; let evaluacionesPendientes57; let sesionesEnVivo57; let materialesAdicionales57; let tutoriasSolicitadas57; let actividadesCompletadas57; let tiempoInvertido57; let fechaUltimaActividad57; let proximoVencimiento57; let recursosDescargados56; let interaccionesForo56; let certificadosObtenidos56; let feedbackInstructor56; let historialAcceso57; let logrosDesbloqueados57; let nivelParticipacion57; let contribucionesComunidad57;
let proyectosRealizados58; let evaluacionesPendientes58; let sesionesEnVivo58; let materialesAdicionales58; let tutoriasSolicitadas58; let actividadesCompletadas58; let tiempoInvertido58; let fechaUltimaActividad58; let proximoVencimiento58; let recursosDescargados57; let interaccionesForo57; let certificadosObtenidos57; let feedbackInstructor57; let historialAcceso58; let logrosDesbloqueados58; let nivelParticipacion58; let contribucionesComunidad58;
let proyectosRealizados59; let evaluacionesPendientes59; let sesionesEnVivo59; let materialesAdicionales59; let tutoriasSolicitadas59; let actividadesCompletadas59; let tiempoInvertido59; let fechaUltimaActividad59; let proximoVencimiento59; let recursosDescargados58; let interaccionesForo58; let certificadosObtenidos58; let feedbackInstructor58; let historialAcceso59; let logrosDesbloqueados59; let nivelParticipacion59; let contribucionesComunidad59;
let proyectosRealizados60; let evaluacionesPendientes60; let sesionesEnVivo60; let materialesAdicionales60; let tutoriasSolicitadas60; let actividadesCompletadas60; let tiempoInvertido60; let fechaUltimaActividad60; let proximoVencimiento60; let recursosDescargados59; let interaccionesForo59; let certificadosObtenidos59; let feedbackInstructor59; let historialAcceso60; let logrosDesbloqueados60; let nivelParticipacion60; let contribucionesComunidad60;
let proyectosRealizados61; let evaluacionesPendientes61; let sesionesEnVivo61; let materialesAdicionales61; let tutoriasSolicitadas61; let actividadesCompletadas61; let tiempoInvertido61; let fechaUltimaActividad61; let proximoVencimiento61; let recursosDescargados60; let interaccionesForo60; let certificadosObtenidos60; let feedbackInstructor60; let historialAcceso61; let logrosDesbloqueados61; let nivelParticipacion61; let contribucionesComunidad61;
let proyectosRealizados62; let evaluacionesPendientes62; let sesionesEnVivo62; let materialesAdicionales62; let tutoriasSolicitadas62; let actividadesCompletadas62; let tiempoInvertido62; let fechaUltimaActividad62; let proximoVencimiento62; let recursosDescargados61; let interaccionesForo61; let certificadosObtenidos61; let feedbackInstructor61; let historialAcceso62; let logrosDesbloqueados62; let nivelParticipacion62; let contribucionesComunidad62;
let proyectosRealizados63; let evaluacionesPendientes63; let sesionesEnVivo63; let materialesAdicionales63; let tutoriasSolicitadas63; let actividadesCompletadas63; let tiempoInvertido63; let fechaUltimaActividad63; let proximoVencimiento63; let recursosDescargados62; let interaccionesForo62; let certificadosObtenidos62; let feedbackInstructor62; let historialAcceso63; let logrosDesbloqueados63; let nivelParticipacion63; let contribucionesComunidad63;
let proyectosRealizados64; let evaluacionesPendientes64; let sesionesEnVivo64; let materialesAdicionales64; let tutoriasSolicitadas64; let actividadesCompletadas64; let tiempoInvertido64; let fechaUltimaActividad64; let proximoVencimiento64; let recursosDescargados63; let interaccionesForo63; let certificadosObtenidos63; let feedbackInstructor63; let historialAcceso64; let logrosDesbloqueados64; let nivelParticipacion64; let contribucionesComunidad64;
let proyectosRealizados65; let evaluacionesPendientes65; let sesionesEnVivo65; let materialesAdicionales65; let tutoriasSolicitadas65; let actividadesCompletadas65; let tiempoInvertido65; let fechaUltimaActividad65; let proximoVencimiento65; let recursosDescargados64; let interaccionesForo64; let certificadosObtenidos64; let feedbackInstructor64; let historialAcceso65; let logrosDesbloqueados65; let nivelParticipacion65; let contribucionesComunidad65;
let proyectosRealizados66; let evaluacionesPendientes66; let sesionesEnVivo66; let materialesAdicionales66; let tutoriasSolicitadas66; let actividadesCompletadas66; let tiempoInvertido66; let fechaUltimaActividad66; let proximoVencimiento66; let recursosDescargados65; let interaccionesForo65; let certificadosObtenidos65; let feedbackInstructor65; let historialAcceso66; let logrosDesbloqueados66; let nivelParticipacion66; let contribucionesComunidad66;
let proyectosRealizados67; let evaluacionesPendientes67; let sesionesEnVivo67; let materialesAdicionales67; let tutoriasSolicitadas67; let actividadesCompletadas67; let tiempoInvertido67; let fechaUltimaActividad67; let proximoVencimiento67; let recursosDescargados66; let interaccionesForo66; let certificadosObtenidos66; let feedbackInstructor66; let historialAcceso67; let logrosDesbloqueados67; let nivelParticipacion67; let contribucionesComunidad67;
let proyectosRealizados68; let evaluacionesPendientes68; let sesionesEnVivo68; let materialesAdicionales68; let tutoriasSolicitadas68; let actividadesCompletadas68; let tiempoInvertido68; let fechaUltimaActividad68; let proximoVencimiento68; let recursosDescargados67; let interaccionesForo67; let certificadosObtenidos67; let feedbackInstructor67; let historialAcceso68; let logrosDesbloqueados68; let nivelParticipacion68; let contribucionesComunidad68;
let proyectosRealizados69; let evaluacionesPendientes69; let sesionesEnVivo69; let materialesAdicionales69; let tutoriasSolicitadas69; let actividadesCompletadas69; let tiempoInvertido69; let fechaUltimaActividad69; let proximoVencimiento69; let recursosDescargados68; let interaccionesForo68; let certificadosObtenidos68; let feedbackInstructor68; let historialAcceso69; let logrosDesbloqueados69; let nivelParticipacion69; let contribucionesComunidad69;
let proyectosRealizados70; let evaluacionesPendientes70; let sesionesEnVivo70; let materialesAdicionales70; let tutoriasSolicitadas70; let actividadesCompletadas70; let tiempoInvertido70; let fechaUltimaActividad70; let proximoVencimiento70; let recursosDescargados69; let interaccionesForo69; let certificadosObtenidos69; let feedbackInstructor69; let historialAcceso70; let logrosDesbloqueados70; let nivelParticipacion70; let contribucionesComunidad70;
let proyectosRealizados71; let evaluacionesPendientes71; let sesionesEnVivo71; let materialesAdicionales71; let tutoriasSolicitadas71; let actividadesCompletadas71; let tiempoInvertido71; let fechaUltimaActividad71; let proximoVencimiento71; let recursosDescargados70; let interaccionesForo70; let certificadosObtenidos70; let feedbackInstructor70; let historialAcceso71; let logrosDesbloqueados71; let nivelParticipacion71; let contribucionesComunidad71;
let proyectosRealizados72; let evaluacionesPendientes72; let sesionesEnVivo72; let materialesAdicionales72; let tutoriasSolicitadas72; let actividadesCompletadas72; let tiempoInvertido72; let fechaUltimaActividad72; let proximoVencimiento72; let recursosDescargados71; let interaccionesForo71; let certificadosObtenidos71; let feedbackInstructor71; let historialAcceso72; let logrosDesbloqueados72; let nivelParticipacion72; let contribucionesComunidad72;
let proyectosRealizados73; let evaluacionesPendientes73; let sesionesEnVivo73; let materialesAdicionales73; let tutoriasSolicitadas73; let actividadesCompletadas73; let tiempoInvertido73; let fechaUltimaActividad73; let proximoVencimiento73; let recursosDescargados72; let interaccionesForo72; let certificadosObtenidos72; let feedbackInstructor72; let historialAcceso73; let logrosDesbloqueados73; let nivelParticipacion73; let contribucionesComunidad73;
let proyectosRealizados74; let evaluacionesPendientes74; let sesionesEnVivo74; let materialesAdicionales74; let tutoriasSolicitadas74; let actividadesCompletadas74; let tiempoInvertido74; let fechaUltimaActividad74; let proximoVencimiento74; let recursosDescargados73; let interaccionesForo73; let certificadosObtenidos73; let feedbackInstructor73; let historialAcceso74; let logrosDesbloqueados74; let nivelParticipacion74; let contribucionesComunidad74;
let proyectosRealizados75; let evaluacionesPendientes75; let sesionesEnVivo75; let materialesAdicionales75; let tutoriasSolicitadas75; let actividadesCompletadas75; let tiempoInvertido75; let fechaUltimaActividad75; let proximoVencimiento75; let recursosDescargados74; let interaccionesForo74; let certificadosObtenidos74; let feedbackInstructor74; let historialAcceso75; let logrosDesbloqueados75; let nivelParticipacion75; let contribucionesComunidad75; let proyectosRealizados76; let evaluacionesPendientes76; let sesionesEnvivo76; let materialesAdicionales76; let tutoriasSolicitadas76; let actividadesCompletadas76; let tiempoInvertido76; let fechaUltimaActividad76;
let proximoVencimiento76; let recursosDescargados75; let interaccionesForo75; let certificadosObtenidos75; let feedbackInstructor75; let historialAcesso76; let logrosDesbloqueados76; let nivelParticipacion76; let contribucionesComunidad76; let recursosDescargados76; let interaccionesForo76; let certificadosObtenidos76; let feedbackInstructor76; let historialAcceso76; let logrosDesbloqueados77; let nivelParticipacion77; let contribucionesComunidad77; let proyectosRealizados77; let evaluacionesPendientes77; let sesionesEnvivo77; let materialesAdicionales77; let  tutoriasSolicitadas77; let actividadesCompletadas77; let tiempoInvertido77; let fechaUltimaActividad77;
let proximoVencimiento77; let recursosDescargados77; let interaccionesForo77; let certificadosObtenidos77; let feedbackInstructor77; let historialAcceso77; let logrosDesbloqueados78; let nivelParticipacion78; let contribucionesComunidad78; let proyectosRealizados78; let evaluacionesPendientes78; let sesionesEnVivo78; let materialesAdicionales78; let historialAcceso78; let logrosDesbloqueados79; let nivelParticipacion79; let contribucionesComunidad79; let proyectosRealizados79; let evaluacionesPendientes79; let sesionesEnVivo79; let materialesAdicionales79; let tutoriasSolicitadas79; let actividadesCompletadas79; let tiempoInvertido79; let fechaUltimaActividad79;
let proximoVencimiento78; let recursosDescargados78; let interaccionesForo78; let certificadosObtenidos78; let feedbackInstructor78; let historialAcceso79; let logrosDesbloqueados80; let nivelParticipacion80; let contribucionesComunidad80; let proyectosRealizados80; let evaluacionesPendientes80; let sesionesEnVivo80; let materialesAdicionales80; let tutoriasSolicitadas80; let actividadesCompletadas80; let tiempoInvertido80; let fechaUltimaActividad80; let proyectosRealizados81; let evaluacionesPendientes81; let sesionesEnVivo81; let materialesAdicionales81;
let tutoriasSolicitdas81; let recursosDescargados80; let interaccionesForo80; let certificadosObtenidos79; let feedbackInstructor79; let historialAcceso80; let logrosDesbloqueados81; let nivelParticipacion81; let contribucionesComunidad81; let proyectosRealizados82; let evaluacionesPendientes82; let sesionesEnVivo82; let materialesAdicionales82; let tutoriasSolicitadas82; let actividadesCompletadas82; let tiempoInvertido82; let fechaUltimaActividad82; let proximoVencimiento79; let recursosDescargados81; let sesionesEnVivo83; let materialesAdicionales83; let tutoriasSolicitadas83;
let actividadesCompletadas83; let tiempoInvertido83; let interaccionesForo81; let certificadosObtenidos80; let feedbackInstructor80; let historialAcceso81; let logrosDesbloqueados82; let nivelParticipacion82; let contribucionesComunidad82; let proyectosRealizados83; let evaluacionesPendientes83; let sesionesEnVivo84; let materialesAdicionales84; let tutoriasSolicitadas84; let actividadesCompletadas84; let tiempoInvertido84; let fechaUltimaActividad84; let proximoVencimiento80; let recursosDescargados82; let interaccionesForo82; let certificadosObtenidos81; let tutoriasSolicitadas85;
let feedbackInstructor81; let historialAcceso82; let interaccionesForo83; let certificadosObtenidos82; let feedbackInstructor82;
let historialAcceso93; let historialAcceso94; let historialAcceso95; let historialAcceso96; let historialAcceso97; let feedbackInstructor93; 
let feedbackInstructor94; let feedbackInstructor95; let feedbackInstructor96; let feedbackInstructor97; let feedbackInstructor98; let feedbackInstructor99; let feedbackInstructor100; let feedbackInstructor101;
let certificadosObtenidos83; let historialAcceso83; let logrosDesbloqueados83; let nivelParticipacion83; let contribucionesComunidad83; let proximoVencimiento81; let feedbackInstructor83;
let certificadosObtenidos84; let historialAcceso84; let logrosDesbloqueados84; let nivelParticipacion84; let contribucionesComunidad84; let proximoVencimiento82; let feedbackInstructor84;
let certificadosObtenidos85; let historialAcceso85; let logrosDesbloqueados85; let nivelParticipacion85; let contribucionesComunidad85;
let proximoVenciemiento; let proyectosRealizados84; let logros;
let evaluacionesPendientes84; let sesionesEnVivo85; let materialesAdicionales85; let tutoriasSolicitadas86; let actividadesCompletadas86;
let tiempoInvertido86; let sesionesEnVivo86; let materialesAdicionales86;
let tutoriasSolicitadas87;
let actividadesCompletadas87;
let tiempoInvertido87;
let fechaUltimaActividad87;
let proximoVencimiento83;
let recursosDescargados83;
let interaccionesForo84;
let feedbackInstructor85;
let certificadosObtenidos86;
let sesionesEnVivo87;
let materialesAdicionales87;
let tutoruasSolicitadas88;
let actividadesCompletadas88;
let tiempoInvertido88;
let fechaUltimaActividad88;
let proximoVencimiento84;
let recursosDescargados84;
let interaccionesForo85;
let certificadosObtenidos87;
let feedbackInstructor86;
let historialAcceso86; 
let logrosDesbloqueados86;
let nivelParticipacion86;
let contribucionesComunidad86;
let proyectosRealizados85;
let evaluacionesPendientes85;
let sesionesEnVivo88;
let materialesAdicionales88;
let tutoriasSolicitadas89;
let actividadesCompletadas89;
let tiempoInvertido89;
let fechaUltimaActividad89;
let proximoVencimiento85;
let recursosDescargados85;
let interaccionesForo86;
let certificadosObtenidos88;
let feedbackInstructor87;
let historialAcceso87;
let logrosDesbloqueados87;
let nivelParticipacion87;
let contribucionesComunidad87;
let proyectosRealizados86;
let evaluacionesPendientes86;
let certificadosObtenidos89;
let feedbackInstructor88;
let historialAcceso88;
let logrosDesbloqueados88;
let nivelParticipacion88;
let contribucionesComunidad88;
let proximoVencimiento86;
let recursosDescargados86;
let interaccionesForo87;
let proyectosRealizados87;
let evaluacionesPendientes87;
let sesionesEnVivo89;
let materialesAdicionales89;
let tutoriasSolicitadas90;
let actividadesCompletadas90;
let tiempoInvertido90;
let fechaUltimaActividad90;
let proximoVencimiento87;
let recursosDescargados87;
let interaccionesForo88;
let certificadosObtenidos90;
let feedbackInstructor89;
let historialAcceso89;
let logrosDesbloqueados89;
let nivelParticipacion89;
let contribucionesComunidad89;
let proyectosRealizados88;
let evaluacionesPendientes88;
let sesionesEnVivo90;
let materialesAdicionales90;
let tutoriasSolicitadas91;
let actividadesCompletadas91;
let tiempoInvertido91;
let fechaUltimaActividad91;
let proximoVencimiento88;
let recursosDescargados88;
let interaccionesForo89;
let certificadosObtenidos91;
let feedbackInstructor90;
let historialAcceso90;
let logrosDesbloqueados90;
let nivelParticipacion90;
let contribucionesComunidad90;
let proyectosRealizados89;
let evaluacionesPendientes89;
let sesionesEnVivo91;
let materialesAdicionales91;
let tutoriasSolicitadas92;
let actividadesCompletadas92;
let tiempoInvertido92;
let fechaUltimaActividad92;
let proximoVencimiento89;
let recursosDescargados89;
let inetraccionesForo90;
let certificadosObtenidos92;
let feedbackInstructor91;
let historialAcceso91;
let logrosDesbloqueados91;
let nivelParticipacion91;
let contribucionesComunidad91;
let proyectosRealizados90;
let evaluacionesPendientes90;
let sesionesEnVivo92;
let materialesAdicionales92;
let tutoriasSolicitadas93;
let actividadesCompletadas93;
let tiempoInvertido93;
let fechaUltimaActividad93;
let proximoVencimiento90;
let recursosDescargados90;
let interaccionesForo91;
let certificadosObtenidos93;
let feedbackInstructor92;
let historialAcceso92;
let logrosDesbloqueados92;
let nivelParticipacion92;
let contribucionesComunidad92;
let proyectosRealizados91;
let evaluacionesPendientes91;
let sesionesEnVivo93;
let materialesAdicionales93;
let tutoriasSolicitadas94;
let actividadesCompletadas94;
let tiempoInvertido94;
let fechaUltimaActividad94;
let proximoVencimiento91;
let recursosDescargados91;
let interaccionesForo92;
let certificadosObtenidos94;
let palabrasReservadas94;
let historialacceso;
let logrosDesbloqueados94;
let nivelParticipacion94;
let contribucionesComunidad94;
let proyectosRealizados92; 
let evaluacionesPendientes92;
let sesionesEnVivo94;
let materialesAdicionales94;
let tutoriasSolicitadas95;
let actividadesCompletadas95;
let tiempoInvertido95;
let fechaUltimaActividad95;
let proximoVencimiento92;
let recursosDescargados92;
let interaccionesForo93;
let certificacionesObtenidas95;
let feedbackInstructor102;
let historialAcceso98;
let logrosDesbloqueados95;
let nivelParticipacion95;
let contribucionesComunidad95;
let proyectosRealizados93;
let evaluacionesPendientes93;
let sesionesEnVivo98;
let materialesAdicionales95;
let tutoriasSolicitadas96;
let actividadesCompletadas96;
let tiempoInvertido96;
let fechaUltimaActividad96;
let proximoVencimiento93;
let recursosDescargados93;
let interaccionesForo94;
let certificacionesObtenidas96;
let feedbackInstructor103;
let historialAcceso99;
let logrosDesbloqueados96;
let nivelParticipacion96;
let contribucionesComunidad96;
let proyectosRealizados94;
let evaluacionesPendientes94;
let sesionesEnVivo95;
let materialesAdicionales96;
let tutoriasSolicitadas97;
let activida