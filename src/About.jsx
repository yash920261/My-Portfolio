import React from 'react'
import './About.css'
import WebdevIcon from './assets/webdev-icon.png'
import StudentIcon from './assets/student-icon.png'
import SolidityIcon from './assets/solidity-icon.png'
import brainIcon from './assets/brain-icon.svg'
import { rocketOutline } from 'ionicons/icons'
import Underline from './Components/Underline'
import { IonIcon } from '@ionic/react'
function About() {
    return (
        <>
            <div className='heading'>
                About Me
            </div>
            <Underline />
            <div className="my-info">
                <span>I'm a Computer Science Engineering student and aspiring Software Developer from India, passionate about building scalable, efficient, and user-friendly web applications. I enjoy solving complex problems and transforming ideas into practical software solutions. My expertise lies in full-stack development using the MERN stack, including React.js, Node.js, Express.js, and MongoDB. I also have a strong foundation in C++, Data Structures and Algorithms, and Object-Oriented Programming, which helps me approach challenges with an analytical and problem-solving mindset.<br /><br />
                    Through projects like VideoMind AI and Amazon Clone, I've explored building interactive web applications, integrating AI-powered capabilities, and developing efficient backend systems.I'm always eager to learn new technologies, experiment with innovative ideas, and improve my development skills. My goal is to build impactful software that delivers meaningful solutions to real-world problems.
                </span>
            </div>

            <div className="heading">What Am I Doing</div>
            <div className='work-grid'>
                <div className='work'>
                    <div className="work-img-1">
                        <img src={StudentIcon} alt="" />
                    </div>
                    <div className='work-details'>
                        <h3>Student</h3>
                        <p>Continuously learning and exploring new technologies to improve and stay ahead.</p>
                    </div>
                </div>
                <div className='work'>
                    <div className="work-img-2">
                        <img src={WebdevIcon} alt="" />
                    </div>
                    <div className='work-details'>
                        <h3>Web Development</h3>
                        <p>The most modern and high-quality design made at a professional level.</p>
                    </div>
                </div>
                <div className='work'>
                    <div className="work-img">
                        <img src={SolidityIcon} alt="" />
                    </div>
                    <div className='work-details'>
                        <h3>Data Structures & Algorithms</h3>
                        <p>Strengthening problem-solving skills through algorithmic thinking and practicing 500+ coding problems.</p>
                    </div>
                </div>

                <div className='work'>
                    <div className="work-img">
                        <IonIcon className='rocket-logo' icon={rocketOutline} />
                    </div>
                    <div className='work-details'>
                        <h3>Problem Solving</h3>
                        <p>Solving complex problems using efficient algorithms and optimized data structures.</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default About