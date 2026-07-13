import React, { useState, useRef, useEffect } from 'react'
import { useInView } from 'react-intersection-observer';
import './experience.css'

function Experience () {
    const [number, setNumber] = useState(0)
    const [clıentNumber, setclıentNumber] = useState(0)
    const [exp, setexp] = useState(0)
    const [tested, settested] = useState(0)
    const { ref: circleRef, inView } = useInView({
        threshold: 0.2, 
        triggerOnce: true, 
    });
    useEffect(() => {
        if (inView) {
            console.log("Component entered the frame via library hook.");
            let projects = 0
            let clients = 0
            let experience = 0
            let testedNumber = 0
            const interval = setInterval(() => {
                let finished = true

                if (projects < 2.6) {
                    projects += 0.05
                    setNumber(parseFloat(projects.toFixed(1)))
                    finished = false
                }
                if (clients < 1.9) {
                    clients += 0.05
                    setclıentNumber(parseFloat(clients.toFixed(1)))
                    finished = false
                }
                if (experience < 5) {
                    experience += 0.2
                    setexp(Math.min(5, Math.round(experience)))
                    finished = false
                }
                if (testedNumber < 1.3) {
                    testedNumber += 0.05
                    settested(parseFloat(testedNumber.toFixed(1)))
                    finished = false
                }

                if (finished) {
                    clearInterval(interval)
                }
            }, 30)
            return () => clearInterval(interval)
        }
    }, [inView]);
  

    return (
        <div className='experienceContainer'>

            <div
            
             className="circle">
                <h1 ref={circleRef}>{number}K+</h1>
                <h3>Projects Completed
                </h3>
            </div>
            <div ref={circleRef} className="circle">
                <h1>{clıentNumber}K+</h1>
                <h3>Satisfied
                    Clients
                </h3>
            </div>
            <div ref={circleRef} className="circle">
                <h1>{exp}5+</h1>
                <h3>Years of
                    Experience
                </h3>
            </div>
            <div ref={circleRef} className="circle">
                <h1>{tested}K+</h1>
                <h3>Tested, Reviewed, and
                    Rewarded
                </h3>
            </div>


        </div>
    )
}

export default Experience
