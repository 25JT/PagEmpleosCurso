
const searchInput = document.querySelector('#empleos-search-input')


searchInput.addEventListener('input', function() {
const jobs = document.querySelectorAll('.job-listing-card')
jobs.forEach(job => {
    const jobTitle = job.querySelector('h3').textContent.toLowerCase()
    console.log(jobTitle);
    if (jobTitle.includes(searchInput.value.toLowerCase())) {
        job.classList.remove('is-hidden')
    } else {
        job.classList.add('is-hidden')
    }
    
})

})
    