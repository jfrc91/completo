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

// 1. Definir una variable
let nombressss = 'Juan';

// 2. Función que saluda
function saludar(nombre) {
    return `¡Hola, ${nombre}!`;
}

// 3. Usando la función
console.log(saludar(nombre));

// 4. Definir un objeto
const personass = {
    nombre: 'Ana',
    edad: 30,
    saludar: function() {
        return `Hola, soy ${this.nombre} y tengo ${this.edad} años.`;
    }
};

// 5. Llamando a un método del objeto
console.log(persona.saludar());

// 6. Creación de un array
let frutasss = ['Manzana', 'Plátano', 'Cereza'];

// 7. Accediendo a un elemento del array
console.log(frutas[1]); // Plátano

// 8. Agregar un elemento al array
frutas.push('Uva');
console.log(frutas);

// 9. Iterar sobre el array
frutas.forEach((fruta) => {
    console.log(fruta);
});

// 10. Condicional if
if (frutas.length > 3) {
    console.log('Tengo más de 3 frutas');
} else {
    console.log('Tengo 3 o menos frutas');
}

// 11. Función que calcula el área de un círculo
function areaCirculo(radio) {
    return Math.PI * Math.pow(radio, 2);
}

// 12. Usando la función
console.log(areaCirculo(5));

// 13. Función que convierte de grados Celsius a Fahrenheit
function celsiusAFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

// 14. Llamando la función
console.log(celsiusAFahrenheit(25));

// 15. Manejo de fechas
let fecha = new Date();
console.log(fecha.toLocaleDateString());

// 16. Crear un set (conjunto de elementos únicos)
let numerossss = new Set([1, 2, 3, 4, 5]);

// 17. Añadir un número al set
numeros.add(6);
console.log(numeros);

// 18. Verificar si un número está en el set
console.log(numeros.has(3)); // true

// 19. Definir una promesa
let miPromesa = new Promise((resolve, reject) => {
    let exito = true;
    if (exito) {
        resolve('Operación exitosa');
    } else {
        reject('Operación fallida');
    }
});

// 20. Manejo de la promesa
miPromesa.then((resultado) => {
    console.log(resultado);
}).catch((error) => {
    console.log(error);
});

// 21. Función flecha
const multiplicar = (a, b) => a * b;

// 22. Llamando la función flecha
console.log(multiplicar(3, 4));

// 23. Manipulación de texto
let texto = 'Hola Mundo';
console.log(texto.toUpperCase()); // 'HOLA MUNDO'

// 24. Método includes
console.log(texto.includes('Mundo')); // true

// 25. Método replace
let nuevoTexto = texto.replace('Mundo', 'JavaScript');
console.log(nuevoTexto); // 'Hola JavaScript'

// 26. Manejando eventos
document.getElementById('miBoton').addEventListener('click', () => {
    alert('Botón clickeado');
});

// 27. Creando un objeto Date
let fechaActual = new Date();
console.log(fechaActual);

// 28. Extraer año de una fecha
console.log(fechaActual.getFullYear()); // Año actual

// 29. Extraer mes de una fecha (0-11)
console.log(fechaActual.getMonth()); // Mes actual

// 30. Crear una función que devuelve el factorial de un número
function factorial(n) {
    if (n === 0) return 1;
    return n * factorial(n - 1);
}

// 31. Llamar a la función factorial
console.log(factorial(5)); // 120

// 32. Operaciones con números
let a = 10;
let b = 3;
console.log(a + b); // Suma
console.log(a - b); // Resta
console.log(a * b); // Multiplicación
console.log(a / b); // División
console.log(a % b); // Módulo

// 33. Uso de switch
let dia = 2;
switch (dia) {
    case 0:
        console.log('Domingo');
        break;
    case 1:
        console.log('Lunes');
        break;
    case 2:
        console.log('Martes');
        break;
    default:
        console.log('Otro día');
}

// 34. Trabajar con Map
let mapa = new Map();
mapa.set('nombre', 'Carlos');
mapa.set('edad', 28);

// 35. Acceder a un valor del Map
console.log(mapa.get('nombre')); // 'Carlos'

// 36. Eliminar una entrada del Map
mapa.delete('edad');
console.log(mapa);

// 37. Crear una función que convierte un texto a mayúsculas y minúsculas
function convertirTexto(texto) {
    return {
        mayusculas: texto.toUpperCase(),
        minusculas: texto.toLowerCase(),
    };
}

// 38. Llamar la función
console.log(convertirTexto('JavaScript'));

// 39. Crear un array con números del 1 al 10
let numerosArray = Array.from({ length: 10 }, (_, i) => i + 1);
console.log(numerosArray);

// 40. Crear una clase
class Animal {
    constructor(nombre, especie) {
        this.nombre = nombre;
        this.especie = especie;
    }

    saludar() {
        console.log(`Hola, soy un ${this.especie} y me llamo ${this.nombre}.`);
    }
}

// 41. Crear un objeto de la clase Animal
const perro = new Animal('Rex', 'perro');
perro.saludar();

// 42. Método filter en arrays
let numerosFiltrados = numerosArray.filter((num) => num > 5);
console.log(numerosFiltrados);

// 43. Método map en arrays
let numerosAlCuadrado = numerosArray.map((num) => num * num);
console.log(numerosAlCuadrado);

// 44. Método reduce en arrays
let sumaTotal = numerosArray.reduce((acumulador, num) => acumulador + num, 0);
console.log(sumaTotal);

// 45. Clonando un array
let numerosClonados = [...numerosArray];
console.log(numerosClonados);

// 46. Función que genera un número aleatorio entre 0 y 100
function generarNumeroAleatorio() {
    return Math.floor(Math.random() * 101);
}

// 47. Llamar a la función
console.log(generarNumeroAleatorio());

// 48. Asignar un valor por defecto en una función
function saludarConDefecto(nombre = 'Invitado') {
    console.log(`¡Hola, ${nombre}!`);
}

// 49. Llamar la función sin argumento
saludarConDefecto();

// 50. Crear un array multidimensional
let matriz = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

// 51. Acceder a un elemento en una matriz
console.log(matriz[1][2]); // 6

// 52. Usar for...in para recorrer un objeto
for (let key in persona) {
    console.log(key + ": " + persona[key]);
}

// 53. Usar for...of para recorrer un array
for (let fruta of frutas) {
    console.log(fruta);
}

// 54. Verificar si un valor es NaN
let valor = 10 / 'hola';
console.log(isNaN(valor)); // true

// 55. Verificar si un número es entero
console.log(Number.isInteger(4)); // true
console.log(Number.isInteger(4.5)); // false

// 56. Operador ternario
let resultadoss = (a > b) ? 'a es mayor' : 'b es mayor';
console.log(resultado);

// 57. Expresiones regulares
let regex = /^[a-zA-Z0-9]+$/;
console.log(regex.test('abc123')); // true
console.log(regex.test('abc 123')); // false

// 58. Definir un Set vacío
let setVacio = new Set();
console.log(setVacio);

// 59. Añadir valores al Set
setVacio.add(1).add(2).add(3);
console.log(setVacio);

// 60. Definir un arreglo con valores únicos
let arrayUnico = [...new Set([1, 2, 2, 3, 4, 4, 5])];
console.log(arrayUnico);

// 61. Función para convertir texto en palíndromo
function esPalindromo(texto) {
    let textoLimpio = texto.replace(/[\W_]/g, '').toLowerCase();
    let textoInvertido = textoLimpio.split('').reverse().join('');
    return textoLimpio === textoInvertido;
}
return esPalindromo;
return nombressss;

// 101. Función que genera un número aleatorio entre un rango específico
function generarNumeroEnRango(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 102. Llamar a la función con un rango
console.log(generarNumeroEnRango(5, 15)); // Número aleatorio entre 5 y 15

// 103. Obtener el índice de un elemento en un array
let colores = ['rojo', 'verde', 'azul'];
console.log(colores.indexOf('verde')); // 1

// 104. Usar `Object.keys()` para obtener las claves de un objeto
let personassssss = { nombre: 'Carlos', edad: 30, ciudad: 'Madrid' };
console.log(Object.keys(persona)); // ['nombre', 'edad', 'ciudad']

// 105. Usar `Object.values()` para obtener los valores de un objeto
console.log(Object.values(persona)); // ['Carlos', 30, 'Madrid']

// 106. Convertir un array a un string con separadores personalizados
let numerosss = [1, 2, 3, 4];
console.log(numeros.join('-')); // '1-2-3-4'

// 107. Crear un `Map` de objetos con claves de tipo distinto
let mapas = new Map();
mapa.set('nombre', 'Luis');
mapa.set(1, 'Uno');
mapa.set(true, 'Activo');

console.log(mapa.get(1)); // 'Uno'

// 108. Clonar un objeto (shallow clone)
let persona2 = { nombre: 'Maria', edad: 28 };
let personaClonada = { ...persona2 };
console.log(personaClonada); // { nombre: 'Maria', edad: 28 }

// 109. Uso de `Array.prototype.some()` para comprobar si algún elemento cumple una condición
let numeros2 = [2, 4, 6, 8];
console.log(numeros2.some((num) => num > 5)); // true

// 110. Uso de `Array.prototype.every()` para comprobar si todos los elementos cumplen una condición
console.log(numeros2.every((num) => num % 2 === 0)); // true
return personaClonada;

let fechasHoy = new Date();

let opcioness = {};