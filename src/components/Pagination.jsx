import style from '../components/Pagination.module.css'
export default function Pagination({ paginaActual = 2, paginasTotales = 4, onPageChange }) {

//  console.log('🟢 Pagination renderizado', { paginaActual, timestamp: new Date().toLocaleTimeString() })

  if (!onPageChange || typeof onPageChange !== 'function') {
    console.warn('onPageChange debe ser una funcion')
    onPageChange = () => { }

  }

  //Generar un array de paginas a mostrar.
  const pages = Array.from({ length: paginasTotales }, (_, i) => (i + 1))

  const esPrimeraPagina = paginaActual === 1
  const esUltimaPagina = paginaActual === paginasTotales

  const handlePrevClick = (event) => {
    event.preventDefault()
    if (esPrimeraPagina === false) {
      onPageChange(paginaActual - 1)
    }
  }

  const handleChangePage = (event, page) => {
    event.preventDefault()
    if (page !== paginaActual) {
      onPageChange(page)
    }
  }

  const handleNextClick = (event) => {
    event.preventDefault()
    if (esUltimaPagina === false) {
      onPageChange(paginaActual + 1)
    }
  }

  const styleLinkLeft = {
    opacity: esPrimeraPagina ? 0.5 : 1,
    cursor: esPrimeraPagina ? 'not-allowed' : 'pointer'

    /*
        opacity: paginaActual === 1 ? 0.5 : 1,
        cursor: paginaActual === 1 ? 'not-allowed' : 'pointer',
    */
  }
  const styleLinkRight = {
    opacity: esUltimaPagina === true ? 0.5 : 1,
    cursor: esUltimaPagina === true ? 'not-allowed' : 'pointer'
  }

  /* calcular chucks de paginas */
  const divColorPag = 3
  const StyleColorPag = (page) => {
    const tercio1 = 3
    const tercio2 = 6
    let i1 = Math.round(paginasTotales / tercio1)
    if (true) { }
    console.log(paginasTotales / page, page)
    return i1
  }



  return (
    <>
      <nav className={style.pagination}>
        <a href="#" style={styleLinkLeft}
          onClick={handlePrevClick}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M15 6l-6 6l6 6" />
          </svg>
        </a>

        {
          /*
          paginación, botones que aparecen al final de la pagina,
          numerados según el tamaño del array que viene por la cantida de datos a mostrar.
          paginas, chunks, segmentos, etc
          */
          pages.map(
            (page) => (
              <a href="#"
                key={page}
                id={'pageId' + page}
                className={paginaActual === page ? style.paginationIsActiv : ''}
                /*  onClick={(event) => handleChangePage(event, page)}  */
                onClick={() => onPageChange(page)}


              >
                <span>{page}{/*StyleColorPag(page)*/}</span>

              </a>
            )
          )
        }

        <a href="#" style={styleLinkRight}
          onClick={handleNextClick}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
            strokeLinecap="round" strokeLinejoin="round"
            className="icon icon-tabler icons-tabler-outline icon-tabler-chevron-right">
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M9 6l6 6l-6 6" />
          </svg>
        </a>

      </nav>


    </>
  )
}

//export default Pagination

