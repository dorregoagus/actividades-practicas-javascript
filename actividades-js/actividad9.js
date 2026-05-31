const nombreEstudiante = "Agustina Dorrego";
const notas = [8, 7, 9, 7, 10];
let suma = 0;
for (let i = 0; i < notas.length; i++) {
    suma += notas[i];
}
let promedio = suma / notas.length;
let mensaje = "";
if (promedio >= 7) {
    mensaje = "Muy bueno";
} else if (promedio >= 6) {
    mensaje = "Aprobado";
} else {
    mensaje = "Desaprobado";
}
console.log(`Estudiante: ${nombreEstudiante}`);
console.log(`Promedio: ${promedio.toFixed(1)}`);
console.log(`Resultado: ${mensaje}`);