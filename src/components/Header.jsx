import DevjobsElements from './DevjobsElements.jsx'
function Header() {
    return (
      <header>
        <nav>
          <h1>Dev Jobs</h1>
        </nav>

        <nav>
          <a href="../index.html" target="_self">Inicio</a>
          <a href="busqueda.html">Busqueda</a>
          <a>Empleos</a>
          <a href="empresas.html">Empresas</a>
          <a href="salarios.html">Salarios</a>


        </nav>

        <nav>
          {
            <DevjobsElements service='github' user='ooleon' size='40'></DevjobsElements>
            /*
            <DevjobsElements service='github' user='ooleon' size='40'></DevjobsElements>
            <DevjobsElements service='x' user='google' size='40'></DevjobsElements>
            <DevjobsElements service='github' user='google' size='40'></DevjobsElements>
*/
          }
          <a href="publicarempleo.html">Publicar empleo</a>
          <a href="iniciosesion.html">Iniciar Seción</a>
        </nav>
      </header>

    )
}

function Header1() {
    return (
        <header>
            <nav>
                <div className="logo">
                    <h1>DevJobs</h1>
                </div>
                <ul>
                    <li>
                        <a href="#jobs">Trabajos</a>
                    </li>

                    <li>

                        <a href="#about">Acerca</a>
                    </li>
                    <li>
                        <a href="#contact">Contacto</a>
                    </li>
                </ul>
            </nav>
        </header>
    )
} export default Header