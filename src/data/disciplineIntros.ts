// 2-paragraph intro for each discipline hub page: what it covers, and a suggested study order.
// Built from the real subcategory list in src/data/disciplines.ts, in its existing order.
export const DISCIPLINE_INTROS: Record<string, string[]> = {
  'mechanical-engineering': [
    'Mechanical Engineering on Zenta Engineering covers machine design, thermodynamics, fluid mechanics, heat transfer, pumps, compressors, turbines and HVAC.',
    'If you are working through Mechanical Engineering for the first time, a sensible order is to start with Engineering Mechanics and Strength of Materials and Machine Design and Elements, since the rest of the subject builds on them. From there, move on to Thermodynamics and Fluid Mechanics before branching into the more specialised topics.',
  ],
  'electrical-engineering': [
    'On this site, Electrical Engineering is built around electrical machines, transformers, power systems, switchgear, protection, earthing and power quality.',
    'A good starting point is Circuit Theory and Fundamentals, followed by Electrical Machines and Motors, since later topics assume you already have that grounding. Once those are comfortable, Transformers and Power Systems are the natural next step before the more specialised subcategories.',
  ],
  'electronics-engineering': [
    'Electronics and Communication Engineering here focuses on components, analog and digital electronics, power electronics, PCB design, embedded systems, VLSI and RF.',
    'We suggest starting with Electronic Components and Analog Electronics to build the fundamentals, then moving on to Digital Electronics and Power Electronics once those are solid. The remaining subcategories go deeper into specific equipment, methods and applications, so you can pick them up as a particular topic comes up at college or at work.',
  ],
  'civil-engineering': [
    'Our Civil and Structural Engineering coverage is built around structural analysis, RCC and steel design, concrete, geotechnics, surveying, highways, bridges and estimation.',
    'If you are working through Civil and Structural Engineering for the first time, a sensible order is to start with Structural Analysis and RCC Design, since the rest of the subject builds on them. From there, move on to Steel Structures and Concrete Technology before branching into the more specialised topics.',
  ],
  'chemical-engineering': [
    'Chemical and Process Engineering on Zenta Engineering covers material and energy balances, heat exchangers, mass transfer, reactors, process equipment and P&IDs.',
    'A good starting point is Process Fundamentals, followed by Fluid and Particle Operations, since later topics assume you already have that grounding. Once those are comfortable, Heat Exchangers and Process Heat Transfer and Mass Transfer and Separation are the natural next step before the more specialised subcategories.',
  ],
  'instrumentation-control': [
    'On this site, Instrumentation and Control Engineering is built around measurement fundamentals, sensors and transducers, process measurement principles, signal conditioning and control theory.',
    'We suggest starting with Measurement Fundamentals and Sensors and Transducers to build the fundamentals, then moving on to Process Measurement Principles and Signal Conditioning once those are solid. The remaining subcategories go deeper into specific equipment, methods and applications, so you can pick them up as a particular topic comes up at college or at work.',
  ],
  'computer-science': [
    'Computer Science and Software Engineering here focuses on programming, data structures, algorithms, operating systems, databases, architecture and software design.',
    'If you are working through Computer Science and Software Engineering for the first time, a sensible order is to start with Programming Languages and Data Structures, since the rest of the subject builds on them. From there, move on to Algorithms and Operating Systems before branching into the more specialised topics.',
  ],
  'automation-robotics': [
    'Our Automation, Robotics and Mechatronics coverage is built around pLC, SCADA, DCS, HMI, industrial robots, servo and motion control, industrial networks and Industry 4.0.',
    'A good starting point is PLC, followed by SCADA and HMI, since later topics assume you already have that grounding. Once those are comfortable, DCS and Industrial Robotics are the natural next step before the more specialised subcategories.',
  ],
  'ai-data-engineering': [
    'Artificial Intelligence and Data Engineering on Zenta Engineering covers machine learning, deep learning, computer vision, NLP, generative AI, data science and data pipelines.',
    'We suggest starting with Machine Learning and Deep Learning and Neural Networks to build the fundamentals, then moving on to Computer Vision and Natural Language Processing once those are solid. The remaining subcategories go deeper into specific equipment, methods and applications, so you can pick them up as a particular topic comes up at college or at work.',
  ],
  'telecommunication-engineering': [
    'On this site, Telecommunications and Network Engineering is built around network protocols, routing and switching, fiber optics, 4G and 5G, satellite links and network security.',
    'If you are working through Telecommunications and Network Engineering for the first time, a sensible order is to start with Network Fundamentals and Protocols and Routing and Switching, since the rest of the subject builds on them. From there, move on to Fiber Optic Communication and Cellular Networks before branching into the more specialised topics.',
  ],
  'petroleum-engineering': [
    'Petroleum, Oil and Gas Engineering here focuses on reservoirs, drilling, well logging, production, gas processing, LNG, refining and pipelines.',
    'A good starting point is Petroleum Geology and Reservoir, followed by Drilling Engineering, since later topics assume you already have that grounding. Once those are comfortable, Well Logging and Completion and Production Engineering are the natural next step before the more specialised subcategories.',
  ],
  'renewable-energy': [
    'Our Renewable Energy and Power Systems coverage is built around solar PV, wind, batteries and storage, green hydrogen, EV charging, microgrids and energy management.',
    'We suggest starting with Solar PV and Wind Energy to build the fundamentals, then moving on to Batteries and Energy Storage and Green Hydrogen and Fuel Cells once those are solid. The remaining subcategories go deeper into specific equipment, methods and applications, so you can pick them up as a particular topic comes up at college or at work.',
  ],
  'environmental-engineering': [
    'Environmental Engineering on Zenta Engineering covers water and wastewater treatment, air pollution control, waste management, EIA and sustainability.',
    'If you are working through Environmental Engineering for the first time, a sensible order is to start with Water Treatment and Wastewater Treatment, since the rest of the subject builds on them. From there, move on to Air Pollution Control and Solid and Hazardous Waste before branching into the more specialised topics.',
  ],
  'mining-engineering': [
    'On this site, Mining and Geological Engineering is built around mining methods, drilling and blasting, ventilation, rock mechanics, mineral processing and mine safety.',
    'A good starting point is Mining Methods, followed by Drilling and Blasting, since later topics assume you already have that grounding. Once those are comfortable, Mine Ventilation and Rock Mechanics are the natural next step before the more specialised subcategories.',
  ],
  'manufacturing-engineering': [
    'Industrial, Production and Manufacturing Engineering here focuses on manufacturing processes, CNC, additive manufacturing, lean, Six Sigma, SPC, production planning and maintenance.',
    'We suggest starting with Manufacturing Processes and CNC Machining and Programming to build the fundamentals, then moving on to Additive Manufacturing and Lean Manufacturing once those are solid. The remaining subcategories go deeper into specific equipment, methods and applications, so you can pick them up as a particular topic comes up at college or at work.',
  ],
  'materials-engineering': [
    'Our Materials and Metallurgical Engineering coverage is built around metallurgy, heat treatment, welding, corrosion, polymers and composites, testing, NDT and failure analysis.',
    'If you are working through Materials and Metallurgical Engineering for the first time, a sensible order is to start with Engineering Materials and Physical Metallurgy, since the rest of the subject builds on them. From there, move on to Heat Treatment and Welding and Joining before branching into the more specialised topics.',
  ],
  'safety-engineering': [
    'Safety, Fire Protection and Reliability Engineering on Zenta Engineering covers hAZOP, HAZID, risk assessment, FMEA, functional safety and SIL, fire protection, reliability and RCA.',
    'A good starting point is Hazard Identification, followed by Risk Assessment, since later topics assume you already have that grounding. Once those are comfortable, FMEA and FMECA and Functional Safety and SIL are the natural next step before the more specialised subcategories.',
  ],
  'agricultural-engineering': [
    'On this site, Agricultural and Food Engineering is built around irrigation, farm machinery, precision agriculture, grain handling, food processing, cold chain and food safety.',
    'We suggest starting with Irrigation Systems and Farm Machinery to build the fundamentals, then moving on to Precision Agriculture and Agricultural Automation once those are solid. The remaining subcategories go deeper into specific equipment, methods and applications, so you can pick them up as a particular topic comes up at college or at work.',
  ],
  'aerospace-engineering': [
    'Aerospace and Aeronautical Engineering here focuses on aerodynamics, aircraft structures, propulsion, flight mechanics, avionics, spacecraft and UAVs.',
    'If you are working through Aerospace and Aeronautical Engineering for the first time, a sensible order is to start with Aerodynamics and Aircraft Structures, since the rest of the subject builds on them. From there, move on to Propulsion and Jet Engines and Flight Mechanics before branching into the more specialised topics.',
  ],
  'biomedical-engineering': [
    'Our Biomedical and Biotechnology Engineering coverage is built around biomedical sensors, medical imaging, medical devices, biomaterials, prosthetics and bioprocess engineering.',
    'A good starting point is Biomedical Sensors, followed by Medical Imaging, since later topics assume you already have that grounding. Once those are comfortable, Medical Devices and Equipment and Biomaterials are the natural next step before the more specialised subcategories.',
  ],
  'marine-engineering': [
    'Marine and Naval Engineering on Zenta Engineering covers naval architecture, ship design, marine engines and propulsion, ship systems, offshore structures and safety.',
    'We suggest starting with Naval Architecture and Ship Design and Marine Engines and Propulsion to build the fundamentals, then moving on to Ship Auxiliary Systems and Ship Electrical Systems once those are solid. The remaining subcategories go deeper into specific equipment, methods and applications, so you can pick them up as a particular topic comes up at college or at work.',
  ],
};
