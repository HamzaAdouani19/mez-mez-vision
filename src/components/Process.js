import React from 'react';

const Process = () => {
  const processSteps = [
    { icon: 'fas fa-lightbulb', title: 'Concept', description: 'Developing the initial idea and visual approach for each project.' },
    { icon: 'fas fa-camera', title: 'Capture', description: 'Carefully composing and capturing the visual elements.' },
    { icon: 'fas fa-edit', title: 'Edit', description: 'Refining the visuals to enhance the narrative and emotional impact.' },
    { icon: 'fas fa-eye', title: 'Present', description: 'Sharing the finished work with audiences.' }
  ];

  return (
    <section className="process" id="process">
      <div className="container">
        <h2 className="section-title">Process</h2>
        <div className="process-steps">
          {processSteps.map((step, index) => (
            <div key={index} className="process-step">
              <i className={step.icon}></i>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;