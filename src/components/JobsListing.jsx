import JobCard from './JobCard.jsx'
import { preFetchEmpleos, ofertas } from '../js/fetchEmpleos.js'
//import '../js/devjobs-elements.js'


function JobsListing({ page, jobsDataFrame = null }) {
    return (
        <>
        <h2 style={{textAlign:'center'}}>Resultados de la busqueda</h2>
            <section className="jobs-listing">
                {
                    jobsDataFrame.map((job) => (
                        <JobCard job={job} key={job.id}
                />
                    ))
                }

            </section>

        </>
    )
}



export default JobsListing