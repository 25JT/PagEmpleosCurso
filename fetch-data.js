const container = document.querySelector('.jobs-listings')

const RESULTS_PER_PAGE = 5
let currentPage = 1

const paginationLinks = document.querySelectorAll('.pagination a')

paginationLinks.forEach(link => {
  link.addEventListener('click', function (event) {
    event.preventDefault()  
    currentPage = this.dataset.page
    console.log(currentPage);
    paginationLinks.forEach(link => {
      link.classList.remove('is-active')
    })
    this.classList.add('is-active')
    const resultados = document.querySelector('#resultados')
    resultados.textContent = `Resultados de búsqueda para la página ${currentPage}`
    resultados.scrollIntoView({ behavior: 'smooth' })
    
    fetch("./data.json") /* fetch es asíncrono */
    .then((response) => {
      return response.json();
    })
    .then((jobs) => {
      container.innerHTML = ''
      renderJobs(jobs,currentPage)
    })
  })
})


function renderJobs(jobs,currentPage) {

  const start = (currentPage - 1) * RESULTS_PER_PAGE
  const end = start + RESULTS_PER_PAGE
  const jobsToRender = jobs.slice(start, end)

  jobsToRender.forEach(job => {
    const article = document.createElement('article')
    article.className = 'job-listing-card'
    article.dataset.modalidad = job.data.modalidad
    article.dataset.nivel = job.data.nivel
    article.dataset.technology = job.data.technology

    article.innerHTML = `<div>
        <h3>${job.titulo}</h3>
        <small>${job.empresa} | ${job.ubicacion} | ${job.data.nivel} | ${job.data.technology}</small>
        <p>${job.descripcion}</p>
      </div>
      <button class="button-apply-job">Aplicar</button>`

    container.appendChild(article)
  })
}


fetch("./data.json") /* fetch es asíncrono */
  .then((response) => {
    return response.json();
  })
  .then((jobs) => {
    container.innerHTML = ''
    renderJobs(jobs,currentPage)
  })
