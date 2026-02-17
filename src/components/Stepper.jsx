import React, { useState } from 'react'

const Stepper = (props) => {

    const [currPage, setCurrPage] = useState(0);

    const handleContinue=()=>{
        if(currPage<props.steps.length-1){
        setCurrPage(currPage+1);
        }
        return;
    }


 const handleBack=()=>{
     if(currPage>0){
        setCurrPage(currPage-1);
        };
        return;
 }

    return (
        <div className='main'>

            <div className='stepWrapper'>

                {(props.steps).map((val, index) => {
                    return <div key={index} className={`${(index<=currPage)?'step accomplished':'step'}`} >
                        <span>{index + 1}</span>
                        {(index < props.steps.length - 1) && <div className={`${(index<currPage)?'stepper-line accomplished':'stepper-line'}`}></div>}
                    </div>
                })}

            </div>
            <div className='info'>{props.steps[currPage]}
            </div>
            <div className="btn">
                <button onClick={handleBack}>back</button>
                <button onClick={handleContinue}>continue</button>
            </div>

        </div>
    )
}

export default Stepper
