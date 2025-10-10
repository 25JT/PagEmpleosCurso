// recupera solo el primer boton que encuentre
// const boton = document.querySelector('.button-apply-job')
// console.log(boton) // null si no lo encuentra

// if (boton !== null) {
//   boton.addEventListener('click', function() {
//     boton.textContent = '¡Aplicado!'
//     boton.classList.add('is-applied')
//     boton.disabled = true
//   })
// }

// const botones = document.querySelectorAll('.button-apply-job')
// // devuelve un NodeList (array-like) con todos los botones que encuentre
// // o una lista vacia [] si no encuentra ninguno

// botones.forEach(boton => {
//   boton.addEventListener('click', function() {
//     boton.textContent = '¡Aplicado!'
//     boton.classList.add('is-applied')
//     boton.disabled = true
//   })
// })

const jobsListingSection = document.querySelector('.jobs-listings')

jobsListingSection.addEventListener('click', function (event) {
    const element = event.target

    if (element.classList.contains('button-apply-job')) {
        element.textContent = '¡Aplicado!'
        element.classList.add('is-applied')
        element.disabled = true
    }
})

//funcion nueva pestaña 
jobsListingSection.addEventListener('click', function (event) {
    const element = event.target
    
    if (element.classList.contains('job-listing-card') || element.classList.contains('job-listing-card-content')) {
        window.open("view.html" , '_self')
    }
})


//filtros
const filter = document.querySelector('#location')
const filtersearch = document.querySelector('#filter-technology')
const filterexperience = document.querySelector('#experience-level')
// tecnologia busqieda 
filtersearch.addEventListener('change', function () {
    console.log(filtersearch.value)
    if (filtersearch.value === 'tecnologia') {
        // Selecciona todas las tarjetas de trabajo
        const jobsfilter = document.querySelectorAll('.job-listing-card');
        jobsfilter.forEach(jobs => {
            jobs.style.display = 'block'; // asegura mostrar los que sí son remotos

        });
    }

    if (filtersearch.value === 'javascript') {

        // Selecciona todas las tarjetas de trabajo
        const jobsfilter = document.querySelectorAll('.job-listing-card');

        jobsfilter.forEach(jobs => {
            // Busca el small con id "remoto" dentro de cada tarjeta
            const smallRemoto = jobs.querySelector('small#javaScript');

            // Si no tiene el small con id remoto → se oculta
            if (!smallRemoto) {
                jobs.style.display = 'none';
            } else {
                jobs.style.display = 'block'; // asegura mostrar los que sí son remotos
            }
        });

    }

    if (filtersearch.value === 'python') {

        // Selecciona todas las tarjetas de trabajo
        const jobsfilter = document.querySelectorAll('.job-listing-card');

        jobsfilter.forEach(jobs => {
            // Busca el small con id "remoto" dentro de cada tarjeta
            const smallRemoto = jobs.querySelector('small#python');

            // Si no tiene el small con id remoto → se oculta
            if (!smallRemoto) {
                jobs.style.display = 'none';
            } else {
                jobs.style.display = 'block'; // asegura mostrar los que sí son remotos
            }
        });

    }

    if (filtersearch.value === 'java') {

        // Selecciona todas las tarjetas de trabajo
        const jobsfilter = document.querySelectorAll('.job-listing-card');

        jobsfilter.forEach(jobs => {
            // Busca el small con id "remoto" dentro de cada tarjeta
            const smallRemoto = jobs.querySelector('small#java');

            // Si no tiene el small con id remoto → se oculta
            if (!smallRemoto) {
                jobs.style.display = 'none';
            } else {
                jobs.style.display = 'block'; // asegura mostrar los que sí son remotos
            }
        });

    }

    if (filtersearch.value === 'react') {

        // Selecciona todas las tarjetas de trabajo
        const jobsfilter = document.querySelectorAll('.job-listing-card');

        jobsfilter.forEach(jobs => {
            // Busca el small con id "remoto" dentro de cada tarjeta
            const smallRemoto = jobs.querySelector('small#react');

            // Si no tiene el small con id remoto → se oculta
            if (!smallRemoto) {
                jobs.style.display = 'none';
            } else {
                jobs.style.display = 'block'; // asegura mostrar los que sí son remotos
            }
        });

    }

    if (filtersearch.value === 'nodejs') {

        // Selecciona todas las tarjetas de trabajo
        const jobsfilter = document.querySelectorAll('.job-listing-card');

        jobsfilter.forEach(jobs => {
            // Busca el small con id "remoto" dentro de cada tarjeta
            const smallRemoto = jobs.querySelector('small#nodejs');

            // Si no tiene el small con id remoto → se oculta
            if (!smallRemoto) {
                jobs.style.display = 'none';
            } else {
                jobs.style.display = 'block'; // asegura mostrar los que sí son remotos
            }
        });

    }
})

//experiencia
filterexperience.addEventListener('change', function () {

    console.log(filterexperience.value)
    if (filterexperience.value === 'nivel') {
        // Selecciona todas las tarjetas de trabajo
        const jobsfilter = document.querySelectorAll('.job-listing-card');
        jobsfilter.forEach(jobs => {
            jobs.style.display = 'block'; // asegura mostrar los que sí son remotos

        });
    }

    if (filterexperience.value === 'junior') {

        // Selecciona todas las tarjetas de trabajo
        const jobsfilter = document.querySelectorAll('.job-listing-card');

        jobsfilter.forEach(jobs => {
            // Busca el small con id "remoto" dentro de cada tarjeta
            const smallRemoto = jobs.querySelector('small#junior');

            // Si no tiene el small con id remoto → se oculta
            if (!smallRemoto) {
                jobs.style.display = 'none';
            } else {
                jobs.style.display = 'block'; // asegura mostrar los que sí son remotos
            }
        });

    }

    if (filterexperience.value === 'mid') {

        // Selecciona todas las tarjetas de trabajo
        const jobsfilter = document.querySelectorAll('.job-listing-card');

        jobsfilter.forEach(jobs => {
            // Busca el small con id "remoto" dentro de cada tarjeta
            const smallRemoto = jobs.querySelector('small#mid-level');

            // Si no tiene el small con id remoto → se oculta
            if (!smallRemoto) {
                jobs.style.display = 'none';
            } else {
                jobs.style.display = 'block'; // asegura mostrar los que sí son remotos
            }
        });

    }

    if (filterexperience.value === 'senior') {

        // Selecciona todas las tarjetas de trabajo
        const jobsfilter = document.querySelectorAll('.job-listing-card');

        jobsfilter.forEach(jobs => {
            // Busca el small con id "remoto" dentro de cada tarjeta
            const smallRemoto = jobs.querySelector('small#senior');

            // Si no tiene el small con id remoto → se oculta
            if (!smallRemoto) {
                jobs.style.display = 'none';
            } else {
                jobs.style.display = 'block'; // asegura mostrar los que sí son remotos
            }
        });

    }

    if (filterexperience.value === 'lead') {

        // Selecciona todas las tarjetas de trabajo
        const jobsfilter = document.querySelectorAll('.job-listing-card');

        jobsfilter.forEach(jobs => {
            // Busca el small con id "remoto" dentro de cada tarjeta
            const smallRemoto = jobs.querySelector('small#lead');

            // Si no tiene el small con id remoto → se oculta
            if (!smallRemoto) {
                jobs.style.display = 'none';
            } else {
                jobs.style.display = 'block'; // asegura mostrar los que sí son remotos
            }
        });

    }


})




filter.addEventListener('change', function () {



    if (filter.value === 'ubicacion') {
        // Selecciona todas las tarjetas de trabajo
        const jobsfilter = document.querySelectorAll('.job-listing-card');
        jobsfilter.forEach(jobs => {
            jobs.style.display = 'block'; // asegura mostrar los que sí son remotos

        });
    }

    if (filter.value === 'remoto') {

        // Selecciona todas las tarjetas de trabajo
        const jobsfilter = document.querySelectorAll('.job-listing-card');

        jobsfilter.forEach(jobs => {
            // Busca el small con id "remoto" dentro de cada tarjeta
            const smallRemoto = jobs.querySelector('small#remoto');

            // Si no tiene el small con id remoto → se oculta
            if (!smallRemoto) {
                jobs.style.display = 'none';
            } else {
                jobs.style.display = 'block'; // asegura mostrar los que sí son remotos
            }
        });

    }

    if (filter.value === 'cdmx') {

        // Selecciona todas las tarjetas de trabajo
        const jobsfilter = document.querySelectorAll('.job-listing-card');

        jobsfilter.forEach(jobs => {
            // Busca el small con id "remoto" dentro de cada tarjeta
            const smallRemoto = jobs.querySelector('small#cdmx');

            // Si no tiene el small con id remoto → se oculta
            if (!smallRemoto) {
                jobs.style.display = 'none';
            } else {
                jobs.style.display = 'block'; // asegura mostrar los que sí son remotos
            }
        });

    }

    if (filter.value === 'guadalajara') {

        // Selecciona todas las tarjetas de trabajo
        const jobsfilter = document.querySelectorAll('.job-listing-card');

        jobsfilter.forEach(jobs => {
            // Busca el small con id "remoto" dentro de cada tarjeta
            const smallRemoto = jobs.querySelector('small#guadalajara');

            // Si no tiene el small con id remoto → se oculta
            if (!smallRemoto) {
                jobs.style.display = 'none';
            } else {
                jobs.style.display = 'block'; // asegura mostrar los que sí son remotos
            }
        });

    }

    if (filter.value === 'monterrey') {

        // Selecciona todas las tarjetas de trabajo
        const jobsfilter = document.querySelectorAll('.job-listing-card');

        jobsfilter.forEach(jobs => {
            // Busca el small con id "remoto" dentro de cada tarjeta
            const smallRemoto = jobs.querySelector('small#monterrey');

            // Si no tiene el small con id remoto → se oculta
            if (!smallRemoto) {
                jobs.style.display = 'none';
            } else {
                jobs.style.display = 'block'; // asegura mostrar los que sí son remotos
            }
        });

    }

    if (filter.value === 'barcelona') {

        // Selecciona todas las tarjetas de trabajo
        const jobsfilter = document.querySelectorAll('.job-listing-card');

        jobsfilter.forEach(jobs => {
            // Busca el small con id "remoto" dentro de cada tarjeta
            const smallRemoto = jobs.querySelector('small#barcelona');

            // Si no tiene el small con id remoto → se oculta
            if (!smallRemoto) {
                jobs.style.display = 'none';
            } else {
                jobs.style.display = 'block'; // asegura mostrar los que sí son remotos
            }
        });

    }

})


