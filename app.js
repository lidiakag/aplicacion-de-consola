console.log("Bienvenido a la aplicación de consola en JavaScript");

// ==============================
// PROMPT Y ALERT
// ==============================

alert("Esta aplicación permite realizar operaciones matemáticas y trabajar con arreglos y objetos");

// ==============================
// VARIABLES Y CONDICIONALES
// ==============================

let numero1 = Number(prompt("Ingrese el primer número:"));
let numero2 = Number(prompt("Ingrese el segundo número:"));

// Validación básica
if (isNaN(numero1) || isNaN(numero2)) {
  alert("Debe ingresar valores numéricos válidos");
} else {
  console.log("Números ingresados:", numero1, numero2);
}

// ==============================
// FUNCIONES
// ==============================

function sumar(a, b) {
  return a + b;
}

function restar(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b === 0) {
    return "No se puede dividir por cero";
  }
  return a / b;
}

// ==============================
// USO DE SWITCH
// ==============================

let operacion = prompt(
  "Seleccione una operación:\n1. Suma\n2. Resta\n3. Multiplicación\n4. División"
);

let resultado;

switch (operacion) {
  case "1":
    resultado = sumar(numero1, numero2);
    break;
  case "2":
    resultado = restar(numero1, numero2);
    break;
  case "3":
    resultado = multiplicar(numero1, numero2);
    break;
  case "4":
    resultado = dividir(numero1, numero2);
    break;
  default:
    resultado = "Opción no válida";
}

console.log("Resultado:", resultado);
alert("Resultado de la operación: " + resultado);

// ==============================
// ARREGLOS Y CICLOS
// ==============================

const numeros = [10, 25, 30, 45, 60, 75];

console.log("Arreglo original:", numeros);

// Recorrido con FOR
for (let i = 0; i < numeros.length; i++) {
  console.log("Número:", numeros[i]);
}

// Recorrido con WHILE
let contador = 0;
while (contador < numeros.length) {
  console.log("While:", numeros[contador]);
  contador++;
}

// Función para filtrar números mayores a 40
function filtrarMayores(arreglo) {
  return arreglo.filter(num => num > 40);
}

const numerosFiltrados = filtrarMayores(numeros);
console.log("Números mayores a 40:", numerosFiltrados);

// ==============================
// OBJETOS
// ==============================

const usuario = {
  nombre: "Estudiante",
  curso: "Fundamentos de JavaScript",
  saludar: function () {
    console.log("Hola, soy " + this.nombre + " y estoy cursando " + this.curso);
  }
};

usuario.saludar();

// Arreglo de objetos
const estudiantes = [
  { nombre: "Lidia", nota: 6.5 },
  { nombre: "Hector", nota: 5.8 },
  { nombre: "Michael", nota: 6.9 }
];

// Recorrido con forEach
estudiantes.forEach(est => {
  console.log("Estudiante:", est.nombre, "- Nota:", est.nota);
});

console.log("Aplicación finalizada correctamente");