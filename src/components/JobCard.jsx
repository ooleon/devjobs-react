import { useState } from 'react'

function JobCard({ job }) {
    const { titulo, empresa, descripcion, ubicacion, salary, data } = job;
    const {isApplied, setIsApplied} = useState(false)

    const buttonClasses = isApplied ? 'button-applied-job is-applied' : 'buton-apply-job'
    const buttonText = isApplied ? 'Aplicado' : 'Aplicar'

    return (
        <>
            <article className="job-card"
                key={job.id}
                id={job.id}
            >
                <header className="job-card-header">
                    <h3 className="job-title">{job.titulo}</h3>
                    <p className="job-company">{job.empresa}</p>
                </header>
                <div className="job-card-body" >
                    <p className="job-description"
                        style={{ display: "flex" }}
                    >{job.descripcion}</p>
                    <p className="job-location"
                        style={{ display: "flex" }}
                    >📍 {job.ubicacion}</p>
                    <p className="job-data"
                    >💰 {job.salary}  Level: {job.data.nivel} |</p>
                    <p className="job-data">Location: {job.data.modalidad}  |</p>
                    <p className="job-data">Stack: {job.data.technology} </p>
                </div>
                <div className="job-card-footer"
                    style={{
                        display: "flow",
                    }}
                >
                    <button className={buttonClasses}
                        id="botonimportante1"
                        >{buttonText}                        
                    </button>
                    <span className="job-id" style={{ fontSize: '10px' }}>
                        <strong>Id:</strong>{job.id}
                    </span>
                </div>
            </article>

        </>
    )
}

/*
function JobCard0(props) {
    const arrayIndex = props.arrayIndex;
    const jobArr = props.preFetchEmpleos[arrayIndex];
    const job = props.job;
    const { titulo, empresa, descripcion, ubicacion, salary, data } = job;

    return (
        <>
            <article className="job-card">
                <header className="job-card-header">
                    <h3 className="job-title">{job.titulo}</h3>
                    <p className="job-company">{job.empresa}</p>
                </header>
                <div className="job-card-body">
                    <p className="job-description">{job.descripcion}</p>
                    <p className="job-location">📍 {job.ubicacion}</p>
                    <p className="job-data">💰 {job.salary}  Level: {job.data.nivel} | Location: {job.data.modalidad}  |  Stack: {job.data.technology}  | {job.data.nivel} </p>
                </div>
                <footer className="job-card-footer">
                    <button className="buton-apply-job" id="botonimportante1">Aplicar</button>
                    <span className="job-id"> <strong>Id:</strong>{
                        job.id
                    /*job.tags.join(', ')* /}</span>
                </footer>
            </article>

        </>
    )
}

*/

export default JobCard
