import { useState } from 'react'
import './styles/App.css'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import JobsListing from './components/JobsListing.jsx'
import Pagination from './components/Pagination.jsx'
import SearchFormSection from './components/SearchFormSection.jsx'

function App() {
  const [currentPage, setCurrentPage] = useState(1)
  const TotalPages = 4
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

        <JobsListing></JobsListing>

        <Pagination
          paginaActual={currentPage}
          paginasTotales={TotalPages}
          onPageChange={handlePageChange}>
        </Pagination>

      </main>

      <Footer/>

    </>
  )
}

export default App
