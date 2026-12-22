import JobCard from './JobCard.jsx'
import { preFetchEmpleos, ofertas } from '../js/fetchEmpleos.js'
//import '../js/devjobs-elements.js'


function JobsListing({page}) {
    return (
        <>
            <section className="jobs-listing">
                <p>{page}</p>

                <JobCard arrayIndex='0' preFetchEmpleos={preFetchEmpleos()} />
                <JobCard arrayIndex='1' preFetchEmpleos={preFetchEmpleos()}/>

            </section>

        </>
    )
}



export default JobsListing