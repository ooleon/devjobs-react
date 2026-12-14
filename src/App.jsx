import { useState } from 'react'
import './styles/App.css'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import JobsListing from './components/JobsListing.jsx'
import Pagination from './components/Pagination.jsx'
import SearchFormSection from './components/SearchFormSection.jsx'

function App() {

  return (
    <>
      <Header />

      <main>

        <SearchFormSection></SearchFormSection>

        <JobsListing></JobsListing>

        <Pagination></Pagination>

      </main>

      <Footer/>

    </>
  )
}

export default App
