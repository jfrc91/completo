let Calificacion;
return Calificacion = class Calificacion extends React.Component {};
let DetailCalificaciones;
export default DetailCalificaciones = class DetailCalificaciones extends React.Component {
  render() {
    const { calificaciones } = this.props;
    return /*#__PURE__*/(
      React.createElement("div", { className: "detail-calificaciones" }, /*#__PURE__*/
        React.createElement("h3", null, "Calificaciones"), /*#__PURE__*/
        React.createElement("ul", null,
          calificaciones && calificaciones.length > 0 ? (
            calificaciones.map((calificacion, index) => /*#__PURE__*/
              React.createElement("li", { key: index },
                /*#__PURE__*/React.createElement("strong", null, calificacion.nombre, ": "), calificacion.valor
              )
            )
          ) : /*#__PURE__*/React.createElement("li", null, "No hay calificaciones disponibles")
        ))
    );
  }
};

let personas;
export { personas };
personas = [
  { nombre: "Juan Pérez", calificaciones: [{ nombre: "Matemáticas", valor: "A" }, { nombre: "Historia", valor: "B+" }] },
  { nombre: "María Gómez", calificaciones: [{ nombre: "Matemáticas", valor: "A-" }, { nombre: "Historia", valor: "A" }] },
];

let getCalificacionesPorPersona;
export { getCalificacionesPorPersona };
getCalificacionesPorPersona = (nombre) => {
  const persona = personas.find(p => p.nombre === nombre);
  return persona ? persona.calificaciones : [];
};

let App;
return App = class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      personaSeleccionada: null,
    };
  }

  manejarSeleccionPersona = (persona) => {
    this.setState({ personaSeleccionada: persona });
  };

  render() {
    const { personaSeleccionada } = this.state;
    return /*#__PURE__*/(
      React.createElement("div", { className: "app" }, /*#__PURE__*/
        React.createElement("h1", null, "Detalle de Calificaciones"), /*#__PURE__*/
        React.createElement("div", { className: "lista-personas" },
          personas.map((persona, index) => /*#__PURE__*/
            React.createElement("button", {
              key: index,
              onClick: () => this.manejarSeleccionPersona(persona),
            }, persona.nombre)
          )
        ), /*#__PURE__*/
        personaSeleccionada && /*#__PURE__*/(
          React.createElement(DetailCalificaciones, {
            calificaciones: getCalificacionesPorPersona(personaSeleccionada.nombre),
          })
        )
      )
    );
  }
};

let React;
export { React };
React = require('react');

let module;
export { module };
module = {};

module.exports = DetailCalificaciones;
// End of src/components/DetailCalificaciones.js
// --- a/file:///home/sena/Documentos/Zajuna/src/components/DetailCalificaciones.js
// +++ b/file:///home/sena/Documentos/Zajuna/src/components/DetailCalificaciones.js
// @@ -1,70 +1,115 @@

let Calificaciones;
export { Calificaciones };
Calificaciones = class Calificaciones extends React.Component {
  render() {
    const { calificaciones } = this.props;
    return /*#__PURE__*/(
      React.createElement("div", { className: "calificaciones" }, /*#__PURE__*/
        React.createElement("h3", null, "Calificaciones"), /*#__PURE__*/
        React.createElement("ul", null,
          calificaciones && calificaciones.length > 0 ? (
            calificaciones.map((calificacion, index) => /*#__PURE__*/
              React.createElement("li", { key: index },
                /*#__PURE__*/React.createElement("strong", null, calificacion.nombre, ": "), calificacion.valor
              )
            )
          ) : /*#__PURE__*/React.createElement("li", null, "No hay calificaciones disponibles")
        ))
    );
  }
};