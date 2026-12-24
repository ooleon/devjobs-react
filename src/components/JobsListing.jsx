import JobCard from './JobCard.jsx'
import { preFetchEmpleos, ofertas } from '../js/fetchEmpleos.js'
//import '../js/devjobs-elements.js'


function JobsListing({ page, jobsDataFrame = null }) {
    return (
        <>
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