import JobCard from './JobCard.jsx'
import { preFetchEmpleos, ofertas } from '../js/fetchEmpleos.js'
//import '../js/devjobs-elements.js'


function JobsListing() {
    return (
        <>
            <section className="jobs-listing">

                <JobCard arrayIndex='0' preFetchEmpleos={preFetchEmpleos()} />
                <JobCard arrayIndex='1' preFetchEmpleos={preFetchEmpleos()}/>

            </section>

        </>
    )
}



export default JobsListing