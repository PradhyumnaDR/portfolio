"use client";

import { useEffect, useRef, useState } from "react";

type Experience = {
  dates: string;
  organisation: string;
  location: string;
  role: string;
  summary: string;
  details: string[];
  skills: string[];
};

const experiences: Experience[] = [
  {
    dates: "Nov 2026 - Present",
    organisation: "NIE–CREST, The National Institute of Engineering",
    location: "Mysuru, India",
    role: "Research Associate Volunteer",
    summary:
      "At CREST (Centre for Renewable Energy and Sustainable Technologies), I work on renewable energy projects that help communities become self-sufficient in energy. My work includes designing microgrids for tribal areas and exploring how communities can meet their energy needs with locally available resources.",
    details: [
      "Community microgrids — I help design systems that combine solar, wind, small hydropower and battery storage to supply electricity in tribal areas.",
      "Biogas and waste management — I map organic waste sources and assess whether they can support a community biogas plant. I also contribute to work on compact biogas digesters and composting.",
      "Smart agriculture — I’m developing a digital model of a six-acre farm to study water flow through its irrigation network and understand how the farm uses solar power for pumping.",
    ],
    skills: ["Microgrid design", "Biogas feasibility assessment", "Farm water and energy modelling"],
  },
  {
    dates: "Sep 2025 - Jan 2026",
    organisation: "Engrate AB",
    location: "Sweden",
    role: "Consultant",
    summary:
      "Analysed electricity tariffs and European energy markets to support product and market-development decisions.",
    details: [
      "Collected, harmonised, and analysed power-tariff data from more than 170 Swedish distribution system operators.",
      "Examined Sweden’s tariff reform and compared tariff structures, regulation, smart-meter readiness, and digitalisation across European markets.",
      "Developed an AI-assisted tool to interpret tariffs based on location, electricity use, and connection type.",
      "Identified tariff-sensitive customer segments and translated the findings into practical inputs for market-entry and customer discussions.",
    ],
    skills: [
      "Energy-market research",
      "Regulatory analysis",
      "Data harmonisation",
      "Excel",
      "AI-assisted analysis",
      "Market assessment",
      "Cross-functional collaboration",
    ],
  },
  {
    dates: "Feb 2025 - Oct 2025",
    organisation: "KTH Royal Institute of Technology",
    location: "Sweden",
    role: "Visiting Researcher",
    summary:
      "Developed environmental inventories for sodium-ion battery anode materials and investigated their main impact drivers.",
    details: [
      "Conducted a literature meta-analysis of laboratory-scale sodium-ion battery anode production routes.",
      "Developed harmonised cradle-to-lab-gate inventories for ten anode-material pathways using a functional unit of one gram.",
      "Modelled the inventories in OpenLCA using ecoinvent 3.11 and assessed global-warming and resource-depletion impacts.",
      "Compared Indian and European electricity scenarios and identified electricity use, furnace operation, solvents, and critical minerals as important environmental hotspots.",
      "Structured the collected data and assumptions to support future LCA studies and database development.",
    ],
    skills: [
      "Life-cycle assessment",
      "OpenLCA",
      "ecoinvent",
      "Data harmonisation",
      "Literature review",
      "Battery materials",
      "Scenario analysis",
      "Scientific documentation",
    ],
  },
  {
    dates: "Mar 2025 - Sep 2025",
    organisation: "reLi Energy GmbH",
    location: "Germany",
    role: "Business Developer",
    summary:
      "Connected battery analytics and energy-market questions with clear technical and business communication.",
    details: [
      "Conducted market analysis on operational and demand-related factors affecting battery health.",
      "Examined how battery operation and degradation influence market participation, operating costs, and revenue.",
      "Translated technical and market findings into website articles, LinkedIn content, and short educational material.",
      "Communicated concepts related to battery data acquisition, degradation monitoring, and marginal degradation cost for energy-management applications.",
      "Worked with technical and business perspectives to make complex battery topics understandable to a broader audience.",
    ],
    skills: [
      "Battery systems",
      "Market analysis",
      "Technical writing",
      "Product communication",
      "Degradation economics",
      "Data-acquisition concepts",
      "Stakeholder collaboration",
    ],
  },
  {
    dates: "Jul 2018 - Aug 2023",
    organisation: "Toyota Kirloskar Motor",
    location: "India",
    role: "Senior Officer",
    summary:
      "Coordinated regional technical capability, operational readiness, training, and service-quality activities across Toyota’s dealership network.",
    details: [
      "Coordinated technical-capability and operational-readiness activities across 23 dealerships and more than 50 service outlets, supporting consistent technical processes throughout the region.",
      "Translated vehicle specifications, service requirements, and engineering information into training materials, working instructions, and assessment criteria for technicians and service teams.",
      "Supported the technical readiness of seven new vehicle launches by coordinating training, documentation, equipment availability, and implementation schedules with internal teams and dealerships.",
      "Monitored technical and operational KPIs, including technician certification and repeat-repair performance, and presented the findings to regional and national stakeholders.",
      "Supported 100% technician certification and worked to keep repeat repairs as low as possible through technical assessments, follow-up activities, root-cause analysis, early detection, and early resolution.",
      "Guided technicians and field teams in analysing complex vehicle concerns using diagnostic trouble codes, CAN communication, vehicle-diagnostic tools, and structured troubleshooting methods.",
      "Coordinated the development of 13 Toyota Technical Institutes, including planning, facility requirements, stakeholder follow-up, and implementation reviews.",
      "Developed and reviewed digital learning modules for Toyota India’s first learning-management platform. Conducted user-acceptance testing and controlled pilot training before wider implementation.",
      "Supported ISO 9001 and ISO 14001 audits as an internal support member, contributing to consistent documentation, quality control, and continuous improvement.",
    ],
    skills: [
      "Project management",
      "Technical training",
      "Operational readiness",
      "Technical documentation",
      "Performance monitoring",
      "Root-cause analysis",
      "Automotive diagnostics",
      "Stakeholder coordination",
      "Learning-management systems",
      "User-acceptance testing",
      "ISO 9001 and ISO 14001",
    ],
  },
];

export default function ExperienceSection() {
  const [selected, setSelected] = useState<Experience | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const openExperience = (experience: Experience) => {
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    setSelected(experience);
  };

  const closeExperience = () => {
    setSelected(null);
    window.requestAnimationFrame(() => returnFocusRef.current?.focus());
  };

  useEffect(() => {
    if (!selected) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeExperience();
      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selected]);

  return (
    <section
      className="section experience-section"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="section-heading section-heading-inline">
        <div>
          <p className="section-kicker">02 · Experience</p>
          <h2 id="experience-title">
            Work across industry, research, and energy ventures.
          </h2>
        </div>
        <p>
          Follow my professional timeline and open each role for a closer look
          at the work, responsibilities, and skills behind it.
        </p>
      </div>

      <div className="experience-list">
        {experiences.map((experience) => (
          <button
            className="experience-row"
            key={`${experience.organisation}-${experience.dates}`}
            type="button"
            onClick={() => openExperience(experience)}
            aria-label={`View details about ${experience.role} at ${experience.organisation}`}
          >
            <span className="experience-date">{experience.dates}</span>
            <span className="experience-name">
              <span>{experience.organisation}</span>
              <strong>{experience.role}</strong>
            </span>
            <span className="experience-summary">{experience.summary}</span>
            <span className="experience-view">
              View details <span aria-hidden="true">↗</span>
            </span>
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="experience-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeExperience();
          }}
        >
          <section
            className="experience-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="experience-dialog-title"
          >
            <button
              className="experience-dialog-close"
              type="button"
              onClick={closeExperience}
              ref={closeButtonRef}
              aria-label="Close experience details"
            >
              <span aria-hidden="true">×</span>
            </button>

            <div className="experience-dialog-meta">
              <span>{selected.dates}</span>
              <span>{selected.location}</span>
            </div>
            <p className="experience-dialog-organisation">
              {selected.organisation}
            </p>
            <h3 id="experience-dialog-title">{selected.role}</h3>
            <p className="experience-dialog-summary">{selected.summary}</p>

            <div className="experience-dialog-body">
              <h4>What I worked on</h4>
              <ul>
                {selected.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>

            <div className="experience-dialog-skills">
              <h4>Skills used and developed</h4>
              <ul>
                {selected.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
