import React from 'react';

function Projects() {
  const projects = [
    {
      title: "Online Bookstore",
      description: "A full-stack JavaFX application for browsing, buying, and managing books. Customers can redeem points, while the owner manages inventory and users.",
      technologies: "Java, JavaFX, File I/O, OOP, State Design Pattern",
      github: "https://github.com/musheersid098/Bookstore/tree/main"
    },
    {
      title: "Personal Portfolio",
      description: "This website! Built to showcase my work, academic experiences, and passions with interactive elements and clean UX.",
      technologies: "React, Vite, JSX, CSS",
    },
    {
      title: "Weather Pattern Analyzer",
      description: "A program which reads weather data to display temperature averages and extremes.",
      technologies: "C, File I/O",
      github: "https://github.com/musheersid098/Weather-Pattern-Analysis"
    },
    {
      title: "Parking Space Payment Meter",
      description: "Console-based system to register vehicles and manage parking lot capacity with modular menu-driven navigation.",
      technologies: "Java, OOP, File I/O, Switch-Case Menus",
      github: "https://github.com/musheersid098/Parking-Space-Payment-Meter"
    },
    {
      title: "Central Processing Unit",
      description: "Designed and implemented a CPU using VHDL. The CPU executes arithmetic, logic,and rotations. Functionalities were verified using MultiSim simulations and waveforms.",
      technologies: "VHDL, Verilog, Intel Quartus",
      github: "https://github.com/musheersid098/UniqueCPU"
    }
  ];

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '40px' }}>Projects</h1>
      {projects.map((project, index) => (
        <div key={index} style={{ marginBottom: '50px', lineHeight: '1.6' }}>
          <h2>{project.title}</h2>
          <p style={{ fontSize: '16px', marginBottom: '8px' }}>{project.description}</p>
          <p style={{ fontStyle: 'italic', color: '#555' }}>Technologies: {project.technologies}</p>
          <a 
            href={project.github} 
            target="_blank" 
            rel="noopener noreferrer" 
            style={{ 
              color: '#4A90E2', 
              textDecoration: 'none', 
              fontWeight: 'bold' 
            }}
          >
            View on GitHub →
          </a>
          <hr style={{ marginTop: '30px' }} />
        </div>
      ))}
    </div>
  );
}

export default Projects;
