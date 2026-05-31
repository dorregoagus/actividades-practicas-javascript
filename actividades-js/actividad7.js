const estudiante = {
    nombre: "Agustina",
    apellido: "Dorrego",
    nota: 8
};
let estado = estudiante.nota >= 6 ? "Aprobó" : "Desaprobó";
console.log(`Estudiante ${estudiante.nombre} ${estudiante.apellido}.`);
console.log(`Nota: ${estudiante.nota}`);
console.log(`Estado: ${estado}`);