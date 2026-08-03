"use client";

import { useEffect, useRef, useState } from "react";
import { trackEvent } from "./analytics";
import { withBasePath } from "./asset-path";

type ProjectCategory = "thesis" | "academic" | "venture";

type ProjectVisual = {
  src: string;
  alt: string;
  caption: string;
};

type Project = {
  number: string;
  title: string;
  type: string;
  category: ProjectCategory;
  description: string;
  overview: string;
  details: string[];
  skills: string[];
  methodology?: string[];
  chemistries?: string[];
  awards?: string[];
  contextLink?: {
    label: string;
    href: string;
  };
  report?: string;
  pitchDeck?: string;
  visuals?: ProjectVisual[];
};

const projects: Project[] = [
  {
    number: "01",
    title: "Sodium-ion battery anode LCI and meta-analysis",
    type: "Master’s thesis · KTH and Politecnico di Torino",
    category: "thesis",
    description:
      "A harmonised inventory database for emerging sodium-ion anodes, connecting laboratory synthesis, electrochemical performance and environmental assessment.",
    overview:
      "This thesis addresses the lack of consistent environmental data for sodium-ion battery anodes. It reconstructs laboratory synthesis routes from scientific literature, converts them into comparable life-cycle inventories and tests their environmental consistency through a simplified LCA.",
    details: [
      "Compiled ten production pathways across nine anode-material families, including two industrial hard-carbon routes.",
      "Recorded precursors, solvents, yields, atmosphere, temperature, processing time, equipment energy and output losses for each route.",
      "Mapped inventory flows to ecoinvent 3.11 processes and created suitable proxies where exact datasets were unavailable.",
      "Compared Indian, European-grid, European-renewable and location-neutral electricity contexts.",
      "Identified high-temperature treatment, electricity carbon intensity, solvents and critical material inputs as important environmental hotspots.",
      "Produced a documented inventory foundation that can support future battery-level LCA and material-selection studies.",
    ],
    methodology: [
      "Literature-based meta-analysis using theoretical capacity, reversible capacity and cycling stability as selection criteria.",
      "Cradle-to-laboratory-gate boundary covering raw materials, synthesis, washing and drying, ending with anode active material ready for electrode preparation.",
      "Functional unit: 1 kg of anode active material produced at laboratory scale.",
      "Synthesis routes: pyrolysis, solvothermal treatment, ball milling, electrospinning, chemical dealloying and selective etching.",
      "Validation in OpenLCA 2.5 with ecoinvent 3.11 and ReCiPe 2016 Midpoint (H).",
      "Impact focus: global warming potential and abiotic resource depletion.",
    ],
    chemistries: [
      "Intercalation: biomass-derived hard carbon, petroleum-coke hard carbon and Ti₃C₂Tₓ MXene.",
      "Conversion: Sb/C composite, Fe₂O₃ and Fe₃O₄.",
      "Alloying: Bi₂Sb₆, multi-channel red-phosphorus nanotubes, Sn@CNF and Sn₄P₃-rGO.",
    ],
    skills: [
      "Life-cycle assessment",
      "Life-cycle inventory",
      "OpenLCA",
      "ecoinvent",
      "Battery materials",
      "Literature meta-analysis",
      "Data harmonisation",
      "Environmental hotspot analysis",
    ],
    report: withBasePath("/documents/pradhyumna-master-thesis.pdf"),
  },
  {
    number: "02",
    title: "Techno-economic feasibility of a hybridised energy system (PV-Battery-Hydrogen) on an island in Eastern Indonesia",
    type: "HDF Energy Asia · EIT InnoEnergy Year 2",
    category: "academic",
    description:
      "A hybrid renewable-energy assessment for Indonesia’s Dobo grid, combining solar PV, battery storage and hydrogen.",
    overview:
      "Completed during the second year of the EIT InnoEnergy SELECT programme to gain practical industrial exposure. The project assessed how a hybrid renewable system could reduce diesel dependence while meeting the electricity needs of the Aru Islands.",
    details: [
      "Built a bottom-up demand model for an estimated daily load of 135 MWh using field interviews and available operating data.",
      "Used ArcGIS to compare possible sites and constraints for renewable-energy infrastructure.",
      "Optimised PV, battery and hydrogen-system configurations in HOMER Pro.",
      "Developed a separate Excel dispatch model to examine system behaviour and validate the selected configurations.",
      "Compared 7 MW, 5 MW and 3 MW hybrid-system cases through sizing, LCOE and implementation considerations.",
      "Explored funding structures and the potential use of oxygen produced as a hydrogen-system by-product.",
    ],
    skills: ["HOMER Pro", "ArcGIS", "Hybrid systems", "Hydrogen", "Demand modelling", "Techno-economic analysis", "Excel"],
    visuals: [
      {
        src: withBasePath("/images/projects-v2/aru-dobo-suitability.jpg"),
        alt: "Local and regional site-suitability maps for Dobo on Wamar Island",
        caption: "(a) Suitability map of Dobo on Wamar Island, showing local variations; (b) broader regional map showing the spatial distribution of potential sites.",
      },
      {
        src: withBasePath("/images/projects-v2/aru-tanimbar-suitability.jpg"),
        alt: "Local and regional site-suitability maps for Tanimbar",
        caption: "(a) Suitability map of Tanimbar, showing local variations; (b) broader regional map showing the spatial distribution of potential sites.",
      },
      {
        src: withBasePath("/images/projects-v2/aru-hybrid-system.png"),
        alt: "Schematic of the proposed photovoltaic, battery and hydrogen energy system",
        caption: "Schematic of the proposed hybrid energy system.",
      },
    ],
  },
  {
    number: "03",
    title: "Sustainable Approaches for Carbon Footprint Minimization in the Recycling Process - SAFT Oskarshamn",
    type: "SAFT · EIT InnoEnergy Year 1",
    category: "academic",
    description:
      "Decarbonisation pathways for a nickel-cadmium battery-recycling facility in Oskarshamn, Sweden.",
    overview:
      "Completed during the first year of the EIT InnoEnergy SELECT programme to gain practical industrial exposure. The work explored how SAFT’s recycling process could reduce fuel use and emissions while retaining technical and economic feasibility.",
    details: [
      "Mapped the recycling process and evaluated energy use, heat demand and opportunities for waste-heat recovery.",
      "Compared electrified process-heating alternatives, including induction-based pyrolysis and microwave-assisted afterburner heating.",
      "Screened carbon-capture, utilisation and storage options for the facility.",
      "Developed a greenfield recycling-unit concept integrating the most suitable decarbonisation measures.",
      "Compared technical requirements, implementation constraints, operating costs and emissions.",
      "Estimated annual savings of €46,119 and 191.5 tCO₂ for the electricity-heating case compared with LPG.",
    ],
    skills: ["Industrial decarbonisation", "Battery recycling", "Energy audit", "Heat recovery", "CCUS", "Techno-economic analysis"],
    visuals: [
      {
        src: withBasePath("/images/projects-v2/saft-solutions.jpg"),
        alt: "Proposed decarbonisation solutions for the SAFT battery-recycling process",
        caption: "Proposed decarbonisation pathways for the battery-recycling process.",
      },
      {
        src: withBasePath("/images/projects-v3/saft-plasma-white.png"),
        alt: "Multicriteria evaluation of plasma-reactor technology",
        caption: "Multicriteria evaluation of plasma-reactor technology for propane replacement.",
      },
      {
        src: withBasePath("/images/projects-v3/saft-microwave-white.png"),
        alt: "Multicriteria evaluation of microwave and electromagnetic heating",
        caption: "Multicriteria evaluation of microwave and electromagnetic heating for propane replacement.",
      },
      {
        src: withBasePath("/images/projects-v3/saft-fluidised-bed-white.png"),
        alt: "Multicriteria evaluation of a fluidised-bed boiler",
        caption: "Multicriteria evaluation of a fluidised-bed boiler for propane replacement.",
      },
      {
        src: withBasePath("/images/projects-v3/saft-induction-white.png"),
        alt: "Multicriteria evaluation of induction heating",
        caption: "Multicriteria evaluation of induction heating for propane replacement.",
      },
      {
        src: withBasePath("/images/projects-v2/saft-facility-visit.jpg"),
        alt: "Project team visiting the SAFT battery facility in Oskarshamn, Sweden",
        caption: "Team visit to the SAFT battery facility in Oskarshamn, Sweden.",
      },
    ],
  },
  {
    number: "04",
    title: "Off-grid PV battery-pack design",
    type: "Energy Storage in Power Systems · KTH",
    category: "academic",
    description:
      "An independently supplied home in Hamburg, designed around rooftop PV and an LFP battery pack.",
    overview:
      "The project translated a household load profile and local solar conditions into an off-grid generation and storage design, then checked whether the battery configuration could meet autonomy, ageing and current requirements.",
    details: [
      "Estimated the household electricity demand and matched it with a 3.1 kW photovoltaic system.",
      "Sized 49.54 kWh of lithium-iron-phosphate storage for the required autonomy.",
      "Configured 180 cells in a 15-series by 12-parallel, 48 V battery pack.",
      "Checked charge and discharge current limits, usable capacity and system voltage.",
      "Considered battery degradation and the effect of ageing on long-term energy availability.",
    ],
    skills: ["Battery sizing", "LFP batteries", "Solar PV", "Load analysis", "Off-grid systems", "Excel"],
    visuals: [
      {
        src: withBasePath("/images/projects-v2/offgrid-demand-solar.png"),
        alt: "Daily photovoltaic supply and household demand profiles used for off-grid battery sizing",
        caption: "Comparison of hourly electricity demand and available solar power.",
      },
    ],
  },
  {
    number: "05",
    title: "Electricity System Analysis and Modelling for Ethiopia",
    type: "Energy System Analysis and Modelling · KTH",
    category: "academic",
    description:
      "Long-term electricity pathways for Ethiopia under demand growth, climate commitments and clean-cooking transitions.",
    overview:
      "This project used an energy-system model to understand how policy and demand assumptions could change Ethiopia’s electricity mix and investment needs through 2053.",
    details: [
      "Built Business as Usual, Nationally Determined Contribution and Clean Cooking scenarios in OSeMOSYS.",
      "Structured technology, demand, resource, cost and capacity assumptions for the national electricity system.",
      "Compared generation expansion, electricity demand and capital investment across the scenarios.",
      "Examined how electrification and clean cooking could influence future capacity requirements.",
      "Observed a stronger shift towards solar and wind in the higher-demand pathways.",
    ],
    skills: ["OSeMOSYS", "Energy-system modelling", "Scenario analysis", "Policy analysis", "Data preparation", "Results interpretation"],
    visuals: [
      {
        src: withBasePath("/images/projects-v2/ethiopia-resources.png"),
        alt: "Available energy resources in Ethiopia with estimated exploitation and reserves",
        caption: "Available energy resources in Ethiopia, with estimated levels of exploitation and reserves.",
      },
      {
        src: withBasePath("/images/projects-v2/ethiopia-reference-system.png"),
        alt: "Reference energy-system diagram for the Ethiopia electricity scenarios",
        caption: "Reference energy system connecting resources, conversion technologies and electricity demand.",
      },
    ],
  },
  {
    number: "06",
    title: "Thermo-economic power-plant optimisation",
    type: "Energy Systems Analysis in an Environomical Context",
    category: "academic",
    description:
      "A non-linear optimisation balancing gas-turbine design, efficiency, annual cost and emissions.",
    overview:
      "The study explored how technical design variables and environmental costs interact when optimising a gas-turbine power plant.",
    details: [
      "Formulated a non-linear optimisation model for the compressor, combustion and turbine sections.",
      "Balanced component-design choices against plant efficiency and annual operating cost.",
      "Evaluated the sensitivity of the optimum to fuel-price changes.",
      "Included NOx emission pricing to observe how environmental costs affected the design point.",
      "Compared the resulting compressor and turbine parameters across the tested cases.",
    ],
    skills: ["Thermodynamics", "Non-linear optimisation", "Gas turbines", "Sensitivity analysis", "Environmental economics"],
    visuals: [
      {
        src: withBasePath("/images/projects-v2/thermo-schematic.png"),
        alt: "Simplified schematic of the gas-turbine system",
        caption: "Simplified schematic of the gas-turbine system analysed.",
      },
      {
        src: withBasePath("/images/projects-v2/thermo-system-description.png"),
        alt: "Gas-turbine system description and flow-number table",
        caption: "System description and flow numbering used in the thermodynamic model.",
      },
      {
        src: withBasePath("/images/projects-v2/thermo-efficiency-fuel.png"),
        alt: "Electrical efficiency plotted against fuel cost",
        caption: "Electrical efficiency versus fuel cost, excluding emission costs.",
      },
      {
        src: withBasePath("/images/projects-v2/thermo-investment-fuel.png"),
        alt: "Total investment cost plotted against fuel cost",
        caption: "Total investment cost versus fuel cost, excluding emission costs.",
      },
      {
        src: withBasePath("/images/projects-v2/thermo-efficiency-nox.png"),
        alt: "Electrical efficiency plotted against nitrogen-oxide cost",
        caption: "Electrical efficiency versus NOx cost.",
      },
    ],
  },
  {
    number: "07",
    title: "European power-tariff market-entry assessment",
    type: "Engrate AB · AI Career Hub",
    category: "academic",
    description:
      "A multicriteria market-entry study comparing European electricity markets for power-tariff implementation.",
    overview:
      "Undertaken as part of the AI Career Hub with Engrate AB, this project evaluated European electricity markets to make market-entry decisions for power-tariff solutions more structured and evidence based.",
    details: [
      "Evaluated European electricity markets for the implementation of power tariffs.",
      "Developed a multicriteria decision-making tool to simplify market-entry assessment.",
      "Compared markets across grid complexity, digitalisation and smart-meter readiness, market potential, power-tariff complexity and legislative maturity.",
      "Reviewed national goals and timelines for grid development and digitalisation.",
      "Studied DSO and grid-operator landscapes, power-tariff implementation status, maturity and implementation timelines.",
      "Synthesised current market and regulatory conditions across European countries into practical entry-selection inputs.",
    ],
    skills: ["Electricity markets", "Multicriteria decision-making", "Market research", "Regulatory analysis", "Grid digitalisation", "DSO analysis"],
    visuals: [
      {
        src: withBasePath("/images/projects-v2/engrate-selection.jpg"),
        alt: "Multicriteria selection process for comparing European power-tariff markets",
        caption: "Market-selection process used to identify, evaluate and rank European countries.",
      },
    ],
    contextLink: {
      label: "AI Career Hub",
      href: "https://www.linkedin.com/company/ai-carreer-hub/about/",
    },
  },
  {
    number: "08",
    title: "CarboCure",
    type: "Siemens Energy Challenge · Winner",
    category: "venture",
    description:
      "A direct-air-capture venture supplying purified carbon dioxide to pharmaceutical manufacturers.",
    overview:
      "CarboCure was developed as a business concept connecting atmospheric carbon removal with an existing demand for high-grade CO₂ in pharmaceutical manufacturing.",
    details: [
      "Defined the direct-air-capture technology concept and purification requirements for pharmaceutical use.",
      "Built the initial market case around Ahmedabad and mapped potential industrial customers and partners.",
      "Developed a B2B service model combining CO₂ supply with potential carbon-credit revenue.",
      "Prepared go-to-market partnerships, a pilot roadmap and a staged scale-up approach.",
      "Developed the financial concept for an eventual 80,000-ton-per-year facility.",
      "Presented the venture in the Siemens Energy Challenge, where the team won the competition.",
    ],
    skills: ["Direct air capture", "Carbon utilisation", "Market validation", "Business modelling", "Financial planning", "Pitching"],
    awards: [
      "Siemens Energy Challenge 2025 — Winner",
      "Climate-KIC ClimateLaunchpad, Netherlands — Second runner-up",
    ],
    pitchDeck: withBasePath("/documents/carbocure-pitch-deck.pdf"),
  },
  {
    number: "09",
    title: "Frequency and voltage regulation of a synchronous generator",
    type: "Energy Conversion Systems · KTH",
    category: "academic",
    description:
      "A MATLAB Simulink study of generator behaviour under changing electrical loads and grid conditions.",
    overview:
      "The project examined how a synchronous generator responds to resistive, inductive, capacitive and changing loads, with particular attention to maintaining stable voltage and frequency.",
    details: [
      "Built and tested the synchronous-generator system in MATLAB Simulink.",
      "Compared generator response under resistive, inductive and capacitive loading.",
      "Studied the influence of short-circuit power and the network X/R ratio.",
      "Examined how generator inertia affects the frequency response after a disturbance.",
      "Analysed excitation control for voltage regulation and droop control for active-power and frequency regulation.",
      "Connected the simulation observations with practical grid-stability behaviour.",
    ],
    skills: ["MATLAB Simulink", "Synchronous generators", "Voltage control", "Frequency control", "Power-system stability"],
  },
  {
    number: "10",
    title: "Biogas plant energy audit",
    type: "Energy Efficiency and Rational Use of Energy · KTH",
    category: "academic",
    description:
      "An energy audit of an Argentine biogas CHP plant, with emphasis on performance losses and unused heat.",
    overview:
      "The study reviewed how energy moved through the plant, how the CHP unit performed and where operational improvements could increase the useful output from the available biogas.",
    details: [
      "Mapped energy inputs, plant demand, cogeneration output and electricity delivered to the grid.",
      "Reviewed CHP operation and maintenance-related performance losses.",
      "Calculated the relationship between generated electricity, internal consumption and exported energy.",
      "Identified approximately 15.3 GWh per year of surplus heat that was not being productively used.",
      "Proposed opportunities for heat integration and improved energy utilisation.",
    ],
    skills: ["Energy auditing", "Biogas", "CHP", "Energy balance", "Efficiency analysis", "Improvement assessment"],
    visuals: [
      {
        src: withBasePath("/images/projects-v5/biogas-plant-material-flow-light.jpg"),
        alt: "Material-flow diagram for the biogas plant",
        caption: "Material-flow diagram for the biogas plant.",
      },
      {
        src: withBasePath("/images/projects-v2/biogas-enreco-plant.jpg"),
        alt: "Aerial view of the ENRECO biogas plant in Argentina",
        caption: "ENRECO biogas plant in Argentina, with the main process units identified.",
      },
    ],
  },
  {
    number: "11",
    title: "Data-centre cooling efficiency",
    type: "Energy Efficiency and Rational Use of Energy · KTH",
    category: "academic",
    description:
      "An operational assessment of HVAC, free cooling and future liquid-cooling pathways in a data centre.",
    overview:
      "The project used operating data to understand how outdoor conditions and ventilation modes affected data-centre cooling performance and total electricity use.",
    details: [
      "Analysed open, hybrid and closed cooling modes using temperature, humidity and dew-point data.",
      "Compared IT load with cooling and auxiliary electricity consumption.",
      "Calculated an overall power usage effectiveness of 1.106.",
      "Reviewed the operating conditions under which free cooling could reduce HVAC demand.",
      "Assessed liquid cooling as a possible pathway for handling higher future heat densities.",
    ],
    skills: ["Data-centre efficiency", "PUE", "HVAC", "Free cooling", "Operational-data analysis", "Energy performance"],
    visuals: [
      {
        src: withBasePath("/images/projects-v3/datacentre-energy-flow-formulations.png"),
        alt: "Data-centre energy-flow diagram with Power Usage Effectiveness and Energy Reuse Effectiveness formulations",
        caption: "Energy-flow diagram with Power Usage Effectiveness (PUE) formulation used in the assessment.",
      },
    ],
  },
  {
    number: "12",
    title: "Life Cycle Comparison of Lithium-Ion and Sodium-Ion Battery Pack",
    type: "Sustainable Energy and Environment · SELECT",
    category: "academic",
    description:
      "A cradle-to-gate comparison using sodium-ion chemistry from Altris AB and lithium-ion chemistry from Northvolt.",
    overview:
      "This project compared the production impacts of one kilowatt-hour of sodium-ion and lithium-ion battery packs. The sodium-ion chemistry was based on Altris AB, while the lithium-ion chemistry was based on Northvolt.",
    details: [
      "Defined a cradle-to-gate system boundary and a functional unit of 1 kWh of battery-pack capacity.",
      "Built both battery-production systems in OpenLCA and applied the ReCiPe impact method.",
      "Compared global-warming impact and mineral-resource scarcity in a Swedish electricity base case.",
      "Found lower global-warming impact for the lithium-ion pack in the modelled base case.",
      "Found substantially lower mineral-resource scarcity for the sodium-ion chemistry.",
      "Tested how electricity mixes in Germany, Poland and China changed the comparison.",
    ],
    skills: ["Battery LCA", "OpenLCA", "ReCiPe", "Chemistry comparison", "Sensitivity analysis", "Environmental interpretation"],
    visuals: [
      {
        src: withBasePath("/images/projects-v5/sodium-ion-process-diagram-light.jpg"),
        alt: "Process diagram and key data sources for the sodium-ion battery cell",
        caption: "Process diagram and key data sources for the sodium-ion battery cell analysed.",
      },
      {
        src: withBasePath("/images/projects-v2/lca-lithium-process.png"),
        alt: "Process diagram and key data sources for the lithium-ion battery cell",
        caption: "Process diagram and key data sources for the lithium-ion battery cell analysed.",
      },
      {
        src: withBasePath("/images/projects-v2/lca-gwp-comparison.png"),
        alt: "Global-warming-potential comparison between sodium-ion and lithium-ion batteries",
        caption: "Comparison of global warming potential between sodium-ion and lithium-ion batteries.",
      },
      {
        src: withBasePath("/images/projects-v2/lca-mineral-scarcity.png"),
        alt: "Mineral-scarcity comparison between sodium-ion and lithium-ion batteries",
        caption: "Comparison of mineral-scarcity impacts between sodium-ion and lithium-ion batteries.",
      },
      {
        src: withBasePath("/images/projects-v2/lca-electricity-mixes.png"),
        alt: "Battery global-warming impacts under different national electricity mixes",
        caption: "Sensitivity of global warming potential to different national electricity mixes.",
      },
    ],
  },
  {
    number: "13",
    title: "Pre-feasibility study of windfarm in Friesland, The Netherlands",
    type: "Wind and Ocean Energy Plants · Politecnico di Torino",
    category: "academic",
    description:
      "A complete pre-feasibility design for a 60.64 MW onshore wind farm in Friesland.",
    overview:
      "The project moved from site and turbine selection through layout optimisation, grid connection and financial assessment to determine whether the proposed wind farm was technically and economically credible.",
    details: [
      "Assessed the wind resource and selected an appropriate site and turbine model.",
      "Designed an eight-turbine layout with a total installed capacity of 60.64 MW.",
      "Optimised turbine placement to limit wake interaction and energy losses.",
      "Designed the collection system and 110 kV grid connection.",
      "Estimated 213.64 GWh of net annual energy production, a 40.2% capacity factor and 2.12% wake losses.",
      "Completed a financial assessment using energy yield, capital cost and operating assumptions.",
    ],
    skills: ["Wind-resource assessment", "Wake optimisation", "Grid connection", "AEP", "LCOE", "Pre-feasibility analysis"],
    visuals: [
      {
        src: withBasePath("/images/projects-v2/friesland-context.jpg"),
        alt: "Optimal Friesland wind-farm layout in its geographic context",
        caption: "Optimal wind-farm configuration shown in its real-world geographic context.",
      },
      {
        src: withBasePath("/images/projects-v2/friesland-layout.jpg"),
        alt: "Proposed wind-turbine layout and grid-connection route",
        caption: "Proposed wind-turbine layout and grid-connection scheme for the selected site.",
      },
    ],
  },
  {
    number: "14",
    title: "Hydrodynamic and Hydrostatic analysis of Off-shore windfarm floaters",
    type: "Wind and Ocean Energy Plants · Politecnico di Torino",
    category: "academic",
    description:
      "Hydrostatic and hydrodynamic analysis of an 8 MW floating wind turbine in Bay of Bengal conditions.",
    overview:
      "The project studied whether a floating wind-turbine platform could maintain acceptable motion and structural response under the wind and wave conditions off Visakhapatnam.",
    details: [
      "Defined the turbine, floating platform and environmental conditions for the selected location.",
      "Modelled hydrostatic restoring behaviour and hydrodynamic response.",
      "Evaluated pitch, surge and heave motion under representative sea states.",
      "Calculated response amplitude operators to interpret frequency-dependent platform motion.",
      "Reviewed tower loads and nacelle acceleration as indicators of structural and operational performance.",
    ],
    skills: ["Floating wind", "Hydrodynamics", "MATLAB", "Response amplitude operators", "Structural response", "Marine energy"],
    visuals: [
      {
        src: withBasePath("/images/projects-v2/floating-geometry.png"),
        alt: "Three-dimensional geometry of the floating wind platform",
        caption: "Three-dimensional geometry of the floating wind platform.",
      },
      {
        src: withBasePath("/images/projects-v2/floating-sea-state.jpg"),
        alt: "Heatmap of sea-state occurrence",
        caption: "Heatmap showing the annual occurrence of different sea states.",
      },
      {
        src: withBasePath("/images/projects-v2/floating-nacelle.jpg"),
        alt: "Nacelle acceleration response",
        caption: "Nacelle acceleration response across wave periods.",
      },
      {
        src: withBasePath("/images/projects-v2/floating-tower-rao.jpg"),
        alt: "Surge, heave and tower-load response-amplitude operators",
        caption: "Surge, heave and tower-load response-amplitude operators under dynamic conditions.",
      },
    ],
  },
  {
    number: "15",
    title: "UnPrint: SAF from municipal solid waste",
    type: "Green Seed Journey · Entrepreneurial venture",
    category: "venture",
    description:
      "An Indian-market venture converting segregated municipal waste into sustainable aviation fuel.",
    overview:
      "UnPrint explored how municipal solid waste could become a dependable feedstock for sustainable aviation fuel while creating value from material that would otherwise be landfilled or openly burned.",
    details: [
      "Developed the conversion pathway around gasification and Fischer-Tropsch synthesis.",
      "Mapped waste segregation, aggregation, transport and fuel-production requirements.",
      "Assessed the Indian aviation-fuel market and potential customer segments.",
      "Validated the concept through technical research and conversations with relevant experts.",
      "Created a staged financial model with revenue from SAF, naphtha, LPG and biogenic CO₂.",
      "Built a go-to-market and scale-up roadmap around feedstock partnerships and fuel offtake.",
    ],
    skills: ["Sustainable aviation fuel", "Gasification", "Fischer-Tropsch", "Circular economy", "Market research", "Venture design"],
    pitchDeck: withBasePath("/documents/unprint-pitch-deck.pdf"),
  },
  {
    number: "16",
    title: "Solar-PCM cold storage for Kenyan farmers",
    type: "Schneider Electric Go Green Challenge",
    category: "venture",
    description:
      "Modular solar cold storage designed to reduce first-mile losses for smallholder avocado farmers.",
    overview:
      "The concept addressed post-harvest losses where grid access and conventional refrigeration were limited. Phase-change materials supplied overnight thermal storage without requiring a large electrical battery.",
    details: [
      "Defined a containerised cooling system maintaining approximately 4-10°C.",
      "Combined solar generation with phase-change-material thermal storage.",
      "Included sensors for temperature monitoring and basic operating visibility.",
      "Designed the concept for local assembly, modular deployment and easier maintenance.",
      "Developed a rental model intended to make the system accessible to smallholder farmers.",
      "Targeted first-mile post-harvest losses estimated at 30-40%.",
    ],
    skills: ["Solar cooling", "Phase-change materials", "Cold chain", "Product design", "Business modelling", "Rural energy"],
  },
  {
    number: "17",
    title: "Rural Roots: crop residue for biogas",
    type: "Battle of Green Talent · Entrepreneurial project",
    category: "venture",
    description:
      "A biomass-aggregation model connecting farmers’ crop residue with year-round feedstock demand from biogas plants.",
    overview:
      "Rural Roots was designed to reduce stubble burning while giving biogas producers a more dependable supply of agricultural residue.",
    details: [
      "Mapped seasonal paddy-straw availability and complementary off-season biomass sources.",
      "Designed a collection and storage system around a warehouse within a 20-30 km radius.",
      "Included direct farmer payments to create an alternative to field burning.",
      "Developed the supply model around the quality and continuity needs of biogas plants.",
      "Considered carbon-credit revenue as an additional income stream.",
      "Prepared a three-year roadmap for expansion into additional collection areas.",
    ],
    skills: ["Biomass supply chains", "Biogas", "Circular economy", "Farmer engagement", "Business modelling", "Carbon credits"],
    awards: [
      "Battle of Green Talent 2025 — Second runner-up",
    ],
  },
  {
    number: "18",
    title: "Umeme Moja: demand forecasting for mini-grids",
    type: "New Venture Creation · ESADE Business School",
    category: "venture",
    description:
      "An AI/ML SaaS concept forecasting electricity demand for Kenyan mini-grid developers.",
    overview:
      "Umeme Kit combined satellite information, local surveys and usage data to help mini-grid developers make better demand estimates before investing in new systems.",
    details: [
      "Defined the customer problem around uncertain demand and the cost of under- or over-sizing mini-grids.",
      "Developed the concept for combining satellite imagery, survey data and observed electricity use.",
      "Tested the customer segment and value proposition through stakeholder interviews.",
      "Created subscription and consulting-based pricing options.",
      "Built the business model and go-to-market roadmap.",
      "Prepared a 48-month operating and financial plan.",
    ],
    skills: ["Mini-grids", "Demand forecasting", "AI/ML concept development", "Customer discovery", "SaaS", "Financial planning"],
  },
  {
    number: "19",
    title: "RenU: purple hydrogen from spent nuclear fuel",
    type: "Green Seed Journey · Entrepreneurial venture",
    category: "venture",
    description:
      "A circular nuclear-energy concept recovering reusable fuel while producing hydrogen, heat and electricity.",
    overview:
      "RenU combined a modified COEX reprocessing route with the Aether Cell reactor concept to explore additional value from spent nuclear fuel through catalysed radiolysis.",
    details: [
      "Structured a dual-purpose concept around fuel recovery and useful energy production.",
      "Modelled the potential production of hydrogen, heat and electricity from the reactor concept.",
      "Estimated outputs of up to 4.2 tonnes of hydrogen per day and 3 MWe per module.",
      "Collected more than 100 survey responses and consulted around 50 experts during validation.",
      "Developed the market analysis, intellectual-property approach and stakeholder landscape.",
      "Prepared an eight-year technical and commercial scale-up roadmap.",
    ],
    skills: ["Hydrogen", "Nuclear circularity", "Technology assessment", "Expert validation", "IP strategy", "Scale-up planning"],
    awards: [
      "Green Seed Journey 2026 — Second runner-up",
    ],
  },
  {
    number: "20",
    title: "Techno-economic evaluation of a biogas-fed SOFC system",
    type: "Polygeneration and Advanced Energy Systems · Politecnico di Torino",
    category: "academic",
    description:
      "A technical and financial assessment of replacing a biogas CHP unit with solid oxide fuel cells.",
    overview:
      "The project modelled a nine-module solid oxide fuel-cell system for the ENRECO biogas plant and examined whether its higher electrical efficiency could justify the investment under present and future cost assumptions.",
    details: [
      "Built the biogas-fed SOFC process model in Aspen Plus.",
      "Sized a nine-module system and calculated the main mass and energy flows.",
      "Estimated 26.7 GWh per year of net electricity production.",
      "Calculated approximately 54.8% electrical efficiency and 88.2% overall efficiency.",
      "Evaluated CAPEX, OPEX, NPV, IRR and payback in Excel.",
      "Found that the future-cost scenario changed NPV from -€32.5 million to €35.5 million, with a four-year payback.",
    ],
    skills: ["Aspen Plus", "Solid oxide fuel cells", "Biogas", "Process modelling", "Techno-economic analysis", "Investment appraisal"],
    visuals: [
      {
        src: withBasePath("/images/projects-v2/sofc-aspen.png"),
        alt: "Biogas-fed solid oxide fuel-cell process model in Aspen Plus",
        caption: "Biogas-fed solid oxide fuel-cell process model developed in Aspen Plus.",
      },
      {
        src: withBasePath("/images/projects-v2/sofc-capex-present.png"),
        alt: "Capital-expenditure breakdown for the present-cost scenario",
        caption: "Capital-expenditure breakdown for the present-cost scenario.",
      },
      {
        src: withBasePath("/images/projects-v2/sofc-capex-future.png"),
        alt: "Capital-expenditure breakdown for the future-cost scenario",
        caption: "Capital-expenditure breakdown for the future-cost scenario.",
      },
      {
        src: withBasePath("/images/projects-v2/sofc-opex-present.png"),
        alt: "Operating-expenditure breakdown for the base scenario",
        caption: "Operating-expenditure breakdown for the base scenario.",
      },
      {
        src: withBasePath("/images/projects-v2/sofc-opex-future.png"),
        alt: "Operating-expenditure breakdown for the future scenario",
        caption: "Operating-expenditure breakdown for the future scenario.",
      },
    ],
  },
];

const groups = [
  {
    category: "thesis" as const,
    eyebrow: "Research focus",
    title: "Master’s Thesis",
    description:
      "Battery-material synthesis, life-cycle inventory development and environmental assessment.",
  },
  {
    category: "academic" as const,
    eyebrow: "13 projects",
    title: "Academic and Industrial Projects",
    description:
      "Company-linked and academic work across energy systems, batteries, power engineering, efficiency and techno-economics.",
  },
  {
    category: "venture" as const,
    eyebrow: "6 projects",
    title: "Entrepreneurial Projects",
    description:
      "Ideas shaped into practical venture concepts through technical research, validation, business models and go-to-market planning.",
  },
];

function ProjectCard({
  project,
  label,
  onOpen,
}: {
  project: Project;
  label: string;
  onOpen: () => void;
}) {
  return (
    <button
      className="project-card"
      type="button"
      onClick={onOpen}
      aria-label={`View details about ${project.title}`}
    >
      {project.visuals?.[0] && (
        <span className="project-card-visual" aria-hidden="true">
          <img src={project.visuals[0].src} alt="" />
        </span>
      )}
      <span className="project-meta">
        <span>{label}</span>
        <span>{project.type}</span>
      </span>
      <span className="project-card-copy">
        <strong>{project.title}</strong>
        <span>{project.description}</span>
      </span>
      <span className="project-card-footer">
        <span>{project.skills.slice(0, 3).join(" · ")}</span>
        <span className="project-view">Explore <span aria-hidden="true">↗</span></span>
      </span>
    </button>
  );
}

export default function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [expandedVisual, setExpandedVisual] = useState<ProjectVisual | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const openProject = (project: Project) => {
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    trackEvent("project_open", {
      project_title: project.title,
      project_category: project.category,
      project_number: project.number,
    });
    setSelected(project);
  };

  const closeProject = () => {
    setExpandedVisual(null);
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
        if (expandedVisual) {
          setExpandedVisual(null);
        } else {
          closeProject();
        }
        return;
      }
      if (event.key !== "Tab") return;

      const dialog = expandedVisual
        ? document.querySelector(".project-image-lightbox")
        : closeButtonRef.current?.closest(".project-dialog");
      const focusable = dialog?.querySelectorAll<HTMLElement>(
        'button, a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;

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
  }, [selected, expandedVisual]);

  return (
    <section className="section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="section-heading section-heading-inline">
        <div>
          <p className="section-kicker">03 · Research Work &amp; Projects</p>
          <h2 id="projects-title">Research, engineering, and ventures.</h2>
        </div>
        <p>
          Open any project for its context, my contribution, methods, outcomes,
          and the skills I used along the way.
        </p>
      </div>

      <div className="project-groups">
        {groups.map((group) => {
          const groupProjects = projects.filter(
            (project) => project.category === group.category,
          );
          return (
            <section
              className={`project-collection project-collection-${group.category}`}
              aria-labelledby={`${group.category}-projects-title`}
              key={group.category}
            >
              <div className="project-collection-heading">
                <div>
                  <p>{group.eyebrow}</p>
                  <h3 id={`${group.category}-projects-title`}>{group.title}</h3>
                </div>
                <p>{group.description}</p>
              </div>
              <div className={`project-grid ${group.category === "thesis" ? "thesis-grid" : ""}`}>
                {groupProjects.map((project, index) => (
                  <ProjectCard
                    key={project.number}
                    project={project}
                    label={
                      group.category === "thesis"
                        ? "Thesis"
                        : `${group.category === "academic" ? "A" : "E"}${String(index + 1).padStart(2, "0")}`
                    }
                    onOpen={() => openProject(project)}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {selected && (
        <div
          className="project-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeProject();
          }}
        >
          <section
            className="project-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
          >
            <button
              className="project-dialog-close"
              type="button"
              onClick={closeProject}
              ref={closeButtonRef}
              aria-label="Close project details"
            >
              <span aria-hidden="true">×</span>
            </button>

            <div className="project-dialog-meta">
              <span>Project {selected.number}</span>
              <span>{selected.type}</span>
            </div>
            <h3 id="project-dialog-title">{selected.title}</h3>
            <p className="project-dialog-overview">{selected.overview}</p>

            {selected.contextLink && (
              <p className="project-context-link">
                Programme reference:{" "}
                <a href={selected.contextLink.href} target="_blank" rel="noreferrer">
                  {selected.contextLink.label} <span aria-hidden="true">↗</span>
                </a>
              </p>
            )}

            {selected.methodology && (
              <div className="project-dialog-block">
                <h4>Methodology</h4>
                <ul>
                  {selected.methodology.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            )}

            {selected.chemistries && (
              <div className="project-dialog-block">
                <h4>Anode chemistries and routes</h4>
                <ul>
                  {selected.chemistries.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            )}

            <div className="project-dialog-block">
              <h4>{selected.category === "thesis" ? "Study contribution and insights" : "What I worked on"}</h4>
              <ul>
                {selected.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </div>

            {selected.visuals && (
              <div className={`project-dialog-gallery ${selected.visuals.length > 1 ? "project-dialog-gallery-multiple" : ""}`}>
                {selected.visuals.map((visual) => (
                  <figure key={visual.src}>
                    <button
                      className="project-image-expand"
                      type="button"
                      onClick={() => setExpandedVisual(visual)}
                      aria-label={`Expand image: ${visual.caption}`}
                    >
                      <img src={visual.src} alt={visual.alt} />
                      <span>Expand <span aria-hidden="true">↗</span></span>
                    </button>
                    <figcaption>{visual.caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}

            <div className="project-dialog-skills">
              <h4>Skills used and developed</h4>
              <ul>
                {selected.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>

            {selected.awards && (
              <div className="project-dialog-awards">
                <h4>Awards and recognition</h4>
                <ul>
                  {selected.awards.map((award) => <li key={award}>{award}</li>)}
                </ul>
              </div>
            )}

            {(selected.report || selected.pitchDeck) && (
              <div className="project-document-actions">
                {selected.report && (
                  <a
                    className="project-report-link"
                    href={selected.report}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() =>
                      trackEvent("document_click", {
                        document_type: "thesis_report",
                        project_title: selected.title,
                      })
                    }
                  >
                    Read the complete thesis report <span aria-hidden="true">↗</span>
                  </a>
                )}
                {selected.pitchDeck && (
                  <a
                    className="project-report-link"
                    href={selected.pitchDeck}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() =>
                      trackEvent("document_click", {
                        document_type: "pitch_deck",
                        project_title: selected.title,
                      })
                    }
                  >
                    View the pitch deck <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            )}
          </section>
        </div>
      )}

      {expandedVisual && (
        <div
          className="project-image-lightbox"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setExpandedVisual(null);
          }}
        >
          <figure role="dialog" aria-modal="true" aria-label={expandedVisual.caption}>
            <button
              className="project-image-lightbox-close"
              type="button"
              onClick={() => setExpandedVisual(null)}
              aria-label="Close expanded image"
              autoFocus
            >
              <span aria-hidden="true">×</span>
            </button>
            <img src={expandedVisual.src} alt={expandedVisual.alt} />
            <figcaption>{expandedVisual.caption}</figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
