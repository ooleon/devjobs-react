import { useState } from 'react'


function JobCard({ job }) {
    const { id, titulo, empresa, descripcion, ubicacion, salary, data } = job;
    const { isApplied, setIsApplied } = useState(false)

    const buttonClasses = isApplied ? 'button-applied-job is-applied' : 'buton-apply-job'
    const buttonText = isApplied ? 'Aplicado' : 'Aplicar'

    return (
        <>
            <article className="job-card"
                key={id}
                id={id}
                style={{
                    display: 'inline-grid',

                    //                        alignItems: 'central',
                    //                      display: "flow",
                }}
            >
                <header className="job-card-header"
                    style={{
                        //                        width: '500px'
                    }}
                >
                    <h3 className="job-title">{titulo}</h3>
                    <p className="job-company">{empresa}</p>
                </header>
                <div className="job-card-body"
                    style={{
                        display: 'inline-grid',
                    }}
                >
                    <p className="job-description"
                        style={{
                            display: "", width: '500px'
                        }}
                    >{descripcion}</p>
                    <p className="job-location"
                        style={{ display: "flex" }}
                    >📍 <strong>Place:</strong> {ubicacion}</p>
                    <p className="job-data"
                    >💰 <strong>Salary:</strong> {salary}  Level: <strong>{data.nivel} </strong></p>
                    <p className="job-data">Location:  <strong>{data.modalidad}</strong></p>
                    <p className="job-data">Stack: <strong>{data.technology.join(", ")} </strong> </p>
                    <p className="skills" style={{display: "", width: '500px', textAlign:'justify'}}
                    >Skills: <strong> {data.skills.join(", ")} </strong></p>
                    <p className="jobType">Jobs Type:<strong> {data.job_type.join(", ")} </strong></p>
                </div>
                <div className="job-card-footer"
                    style={{
                        display: "grid",
                        //                            float:'right',
                        marginRight: '10px',
                        alignItems: 'central'
                    }}
                >
                    <button className={buttonClasses}
                        id="botonimportante1"
                        style={{
                            display: "flow",
                            //                            float:'right',
                            margin: '10px',
                            alignItems: 'central'
                        }}
                    >{buttonText}
                    </button>
                    <span className="job-id" style={{ fontSize: '10px' , textAlign:'center'}}>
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
