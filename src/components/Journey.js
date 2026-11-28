import React from "react";
import TimelineItem from "./TimelineItem";

function Journey() {
  const timelineData = [
    {
      date: "Nov 2026",
      title: "Research Software Engineer Intern at Kiel University",
      description:
        "I joined Kiel University in Germany as a Research Software Engineer Intern. I'm extending ExplorViz, a research tool that visualizes software as 3D code cities, to record and visualize runtime traces during Java debugging.",
    },
    {
      date: "Jun 2026",
      title: "I graduated from university",
      description:
        "Graduated 3rd in my class with a 3.53 GPA in Management Information Systems.",
    },
    {
      date: "Feb 2026 - May 2026",
      title: "Software Engineer Intern at Siskon Software & Automation",
      description:
        "I started my long-term internship, which I was required to do in the last semester of my senior year, as a Software Engineer at Siskon Software & Automation company.",
    },
    {
      date: "Jun 2025 - Jul 2025",
      title: "Software Developer Intern at Kocaer Steel",
      description:
        "I successfully completed my IT summer internship, where I observed a professional work environment and gained valuable experiences and friendships. It provided me with important steps for my future career.",
    },
    {
      date: "Jun 2024",
      title: "I left Kodland",
      description:
        "I left my Python Tutor job, where I gained wonderful friendships and experiences, with the aim of advancing myself in the field I am passionate about.",
    },
    {
      date: "May 2023",
      title: "I started at Kodland",
      description:
        "I started my job at Kodland to teach coding to children between the ages of 8-12.",
    },
    {
      date: "2021",
      title: "I started university",
      description:
        "I started studying Management Information Systems, the department I had always wanted.",
    },
  ];

  return (
    <div className="main-content active">
      <h1 className="section-title">Journey</h1>
      <div className="timeline-container">
        {timelineData.map((item, index) => (
          <TimelineItem
            key={index}
            date={item.date}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
}

export default Journey;
