import { useState } from 'react'
import jobsData from './data/ofertas.json'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import JobsListing from './components/JobsListing.jsx'
import Pagination from './components/Pagination.jsx'
import SearchFormSection from './components/SearchFormSection.jsx'

function App() {
  const [filters, setFilters] = useState({
    techonology: '',
    modalidad: '',
    experience: '',
    location: '',
    skills: '',
    jobType: ''
  })

  const [textToFilter, settextToFilter] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const RESULTS_PER_PAGE = 5

  console.log('🔵 App renderizado currentPage', {
    currentPage, timestamp: new Date().toLocaleTimeString()
  })


  const jobsFilteredByFilters = jobsData.filter((job) => {
console.log('job.data.modalidad ', job.data.modalidad, '|', filters.modalidad === '', '<')
    const tempJob = (filters.modalidad === '' || job.data.modalidad.toLowerCase() === filters.modalidad.toLowerCase())  
    && (filters.experience === '' || job.data.nivel.toLowerCase() === filters.experience.toLowerCase()) 
    && (filters.location === '' || job.ubicacion.toLowerCase() === filters.location.toLowerCase()) 
     // && filters.location === '' 

    return tempJob
  })

  const jobsWithTextFiltered = textToFilter === '' ? jobsFilteredByFilters : jobsFilteredByFilters.filter((job) => {
    const tempJob = job.descripcion.toLowerCase().includes(textToFilter.toLowerCase())

    return tempJob === false ? job.titulo.toLowerCase().includes(textToFilter.toLowerCase()) : tempJob
  })


  const handleSearch = (filters) => {
    setFilters(filters)
    setCurrentPage(1)

  }

  const handleTextFilter = (text) => {
    settextToFilter(text)
    setCurrentPage(1)
  }

  const TotalPages = Math.ceil(
    jobsWithTextFiltered.length / RESULTS_PER_PAGE
  )
  const resultPaginatedJobsData = jobsWithTextFiltered.slice(
    (currentPage - 1) * RESULTS_PER_PAGE,
    currentPage * RESULTS_PER_PAGE
  )



  const handlePageChange = (page = 2) => {

    setCurrentPage(page)
    return page
  }


  return (
    <>
      <Header />

      <main>

        <SearchFormSection onSearch={handleSearch} onTextChange={handleTextFilter}></SearchFormSection>

        <JobsListing page={currentPage} jobsDataFrame={resultPaginatedJobsData}></JobsListing>

        <Pagination
          paginaActual={currentPage}
          paginasTotales={TotalPages}
          /*  patron fundamental de React Stage > Props > Callback > Actualizacion
              simplificado directamente el set en el evento de cambio  */
          onPageChange={setCurrentPage}>
        </Pagination>

      </main>

      <Footer />

    </>
  )
}

export default App
