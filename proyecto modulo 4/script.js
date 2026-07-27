console.log("Proyecto modulo 4 - Calculadora y Gestión de Estudiantes");

//========================
// VARIABLES GLOBALES
//========================
let opcion;

let historial = [];

let estudiantes = [];

//========================
// MENÚ PRINCIPAL
//========================

while(opcion != "3"){
opcion = prompt(

"PROYECTO\n\n" +

"1. Calculadora\n" +

"2. Gestión estudiantes\n" +

"3. Salir"

);

switch(opcion){

case "1":

calculadora();

break;

case "2":

gestionEstudiantes();

break;

case "3":

alert("Hasta luego");

break;

default:

alert("Opción incorrecta");

}
}

//========================
// CALCULADORA
//========================
function calculadora(){


let opcionCalculadora = "";

    while(opcionCalculadora != "8"){

        opcionCalculadora = prompt(

        "CALCULADORA\n\n" +

        "1. Sumar\n" +

        "2. Restar\n" +

        "3. Multiplicar\n" +

        "4. Dividir\n" +

        "5. Potencia\n" +

       "6. Promedio\n" +
"7. Historial\n" +
"8. Volver"

    );

    


    switch(opcionCalculadora){

    case "1":
        sumar();
    break;

    case "2":
        restar();
    break;

    case "3":
        multiplicar();
    break;

    case "4":
        dividir();
    break;

    case "5":
        potencia();
    break;

    case "6":
        promedio();
    break;

    case "7":
        mostrarHistorial();
    break;

    case "8":
        alert("Regresando...");
    break;

    default:
        alert("Opción incorrecta");

}
    }
}

function guardarOperacion(operacion, numero1, numero2, resultado){

    let registro = {

        operacion: operacion,
        numero1: numero1,
        numero2: numero2,
        resultado: resultado

    };

    historial.push(registro);

}
function mostrarHistorial(){

    if(historial.length == 0){

        alert("No hay operaciones registradas.");

        return;

    }

    let lista = "HISTORIAL DE OPERACIONES\n\n";

    for(let i = 0; i < historial.length; i++){

        lista += "Operación: " + historial[i].operacion + "\n";
        lista += "Número 1: " + historial[i].numero1 + "\n";
        lista += "Número 2: " + historial[i].numero2 + "\n";
        lista += "Resultado: " + historial[i].resultado + "\n\n";

    }

    alert(lista);

}

function sumar(){

    let numero1 = Number(prompt("Ingrese el primer número"));

    let numero2 = Number(prompt("Ingrese el segundo número"));

    let resultado = numero1 + numero2;

    alert("Resultado: " + resultado);

    guardarOperacion("Suma", numero1, numero2, resultado);

}
    
function restar(){

    let numero1 = Number(prompt("Ingrese el primer número"));

    let numero2 = Number(prompt("Ingrese el segundo número"));

    let resultado = numero1 - numero2;

    alert("Resultado: " + resultado);

    guardarOperacion("Resta", numero1, numero2, resultado);

}

function multiplicar(){

    let numero1 = Number(prompt("Ingrese el primer número"));
    let numero2 = Number(prompt("Ingrese el segundo número"));
    let resultado = numero1 * numero2;
    alert("Resultado: " + resultado);
    guardarOperacion("Multiplicación", numero1, numero2, resultado);
}

function dividir(){

    let numero1 = Number(prompt("Ingrese el primer número"));
    let numero2 = Number(prompt("Ingrese el segundo número"));
    if(numero2 == 0){

    alert("No se puede dividir entre cero.");

}else{

    let resultado = numero1 / numero2;

    alert("Resultado: " + resultado);

    guardarOperacion("División", numero1, numero2, resultado);

}
 
}
function potencia(){

    let base = Number(prompt("Ingrese la base"));
    let exponente = Number(prompt("Ingrese el exponente"));
    let resultado = Math.pow(base, exponente);
    alert("Resultado: " + resultado);
    guardarOperacion("Potencia", base, exponente, resultado);
}
function promedio(){

    let cantidad = Number(prompt("Ingrese la cantidad de números"));
    let suma = 0;
    for(let i = 0; i < cantidad; i++){
        let numero = Number(prompt("Ingrese el número " + (i + 1)));
        suma += numero;
    }
    let resultado = suma / cantidad;
    alert("Resultado: " + resultado);
    guardarOperacion("Promedio", 0, 0, resultado);
}       


//========================
// GESTIÓN DE ESTUDIANTES
//========================

function gestionEstudiantes(){

    let opcionEstudiante = "";

    while(opcionEstudiante != "8"){

        opcionEstudiante = prompt(

            "GESTIÓN DE ESTUDIANTES\n\n" +

            "1. Agregar estudiante\n" +

            "2. Mostrar estudiantes\n" +

            "3. Buscar estudiante\n" +

            "4. Eliminar estudiante\n" +

            "5. Promedio del curso\n" +

         "6. Mostrar aprobados\n" +
"7. Mostrar reprobados\n" +
"8.   Volver"

        );

        switch(opcionEstudiante){

            case "1":
                agregarEstudiante();
            break;

            case "2":
                mostrarEstudiantes();
            break;

            case "3":
                buscarEstudiante();
            break;

            case "4":
                eliminarEstudiante();
            break;

            case "5":
                promedioCurso();
            break;

            case "6":
                mostrarAprobados();
            break;

            case "7":
                mostrarReprobados();
            break;

            case "8":
               alert("Regresando al menú principal...");
            break;

            default:
                alert("Opción incorrecta");

        }

    }

}


function mostrarEstudiantes(){

    if(estudiantes.length == 0){

        alert("No hay estudiantes registrados.");

        return;

    }

    let lista = "LISTA DE ESTUDIANTES\n\n";

    for(let i = 0; i < estudiantes.length; i++){

        lista += "Estudiante " + (i + 1) + "\n";
        lista += "Nombre: " + estudiantes[i].nombre + "\n";
        lista += "Edad: " + estudiantes[i].edad + "\n";
        lista += "Nota: " + estudiantes[i].nota + "\n\n";

    }

    alert(lista);

}

function buscarEstudiante(){

    let nombreBuscar = prompt("Ingrese el nombre del estudiante");

    let encontrado = false;

    for(let i = 0; i < estudiantes.length; i++){

        if(estudiantes[i].nombre.toLowerCase() == nombreBuscar.toLowerCase()){

            alert(
                "ESTUDIANTE ENCONTRADO\n\n" +
                "Nombre: " + estudiantes[i].nombre + "\n" +
                "Edad: " + estudiantes[i].edad + "\n" +
                "Nota: " + estudiantes[i].nota
            );

            encontrado = true;

            break;

        }

    }

    if(encontrado == false){

        alert("El estudiante no existe.");

    }

}

function eliminarEstudiante(){

    let nombreEliminar = prompt("Ingrese el nombre del estudiante a eliminar");

    let encontrado = false;

    for(let i = 0; i < estudiantes.length; i++){

        if(estudiantes[i].nombre.toLowerCase() == nombreEliminar.toLowerCase()){

            estudiantes.splice(i, 1);

            alert("Estudiante eliminado correctamente.");

            encontrado = true;

            break;

        }

    }

    if(encontrado == false){

        alert("El estudiante no existe.");

    }

}

function promedioCurso(){

    if(estudiantes.length == 0){

        alert("No hay estudiantes registrados.");

        return;

    }

    let suma = 0;

    for(let i = 0; i < estudiantes.length; i++){

        suma += estudiantes[i].nota;

    }

    let promedio = suma / estudiantes.length;

    alert("El promedio del curso es: " + promedio.toFixed(2));

}

function mostrarAprobados(){

    if(estudiantes.length == 0){

        alert("No hay estudiantes registrados.");

        return;

    }

    let lista = "ESTUDIANTES APROBADOS\n\n";
    let hayAprobados = false;

    for(let i = 0; i < estudiantes.length; i++){

        if(estudiantes[i].nota >= 60){

            lista += "Nombre: " + estudiantes[i].nombre + "\n";
            lista += "Edad: " + estudiantes[i].edad + "\n";
            lista += "Nota: " + estudiantes[i].nota + "\n\n";

            hayAprobados = true;

        }

    }

    if(hayAprobados){

        alert(lista);

    }else{

        alert("No hay estudiantes aprobados.");

    }

}

function mostrarReprobados(){

    if(estudiantes.length == 0){

        alert("No hay estudiantes registrados.");

        return;

    }

    let lista = "ESTUDIANTES REPROBADOS\n\n";
    let hayReprobados = false;

    for(let i = 0; i < estudiantes.length; i++){

        if(estudiantes[i].nota < 60){

            lista += "Nombre: " + estudiantes[i].nombre + "\n";
            lista += "Edad: " + estudiantes[i].edad + "\n";
            lista += "Nota: " + estudiantes[i].nota + "\n\n";

            hayReprobados = true;

        }

    }

    if(hayReprobados){

        alert(lista);

    }else{

        alert("No hay estudiantes reprobados.");

    }

}

    function agregarEstudiante(){

    let nombre = prompt("Ingrese el nombre del estudiante");

    let edad = Number(prompt("Ingrese la edad"));

    let nota = Number(prompt("Ingrese la nota"));

    let estudiante = {

        nombre: nombre,
        edad: edad,
        nota: nota

    };

    estudiantes.push(estudiante);

    alert("Estudiante agregado correctamente.");

}

