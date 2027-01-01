import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

interface Speaker {
  name: string;
  affiliation: string;
  title: string;
  researchAreas: string[];
  image?: string;
  bio: string;
}

const invitedSpeakers: Speaker[] = [
  {
    name: "Debabrata Maiti",
    affiliation: "IIT Bombay, India",
    //title: "Professor",
    researchAreas: ["C-H Activation", "Catalysis", "Synthetic Methodology"],
    bio: "Leading researcher in C-H activation and synthetic methodology.",
    image: "/2027/Debabrata_Maiti.webp",
  },
  {
    name: "M. Carmen Galan",
    affiliation: "University of Bristol, UK",
    //title: "Professor",
    researchAreas: [
      "Carbohydrate Chemistry",
      "Chemical Biology",
      "Glycobiology",
    ],
    bio: "Expert in carbohydrate chemistry and chemical biology applications.",
    image: "/2027/Carmen.webp",
  },
  {
    name: "Buddhadeb Chattopadhyay",
    affiliation: "IISER Pune, India",
    //title: "Professor",
    researchAreas: [
      "Organic Synthesis",
      "C-H Activation",
      "Medicinal Chemistry",
    ],
    bio: "Expert in C-H activation and synthetic methodology development.",
    image: "/2027/Buddhadeb_Chattopadhyay.webp",
  },
  {
    name: "Hiromune Ando",
    affiliation: "  Gifu University , Japan",
    //title: "Professor ",
    researchAreas: ["α-Selective Sialylation/Galactosylation", " DTBS Effect", "Glucosyl Ceramide Cassette Approach"],
    bio: "Expert in chemically synthesizing of glycans and it's applications",
    image: "/2027/Hiromune_Ando.webp",
  },
  {
    name: "Akkattu Biju",
    affiliation: "IISc Bangalore, India",
    //title: "Professor",
    researchAreas: [
      "Organic Synthesis",
      "N-Heterocyclic Carbenes",
      "Catalysis",
    ],
    bio: "Specialist in N-heterocyclic carbene catalysis and organic synthesis.",
    image: "/2027/Akkattu_Biju.webp",
  },
  {
    name: "Suvarn Kulkarni",
    affiliation: "IIT Bombay, India",
    //title: "Professor",
    researchAreas: ["Bacterial Glycoconjugates", "Glycolipids & Oligosaccharides", "C-glycoside"],
    bio: "Expert in synthesis of biologically important carbohydrates",
    image: "/2027/Suvern_Kulkarni.webp",
  },
  {
    name: "Alexei V. Demchenko",
    affiliation: "Saint Louis University, USA",
    //title: "Professor",
    researchAreas: [
      "Carbohydrate Chemistry",
      "Glycosylation",
      "Synthetic Chemistry",
    ],
    bio: "Leading researcher in carbohydrate synthesis and glycosylation reactions.",
    image: "/2027/Alexei_V_Demchenko.webp",
  },
  {
    name: "Garima Jindal",
    affiliation: "IISc Bangalore, India",
    //title: "Associate Professor",
    researchAreas: ["Computational Chemistry" ,"LLMs and Generative AI for Chemistry", "Transition Metal Catalysis", "Photocatalysis"],
    bio: "Expert in mechanistic investigation of small molecule catalysis and enzyme catalysis",
    image: "/2027/Garima_Jindal.webp",
  },
  {
    name: "Takato Mitsudome",
    affiliation: "Osaka University, Japan",
    //title: "Professor",
    researchAreas: [
      "Heterogeneous Catalysis",
      "Nanoparticles",
      "Green Chemistry",
    ],
    bio: "Specialist in heterogeneous catalysis and nanomaterial chemistry.",
    image: "/2027/Takato_Mitsudome.webp",
  },
  {
    name: "Lisa Roy",
    affiliation: "IIT Kharagpur, India",
    //title: "Professor",
    researchAreas: ["Computational Chemistry", "Metalloenzymes", "Catalysts"],
    bio: "Expert in computational chemistry, metalloenzymes, and catalysts.",
    image: "/2027/Lisa_Roy.webp",
  },
  {
    name: "Sebastian Wohlrab",
    affiliation: "LIKAT , Germany",
    //title: "Sr. Scientist and Assistant Professor ",
    researchAreas: ["Materials and membranes for selective adsorption", "Membrane reactors for CO2-hydrogenations", "modelling of material properties"],
    bio: "Expert in Inorganic Functional Materials",
    image: "/2027/Sebastian_Wohlrab.webp",
  },
  {
    name: "Anindita Das",
    affiliation: "IACS , India",
    //title: "Sr. Scientist and Assistant Professor ",
    researchAreas: ["Programming polymer folding ", "Crystallization driven polymer assembly", "Stimuli responsive biodegradable polymers"],
    bio: "Expert in nterface of polymer, supramolecular and organic chemistry.",
    image: "/2027/Anindita_Das.webp",
  },
  {
    name: "Samik Nanda",
    affiliation: "IIT Kharagpur, India",
    //title: "Professor",
    researchAreas: ["Isocoumarin" ,"Natural Products", "DHICs", "alkylidenebutenolide"],
    bio: "Expert in Total Synthesis of Complex Natural Products",
    image: "/2027/Samik_Nanda.webp",
  },
  {
    name: "Nilanjana Majumdar",
    affiliation: "CSIR-National Chemical Laboratory (NCL), India",
    //title: "Principal Scientist ",
    researchAreas: ["Asymmetric Catalysts" ,"Transition Metal Catalysis", "Total Synthesis"],
    bio: "Expert in methodology development especially asymmetric strategies and drug discovery.",
    image: "/2027/Nilanjana_Majumdar.webp",
  },
  {
    name: "Kuntal Manna",
    affiliation: "IIT Delhi, India",
    //title: "Professor",
    researchAreas: ["Materials Chemistry", "Porous Materials", "Catalysis"],
    bio: "Expert in porous materials and heterogeneous catalysis.",
    image: "/2027/Kuntal_Manna.webp",
  },
  {
    name: "Santanu Mukherjee",
    affiliation: "IISc Bangalore, India",
    //title: "Professor",
    researchAreas: [
      "Organocatalysis",
      "Asymmetric Synthesis",
      "Methodology Development",
    ],
    bio: "Leading researcher in organocatalysis and asymmetric synthesis.",
    image: "/2027/Santanu_Mukherjee.webp",
  },
  {
    name: "Srinivas Hotha",
    affiliation: "IISER Pune, India",
    //title: "Sr. Scientist and Assistant Professor ",
    researchAreas: ["Oligosaccharides", "Development of Probes for Materials and Biology"],
    bio: "Expert in Gold-catalyzed Glycosidation",
    image: "/2027/Srinivas_Hota.webp",
  },
  {
    name: "Iti Gupta ",
    affiliation: "IIT Gandhinagar, India",
    //title: "Professor ",
    researchAreas: ["Metal Dipyrrinato Complexes", "Photo-Dynamic Therapy of Cancer", "TPhoto-Redox Catalysts", "Bio-imaging BODIPYs"],
    bio: "Expert in Photocatalysis/Photo-redox and Photodynamic Therapy/Bio imgaing",
    image: "/2027/Iti_Gupta.webp",
  },
  {
    name: "Akhila Sahoo ",
    affiliation: "Unversity of Hyderabad , India",
    //title: "Professor ",
    researchAreas: ["Activation and Functionalization of Inert C-H Bonds", "Cross-Coupling Reactions"],
    bio: "Expert in Transition-Metal Catalyzed Organic Transformations",
    image: "/2027/Akhila_Sahoo.webp",
  },
  {
    name: "Jola Pospech",
    affiliation: " Saarland University , Germany",
    //title: "Professor ",
    researchAreas: ["Stereoselective Difunctionalization", "Organocatalytic", "Direct functionalization reactions by C−H binding"],
    bio: "Expert in catalytic functionalization of organic compounds",
    image: "/2027/Jola_Pospech.webp",
  },
  {
    name: "Manmohan Kapur",
    affiliation: " IISER Bhopal , India",
    //title: "Professor ",
    researchAreas: ["Transition metal catalysis in C-H and C-C bond functionalizations", " anti-mycobacterial agents"],
    bio: "Expert in development of new synthetic avenues towards the total synthesis of biologically-relevant organic molecules",
    image: "/2027/Manmohan_Kapur.webp",
  },
  {
    name: "Shilpi Khuswa",
    affiliation: "  CSIR-CSMCRI , India",
    //title: "Sr. Scientist and Assistant Professor ",
    researchAreas: ["Material Design", " Supramolecular Self-Assmblies", "Polymeric Self-assemblies"],
    bio: "Expert in design and develop function specific self-assembled materials",
    image: "/2027/Shilpi_Khuswa.webp",
  },
  {
    name: "Dibyendu Das",
    affiliation: " IISER Kolkata , India",
    //title: "Sr. Scientist and Assistant Professor ",
    researchAreas: ["Catalytic Amyloids", " Dynamic Self-Assembly", "Minimal Metabolic Networks"],
    bio: "Expert in systems chemistry and bio-inspired catalysis, specifically focusing on self-assembling cross-β amyloid architectures as primitive enzyme models to drive diverse biochemical transformations.",
    image: "/2027/Dibyendu_Das.webp",
  },
  {
    name: "Amreen Kaur Bains",
    affiliation: "IIT Jodhpur , India",
    //title: "Sr. Scientist and Assistant Professor ",
    researchAreas: ["Red/NIR-Light-Driven Photoredox Catalysis", " Mechanochemical Synthesis", "Sustainable Chemical Transformations"],
    bio: "Expert in engineering catalysts for sustainable synthesis",
    image: "/2027/Amreen_Kaur_Bains.webp",
  },
  {
    name: "Deepti Kalsi",
    affiliation: "IIT Bombay , India",
    //title: "Sr. Scientist and Assistant Professor ",
    researchAreas: ["Surface Organometallic Chemistry", " Photocatalysis", "Tandem Catalysis"],
    bio: "Expert in finding novel catalytic systems for the synthesis of fine chemicals in a realm of green and sustainable approaches",
    image: "/2027/Deepti_Kalsi.webp",
  },
   {
    name: "Madhurima Jana",
    affiliation: "NIT Rourkela , India",
    //title: "Sr. Scientist and Assistant Professor ",
    researchAreas: ["Molecular Dynamics", "Quantum Mechanical Tools", " Enhanced Sampling Techniques,"],
    bio: "Expert in modeling biomolecules/materials in the solution phase",
    image: "/2027/Madhurima_Jana.webp",
  },
  {
    name: "Alba Silipo",
    affiliation: "University of Napoli Federico II, Italy",
    //title: "Sr. Scientist and Assistant Professor ",
    researchAreas: ["Bacterial Glycoconjugates", "Host–Microbe Interactions", "NMR & Computational Structural Biology,"],
    bio: "Expert in microbial glycosciences and structural glycobiology",
    image: "/2027/Alba_Silipo.webp",
  },
  {
    name: "Pintu Kumar Mandal",
    affiliation: "CSIR-CDRI Lucknow, India",
    //title: "Principal Scientist",
    researchAreas: [
      "Medicinal Chemistry",
      "Drug Discovery",
      "Chemical Biology",
    ],
    bio: "Specialist in medicinal chemistry and drug discovery research.",
    image: "/2027/Pintu_Kumar_Mandal.webp",
  },
  {
    name: "Tanmay Chatterjee",
    affiliation: "BITS Hyderabad, India",
    //title: "Principal Scientist",
    researchAreas: [
      "Medicinal Chemistry",
      "Green Organic Synthesis",
    ],
    bio: "Specialist in Photo-Electro-Green Synthesis ",
    image: "/2027/Tanmay_Chatterjee.webp",
  },
  {
    name: "Samir Chikkali",
    affiliation: "NCL Pune, India",
    //title: "Principal Scientist",
    researchAreas: [
      "Polyolefin Catalysis",
      "Chemical Recycling & Upcycling",
      "Bio-Based & Degradable Polymers",
    ],
    bio: "Specialist in polymer chemistry, organometallic catalysis, and sustainable plastics ",
    image: "/2027/Samir_Chikkali.webp",
  },
  {
    name: "Amrita Das",
    affiliation: "CSIR-CLRI, India",
    //title: "Principal Scientist",
    researchAreas: [
      "Functionalization of Heteroarenes",
      "Functionalization of benzylamine derivatives ",
      "C-H functionalization",
    ],
    bio: "Specialist in Heterogeneous and Homogeneous catalysis in flow chemistry",
    image: "/2027/Amrita_Das.webp",
  },
 
  {
    name: "Anis Tlili",
    affiliation: " Directeur de recherche CNRS, France",
    //title: "Principal Scientist",
    researchAreas: [
      "Greenhouse Gas Valorization",
      "PFAS Alternatives (Project Give-me-five)",
    ],
    bio: "Specialist in  catalysis and fluorine chemistry",
    image: "/2027/Anis_Tlili.webp",
  },
  {
    name: "Namrata Rastogi",
    affiliation: "CSIR-CDRI , India",
    //title: "Principal Scientist",
    researchAreas: [
      "VISIBLE LIGHT PHOTOREDOX CATALYSIS",
      "DIAZO GROUP CHEMSITRY",
      "Medicinal Chemistry",
    ],
    bio: "Specialist in  synthetic organic chemistry, visible-light photoredox catalysis, diazo group chemistry, and medicinal chemistry",
    image: "/2027/Namrata_Rastogi.webp",
  },
  {
    name: "Supriya Rej",
    affiliation: "NIT Rourkela , India",
    //title: "Principal Scientist",
    researchAreas: [
      "Organic Synthetic chemistry",
      "Organometallics and catalysis",
      "Transition metal catalysis",
    ],
    bio: "Specialist in Organic Synthetic chemistry, Catalysis, and Organometallics.",
    image: "/2027/Supriya_Rej.webp",
  },
  {
    name: "Sundaram Singh",
    affiliation: "IIT BHU , India",
    //title: "Principal Scientist",
    researchAreas: [
      "Synthetic Organic Chemistry ",
      "Microwave Assisted Organic Synthesis",
      "Multi-Component Synthesis",
    ],
    bio: "Specialist in Synthetic Organic Chemistry and Green Chemistry",
    image: "/2027/Sundaram_Singh.webp",
  },
  {
    name: "Nagaraju Barsu",
    affiliation: "NCL Pune , India",
    //title: "Principal Scientist",
    researchAreas: [
      "Polymer Upcycling & Plastic Valorization ",
      "Organometallic & Sustainable Catalysis",
      "C–H Bond Functionalization",
    ],
    bio: "Specialist in sustainable catalysis and chemical plastic upcycling",
    image: "/2027/Nagaraju_Barsu.webp",
  },
  {
    name: "Indrajit Maity",
    affiliation: "Jain University, Bangalore , India",
    //title: "Principal Scientist",
    researchAreas: [
      "Peptide and protein chemistry ",
      "Synthetic self-replicating systems",
      "Molecular and supramolecular machines",
    ],
    bio: "Specialist in systems biology",
    image: "/2027/Indrajit_Maity.webp",
  },
  {
    name: "Sayanti Chatterjee",
    affiliation: "IIT Roorkee , India",
    //title: "Principal Scientist",
    researchAreas: [
      "Coordination & Bioinorganic Chemistry ",
      "Organometallics, Catalysis",
      "Reaction Mechanism and Spectroscopy",
    ],
    bio: "Specialist in coordination and bioinorganic chemistry, organometallics, sustainable homogeneous catalysis, reaction mechanisms, and advanced spectroscopy",
    image: "/2027/Sayanti_Chatterjee.webp",
  },
  {
    name: "Prasenjit Mal",
    affiliation: "NISER Bhubaneswar , India",
    //title: "Principal Scientist",
    researchAreas: [
      "C-S bond formation using weak interaction control",
      "Sustainable strategies for various C-H functionalization",
      "C-N bond formation using weak interaction control",
    ],
    bio: "Specialist in supramolecular catalysis in organic chemistry. Recently and developing new materials as visible light photoradox catalysts.",
    image: "/2027/Prasenjit_Mal.webp",
  },
  {
    name: "Dibyendu Mondal",
    affiliation: " Poznan, Poland",
    //title: "Principal Scientist",
    researchAreas: [
      "Green Nanocomposites",
      " Biocatalysis",
      "Water purification and in plant science",
    ],
    bio: "Specialist in value addition of bio-resources under the biorefinery concept and packaging of biomolecules using green solvents",
    image: "/2027/Dibyendu_Mondal.webp",
  },
  // {
  //   name: "Pawel Dydio",
  //   affiliation: "University of Cambridge, UK",
  //   title: "Professor",
  //   researchAreas: [
  //     "Catalysis",
  //     "Asymmetric Synthesis",
  //     "Organometallic Chemistry",
  //   ],
  //   bio: "Expert in asymmetric catalysis and organometallic chemistry.",
  // },
  // {
  //   name: "Matthias Beller",
  //   affiliation: "LIKAT, Rostock, Germany",
  //   title: "Professor",
  //   researchAreas: ["Catalysis", "Energy", "Sustainable Synthesis"],
  //   bio: "Leading researcher in homogeneous and heterogeneous catalysis for the sustainable synthesis and energy technologies.",
  // },
  
  // {
  //   name: "Michaela Wimmerova",
  //   affiliation: "Masaryk University, Czech Republic",
  //   title: "Professor",
  //   researchAreas: ["Structural Biology", "Protein Chemistry", "Glycobiology"],
  //   bio: "Expert in structural biology and protein-carbohydrate interactions.",
  // },
  
  // {
  //   name: "Charles Loh",
  //   affiliation: "University College Dublin, Ireland",
  //   title: "Professor",
  //   researchAreas: [
  //     "Non-covalent Catalysis",
  //     "Carbohydrate Chemistry",
  //     "Supramolecular Chemistry",
  //   ],
  //   bio: "Leading expert in asymmetric catalysis and mechanistic elucidation.",
  // },
  // {
  //   name: "Jyotirmayee Dash",
  //   affiliation: "IACS, Kolkata, India",
  //   title: "Professor",
  //   researchAreas: [
  //     "Supramolecular Chemistry",
  //     "Chemical Biology",
  //     "Nucleic Acids",
  //   ],
  //   bio: "Expert in supramolecular chemistry and nucleic acid interactions.",
  // },
  // {
  //   name: "Dhevalapally B. Ramachary",
  //   affiliation: "University of Hyderabad, India",
  //   title: "Professor",
  //   researchAreas: [
  //     "Organocatalysis",
  //     "Asymmetric Synthesis",
  //     "Green Chemistry",
  //   ],
  //   bio: "Leading researcher in organocatalysis and green synthetic methods.",
  // },
  // {
  //   name: "Venkata Narayana Kalevaru",
  //   affiliation: "LIKAT Rostock, Germany",
  //   title: "Professor",
  //   researchAreas: [
  //     "Heterogeneous Catalysis",
  //     "Oxidation Chemistry",
  //     "Industrial Chemistry",
  //   ],
  //   bio: "Expert in heterogeneous catalysis and industrial chemical processes.",
  // },
  // {
  //   name: "Raghavan B. Sunoj",
  //   affiliation: "IIT Bombay, India",
  //   title: "Professor",
  //   researchAreas: [
  //     "Computational Chemistry",
  //     "Catalysis",
  //     "Reaction Mechanisms",
  //   ],
  //   bio: "Leading researcher in computational chemistry and catalytic mechanisms.",
  // },
  // {
  //   name: "Ganesh Venkataraman",
  //   affiliation: "IIT Kharagpur, India",
  //   title: "Professor",
  //   researchAreas: [
  //     "Organic Synthesis",
  //     "Methodology Development",
  //     "Natural Products",
  //   ],
  //   bio: "Expert in synthetic methodology and natural product chemistry.",
  // },
  // {
  //   name: "Gopal Chandru Senadi",
  //   affiliation: "SRM Institute, India",
  //   title: "Professor",
  //   researchAreas: ["Organic Synthesis", "Catalysis", "Green Chemistry"],
  //   bio: "Expert in organic synthesis and sustainable chemical processes.",
  // },
  // {
  //   name: "Alakesh Bisai",
  //   affiliation: "IISER, Kolkata, India",
  //   title: "Professor",
  //   researchAreas: [
  //     "Natural Products",
  //     "Total Synthesis",
  //     "Medicinal Chemistry",
  //   ],
  //   bio: "Leading researcher in natural product total synthesis.",
  // },
  // {
  //   name: "Dattatraya Dethe",
  //   affiliation: "IIT, Kanpur, India",
  //   title: "Professor",
  //   researchAreas: [
  //     "Natural Products",
  //     "Organic Synthesis",
  //     "Methodology Development",
  //   ],
  //   bio: "Expert in natural product synthesis and synthetic methodology.",
  // },
  // {
  //   name: "Mahiuddin Baidya",
  //   affiliation: "IIT, Madras, India",
  //   title: "Professor",
  //   researchAreas: [
  //     "Organocatalysis",
  //     "Asymmetric Synthesis",
  //     "C-H Activation",
  //   ],
  //   bio: "Specialist in organocatalysis and asymmetric transformation reactions.",
  // },
  // {
  //   name: "Bhisma Kumar Patel",
  //   affiliation: "IIT Guwahati, India",
  //   title: "Professor",
  //   researchAreas: ["Organic Synthesis", "Green Chemistry", "Catalysis"],
  //   bio: "Expert in green chemistry and sustainable synthetic methods.",
  // },
  // {
  //   name: "M. Christina White",
  //   affiliation: "University of Illinois, USA",
  //   title: "Professor",
  //   researchAreas: ["C-H Activation", "Catalysis", "Synthetic Chemistry"],
  //   bio: "Leading researcher in selective C-H functionalization and catalysis.",
  // },
  // {
  //   name: "Pavel Mykhailiuk",
  //   affiliation: "Enamine Ltd., Ukraine",
  //   title: "Professor",
  //   researchAreas: [
  //     "Medicinal Chemistry",
  //     "Fluorine Chemistry",
  //     "Drug Discovery",
  //   ],
  //   bio: "Expert in fluorine chemistry and medicinal chemistry applications.",
  // },
  // {
  //   name: "Ch. Raji Reddy",
  //   affiliation: "CSIR-IICT, India",
  //   title: "Chief Scientist & Chair Department",
  //   researchAreas: [
  //     "Dearomatization Chemistry",
  //     "N-Cyanamide Chemistry",
  //     "Enyne-assisted annulation",
  //   ],
  //   bio: "Leading researcher in dearomatization chemistry, annulation reactions with Enyne assistance, and N-cyanamide chemistry.",
  //   image: "/s44.webp",
  // },
  
  // {
  //   name: "Dimpy Kalia",
  //   affiliation: "IISER Bhopal, India",
  //   title: "Professor",
  //   researchAreas: [
  //     "Chemical Biology",
  //     "Bioorganic Chemistry",
  //     "Drug Discovery",
  //   ],
  //   bio: "Leading researcher in chemical biology and bioorganic chemistry.",
  // },
  // {
  //   name: "Jagadeesh Rajenahally",
  //   affiliation: "LIKAT, Rostock, Germany",
  //   title: "Professor",
  //   researchAreas: ["Catalysis", "Nitrogen Chemistry", "Sustainable Chemistry"],
  //   bio: "Expert in nitrogen fixation and sustainable catalytic processes.",
  // },
  // {
  //   name: "Charles Gauthier",
  //   affiliation: "INRS-UQAC, Canada",
  //   title: "Professor",
  //   researchAreas: [
  //     "Carbohydrate Chemistry",
  //     "Glycobiology",
  //     "Chemical Biology",
  //   ],
  //   bio: "Specialist in carbohydrate chemistry and glycobiological applications.",
  // },
  // {
  //   name: "Shabana Khan",
  //   affiliation: "IISER Pune, India",
  //   title: "Professor",
  //   researchAreas: [
  //     "Main Group Chemistry",
  //     "Metal Free Catalysis",
  //     "Ligand Catalysts",
  //   ],
  //   bio: "Expert in main group chemistry, metal-free catalyst development, and ligands in catalytic reactions.",
  //   image: "/s43.webp",
  // },
  // {
  //   name: "Amitava Das",
  //   affiliation: "IISER Kolkata, India",
  //   title: "Professor",
  //   researchAreas: [
  //     "Supramolecular Chemistry",
  //     "Materials Chemistry",
  //     "Sensors",
  //   ],
  //   bio: "Expert in supramolecular chemistry and chemical sensors.",
  // },
  // {
  //   name: "Balaraman Ekambaram",
  //   affiliation: "IISER Tirupati, India",
  //   title: "Professor",
  //   researchAreas: [
  //     "Catalysis",
  //     "Organometallic Chemistry",
  //     "Sustainable Chemistry",
  //   ],
  //   bio: "Leading researcher in homogeneous catalysis and sustainable chemistry.",
  // },
  // {
  //   name: "Aslam Shaikh",
  //   affiliation: "IIT Ropar, India",
  //   title: "Professor",
  //   researchAreas: [
  //     "Organic Synthesis",
  //     "Medicinal Chemistry",
  //     "Chemical Biology",
  //   ],
  //   bio: "Expert in organic synthesis and medicinal chemistry applications.",
  // },
  // {
  //   name: "Srikrishna Bera",
  //   affiliation: "IIT Tirupati, India",
  //   title: "Professor",
  //   researchAreas: [
  //     "Synthetic Methodologies",
  //     "Molecular Editing",
  //     "Medicinal Chemistry",
  //   ],
  //   bio: "Expert in cross-coupling reactions, radical-mediated methodologies, and molecular editing strategies for complex molecule synthesis.",
  // },
  // {
  //   name: "Pankaj Chauhan",
  //   affiliation: "IIT Jammu, India",
  //   title: "Professor",
  //   researchAreas: [
  //     "Organocatalysis",
  //     "Electrocatalysis",
  //     "Photocatalysis",
  //     "Cooperative catalysis",
  //   ],
  //   bio: "Expert in organocatalysis, electrocatalysis, photocatalysis, and cooperative catalysis.",
  // },
  // {
  //   name: "Basker Sundararaju",
  //   affiliation: "IIT Kanpur, India",
  //   title: "Professor",
  //   researchAreas: [
  //     "Organic Synthesis",
  //     "Ligand Design",
  //     "Bond Functionalization",
  //   ],
  //   bio: "Expert in organic synthesis, ligand design and C-C or C-H bond functionalization.",
  // },
  // {
  //   name: "Basudev Sahoo",
  //   affiliation: "IISER Thiruvananthapuram, India",
  //   title: "Professor",
  //   researchAreas: ["Sustainable Synthesis", "Sustainable Catalysis"],
  //   bio: "Expert in sustainable organic synthesis and catalysis.",
  // },
  // {
  //   name: "Pazhamalai Anbarasan",
  //   affiliation: "IIT Madras, India",
  //   title: "Professor",
  //   researchAreas: [
  //     "Organometallic Catalysis",
  //     "Targeted Synthesis",
  //     "Synergistic Catalysis",
  //   ],
  //   bio: "Expert in organometallic and synergistic catalysis and targeted synthesis.",
  // },
  // {
  //   name: "Dongari Yadagiri",
  //   affiliation: "IIT Roorkee, India",
  //   title: "Professor",
  //   researchAreas: ["Organic Synthesis", "Biological Synthesis"],
  //   bio: "Expert in organic and biological synthesis.",
  // },
  
  // {
  //   name: "Rajarshi Samanta",
  //   affiliation: "IIT Kharagpur, India",
  //   title: "Professor",
  //   researchAreas: [
  //     "Transition Metal Catalysts",
  //     "Bioactive Synthesis",
  //     "Heterocyclic Chemistry",
  //   ],
  //   bio: "Expert in transition metal catalysis and bioactive molecule synthesis.",
  // },
  // {
  //   name: "Shikha Gandhi",
  //   affiliation: "IISER Berhampur, India",
  //   title: "Professor",
  //   researchAreas: ["Enantioselective Catalysis", "Asymmetric Catalysis"],
  //   bio: "Expert in enantioselective and asymmetric catalysis, and using them to provide practical solutions.",
  // },
  // {
  //   name: "Dr. Sandip Murarka",
  //   affiliation: "IIT Jodhpur, India",
  //   title: "Professor",
  //   researchAreas: [
  //     "Photoredox Catalysis",
  //     "Asymmetric Catalysis",
  //     "Medicinal Chemistry",
  //   ],
  //   bio: "Expert in photoredox catalysis, asymmetric catalysis, and medicinal chemistry.",
  // },
  // {
  //   name: "Dr. Rambabu Chegondi",
  //   affiliation: "CSIR-IICT, Hyderabad, India",
  //   title: "Chief Scientist",
  //   researchAreas: [
  //     "Enantio- and Diastereoselective Desymmetrization Methods",
  //     "Transition-Metal Catalyzed Decarboxylative Cross-Couplings",
  //     "Total Synthesis of Bio-Active Natural Products",
  //   ],
  //   bio: "Expert in enantio- and diastereoselective desymmetrization methods, transition-metal catalyzed decarboxylative cross-couplings, and total synthesis of bio-active natural products.",
  //   image: "/s45.webp",
  // },
  // {
  //   name: "Dr. Joyram Guin",
  //   affiliation: "IACS Kolkata, India",
  //   title: "Professor",
  //   researchAreas: [
  //     "Radical Processes",
  //     "transition metal catalysis",
  //     "Organocatalysis",
  //   ],
  //   bio: "Expert in radical processes, transition metal catalysis, and organocatalysis.",
  // },
  // {
  //   name: "Dr. Valentin Wittmann",
  //   affiliation: "University of Konstanz",
  //   title: "Professor",
  //   researchAreas: [
  //     "Carbohydrate-Protein Interactions",
  //     "Multivalent Interactions",
  //     "Glycopeptides",
  //   ],
  //   bio: "Expert in carbohydrate-protein interactions, multivalent interactions, and glycopeptides.",
  // },
];

// Track manually assigned images
const manualImages = new Set(
  invitedSpeakers
    .filter((speaker) => speaker.image)
    .map((speaker) => speaker.image)
);

// let i = 1;
// invitedSpeakers.forEach((speaker) => {
//   if (speaker.image == null) {
//     // Find next available default image
//     while (manualImages.has(`/s${i}.webp`)) {
//       i += 1;
//     }
//     // speaker.image = `/s${i}.webp`;
//     speaker.image = `/2027/s${i}.webp`;
//     i += 1;
//   }
// });

function SpeakerCard({
  speaker,
  isKeynote = false,
}: {
  speaker: Speaker;
  isKeynote?: boolean;
}) {
  return (
    <Card
      className={`bg-white shadow-lg hover:shadow-xl transition-all duration-300 ${
        isKeynote ? "border-2 border-brand-primary" : ""
      }`}
    >
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-shrink-0">
            <Image
              alt={`${speaker.name} profile`}
              className={`${
                isKeynote ? "w-32 h-32" : "w-24 h-24"
              } rounded-full object-cover border-4 border-light-accent mx-auto md:mx-0`}
              // src={speaker.image || "/s1.webp"}
              src={speaker.image || "/2027/s1.webp"}
              width={isKeynote ? 128 : 96}
              height={isKeynote ? 128 : 96}
              priority={false}
              loading="lazy"
            />
          </div>
          <div className="flex-grow text-center md:text-left">
            <div className="mb-2">
              {isKeynote && (
                <Badge className="bg-brand-primary text-white mb-2 font-roboto">
                  Keynote Speaker
                </Badge>
              )}
              <h3
                className={`${
                  isKeynote ? "text-xl" : "text-lg"
                } font-sansation font-bold text-dark-primary mb-1`}
              >
                {speaker.name}
              </h3>
              <p className="text-sm font-roboto font-semibold text-[#198cc4] mb-1">
                {speaker.title}
              </p>
              <p className="text-sm font-roboto text-gray-600 mb-3">
                {speaker.affiliation}
              </p>
            </div>
            <div className="mb-3">
              <div className="flex flex-wrap gap-1 justify-center md:justify-start">
                {speaker.researchAreas.map((area, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="text-xs font-roboto bg-light-bg text-dark-primary"
                  >
                    {area}
                  </Badge>
                ))}
              </div>
            </div>
            <p className="text-sm font-roboto text-gray-700 leading-relaxed">
              {speaker.bio}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function SpeakersPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-brand-primary to-[#198cc4] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-sansation font-bold mb-4">
            Invited Speakers
          </h1>
          <p className="text-xl font-roboto opacity-90 max-w-3xl mx-auto">
            Distinguished researchers and experts from around the world sharing
            their latest discoveries
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Invited Speakers */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-sansation font-bold text-dark-primary mb-4">
              Invited Speakers
            </h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-6"></div>
            <p className="text-lg font-roboto text-gray-700 max-w-3xl mx-auto">
              Our invited speakers represent diverse areas of chemical research
              and will share their expertise through engaging presentations and
              discussions.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {invitedSpeakers.map((speaker, index) => (
              <SpeakerCard key={index} speaker={speaker} />
            ))}
          </div>
        </section>
        {/* Announcement */}
      <section className="bg-light-bg py-8 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-sansation font-bold text-dark-primary mb-3">
            Faculty & Student Abstracts
          </h2>
          <p className="text-lg font-roboto text-gray-600">
            To Be Announced
          </p>
        </div>
      </section>
       
        {/* Faculty Abstracts */}
        {/*
        <section className="mt-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-sansation font-bold text-dark-primary mb-4">
              Faculty Abstracts
            </h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-6"></div>
          </div>
          <div className="bg-brand-primary text-white p-6 rounded-lg mb-12">
            <a
              href="/faculty_abstracts.pdf"
              download
              className="inline-block mt-4 mb-4 px-6 py-2 bg-light-accent text-dark-primary font-sansation font-bold rounded hover:bg-dark-primary hover:text-white transition"
            >
              Download Faculty Abstracts
            </a>
            <div className="bg-white rounded">
              <iframe
                src="/faculty_abstracts.pdf"
                className="w-full h-[600px] border-0"
                title="Faculty Abstracts"
              ></iframe>
            </div>
          </div>
        </section>
      */}
      
        {/* Student Abstracts */}
        {/*
        <section className="mt-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-sansation font-bold text-dark-primary mb-4">
              Student Abstracts
            </h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-6"></div>
          </div>
          <div className="bg-brand-primary text-white p-6 rounded-lg mb-12">
            <a
              href="/student_abstracts.pdf"
              download
              className="inline-block mt-4 mb-4 px-6 py-2 bg-light-accent text-dark-primary font-sansation font-bold rounded hover:bg-dark-primary hover:text-white transition"
            >
              Download Student Abstracts
            </a>
            <div className="bg-white rounded">
              <iframe
                src="/student_abstracts.pdf"
                className="w-full h-[600px] border-0"
                title="Student Abstracts"
              ></iframe>
            </div>
          </div>
        </section>
      */}
        {/* Call for Speakers */}
        <section className="mt-16 bg-light-bg p-8 rounded-lg">
          <div className="text-center">
            <h3 className="text-2xl font-sansation font-bold text-dark-primary mb-4">
              Interested in Speaking at ChemSpirit 2027 ?
            </h3>
            <p className="text-lg font-roboto text-gray-700 mb-6 max-w-2xl mx-auto">
              We welcome proposals from researchers who would like to share
              their work with the international chemistry community. Submit your
              abstract for consideration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:chemspirit2025@iith.ac.in"
                className="bg-brand-primary text-white px-6 py-3 rounded-lg font-roboto font-semibold hover:bg-opacity-90 transition-colors"
              >
                Submit Abstract
              </a>
              <a
                href="/registration"
                className="bg-light-accent text-white px-6 py-3 rounded-lg font-roboto font-semibold hover:bg-opacity-90 transition-colors"
              >
                Register Now
              </a>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
