import JobCard from './JobCard.jsx'
import jobsData from '../data/ofertas.json'
import { preFetchEmpleos, ofertas } from '../js/fetchEmpleos.js'
//import '../js/devjobs-elements.js'


function JobsListing({ page }) {
    return (
        <>
            <section className="jobs-listing">
                {
                    jobsData.map((job) => (
                        <JobCard job={job} />
                    ))
                }

            </section>

        </>
    )
}



export default JobsListing