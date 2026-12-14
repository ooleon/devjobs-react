import { fetchOfertas } from '../js/fetchEmpleos.js'


import {
    mensajeFiltros, techonologyFilter, modalidadFiltro,
    experienceFilter, locationFilter, skillsFilter, job_typeFilter, buscarTexto
} from '../js/filter.js'

export function botonBuscar() {}

export function botonPagination() {

    const btnBuscar = document.querySelector('#btnBuscar');
    btnBuscar.addEventListener('click', (event) => {
        event.preventDefault()
        const jobs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
        const currentPage = 3
        const RESULTS_PER_PAGE = 3
        const startIndex = (currentPage - 1) * RESULTS_PER_PAGE
        const endIndex = startIndex + RESULTS_PER_PAGE
        const jobsToShow = jobs.slice(startIndex, endIndex)
        // Página 1: slice(0, 3) → ofertas 0, 1, 2
        // Página 2: slice(3, 6) → ofertas 3, 4, 5
        console.log('startIndex ' + startIndex)
        console.log('endIndex '+ endIndex)
        console.log('jobsToShow '+ jobsToShow)
    }
    )
    /*
    */
}

// function respondseClick() {
//
// }
/*no es recomendado poner el script al final de la pagina porque esta bloquando la pagina*/
/*la forma moderna correcta es type=module evita el bloqueo, lee el js,
 pero no lo evalua sino hasta que la pagina este cargada.
 */

// querySelector recupera solo el primero que encuentra, descartando los otros.
/*
const botonSeleccionado = document.querySelector('#botonimportante');
botonSeleccionado.addEventListener('click', () => {
   console.info(botonSeleccionado.textContent)
}
)
*/

/*
    const jobsListingSection = document.querySelector('#jobs-listing');
    jobsListingSection.addEventListener('click', event => {

    const elemento = event.target
    if (elemento.classList.contains('is-active')) {
        elemento.textContent = "aplicado";

    }
    })
*/

export function botonAplicarEmpleo() {
    /*
    const jobsListingSection = document.querySelector('.jobs-listing');
    jobsListingSection.addEventListener('click', event => {
    
        const elemento = event.target
        if (elemento.classList.contains('buton-apply-job')) {
            console.info('clicado en boton importante');
    */
    /*
    En lugar de añadir un event listener a cada boton individualmente, podriamos añadir uno solo evento al contenedor padre
    y detectar cuando se hace clicks en contenedor padre que elemento recibió el click.
    
    
    // querySelectorAll recupera una lista con todos los elementos
    const botonAlls = document.querySelectorAll('.buton-apply-job');
    botonAlls.forEach(boton => {
        boton.addEventListener('click', () => {
            console.info('clicado en boton importante');
            boton.textContent = '¡Aplicado!';
            boton.style.backgroundColor = '#9f5cafff';
            boton.style.cursor= 'not-allowed'
            boton.classList.add('is-active');
            boton.disabled = true;
        })
    })
    */

    /* optional chaining (?.)  pregunta si no es null undefine o falsy
     para evitar correr lo que esté a la derecha logrando evitar que se guenere un error. operador "?"
      */

    const joblistingSection = document.querySelector('.jobs-listing');
    joblistingSection.addEventListener('click', function (event) {
        const elemento = event.target;
        if (elemento.classList.contains('buton-apply-job')) {
            const boton = elemento;
            boton.textContent = '¡Aplicado!';
            boton.style.backgroundColor = '#9f5cafff';
            boton.style.cursor = 'not-allowed'
            boton.classList.add('is-active');
            boton.disabled = true;

        }
    });

}


export function agregarFiltros() {

    mensajeFiltros();
    modalidadFiltro();
    techonologyFilter();
    experienceFilter();
    locationFilter();
    skillsFilter();
    job_typeFilter();
//    botonBuscar();


    /*
    const filter_techonology = document.querySelector('#techonology');

    filter_techonology.addEventListener('change', (event) => {
        const value = filter_techonology.value;
        if (value) {
            menssage.textContent = `Fitrado por: ${value}`
        } else {
            menssage.textContent = ''            
        }
        console.log(filter_techonology.value)
    })

    const filter_modo = document.querySelector('#modo');
    filter_modo.addEventListener('change', (event) => {
    console.log(filter_modo.value)
    })

    const filter_experience = document.querySelector('#experience');
    filter_experience.addEventListener('change', (event) => {
    console.log(filter_experience.value)
    })

    const filter_location = document.querySelector('#location');
    filter_location.addEventListener('change', (event) => {
    console.log(filter_location.value)
    })

    const filter_skills = document.querySelector('#skills');
    filter_skills.addEventListener('change', (event) => {
    console.log(filter_skills.value)
    })

    const filter_job_type = document.querySelector('#job_type');
    filter_job_type.addEventListener('change', (event) => {
    console.log(filter_job_type.value)
    })
*/
}

export function agregarFiltroInput() {
    const searchInput = document.querySelector('#empleos-search-input');
    searchInput.addEventListener('input', (event) => {
        //console.log(searchInput.value);
    })
}

fetchOfertas();
agregarFiltros()
agregarFiltroInput()
botonAplicarEmpleo()

buscarTexto()