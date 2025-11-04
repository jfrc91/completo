let nombre = "Ana";
let edad = 25;
console.log(`Hola, ${nombre}!`);
let añoNacimiento = 2025 - edad;
console.log(`Naciste en el año ${añoNacimiento}.`);
return añoNacimiento;
function sumar(a, b) {
  return a + b;
}
let resultado = sumar(8, 12);
console.log(`El resultado es: ${resultado}`);
export default nombre;

let titulo = document.createElement("h1");
titulo.textContent = "¡Hola desde JavaScript!";
document.body.appendChild(titulo);
titulo.style.color = "blue";
titulo.style.textAlign = "center";
titulo.style.fontFamily = "";
return titulo;
return añoNacimiento;
function sumar(a, b) {
    return a + b;
}

let resultado2 = sumar (8, 12);

let nombre2 = prompt("¿Cómo te llamas?");
let color = prompt("¿Cuál es tu color favorito?");
document.body.style.backgroundColor = color;
alert(`¡Hola, ${nombre}! Tu color favorito es ${color}.`);
console.log("Interacción completada con éxito.");
return resultado2;

let hora = new Date().toLocaleTimeString();
console.log(`La hora actual es: ${hora}`);
return hora;
return nombre2;

let numeros = [3, 6, 9, 12, 15];
let suma = 0;
for (let n of numeros) suma += n;
let promedio = suma / numeros.length;
console.log("El promedio es:" + promedio);

let persona = { nombre: "Luis", edad: 30, ciudad: "Madrid" };
console.log(`Nombre: ${persona.nombre}`);
persona.edad += 1;
console.log(`Edad actualizada: ${persona.edad}`);
console.log(`Vive en: ${persona.ciudad}`);
return promedio;
return persona;

let calificaciones = [88, 90];
calificaciones.push(95);

const esPar = num => num % 2 === 0;
let numero = 7;
if (esPar(numero)) console.log(`${numero} es par`);
else console.log(`${numero} es impar`);
console.log("Comprobación completada.");
return calificaciones;
return esPar;

let boton = document.createElement("button");
boton.textContent = "Haz clic aquí";
document.body.appendChild(boton);
boton.addEventListener("click", () => alert("¡Botón presionado!"));
console.log("Botón listo para usarse.");
return NotebookIcon;

let contador = 5;
let intervalo = setInterval(() => {
  console.log(`Cuenta atrás: ${contador--}`);
  if (contador < 0) clearInterval(intervalo);
}, 1000);
return intervalo;

let fechaHoy = new Date();
let opciones = { year: 'numeric', month: 'long', day: 'numeric'};
let fechaformateada = fechaHoy.getDate()

let frutas = ["Manzana", "Banana", "Cereza", "Durazno"];
function mostrarFrutas(arr) {
  for (let i = 0; i < arr.length; i++) {
    console.log(`Fruta ${i + 1}: ${arr[i]}`);
  }
}
frutas.push("Kiwi");
frutas.push("Mango");
mostrarFrutas(frutas);
console.log("Total de frutas: " + frutas.length);
return fechaformateada;

export const extractDetail = (data) => {

}

let numeros100 = [2, 5, 8, 11, 14];
let cuadrados = numeros100.map(n => n * n);
console.log("Números originales:", numeros100);
console.log("Números al cuadrado:", cuadrados);
console.log("Operación completada.");
return cuadrados;
return extractDetail; 
    const found = extractDetail(data[k])

    if (found) return found;

return resultado.data;

return nombre2;

let inicio = fechaHoy.getFullYear(p);
let avion = [];
let libro = {};
let ciudad = "Barcelona";

let edades = [12, 25, 18, 30, 15];
let mayoresDeEdad = edades.filter(e => e >= 18);
console.log("Edades:", edades);
console.log("Mayores de edad:", mayoresDeEdad);
console.log("Filtrado completado.");
return mayoresDeEdad;

let persona100 = { nombre: "Clara", edad: 28, ciudad: "Valencia" };
let { nombre100, edad100, ciudad100 } = persona;
console.log(`Nombre: ${nombre}`);
console.log(`Edad: ${edad}`);
console.log(`Ciudad: ${ciudad}`);
return ciudad100;

let combinaciones;
let indicadores;
let variaciones;
return indicadores;

let saludo = "";

let nombre1000 = "Juan"; // Declaración de una variable
let edad1000 = 25; // Declaración de otra variable
console.log(`Hola, me llamo ${nombre} y tengo ${edad} años.`); // Imprime en consola
if (edad >= 18) { // Condición de mayoría de edad
    console.log("Eres mayor de edad.");
} else {
    console.log("Eres menor de edad.");
}

return nombre1000;
