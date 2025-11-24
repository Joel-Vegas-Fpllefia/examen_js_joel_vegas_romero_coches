import {coches} from './coches.js';

const targeta_coches = document.querySelector("#targetas_coches");
let select_coche_1 = document.querySelector("#cotxe1");
let select_coche_2 = document.querySelector("#cotxe2");
const btn_comparar_coches = document.querySelector("#btnComparar");
const resultado_comparacion = document.querySelector("#resultadoComparacion")
const btn_potencia = document.querySelector("#btnCercar");
let valor_potencia = document.querySelector("#potenciaCerca")
const resultado_potencia = document.querySelector("#resultadoPotencia")

function main(){
    mostrar_targetas_coches();
    cargar_options_select_1();
    cargar_options_select_2();
    /* Añadimos un evento cuando realice click en comparar coches*/
    btn_comparar_coches.addEventListener("click", ()=>{
        let contenido = ""; 
        /* Eliminamos la clase de d-none la cual significa display none en Boostrap */
        resultado_comparacion.classList.remove("d-none")
        /* Obtenemos los valores de los selects  y los pasamos a INT para luego realizar la comparacion con el id  del array de objetos*/
        let valor_select_1 = select_coche_1.value;
        valor_select_1 = parseInt(valor_select_1);

        let valor_select_2 = select_coche_2.value; 
        valor_select_2 = parseInt(valor_select_2);

        if(valor_select_1 > 0 && valor_select_2 > 0){
            let coche_1 = extraer_coche(valor_select_1)
            let coche_2 = extraer_coche(valor_select_2)
            if(coche_1.nombre === coche_2.nombre){
                contenido += `<p> Ambos son el mismo coche </p>`
            }else{
               contenido += mostrar_comparacion(coche_1,coche_2)
            }
        }else{
            /*Comprobamos que campos estan vacios para un mensage claro al usuario */
            valor_select_1 === 0
            ? valor_select_2===0
                ?contenido += `<p> Ambos campos de Coches a comparar estan vacios </p>`
                :contenido += `<p> El Primer campo de Coches a comparar esta vacio </p>`
            : valor_select_1 === 0
                ? contenido += `<p> Ambos campos de Coches a comparar estan vacios </p>`
                :contenido+= `<p> El Segundo campo de Coches a comparar esta vacio </p>`
        }

        resultado_comparacion.innerHTML = contenido;
    })
    /* Añadimos un evento para cuando realice click en filtar por potencia */
    btn_potencia.addEventListener("click",()=>{
        resultado_potencia.classList.remove("d-none");
        let contenido_potencia = ""
        
        let valor = valor_potencia.value;
        valor = parseInt(valor)
        
        if(valor == 0 ){
             contenido_potencia = " El campo debe ser superior a 0, comprueba el valor.";
        }else{
            // Recogemos la hora
            let fecha = recoger_fecha();
            // Recogemos los coches com mas potencia  a la indicada el usuario
            let nuevos_coches = () => coches.filter((coche) => coche.potencia > valor)
            contenido_potencia += `
                            <p>Cerca feta a les: ${fecha}</p>
                            <ul>
                        `
            // Mostramos todos los coches extraido con el filter
            for(let coche of nuevos_coches()){
                contenido_potencia += ` <li> ${coche.nombre} - ${coche.potencia} cavalls</li>`
            }
            contenido_potencia += "</ul>"
        }
        // Si el valor es null diremos que el campo esta vacio
        if(!valor && valor != 0){    
            contenido_potencia = " El campo de potencia esta vacio, comprueba el valor.";
        }
        resultado_potencia.innerHTML = contenido_potencia;
    })
}

/* Mostramos todos los coches disponibles en nuestro array de objetos */
function mostrar_targetas_coches(){
    let contenido = ""
    for(let coche of coches){
        contenido += `
            <div class="col">
                <div class="card h-100 shadow-sm" data-id="1" data-potencia="1000">
                    <img src="${coche.foto}" class="card-img-top" alt="${coche.nombre}">
                    <div class="card-body">
                        <h5 class="card-title">${coche.nombre}</h5>
                        <p class="card-text">
                            <strong>Potència:</strong>${coche.potencia}<br>
                            <strong>Motor:</strong> ${coche.motor}
                        </p>
                        <span class="badge bg-primary">${coche.motor}</span>
                    </div>
                </div>
            </div>
        `
    }
   targeta_coches.innerHTML = contenido;
}

/* Cargamos las Opciones que tiene el usuario en el primer select */
function cargar_options_select_1(){
    let contenido = '<option value="0">Selecciona cotxe 1</option>'
    for(let coche of coches){
        contenido += `
            <option value="${coche.id}">${coche.nombre}</option>
        `
    }
    select_coche_1.innerHTML = contenido;
}

/* Cargamos las Opciones que tiene el usuario en el segundo select */
function cargar_options_select_2(){
    let contenido = '<option value="0">Selecciona cotxe 2</option>'
    for(let coche of coches){
        contenido += `
            <option value="${coche.id}">${coche.nombre}</option>
        `
    }
    select_coche_2.innerHTML = contenido;
}

/* Extraemos un  array cuando coincida el ID */
function extraer_coche (id){
    const nuevo_coche = coches.find((coche) => coche.id === id)
    return nuevo_coche
}

/* Mostramos la tabla comparacion */
function mostrar_comparacion(datos_coche_1,datos_coche_2){

    let tabla = `
        <table class="table table-bordered">
            <thead>
                <tr>
                    <th>Caracteristicas</th>
                    <th>${datos_coche_1.nombre}</th>
                    <th>${datos_coche_2.nombre}</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Potencia</td>
                    <td>${datos_coche_1.potencia}</td>
                    <td>${datos_coche_2.potencia}</td>
                </tr>
                <tr>
                    <td>Motor</td>
                    <td>${datos_coche_1.motor}</td>
                    <td>${datos_coche_2.motor}</td>
                </tr>

            </tbody>
        </table>
    `
    return tabla
}

/* Extraemos la hora de la peticion */
function recoger_fecha(){
    let fecha = new Date();
    fecha = fecha.getHours().toString().padStart(2,'0') + ":" + fecha.getMinutes().toString().padStart(2,'0')
    return fecha
}
main();