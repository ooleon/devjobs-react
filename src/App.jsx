import { useState } from 'react'
import './styles/App.css'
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
  const TotalPages = 10
  const handlePageChange = (page = 2) => {
    console.log('pagina actual: ', page)
    setCurrentPage(page)
    return page
  }


  return (
    <>
      <Header />

      <main>

        <SearchFormSection></SearchFormSection>

        <JobsListing page={currentPage}></JobsListing>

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
