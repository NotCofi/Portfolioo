import React from 'react';
import './Projects.css';


const Projects = ({children}) => {



  return (

      <div className="neon-glow-wrapper">
        <div className="horizontal-scroll-container">
          {children}
        </div>
      </div>
  );
};



export default Projects;