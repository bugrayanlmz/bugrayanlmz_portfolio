import React from "react";

function About() {
  return (
    <div className="main-content active">
      <div className="intro">
        <h1>
          Hi 👋 I'm Buğra. Software Developer and motorcycle lover based in
          Izmir, Turkey.
        </h1>
        <p>
          I graduated from Management Information Systems (EN) at İzmir
          Bakırçay University. I am very interested in AI and I am developing myself in
          this field.
        </p>
        <div className="buttons">
          <a href="mailto:bugrayanlmz@gmail.com" className="btn btn-primary">
            Send Mail
          </a>
        </div>
      </div>

      <section className="experience">
        <h2>Experience</h2>
        <div className="job">
          <div className="job-header">
            <span className="job-title">
              Research Software Engineer Intern at Kiel University
            </span>
            <span className="job-date">Nov 2026 - Present</span>
          </div>
          <p className="job-description">
            Extending ExplorViz, a 3D software visualization tool, to record
            and visualize runtime traces during Java debugging.
          </p>
        </div>
        <div className="job">
          <div className="job-header">
            <span className="job-title">
              Software Engineer Intern at Siskon Software & Automation
            </span>
            <span className="job-date">Feb 2026 - May 2026</span>
          </div>
          <p className="job-description">
            Developed a responsive, modular web platform to showcase company
            products while designing and building a full-stack license
            management system to securely generate and oversee software licenses
            for physical devices.
          </p>
        </div>
        <div className="job">
          <div className="job-header">
            <span className="job-title">
              Software Developer Intern at Kocaer Steel
            </span>
            <span className="job-date">Jun 2025 - Jul 2025</span>
          </div>
          <p className="job-description">
            I developed the front-end of the 'Kocaer Supplier Form' by
            implementing supplier/administrator workflows and an automated email
            system to support the company's digital transformation goals.
          </p>
        </div>
        <div className="job">
          <div className="job-header">
            <span className="job-title">Python Tutor at Kodland</span>
            <span className="job-date">May 2023 - Jun 2024</span>
          </div>
          <p className="job-description">
            I was teaching 8-12 year olds the basics of the Python language and
            showing them how to make games with the knowledge we learned.
          </p>
        </div>
      </section>

      <section className="education">
        <h2>Education</h2>
        <div className="job">
          <div className="job-header">
            <span className="job-title">İzmir Bakırçay University</span>
            <span className="job-date">2021 - 2026</span>
          </div>
          <p className="job-description">Management Information Systems (EN)</p>
        </div>
      </section>
    </div>
  );
}

export default About;
