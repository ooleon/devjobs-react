import { useState } from 'react'
import './styles/App.css'
import jobsData from './data/ofertas.json'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import JobsListing from './components/JobsListing.jsx'
import Pagination from './components/Pagination.jsx'
import SearchFormSection from './components/SearchFormSection.jsx'

function App() {
  const [currentPage, setCurrentPage] = useState(1)

  console.log('🔵 App renderizado currentPage', {
    currentPage, timestamp: new Date().toLocaleTimeString()
  })

  const RESULTS_PER_PAGE = 5

  const TotalPages = Math.ceil(
    jobsData.length / RESULTS_PER_PAGE
  )
  const resultPaginatedJobsData = jobsData.slice(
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

        <SearchFormSection></SearchFormSection>

        <JobsListing page={currentPage} jobsDataFrame={jobsData}></JobsListing>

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
