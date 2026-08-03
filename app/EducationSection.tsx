"use client";

import { useEffect, useRef, useState } from "react";
import { withBasePath } from "./asset-path";

type EducationItem = {
  id: string;
  eyebrow: string;
  title: string;
  institution: string;
  summary: string;
  accent: string;
  overview: string[];
  groups: { title: string; items: string[] }[];
  links: { label: string; href: string }[];
  awards?: {
    competition: string;
    year: string;
    result: string;
    venture: string;
    idea: string;
  }[];
  academicRecognition?: {
    year: string;
    title: string;
    detail: string;
  };
};

const educationItems: EducationItem[] = [
  {
    id: "masters",
    eyebrow: "Dual master’s degree · 2023–2025",
    title: "Sustainable Energy Systems",
    institution:
      "KTH Royal Institute of Technology, Sweden · Politecnico di Torino, Italy",
    summary:
      "An international programme combining energy engineering, environmental analysis, innovation, and entrepreneurship.",
    accent: "education-card-masters",
    overview: [
      "This joint InnoEnergy master’s programme explores how present and future energy systems can meet society’s needs while reducing environmental impact.",
      "My first year at KTH built a broad foundation in renewable energy, conversion, efficiency, storage, markets, and energy-systems analysis. At Politecnico di Torino, I specialised further in advanced energy systems, wind and ocean energy, and emerging battery technologies, with a particular focus on Power-to-X, hydrogen, and carbon capture, utilisation and storage.",
      "Through the programme, I also studied hydrogen storage and transportation, sustainable-fuel synthesis, and the role these pathways can play in industrial decarbonisation.",
      "The programme connected technical study with industry projects and business learning, helping me view the energy transition as both an engineering challenge and an implementation opportunity.",
    ],
    groups: [
      {
        title: "Academic highlights",
        items: [
          "Dual Master’s degree in Sustainable Energy Systems",
          "KTH Royal Institute of Technology and Politecnico di Torino · 2023–2025",
          "Final grade: 108/110",
          "Focus on Power-to-X, hydrogen, CCUS, sustainable fuels, energy systems, and battery technologies",
          "Master’s thesis on life-cycle inventory development for sodium-ion battery anode materials",
        ],
      },
      {
        title: "KTH Royal Institute of Technology",
        items: [
          "Renewable Energy Technologies",
          "Energy Efficiency and Rational Use",
          "Energy Conversion System",
          "Energy Resources",
          "Energy System Analysis in Environomical Context",
          "Energy Storage Systems",
          "Sustainable Energy and Environment",
          "Energy Management",
          "Micro-economics and Electricity Market",
          "Project in Energy Systems Analysis",
          "Introduction to Energy Systems Analysis and Applications — minor course",
        ],
      },
      {
        title: "Politecnico di Torino",
        items: [
          "Polygeneration and Advanced Energy Systems",
          "Wind and Ocean Energy Plants",
          "New Battery Systems for Mobility — materials, cells, and recycling",
        ],
      },
    ],
    links: [
      {
        label: "InnoEnergy programme",
        href: "https://mastersplus.innoenergy.com/programmes/master-in-sustainable-energy-systems/",
      },
      {
        label: "KTH programme",
        href: "https://www.kth.se/en/studies/master/environomical-pathways-for-sustainable-energy-systems/msc-sustainable-energy-systems-innoenergy-1.43118",
      },
    ],
  },
  {
    id: "esade",
    eyebrow: "Additional diploma · 2023–2025",
    title: "Entrepreneurship & Innovation",
    institution: "ESADE Business School",
    summary:
      "Business and venture-building studies completed alongside my energy master’s programme.",
    accent: "education-card-esade",
    overview: [
      "The ESADE programme added a business lens to my technical education. It covered how to recognise opportunities in the energy transition, shape science-based ideas into viable ventures, and work effectively with teams, customers, finance, strategy, and intellectual property.",
      "This combination strengthened my ability to connect engineering decisions with market needs and communicate ideas to both technical and non-technical stakeholders.",
    ],
    groups: [
      {
        title: "Subjects",
        items: [
          "Entrepreneurship: Energy Transition and Business Opportunities",
          "Entrepreneurship: Science-based New Ventures",
          "Design Thinking",
          "Managing High Performance Teams",
          "Entrepreneurial Finances",
          "Marketing for Scientist and Technologist Entrepreneurs",
          "Energy and Geopolitics",
          "Strategy and Innovation",
          "Negotiation",
          "Dealing with Intellectual Property Rights",
        ],
      },
    ],
    links: [
      {
        label: "ESADE Business School",
        href: "https://www.esade.edu/en",
      },
      {
        label: "InnoEnergy programme",
        href: "https://mastersplus.innoenergy.com/programmes/master-in-sustainable-energy-systems/",
      },
    ],
  },
  {
    id: "bachelors",
    eyebrow: "Bachelor’s degree · 2014–2018",
    title: "Mechanical Engineering",
    institution: "The National Institute of Engineering, Mysore, India",
    summary:
      "A rigorous engineering foundation spanning design, manufacturing, thermal sciences, and practical problem-solving.",
    accent: "education-card-bachelors",
    overview: [
      "My bachelor’s degree established the mechanical-engineering fundamentals that continue to shape how I approach energy systems: understanding physical systems, working methodically with evidence, and turning theory into practical solutions.",
      "Across eight semesters and 200 credits, I studied subjects including thermodynamics, fluid mechanics, heat transfer, machine design, manufacturing, CAD/CAM, control engineering, renewable energy, and project work.",
      "I graduated with a CGPA of 9.28/10, received the gold medal, and ranked sixth in the 2014–2018 batch.",
    ],
    groups: [
      {
        title: "Academic highlights",
        items: [
          "Bachelor of Engineering in Mechanical Engineering",
          "Eight semesters · 200 credits",
          "CGPA: 9.28/10",
          "Gold medallist · Sixth rank in the 2014–2018 batch",
          "Foundation in thermal, design, manufacturing, controls, and renewable-energy subjects",
        ],
      },
    ],
    links: [
      {
        label: "The National Institute of Engineering",
        href: "https://nie.ac.in/",
      },
      {
        label: "View bachelor’s transcript",
        href: withBasePath("/documents/pradhyumna-bachelor-transcript.pdf"),
      },
    ],
  },
  {
    id: "recognition",
    eyebrow: "Awards & academic recognition",
    title: "Ideas recognised in action",
    institution: "Energy innovation · Entrepreneurship · Academic excellence",
    summary:
      "Recognition for climate-focused ventures and consistent academic performance.",
    accent: "education-card-recognition",
    overview: [
      "These recognitions reflect a mix of collaborative venture-building, practical climate ideas, and academic commitment. Each entrepreneurial award was achieved with the team behind the respective project.",
    ],
    groups: [],
    awards: [
      {
        competition: "Green Seed Journey",
        year: "2026",
        result: "Second runner-up",
        venture: "RenU",
        idea:
          "Utilisation of spent nuclear fuel to produce hydrogen from water through radiolysis.",
      },
      {
        competition: "Siemens Energy Challenge",
        year: "2025",
        result: "Winner",
        venture: "CarboCure",
        idea:
          "Direct air removal and carbon utilisation for industrial applications.",
      },
      {
        competition: "KIC ClimateLaunchpad · The Netherlands",
        year: "2025",
        result: "Second runner-up",
        venture: "CarboCure",
        idea:
          "A business proposal for direct carbon removal and utilisation in hard-to-abate industries.",
      },
      {
        competition: "Battle of Green Talent",
        year: "2025",
        result: "Second runner-up",
        venture: "Rural Roots",
        idea:
          "Aggregating crop residue for biogas plants while reducing stubble burning.",
      },
      {
        competition: "Schneider Electric Hackathon",
        year: "2024",
        result: "Winners",
        venture: "Smart Energy Strategy App",
        idea:
          "An application supporting customer decarbonisation target planning.",
      },
    ],
    academicRecognition: {
      year: "2018",
      title: "Gold medallist · Sixth rank",
      detail: "B.E. Mechanical Engineering · 2014–2018 batch",
    },
    links: [],
  },
];

export default function EducationSection() {
  const [selected, setSelected] = useState<EducationItem | null>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const openDetails = (item: EducationItem) => {
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    setSelected(item);
  };

  const closeDetails = () => {
    setSelected(null);
    window.requestAnimationFrame(() => returnFocusRef.current?.focus());
  };

  useEffect(() => {
    if (!selected) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDetails();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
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
      className="section education-section"
      id="education"
      aria-labelledby="education-title"
    >
      <div className="section-heading section-heading-inline">
        <div>
          <p className="section-kicker">05 · Education & recognition</p>
          <h2 id="education-title">Learning across disciplines and borders.</h2>
        </div>
        <p>
          My path combines mechanical engineering, sustainable energy systems,
          and entrepreneurship—supported by ideas tested beyond the classroom.
        </p>
      </div>

      <div className="education-layout">
        {educationItems.map((item) => (
          <article
            className={`education-card ${item.accent}`}
            key={item.id}
          >
            <p className="card-label">{item.eyebrow}</p>
            <div className="education-card-copy">
              <h3>{item.title}</h3>
              <p className="education-institution">{item.institution}</p>
              <p className="education-summary">{item.summary}</p>
            </div>
            <div className="education-card-footer">
              <button type="button" onClick={() => openDetails(item)}>
                View details <span aria-hidden="true">↗</span>
              </button>
              {item.links[0] && (
                <a
                  href={item.links[0].href}
                  target="_blank"
                  rel="noreferrer"
                >
                  Official link
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div
          className="education-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDetails();
          }}
        >
          <section
            className={`education-dialog ${
              selected.awards ? "education-dialog-awards" : ""
            }`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="education-dialog-title"
            ref={dialogRef}
          >
            <button
              className="education-dialog-close"
              type="button"
              onClick={closeDetails}
              ref={closeButtonRef}
              aria-label="Close education details"
            >
              <span aria-hidden="true">×</span>
            </button>

            <p className="education-dialog-eyebrow">{selected.eyebrow}</p>
            <h3 id="education-dialog-title">{selected.title}</h3>
            <p className="education-dialog-institution">
              {selected.institution}
            </p>

            <div className="education-dialog-overview">
              {selected.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {selected.awards ? (
              <>
                <div className="education-awards-table-wrap">
                  <table className="education-awards-table">
                    <thead>
                      <tr>
                        <th scope="col">Competition</th>
                        <th scope="col">Year</th>
                        <th scope="col">Result</th>
                        <th scope="col">Venture</th>
                        <th scope="col">Idea</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selected.awards.map((award) => (
                        <tr
                          key={`${award.competition}-${award.year}`}
                        >
                          <td>{award.competition}</td>
                          <td>{award.year}</td>
                          <td>{award.result}</td>
                          <td>{award.venture}</td>
                          <td>{award.idea}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {selected.academicRecognition && (
                  <div className="academic-recognition">
                    <span>{selected.academicRecognition.year}</span>
                    <div>
                      <strong>{selected.academicRecognition.title}</strong>
                      <p>{selected.academicRecognition.detail}</p>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="education-dialog-groups">
                {selected.groups.map((group) => (
                  <div className="education-dialog-group" key={group.title}>
                    <h4>{group.title}</h4>
                    <ol>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            )}

            {selected.links.length > 0 && (
              <div className="education-dialog-links">
                <h4>Explore</h4>
                <div>
                  {selected.links.map((link) => (
                    <a
                      href={link.href}
                      key={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label} <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </section>
  );
}
