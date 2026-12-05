// One entry per service page (/services/:slug).
// `art` picks the matching illustration from components/illustrations.
// `seo` is the Google search title (~60 chars) and description (~155 chars) for the page.

import {
  FaFireExtinguisher,
  FaChalkboardTeacher,
  FaCertificate,
  FaSearchPlus,
  FaClipboardCheck,
  FaDraftingCompass,
} from 'react-icons/fa'

export const services = [
  {
    slug: 'fire-safety',
    seo: {
      title: 'Fire Safety & Fire NOC Services in Kutch | BuildSafe',
      description:
        'Fire protection design, Fire NOC consultancy, fire modelling, firefighting equipment supply, fire alarm systems, fire doors and AMC services in Kutch, Gujarat.',
      keywords: 'Fire NOC Consultant Kutch, Fire Protection System Design, Fire Hydrant System Design, Fire Safety Audit, Fire Modelling Services, Fire Alarm System Supplier, Fire Door Supplier, Fire Extinguisher Supplier, Fire Equipment AMC, Fire Safety Officer Coordination, Licensed Agency Coordination',
    },
    art: 'fire',
    icon: FaFireExtinguisher,
    title: 'Fire Safety Engineering & Fire NOC Services',
    tagline: 'Complete fire protection solutions – from design to maintenance.',
    summary:
      'Fire protection system design, Fire NOC/FSC consultancy, firefighting equipment supply and installation, fire safety audits, AMC and emergency preparedness for industrial, commercial and institutional facilities.',
    intro:
      'BuildSafe Enterprise provides fire safety engineering, fire protection system design, Fire NOC/FSC consultancy, firefighting equipment supply, installation support and maintenance services. We support clients in planning, developing and maintaining effective fire protection and life safety arrangements through engineering, technical documentation, equipment solutions and emergency preparedness. Our approach: Assess, Design, Supply, Install, Maintain and Improve.',
    approach: [
      'Assess – Understand the facility, occupancy, fire hazards and existing arrangements.',
      'Design – Develop suitable fire protection solutions and technical drawings.',
      'Supply – Identify and supply appropriate firefighting and fire detection equipment.',
      'Implement – Support installation, coordination and commissioning activities.',
      'Maintain – Provide maintenance support, inspections and AMC services.',
      'Improve – Recommend corrective actions and support continued fire safety improvement.',
    ],
    deliverables: [
      'Fire Safety Assessment Reports',
      'Fire Protection System Design Reports',
      'Fire Safety Gap Assessment Reports',
      'Fire Hydrant and Sprinkler Drawings',
      'Fire Alarm and Detection Layouts',
      'Fire Water Demand and Pump Calculation Reports',
      'Fire NOC/FSC Application Support Documents',
      'Fire Protection BOQs and Specifications',
      'Fire Equipment Inspection and Maintenance Records',
      'Training Materials, Attendance Records and Mock-Drill Reports',
    ],
    industries: [
      'Chemical and Petrochemical Industries',
      'Petroleum Storage Terminals and Tank Farms',
      'Ports and Logistics Facilities',
      'Manufacturing and Engineering Industries',
      'Pharmaceutical Industries',
      'Warehouses and Distribution Centres',
      'Commercial and Institutional Buildings',
      'Hospitals and Healthcare Facilities',
      'Educational Institutions',
      'Industrial Estates and MSME Units',
    ],
    whyUs: [
      'Integrated fire safety engineering and industrial safety support',
      'Practical, engineering-oriented solutions',
      'Fire protection design and technical documentation',
      'Firefighting and fire detection equipment supply',
      'Fire safety assessment and maintenance support',
      'Fire NOC/FSC consultancy and coordination',
      'Industrial fire safety training and mock drills',
      'Service coverage across Kutch and Gujarat',
    ],
    faq: [
      {
        q: 'What is a Fire NOC and who needs it?',
        a: 'A Fire NOC (No Objection Certificate) or Fire Safety Certificate (FSC) is a statutory approval issued by the fire authority confirming that a building or facility meets prescribed fire safety requirements. It is required for most industrial, commercial, institutional and multi-storey buildings before occupancy or renewal of trade licences.',
      },
      {
        q: 'What does BuildSafe provide for Fire NOC applications?',
        a: 'We assist with fire safety compliance gap assessment, preparation of fire safety drawings and documents, application coordination, liaison with enrolled Fire Safety Officers (FSOs) and Licensed Agencies, and support for addressing technical observations raised by the fire authority.',
      },
      {
        q: 'Can BuildSafe design fire hydrant and sprinkler systems?',
        a: 'Yes. We provide fire hydrant system design, automatic sprinkler system design, fire water storage and demand calculations, pump capacity and head calculations, and pipeline network design aligned with NBC and IS standards.',
      },
      {
        q: 'What is performance-based fire safety design?',
        a: 'Performance-based fire safety design (PBD) uses engineering analysis — including fire and smoke modelling, CFD simulation and evacuation modelling — to evaluate fire and life safety performance in complex buildings or industrial facilities where prescriptive code solutions may not be directly applicable.',
      },
      {
        q: 'Does BuildSafe supply firefighting equipment?',
        a: 'Yes. We supply fire extinguishers (ABC, CO₂, DCP, foam, water-type), fire hydrant valves, hose pipes, branch pipes, nozzles, hose reels, fire monitors, fire pumps, alarm panels, smoke and heat detectors, emergency lights, exit signage and fire safety boards.',
      },
      {
        q: 'What is included in a fire equipment AMC?',
        a: 'Our Annual Maintenance Contracts (AMC) cover fire extinguisher inspection, refilling and hydrostatic testing coordination, fire hydrant and hose reel system maintenance, fire pump inspection, fire alarm and detection system inspection, detector and alarm testing, and preventive maintenance schedules with service reports.',
      },
      {
        q: 'Do you conduct fire safety training and mock drills?',
        a: 'Yes. We provide basic fire safety awareness training, fire extinguisher operation training, fire evacuation procedures, emergency response team training and fire and emergency mock drills, along with post-drill observations and improvement recommendations.',
      },
      {
        q: 'Which industries do you serve for fire safety?',
        a: 'We serve chemical and petrochemical industries, petroleum storage terminals and tank farms, ports and logistics facilities, manufacturing and engineering industries, pharmaceutical industries, warehouses, commercial and institutional buildings, hospitals, educational institutions and industrial estates.',
      },
    ],
    items: [
      {
        title: 'Fire NOC & Fire Safety Consultancy',
        points: [
          'Fire NOC and Fire Safety Certificate (FSC) consultancy',
          'New FSC application, renewal and compliance gap assessment',
          'Fire safety drawing, document preparation and submission coordination',
          'Coordination with enrolled Fire Safety Officers (FSOs) and Licensed Agencies',
          'Support for addressing technical observations',
        ],
      },
      {
        title: 'Fire Protection System Design & Engineering',
        points: [
          'Fire hydrant, sprinkler, hose reel and deluge system design',
          'Fire water storage, pump capacity and ring main calculations',
          'Foam, MVWS, HVWS, clean agent and gas suppression systems',
          'Conventional and addressable fire alarm and detection system layouts',
          'Gas detection system layouts and integration support',
        ],
      },
      {
        title: 'Performance-Based Fire Safety Design & Fire Modelling',
        points: [
          'Performance-Based Fire Safety Design (PBD) support',
          'Fire and smoke modelling and CFD fire simulation',
          'Smoke movement, smoke control and evacuation modelling',
          'Egress and evacuation time assessment',
          'Fire scenario evaluation and design alternatives',
        ],
      },
      {
        title: 'Fire Safety Drawings & Documentation',
        points: [
          'Fire hydrant, sprinkler, alarm and pipeline layout drawings',
          'Fire pump room, fire water tank and equipment location plans',
          'Emergency evacuation plans and fire safety plans',
          'Fire protection BOQs, technical specifications and as-built drawings',
        ],
      },
      {
        title: 'Fire Safety Audits & System Adequacy Assessment',
        points: [
          'Industrial and commercial fire safety assessments',
          'Fire hydrant, sprinkler, pump and fire water storage assessment',
          'Fire alarm, detection and extinguisher inspection',
          'Emergency exit and evacuation arrangement assessment',
          'Identification of deficiencies and improvement recommendations',
        ],
      },
      {
        title: 'Firefighting Equipment Supply & Installation',
        points: [
          'ABC, CO₂, DCP, foam and water-type fire extinguishers',
          'Fire hydrant valves, hose pipes, branch pipes, nozzles and reels',
          'Fire monitors, pumps, alarm panels and gas detectors',
          'Fire doors, dampers, emergency lights, exit signage and safety boards',
        ],
      },
      {
        title: 'Fire Equipment AMC, Inspection & Maintenance',
        points: [
          'Annual Maintenance Contracts (AMC) for fire protection equipment',
          'Fire extinguisher inspection, refilling and hydrostatic testing',
          'Fire hydrant, hose reel, pump and alarm system maintenance',
          'Preventive maintenance schedules and service reports',
        ],
      },
      {
        title: 'Fire Safety Training & Emergency Preparedness',
        points: [
          'Basic fire safety awareness and extinguisher operation training',
          'Fire evacuation procedures and emergency response team training',
          'Fire and emergency mock drills',
          'Post-drill observations and improvement recommendations',
        ],
      },
    ],
  },
  {
    slug: 'health-safety-training',
    seo: {
      title: 'EHS Consultancy & Industrial Safety Training in Kutch | BuildSafe',
      description:
        'Industrial safety audits, risk assessment, compliance support and workforce training for factories, ports, terminals and warehouses in Kutch, Gujarat.',
    },
    art: 'training',
    icon: FaChalkboardTeacher,
    title: 'EHS Consultancy & Industrial Safety Training',
    tagline: 'Practical safety. Regulatory compliance support. Workforce development.',
    summary:
      'EHS consultancy and industrial safety training for factories, warehouses, ports, terminals and construction sites — covering hazard assessment, compliance documentation, risk management and workforce awareness.',
    intro:
      'BuildSafe Enterprise provides EHS consultancy and industrial safety training to help organisations identify workplace hazards, assess operational risks, improve safety practices, organise compliance documentation and develop employee awareness. Our approach: Assess, Advise, Document, Train and Improve.',
    items: [
      {
        title: 'Statutory & Occupational Safety Compliance Support',
        description: 'We assist organisations in understanding applicable workplace safety requirements and maintaining systematic compliance documentation.',
        points: [
          'Occupational health and safety compliance gap assessment',
          'Registration, licence and renewal assistance',
          'Safety policies, manuals and Standard Operating Procedures (SOPs)',
          'Safety committee documentation and advisory',
          'Safety officer requirement assessment',
          'Safety registers and records documentation',
          'Regulatory inspection preparation',
          'Accident and incident reporting support',
          'Annual safety compliance calendar preparation',
        ],
        note: 'Our consultancy services are planned with reference to applicable legal, regulatory and industry requirements relevant to the establishment and its activities.',
      },
      {
        title: 'Safety Audits & Workplace Inspections',
        description: 'We assess workplace conditions, identify unsafe practices and recommend practical corrective measures.',
        points: [
          'Industrial safety audits and assessments',
          'Occupational health and safety assessments',
          'Workplace safety inspections',
          'Electrical safety assessments',
          'Construction site safety assessments',
          'Contractor safety assessments',
          'Warehouse and material handling safety assessments',
          'Permit-to-Work (PTW) system assessments',
          'Personal Protective Equipment (PPE) assessments',
          'Safety management system gap assessments',
        ],
        note: 'Our assessments focus on actual site conditions, available records and operational practices, with clear findings and prioritised improvement recommendations.',
      },
      {
        title: 'Risk Assessment & Hazard Management',
        description: 'We help organisations identify workplace hazards, evaluate associated risks and establish appropriate preventive and control measures.',
        points: [
          'Hazard Identification and Risk Assessment (HIRA)',
          'Job Safety Analysis (JSA)',
          'Workplace and operational hazard assessment',
          'Chemical hazard assessment',
          'Machinery and equipment risk assessment',
          'Manual handling and ergonomic risk assessment',
          'Fire and explosion hazard assessment',
          'Risk control recommendations',
          'Safety improvement planning',
        ],
      },
      {
        title: 'Industrial Safety Training',
        description: 'Practical, site-specific training programmes designed to improve employee awareness and promote safe working practices.',
        subgroups: [
          {
            label: 'General Workplace Safety',
            points: [
              'Industrial Safety Awareness',
              'Employee Safety Induction',
              'Hazard Identification and Prevention',
              'Personal Protective Equipment (PPE)',
              'Safe Working Practices',
              'Behaviour-Based Safety (BBS)',
              'Toolbox Talks',
              'Occupational Health and First Aid Awareness',
            ],
          },
          {
            label: 'High-Risk Work Activities',
            points: [
              'Working at Height and Fall Protection',
              'Confined Space Entry Safety Awareness',
              'Hot Work and Welding Safety',
              'Lockout/Tagout (LOTO)',
              'Permit-to-Work (PTW)',
              'Electrical Safety Awareness',
              'Excavation and Trenching Safety',
              'Scaffolding Safety',
              'Manual Material Handling',
            ],
          },
          {
            label: 'Equipment & Operational Safety',
            points: [
              'EOT Crane and Overhead Crane Safety',
              'Mobile Crane and Hydra Safety',
              'Forklift Safety',
              'Lifting Operations and Rigging Safety',
              'Lifting Tackles, Slings, Shackles and Wire Rope Safety',
              'Machine Guarding and Machinery Safety',
              'Conveyor and Rotating Equipment Safety',
              'Pressure Vessel and Air Receiver Safety Awareness',
            ],
          },
          {
            label: 'Chemical & Environmental Safety',
            points: [
              'Safety Data Sheet (SDS) Awareness',
              'Chemical Handling and Storage Safety',
              'Hazardous Chemical Awareness',
              'Toxic and Flammable Gas Safety',
              'Chemical Spill Prevention and Response',
              'Industrial Waste Handling Awareness',
              'Workplace Environmental Awareness',
            ],
          },
        ],
        note: 'Training programmes are developed according to the nature of the work, workplace hazards and participant requirements. They provide safety awareness and practical knowledge and do not confer statutory qualifications, government recognition or competent-person authorisation.',
      },
      {
        title: 'ISO & HSE Management Systems',
        description: 'We support organisations in developing and improving structured management systems to strengthen workplace safety and operational controls.',
        points: [
          'ISO 45001 – Occupational Health and Safety Management System',
          'ISO 14001 – Environmental Management System',
          'ISO 9001 – Quality Management System',
          'Integrated Management System (IMS) implementation support',
          'HSE policies and management manuals',
          'Standard Operating Procedures and work instructions',
          'Internal audit support',
          'Risk and opportunity assessment',
          'Corrective and Preventive Action (CAPA) documentation',
          'Management review preparation',
          'Certification audit preparation',
        ],
        note: 'BuildSafe Enterprise provides management system consultancy and implementation support. ISO certification is issued independently by an appropriately accredited certification body.',
      },
    ],
    legalNote: 'Our consultancy and training activities are planned with reference to applicable legal requirements, regulatory provisions, relevant technical standards, industry practices and client-specific requirements. Where the law requires statutory recognition, authorisation or certification, the relevant activity must be carried out by the appropriately authorised person or institution. Our consultancy reports and training records support organisational safety management but do not replace statutory approvals, inspections or certifications.',
    approach: [
      'Assess – Identify workplace hazards, operational risks and compliance gaps.',
      'Advise – Provide practical recommendations and corrective action guidance.',
      'Document – Prepare safety policies, SOPs, registers and compliance records.',
      'Train – Deliver site-specific safety training and awareness programmes.',
      'Improve – Support ongoing safety improvement and management system development.',
    ],
    deliverables: [
      'Safety Audit and Assessment Reports',
      'Workplace Inspection Reports',
      'Hazard Identification and Risk Assessment Registers',
      'Safety Policies and Procedures',
      'SOPs and Operational Checklists',
      'Compliance Gap Assessment Reports',
      'Safety Training Materials',
      'Training Attendance and Evaluation Records',
      'Safety Improvement Recommendations',
      'EHS Documentation and Reporting Formats',
    ],
    industries: [
      'Chemical and Petrochemical Industries',
      'Petroleum Storage Terminals and Tank Farms',
      'Ports and Logistics Facilities',
      'Manufacturing and Engineering Industries',
      'Pharmaceutical Industries',
      'Warehousing and Distribution Centres',
      'Construction and Infrastructure Projects',
      'Industrial Estates and MSME Units',
      'Commercial and Institutional Establishments',
      'Railways and Public Infrastructure',
    ],
    whyUs: [
      'Integrated EHS and industrial safety consultancy',
      'Practical and industry-oriented approach',
      'Site-specific assessments and recommendations',
      'Focus on applicable legal and technical requirements',
      'Systematic reporting and documentation',
      'Specialised industrial safety training programmes',
      'Support for industrial establishments, MSMEs and infrastructure projects',
      'Service coverage across Kutch and Gujarat',
    ],
    faq: [
      {
        q: 'What is EHS consultancy?',
        a: 'EHS (Environment, Health and Safety) consultancy helps organisations identify workplace hazards, assess operational risks, maintain compliance documentation and develop employee safety awareness. BuildSafe provides practical, site-specific EHS support for factories, warehouses, ports, terminals and construction sites.',
      },
      {
        q: 'What is a safety compliance gap assessment?',
        a: 'A compliance gap assessment reviews your existing workplace safety arrangements against applicable legal requirements, regulatory provisions and relevant standards. It identifies areas where documentation, practices or controls are missing or inadequate, and provides a prioritised action plan.',
      },
      {
        q: 'What is HIRA and why is it important?',
        a: 'HIRA (Hazard Identification and Risk Assessment) is a systematic process to identify workplace hazards, evaluate the associated risks and establish appropriate preventive and control measures. It is a fundamental requirement for effective workplace safety management and is referenced in ISO 45001 and various statutory frameworks.',
      },
      {
        q: 'What industrial safety training programmes does BuildSafe offer?',
        a: 'We offer training across general workplace safety, high-risk work activities (working at height, confined space, LOTO, PTW, hot work), equipment and operational safety (cranes, forklifts, lifting operations, pressure vessels) and chemical and environmental safety. Programmes are developed according to the nature of the work and workplace hazards.',
      },
      {
        q: 'Do your training programmes provide statutory qualifications?',
        a: 'Our training programmes provide safety awareness and practical knowledge. They do not confer statutory qualifications, government recognition or competent-person authorisation. Where the law requires statutory certification or authorisation, the relevant activity must be carried out by the appropriately authorised person or institution.',
      },
      {
        q: 'Can BuildSafe help with ISO 45001 implementation?',
        a: 'Yes. We support organisations in developing and implementing ISO 45001 (Occupational Health and Safety Management System), including HSE policies, manuals, SOPs, internal audit support, CAPA documentation and certification audit preparation. ISO certification is issued independently by an accredited certification body.',
      },
      {
        q: 'Which industries do you serve for EHS consultancy?',
        a: 'We serve chemical and petrochemical industries, petroleum storage terminals, ports and logistics facilities, manufacturing and engineering industries, pharmaceutical industries, warehousing and distribution centres, construction and infrastructure projects, industrial estates, MSME units and commercial establishments.',
      },
      {
        q: 'Do your consultancy reports replace statutory approvals?',
        a: 'No. Our consultancy reports and training records support organisational safety management but do not replace statutory approvals, inspections or certifications. Where the law requires statutory recognition, authorisation or certification, the relevant activity must be carried out by the appropriately authorised person or institution.',
      },
    ],
  },
  {
    slug: 'iso-consulting',
    seo: {
      title: 'ISO Consultant in Kutch, Gujarat – ISO Certification Support',
      description:
        'ISO gap assessment, documentation, implementation and certification-readiness support from an ISO 9001:2015 certified consultancy based in Anjar, Kutch.',
    },
    art: 'iso',
    icon: FaCertificate,
    title: 'ISO Consulting',
    tagline: 'Systems that earn certification — and keep it.',
    summary:
      'Guidance to build, document and maintain management systems that meet ISO requirements, from an ISO 9001:2015 certified team.',
    intro:
      'As an ISO 9001:2015 certified company ourselves, we understand what it takes to build a management system that works in practice. We help you prepare documentation, close gaps and get audit-ready with confidence.',
    items: [
      {
        title: 'Gap Assessment',
        points: [
          'Review of existing processes and records',
          'Identification of gaps against ISO requirements',
          'Prioritised action plan',
        ],
      },
      {
        title: 'Documentation & Implementation Support',
        points: [
          'Policies, procedures and formats',
          'Process mapping and responsibilities',
          'Guidance through implementation',
        ],
      },
      {
        title: 'Certification Readiness',
        points: [
          'Internal audit support',
          'Corrective action follow-up',
          'Preparation for certification audit',
        ],
      },
    ],
  },
  {
    slug: 'third-party-inspection',
    seo: {
      title: 'Third Party Inspection – Lifting Equipment & Fire Systems | Kutch',
      description:
        'Independent third-party inspection of cranes, hooks, lifting tackles, tools, fire pumps, sprinklers, hydrants and fire alarm systems in Kutch, Gujarat.',
    },
    art: 'inspection',
    icon: FaSearchPlus,
    title: 'Third Party Inspection',
    tagline: 'Independent verification you can rely on.',
    summary:
      'Unbiased inspection of lifting equipment, tools and fire protection systems — with clear, documented findings.',
    intro:
      'An independent inspection gives you an honest picture of the condition of your equipment. Our engineers verify structural integrity, load capacity and system performance, and document every finding clearly.',
    items: [
      {
        title: 'Third-Party Inspection of Tools & Lifting Equipment',
        points: [
          'Structural and load capacity analysis',
          'Cranes, hooks and lifting tackles',
          'Warehouse tools and equipment',
        ],
      },
      {
        title: 'Fire Protection System Inspection',
        points: [
          'Fire pump performance checks',
          'Sprinkler and hydrant flow diagnostics',
          'Periodic pressure testing',
        ],
      },
      {
        title: 'Fire Alarm & Detection Verification',
        points: [
          'Detector and alarm testing',
          'Control panel inspection',
          'Performance validation report',
        ],
      },
    ],
  },
  {
    slug: 'audits',
    seo: {
      title: 'Safety Audit, Fire Audit & Environment Audit in Kutch, Gujarat',
      description:
        'Statutory and customised safety audits, fire safety compliance audits and environment audits with clear, prioritised reports. Based in Anjar, serving Kutch.',
    },
    art: 'audit',
    icon: FaClipboardCheck,
    title: 'Audit Services',
    tagline: 'Find the gaps before an incident — or an inspector — does.',
    summary:
      'Statutory and customised safety audits, fire compliance audits and environmental audits with practical, prioritised recommendations.',
    intro:
      'Our audits combine on-ground evaluation with a clear understanding of statutory requirements. You receive a detailed report that explains each finding and recommends practical corrective actions.',
    items: [
      {
        title: 'Safety Audits (Statutory & Customized)',
        points: [
          'Factory floor hazard assessments',
          'Commercial premises hazard assessments',
          'Factory Rules compliance review',
        ],
      },
      {
        title: 'Fire Safety Compliance Audit',
        points: [
          'Site inspection and risk assessment',
          'Compliance with Fire NOC and NBC guidelines',
          'Detailed audit report with recommendations',
        ],
      },
      {
        title: 'Environment Audits & Compliance Support',
        points: [
          'Environmental impact tracking',
          'Waste regulations management',
          'Emission compliance',
        ],
      },
    ],
  },
  {
    slug: 'civil-engineering',
    seo: {
      title: 'Civil Engineering Consultancy, Pre-DCR & Testing | Anjar, Kutch',
      description:
        'Engineering consultancy, space planning, Pre-DCR and regulatory support, material testing, estimation and quality control for projects across Kutch, Gujarat.',
    },
    art: 'civil',
    icon: FaDraftingCompass,
    title: 'Civil Engineering Services',
    tagline: 'Better planning. Stronger structures. Safer tomorrow.',
    summary:
      'Engineering consultancy, space planning, Pre-DCR regulatory support, material testing and cost estimation.',
    intro:
      'From the first layout to the final estimate, our civil engineering team helps you plan efficiently, meet Development Control Regulations and build with verified materials and realistic budgets.',
    items: [
      {
        title: 'Engineering Consultancy & Space Planning',
        points: [
          'Architectural layout blueprints',
          'Spatial interior planning',
          'Structural stability consulting',
        ],
      },
      {
        title: 'Pre-DCR & Regulatory Support',
        points: [
          'Technical drawing filtration',
          'Development Control Regulations alignment',
          'Plan-approval readiness',
        ],
      },
      {
        title: 'Testing, Estimation & Quality Control',
        points: [
          'On-site civil material testing',
          'Structural drawing upgradation',
          'Cost estimation and budgeting',
        ],
      },
    ],
  },
]

export const getService = (slug) => services.find((s) => s.slug === slug)
