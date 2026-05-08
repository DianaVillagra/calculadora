
// console.log("Mama ya soy un hacker!!");
let alumno1 = {
nombre: 'Jose',
notas:{
matematicas: 5,
castellano:4,
guarani: 5,
    }
}

let alumno2 = {
nombre: 'Ana',
notas:{
matematicas: 5,
castellano:4,
guarani: 5,
    }
}

let alumnos = [alumno1, alumno2]

console.log(alumnos);

for(let c = 0; c <alumno.length ; c++){
let suma = alumnos[c].notas.matematicas;
suma += alumnos[c].notas.castellano;
suma += alumnos9[c].notas.guarani;
let promedio = suma / 3;
    console.log('El alumno: ' + alumnos[c].nombre +  ' tiene un promedio de : ' + promedio.toFixed(2)   ) ;

}