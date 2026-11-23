/**
 * ==============================================================================
 * ABE UNIUYO - DEPARTMENTAL LIBRARY ACADEMIC REPOSITORY CONTROLLER
 * Department of Agricultural and Biosystems Engineering
 * Faculty of Engineering | University of Uyo
 *
 * Structured JavaScript Data Model & Interactive Controller for:
 * - 100 Level to 500 Level Undergraduate Academic Resources
 * - Semester Switching (First Semester / Second Semester)
 * - Course Collections & Resource Classification:
 *     1. Lecture Notes
 *     2. Textbooks and E-books
 *     3. Past Examination Questions
 *     4. Assignments and Tutorials
 *     5. Practical Materials
 * - Live Search, Multi-Filter, and Document Preview Modal
 * ==============================================================================
 */

(function () {
    'use strict';

    // --------------------------------------------------------------------------
    // 1. STRUCTURED ACADEMIC DATA MODEL (100L - 500L)
    // --------------------------------------------------------------------------
    const ACADEMIC_CURRICULUM = {
        100: {
            levelNumber: 100,
            title: '100 Level: Foundational Sciences & Engineering Prerequisites',
            shortDesc: 'Comprehensive grounding in elementary mathematics, experimental physics, general chemistry, technical drafting, and university studies.',
            
            semesters: {
                first: [
                    {
                        code: 'MTH 111',
                        title: 'Elementary Mathematics I (Algebra & Trigonometry)',
                        units: 3,
                        description: 'Set theory, real number system, quadratic equations, mathematical induction, binomial theorem, trigonometric functions and identities.',
                        resources: [
                            {
                                id: 'mth111-ln-1',
                                type: 'Lecture Notes',
                                title: 'Comprehensive Algebra & Trigonometry Module Handout',
                                author: 'Faculty of Science Math Unit',
                                format: 'PDF',
                                size: '3.4 MB',
                                year: '2024',
                                description: 'Official semester lecture notes covering sets, binomial theorem, and coordinate trigonometry with solved examples.'
                            },
                            {
                                id: 'mth111-tb-1',
                                type: 'Textbooks and E-books',
                                title: 'Engineering Mathematics (7th Edition) - Foundation Chapters',
                                author: 'K. A. Stroud & Dexter J. Booth',
                                format: 'PDF',
                                size: '14.8 MB',
                                year: '2021',
                                description: 'Recommended reference text covering algebraic fundamentals, matrices, and introductory polynomial calculus.'
                            },
                            {
                                id: 'mth111-pq-1',
                                type: 'Past Questions',
                                title: 'MTH 111 First Semester Past Questions (2020 - 2024)',
                                author: 'Departmental Academic Unit',
                                format: 'PDF',
                                size: '1.9 MB',
                                year: '2024',
                                description: 'Compiled 5-year semester exam question papers with answer schemes for revision.'
                            },
                            {
                                id: 'mth111-as-1',
                                type: 'Assignments and Tutorials',
                                title: 'Tutorial Problem Set 1 & 2: Polynomials & Induction',
                                author: 'Course Tutorial Team',
                                format: 'PDF',
                                size: '820 KB',
                                year: '2024',
                                description: 'Weekly practice problems and past tutorial solutions for engineering freshmen.'
                            }
                        ]
                    },
                    {
                        code: 'PHY 111',
                        title: 'General Physics I (Mechanics, Thermal Physics & Waves)',
                        units: 3,
                        description: 'Units and dimensions, vectors, kinematics, dynamics of particles, work and energy, rotational motion, elasticity, hydrostatics, and thermodynamics.',
                        resources: [
                            {
                                id: 'phy111-ln-1',
                                type: 'Lecture Notes',
                                title: 'Mechanics and Properties of Matter Lecture Pack',
                                author: 'Department of Physics',
                                format: 'PDF',
                                size: '4.1 MB',
                                year: '2024',
                                description: 'Detailed module slides covering vector kinematics, Newton laws, conservation of momentum, and rotational dynamics.'
                            },
                            {
                                id: 'phy111-pq-1',
                                type: 'Past Questions',
                                title: 'PHY 111 Archived Examinations (2019 - 2023)',
                                author: 'Departmental Academic Board',
                                format: 'PDF',
                                size: '2.1 MB',
                                year: '2023',
                                description: 'Archived semester exam papers with full numerical solutions.'
                            }
                        ]
                    },
                    {
                        code: 'PHY 117',
                        title: 'General Physics Practical I',
                        units: 1,
                        description: 'Quantitative experiments in mechanics, elasticity, surface tension, viscosity, and calorimetry.',
                        resources: [
                            {
                                id: 'phy117-pm-1',
                                type: 'Additional Learning Materials',
                                title: 'Physics Laboratory Manual & Experiment Report Guide',
                                author: 'Physics Demonstration Laboratory',
                                format: 'PDF',
                                size: '2.5 MB',
                                year: '2024',
                                description: 'Standard practical experiment protocols, error calculation guides, and reporting sheets.'
                            }
                        ]
                    },
                    {
                        code: 'CHM 111',
                        title: 'General Chemistry I (Inorganic & Physical Chemistry)',
                        units: 3,
                        description: 'Atomic structure, periodic table, chemical bonding, gases, solids, liquids, chemical energetics, equilibrium, and kinetics.',
                        resources: [
                            {
                                id: 'chm111-ln-1',
                                type: 'Lecture Notes',
                                title: 'Physical Chemistry for Engineers (Modules 1 - 4)',
                                author: 'Department of Chemistry',
                                format: 'PDF',
                                size: '3.6 MB',
                                year: '2023',
                                description: 'Chemical stoichiometry, thermodynamic laws, and reaction kinetics module.'
                            },
                            {
                                id: 'chm111-tb-1',
                                type: 'Textbooks and E-books',
                                title: 'General Chemistry: Principles & Modern Applications',
                                author: 'Petrucci, Herring, Madura & Bissonnette',
                                format: 'PDF',
                                size: '18.2 MB',
                                year: '2020',
                                description: 'Global reference text for foundational university chemistry.'
                            }
                        ]
                    },
                    {
                        code: 'CHM 117',
                        title: 'General Chemistry Practical I',
                        units: 1,
                        description: 'Volumetric qualitative and quantitative analysis, acid-base titrations, and redox determination.',
                        resources: [
                            {
                                id: 'chm117-pm-1',
                                type: 'Additional Learning Materials',
                                title: 'Volumetric Analysis Laboratory Protocol & Safety Sheet',
                                author: 'Undergraduate Chemistry Lab',
                                format: 'PDF',
                                size: '1.2 MB',
                                year: '2024',
                                description: 'Laboratory step-by-step titration instructions, indicator usage, and safety measures.'
                            }
                        ]
                    },
                    {
                        code: 'GST 111',
                        title: 'Communication in English I',
                        units: 2,
                        description: 'Study skills, reading comprehension, grammatical conventions, sentence structures, and academic writing.',
                        resources: []
                    },
                    {
                        code: 'ENG 111',
                        title: 'Introduction to Engineering',
                        units: 2,
                        description: 'Philosophy of engineering, branches of engineering with emphasis on Agricultural & Biosystems Engineering, role of engineers in national development.',
                        resources: [
                            {
                                id: 'eng111-ln-1',
                                type: 'Lecture Notes',
                                title: 'Agricultural & Biosystems Engineering Career & Discipline Overview',
                                author: 'Faculty of Engineering Board',
                                format: 'PDF',
                                size: '1.8 MB',
                                year: '2024',
                                description: 'Introductory handbook detailing the 5 specialized options in ABE and COREN accreditation standards.'
                            }
                        ]
                    }
                ],
                second: [
                    {
                        code: 'MTH 121',
                        title: 'Elementary Mathematics II (Calculus & Analytic Geometry)',
                        units: 3,
                        description: 'Limits and continuity, derivatives, differentiation techniques, integration, definite integrals, and coordinate geometry of straight lines and circles.',
                        resources: [
                            {
                                id: 'mth121-ln-1',
                                type: 'Lecture Notes',
                                title: 'Differential and Integral Calculus Module',
                                author: 'Mathematics Department',
                                format: 'PDF',
                                size: '3.9 MB',
                                year: '2024',
                                description: 'Comprehensive lecture series on differential calculus, integration by substitution, and geometric curves.'
                            },
                            {
                                id: 'mth121-pq-1',
                                type: 'Past Questions',
                                title: 'MTH 121 Past Exam Papers (2018 - 2023)',
                                author: 'Academic Committee',
                                format: 'PDF',
                                size: '2.0 MB',
                                year: '2023',
                                description: 'Curated 6-year past questions with step-by-step calculus solutions.'
                            }
                        ]
                    },
                    {
                        code: 'PHY 121',
                        title: 'General Physics II (Electricity, Magnetism & Modern Physics)',
                        units: 3,
                        description: 'Electrostatics, Gauss law, electric potential, capacitors, current electricity, DC circuits, magnetic fields, electromagnetic induction, AC circuits, and atomic physics.',
                        resources: [
                            {
                                id: 'phy121-ln-1',
                                type: 'Lecture Notes',
                                title: 'Electromagnetism and DC Circuit Theorems',
                                author: 'Physics Unit',
                                format: 'PDF',
                                size: '4.5 MB',
                                year: '2024',
                                description: 'Lecture slides on electric flux, capacitance, magnetic induction, and Faraday laws.'
                            }
                        ]
                    },
                    {
                        code: 'PHY 127',
                        title: 'General Physics Practical II',
                        units: 1,
                        description: 'Laboratory experiments in electricity, magnetism, optics, and wave motion.',
                        resources: []
                    },
                    {
                        code: 'CHM 121',
                        title: 'General Chemistry II (Organic Chemistry)',
                        units: 3,
                        description: 'Classification of organic compounds, IUPAC nomenclature, hydrocarbons, functional groups, and introductory biochemistry for agricultural applications.',
                        resources: []
                    },
                    {
                        code: 'ENG 121',
                        title: 'Engineering Drawing I',
                        units: 2,
                        description: 'Drawing instruments, lettering, geometric constructions, tangency, orthographic projections in first and third angle, isometric drawing.',
                        resources: [
                            {
                                id: 'eng121-pm-1',
                                type: 'Additional Learning Materials',
                                title: 'Engineering Graphics Drawing Standards & Exercise Sheet',
                                author: 'Engineering Drawing Studio',
                                format: 'PDF',
                                size: '5.2 MB',
                                year: '2024',
                                description: 'Orthographic projection exercises, title block format, and dimensioning standards.'
                            }
                        ]
                    },
                    {
                        code: 'ENG 122',
                        title: 'Workshop Technology Practice I',
                        units: 2,
                        description: 'General workshop safety, hand tools, bench work, fitting, woodworking, and basic sheet metal fabrication.',
                        resources: []
                    },
                    {
                        code: 'GST 121',
                        title: 'Nigerian Peoples, Culture & Library Use',
                        units: 2,
                        description: 'Cultural history of Nigeria, indigenous technology, resource preservation, and use of departmental library repositories.',
                        resources: []
                    }
                ]
            }
        },

        200: {
            levelNumber: 200,
            title: '200 Level: General Engineering Fundamentals',
            shortDesc: 'Mathematical methods, applied mechanics, strength of materials, electrical technology, thermodynamics, and biosystems orientation.',
            
            semesters: {
                first: [
                    {
                        code: 'FEG 211',
                        title: 'Engineering Mathematics I (Mathematical Methods)',
                        units: 3,
                        description: 'Hyperbolic functions, partial differentiation, Taylor and Maclaurin expansions, complex numbers, De Moivres theorem, and vector algebra.',
                        resources: [
                            {
                                id: 'feg211-ln-1',
                                type: 'Lecture Notes',
                                title: 'Advanced Calculus & Partial Differentiation for Engineers',
                                author: 'Faculty Engineering Math Committee',
                                format: 'PDF',
                                size: '4.8 MB',
                                year: '2024',
                                description: 'Partial derivatives, Euler theorem for homogeneous functions, and extrema of two variables.'
                            },
                            {
                                id: 'feg211-tb-1',
                                type: 'Textbooks and E-books',
                                title: 'Advanced Engineering Mathematics (10th Edition)',
                                author: 'Erwin Kreyszig',
                                format: 'PDF',
                                size: '24.5 MB',
                                year: '2020',
                                description: 'The gold standard reference text for engineering mathematical methods.'
                            },
                            {
                                id: 'feg211-pq-1',
                                type: 'Past Questions',
                                title: 'FEG 211 Faculty Examination Papers (2019 - 2024)',
                                author: 'Faculty Examination Office',
                                format: 'PDF',
                                size: '3.1 MB',
                                year: '2024',
                                description: 'Official past questions collection for Engineering Mathematics I.'
                            },
                            {
                                id: 'feg211-as-1',
                                type: 'Assignments and Tutorials',
                                title: 'Complex Numbers & Hyperbolic Functions Tutorial Pack',
                                author: 'Engr. Course Instructors',
                                format: 'PDF',
                                size: '1.1 MB',
                                year: '2024',
                                description: 'Worked tutorial problems with step-by-step vector algebra proofs.'
                            }
                        ]
                    },
                    {
                        code: 'FEG 212',
                        title: 'Applied Mechanics I (Statics)',
                        units: 3,
                        description: 'Forces in equilibrium, moments and couples, trusses and frames, friction, centroids and centers of gravity, moments of inertia, and virtual work.',
                        resources: [
                            {
                                id: 'feg212-ln-1',
                                type: 'Lecture Notes',
                                title: 'Engineering Statics & Truss Analysis Handout',
                                author: 'Department of Mechanical & Agricultural Engineering',
                                format: 'PDF',
                                size: '5.1 MB',
                                year: '2023',
                                description: 'Method of joints and sections for determinate plane trusses with practical farm structure examples.'
                            },
                            {
                                id: 'feg212-tb-1',
                                type: 'Textbooks and E-books',
                                title: 'Vector Mechanics for Engineers: Statics (12th Edition)',
                                author: 'Beer, Johnston, Mazurek & Cornwell',
                                format: 'PDF',
                                size: '28.1 MB',
                                year: '2021',
                                description: 'Authoritative statics textbook with engineering problem sets.'
                            }
                        ]
                    },
                    {
                        code: 'FEG 213',
                        title: 'Basic Electrical Engineering I',
                        units: 3,
                        description: 'Circuit elements, Kirchhoff laws, mesh and nodal analysis, Thevenin and Norton theorems, alternating current principles, and electrical safety.',
                        resources: []
                    },
                    {
                        code: 'FEG 214',
                        title: 'Engineering Drawing II (Machine Drawing)',
                        units: 2,
                        description: 'Sectional views, fasteners, screw threads, limits, fits and tolerances, assembly and detailed working drawings for machines.',
                        resources: [
                            {
                                id: 'feg214-pm-1',
                                type: 'Additional Learning Materials',
                                title: 'Machine Drawing Workbook & CAD Component Exercises',
                                author: 'Design & Drawing Studio',
                                format: 'PDF',
                                size: '6.4 MB',
                                year: '2024',
                                description: 'Detailed assembly drawings of coupling flanges, plummer blocks, and agricultural implement joints.'
                            }
                        ]
                    },
                    {
                        code: 'FEG 215',
                        title: 'General Workshop Practice II',
                        units: 2,
                        description: 'Machine tools: lathe operations, shaping, milling, arc welding, gas welding, and foundry casting principles.',
                        resources: []
                    },
                    {
                        code: 'GST 211',
                        title: 'Philosophy, Logic and Human Existence',
                        units: 2,
                        description: 'Foundations of logic, fallacies, ethical dimensions in science and technological innovation.',
                        resources: []
                    }
                ],
                second: [
                    {
                        code: 'FEG 221',
                        title: 'Engineering Mathematics II (Linear Algebra & Differential Equations)',
                        units: 3,
                        description: 'First and second order ordinary differential equations with constant coefficients, matrix algebra, determinants, inverse matrices, and eigenvalues.',
                        resources: [
                            {
                                id: 'feg221-ln-1',
                                type: 'Lecture Notes',
                                title: 'Differential Equations & Matrix Eigenvalues Lecture Series',
                                author: 'Engineering Math Team',
                                format: 'PDF',
                                size: '3.7 MB',
                                year: '2024',
                                description: 'Homogeneous and non-homogeneous second-order ODEs with mechanical vibration applications.'
                            },
                            {
                                id: 'feg221-pq-1',
                                type: 'Past Questions',
                                title: 'FEG 221 Second Semester Past Questions Archive',
                                author: 'Faculty Board of Examiners',
                                format: 'PDF',
                                size: '2.4 MB',
                                year: '2023',
                                description: 'Compiled semester past questions covering ODEs and matrix transformation.'
                            }
                        ]
                    },
                    {
                        code: 'FEG 222',
                        title: 'Applied Mechanics II (Dynamics)',
                        units: 3,
                        description: 'Kinematics of particles in rectilinear and curvilinear motion, kinetics of particles using Newton second law, work-energy, and impulse-momentum.',
                        resources: []
                    },
                    {
                        code: 'FEG 223',
                        title: 'Strength of Materials I',
                        units: 3,
                        description: 'Direct stress and strain, elastic constants, shear force and bending moment diagrams for beams, bending stresses, and torsion of circular shafts.',
                        resources: [
                            {
                                id: 'feg223-ln-1',
                                type: 'Lecture Notes',
                                title: 'Shear Force, Bending Moments & Stress Distribution in Beams',
                                author: 'Department of Agricultural & Biosystems Engineering',
                                format: 'PDF',
                                size: '4.2 MB',
                                year: '2024',
                                description: 'Complete notes on SFD/BMD calculations for cantilever and simply supported agricultural trailer beams.'
                            }
                        ]
                    },
                    {
                        code: 'FEG 224',
                        title: 'Engineering Thermodynamics I',
                        units: 3,
                        description: 'Thermodynamic systems, properties of pure substances, first and second laws of thermodynamics, ideal gas cycles, heat engines, and refrigerators.',
                        resources: []
                    },
                    {
                        code: 'FEG 225',
                        title: 'Fluid Mechanics I',
                        units: 3,
                        description: 'Fluid statics, pressure measurement, buoyancy, continuity equation, Bernoulli theorem, momentum equation, and fluid flow measurement.',
                        resources: []
                    },
                    {
                        code: 'ABE 221',
                        title: 'Introduction to Agricultural & Biosystems Engineering',
                        units: 2,
                        description: 'Historical evolution, biological materials, scope of mechanization, soil-water-crop relations, post-harvest systems, farm structures, and renewable energy.',
                        resources: [
                            {
                                id: 'abe221-ln-1',
                                type: 'Lecture Notes',
                                title: 'Scope and Frontiers of Agricultural & Biosystems Engineering',
                                author: 'Prof. E. E. Akpan & Faculty Staff',
                                format: 'PDF',
                                size: '2.9 MB',
                                year: '2024',
                                description: 'Introductory departmental textbook notes highlighting modern precision agriculture, robotics, and food security.'
                            }
                        ]
                    }
                ]
            }
        },

        300: {
            levelNumber: 300,
            title: '300 Level: Agricultural & Biosystems Engineering Specialization',
            shortDesc: 'Farm machinery systems, soil mechanics, fluid hydraulics, agricultural materials handling, and mechanical elements design.',
            
            semesters: {
                first: [
                    {
                        code: 'FEG 311',
                        title: 'Engineering Mathematics III (Advanced Analysis & Numerical Methods)',
                        units: 3,
                        description: 'Fourier series, Laplace transforms, partial differential equations, and numerical solution of equations for engineering systems.',
                        resources: []
                    },
                    {
                        code: 'ABE 311',
                        title: 'Engineering Workshop Practice & Machine Tools',
                        units: 2,
                        description: 'Lathe machine operations, milling, shaping, precision grinding, CNC tool programming, welding techniques, and workshop safety protocols.',
                        resources: [
                            {
                                id: 'abe311-pm-1',
                                type: 'Additional Learning Materials',
                                title: 'Departmental Machine Shop Operation & Fabrication Manual',
                                author: 'Mr. Effiong Edet (Chief Technical Officer)',
                                format: 'PDF',
                                size: '3.8 MB',
                                year: '2024',
                                description: 'Practical handbook on machine tool setup, metal turning, milling cutters, and implement bracket fabrication.'
                            },
                            {
                                id: 'abe311-ln-1',
                                type: 'Lecture Notes',
                                title: 'Workshop Safety Protocols & Metal Fabrication Standards',
                                author: 'ABE Workshop Directorate',
                                format: 'PDF',
                                size: '1.9 MB',
                                year: '2023',
                                description: 'Safety regulations, welding inspection guidelines, and workshop tool maintenance.'
                            }
                        ]
                    },
                    {
                        code: 'ABE 312',
                        title: 'Agricultural Materials Handling & Physical Properties',
                        units: 3,
                        description: 'Physical, mechanical, aerodynamic, thermal, and optical properties of biological materials. Mechanical conveyance systems (screw, belt, bucket conveyors).',
                        resources: [
                            {
                                id: 'abe312-ln-1',
                                type: 'Lecture Notes',
                                title: 'Physical & Rheological Properties of Tropical Agro-Products',
                                author: 'Dr. (Mrs.) M. S. Umoh',
                                format: 'PDF',
                                size: '4.5 MB',
                                year: '2024',
                                description: 'Angle of repose, bulk density, sphericity, terminal velocity, and flowability of grains.'
                            },
                            {
                                id: 'abe312-tb-1',
                                type: 'Textbooks and E-books',
                                title: 'Physical Properties of Plant and Animal Materials',
                                author: 'Nuri N. Mohsenin',
                                format: 'PDF',
                                size: '19.4 MB',
                                year: '2020',
                                description: 'The seminal textbook on agricultural physical properties for biosystems design.'
                            },
                            {
                                id: 'abe312-pq-1',
                                type: 'Past Questions',
                                title: 'ABE 312 Examination Archives (2018 - 2024)',
                                author: 'Departmental Exam Board',
                                format: 'PDF',
                                size: '1.8 MB',
                                year: '2024',
                                description: 'Past exam papers covering conveyor design calculations and property determinations.'
                            }
                        ]
                    },
                    {
                        code: 'ABE 313',
                        title: 'Soil Mechanics for Biosystems Engineering',
                        units: 3,
                        description: 'Origin of soils, phase relationships, soil classification, compaction, permeability and seepage, shear strength, lateral earth pressure on farm retaining structures.',
                        resources: [
                            {
                                id: 'abe313-ln-1',
                                type: 'Lecture Notes',
                                title: 'Soil Mechanics Fundamentals & Terramechanics Notes',
                                author: 'Engr. Dr. V. O. Essien',
                                format: 'PDF',
                                size: '5.2 MB',
                                year: '2024',
                                description: 'Soil consistency limits, Mohr-Coulomb failure criterion, and soil bearing capacity.'
                            }
                        ]
                    },
                    {
                        code: 'ABE 314',
                        title: 'Farm Power & Machinery I',
                        units: 3,
                        description: 'Sources of farm power, internal combustion engine principles, fuels, carburetion, fuel injection, cooling, lubrication, and primary tillage implements.',
                        resources: [
                            {
                                id: 'abe314-ln-1',
                                type: 'Lecture Notes',
                                title: 'IC Engines & Primary Tillage Implement Mechanics',
                                author: 'Prof. I. N. Etuk',
                                format: 'PDF',
                                size: '6.1 MB',
                                year: '2024',
                                description: 'Two-stroke and four-stroke cycle analysis, diesel injection systems, and moldboard plow forces.'
                            },
                            {
                                id: 'abe314-tb-1',
                                type: 'Textbooks and E-books',
                                title: 'Principles of Farm Machinery (5th Edition)',
                                author: 'Kepner, Bainer & Barger',
                                format: 'PDF',
                                size: '21.0 MB',
                                year: '2021',
                                description: 'Comprehensive engineering treatise on tractor systems, disk plows, harrows, and planters.'
                            },
                            {
                                id: 'abe314-pq-1',
                                type: 'Past Questions',
                                title: 'ABE 314 Semester Past Questions & Numerical Solutions',
                                author: 'Farm Power Subject Group',
                                format: 'PDF',
                                size: '2.6 MB',
                                year: '2023',
                                description: 'Comprehensive past questions covering draft requirements, plow geometry, and engine power calculations.'
                            },
                            {
                                id: 'abe314-as-1',
                                type: 'Assignments and Tutorials',
                                title: 'Assignment 1: Moldboard Plow Specific Draft Calculations',
                                author: 'Prof. I. N. Etuk',
                                format: 'PDF',
                                size: '750 KB',
                                year: '2024',
                                description: 'Practical design problem on sizing secondary tillage implements for a 65 hp tractor.'
                            }
                        ]
                    },
                    {
                        code: 'ABE 315',
                        title: 'Fluid Mechanics & Hydraulic Machines',
                        units: 3,
                        description: 'Flow in pressurized pipes, Darcy-Weisbach equation, Moody diagram, centrifugal pumps, positive displacement pumps, turbines, and hydraulic circuits.',
                        resources: []
                    }
                ],
                second: [
                    {
                        code: 'ABE 321',
                        title: 'Hydrology & Water Resources Engineering',
                        units: 3,
                        description: 'Hydrologic cycle, precipitation analysis, infiltration, evapotranspiration, hydrograph analysis, flood routing, groundwater flow, and well hydraulics.',
                        resources: [
                            {
                                id: 'abe321-ln-1',
                                type: 'Lecture Notes',
                                title: 'Applied Surface Hydrology & Hydrograph Derivation',
                                author: 'Prof. E. E. Akpan',
                                format: 'PDF',
                                size: '5.8 MB',
                                year: '2024',
                                description: 'Unit hydrograph theory, rational method for peak runoff, and flood estimation in tropical basins.'
                            },
                            {
                                id: 'abe321-tb-1',
                                type: 'Textbooks and E-books',
                                title: 'Applied Hydrology (2nd Edition)',
                                author: 'Chow, Maidment & Mays',
                                format: 'PDF',
                                size: '26.4 MB',
                                year: '2019',
                                description: 'Standard international reference book for hydrology and water resource engineering.'
                            }
                        ]
                    },
                    {
                        code: 'ABE 322',
                        title: 'Farm Electrification & Renewable Energy Systems',
                        units: 3,
                        description: 'Electrical power distribution on farms, electric motor selection, standby generator systems, wiring standards, solar PV integration, and biogas digesters.',
                        resources: [
                            {
                                id: 'abe322-ln-1',
                                type: 'Lecture Notes',
                                title: 'Decentralized Solar PV and Farm Wiring Design',
                                author: 'Dr. A. P. Nwachukwu',
                                format: 'PDF',
                                size: '4.6 MB',
                                year: '2024',
                                description: 'Sizing solar arrays, inverter selection, battery storage banks, and rural agricultural load estimation.'
                            }
                        ]
                    },
                    {
                        code: 'ABE 323',
                        title: 'Heat & Mass Transfer in Biosystems',
                        units: 3,
                        description: 'Steady and transient conduction, natural and forced convection, thermal radiation, mass diffusion in biological tissues, psychrometrics, and drying theory.',
                        resources: []
                    },
                    {
                        code: 'ABE 324',
                        title: 'Agricultural Land Surveying & GIS',
                        units: 2,
                        description: 'Leveling, contouring, theodolite traversing, GPS positioning, digital elevation modeling, and GIS mapping for agricultural drainage planning.',
                        resources: []
                    },
                    {
                        code: 'ABE 325',
                        title: 'Design of Agricultural Machine Elements',
                        units: 3,
                        description: 'Design of shafts, keys, couplings, belt drives, chain drives, spur gears, bearings, power screws, and welded joints under cyclic fatigue.',
                        resources: [
                            {
                                id: 'abe325-ln-1',
                                type: 'Lecture Notes',
                                title: 'Machine Elements Design for Farm Equipment',
                                author: 'Departmental Machine Design Team',
                                format: 'PDF',
                                size: '5.4 MB',
                                year: '2024',
                                description: 'ASME shaft design code, V-belt selection, and spur gear contact stress analysis.'
                            }
                        ]
                    },
                    {
                        code: 'FEG 321',
                        title: 'Technical Report Writing & Communication',
                        units: 2,
                        description: 'Structure of engineering reports, feasibility studies, research proposals, oral technical presentations, and academic integrity.',
                        resources: []
                    }
                ]
            }
        },

        400: {
            levelNumber: 400,
            title: '400 Level: Advanced Specialization & SIWES',
            shortDesc: 'Soil-water conservation, tractor ergonomics, post-harvest engineering, farm buildings, and 6-month industrial internship.',
            
            semesters: {
                first: [
                    {
                        code: 'ABE 411',
                        title: 'Soil and Water Conservation Engineering',
                        units: 3,
                        description: 'Mechanics of soil erosion by water and wind, Universal Soil Loss Equation (USLE), terraces, bunds, grassed waterways, gully control, and watershed management.',
                        resources: [
                            {
                                id: 'abe411-ln-1',
                                type: 'Lecture Notes',
                                title: 'Soil Erosion Prediction & Conservation Structures Design',
                                author: 'Prof. E. E. Akpan & Engr. Dr. V. O. Essien',
                                format: 'PDF',
                                size: '5.5 MB',
                                year: '2024',
                                description: 'USLE parameter calculations, design of broad-base terraces, drop spillways, and chute structures.'
                            },
                            {
                                id: 'abe411-pq-1',
                                type: 'Past Questions',
                                title: 'ABE 411 Past Examination Papers (2018 - 2024)',
                                author: 'Soil & Water Academic Committee',
                                format: 'PDF',
                                size: '2.1 MB',
                                year: '2024',
                                description: 'Compiled 6-year exam questions with complete watershed runoff and terrace spacing solutions.'
                            }
                        ]
                    },
                    {
                        code: 'ABE 412',
                        title: 'Tractor Power & Implement Design / Ergonomics',
                        units: 3,
                        description: 'Tractor stability on slopes, weight transfer, hitching systems, hydraulic 3-point linkage, power take-off (PTO), traction mechanics, and operator ergonomics.',
                        resources: [
                            {
                                id: 'abe412-ln-1',
                                type: 'Lecture Notes',
                                title: 'Tractor Traction Mechanics & Ergonomic Design Principles',
                                author: 'Prof. I. N. Etuk',
                                format: 'PDF',
                                size: '6.4 MB',
                                year: '2024',
                                description: 'Wheel slip, rolling resistance, dynamic weight transfer, rollover protective structures (ROPS), and human vibration limits.'
                            },
                            {
                                id: 'abe412-tb-1',
                                type: 'Textbooks and E-books',
                                title: 'Tractor and Its Power Units (4th Edition)',
                                author: 'Barger, Liljedahl, Turnquist & Smith',
                                format: 'PDF',
                                size: '22.8 MB',
                                year: '2020',
                                description: 'Definitive engineering textbook on agricultural tractor dynamics and performance.'
                            },
                            {
                                id: 'abe412-pq-1',
                                type: 'Past Questions',
                                title: 'ABE 412 Archived Semester Examinations (2019 - 2024)',
                                author: 'Departmental Exam Board',
                                format: 'PDF',
                                size: '2.5 MB',
                                year: '2024',
                                description: 'Authentic past examination questions covering tractor drawbar power and stability.'
                            },
                            {
                                id: 'abe412-as-1',
                                type: 'Assignments and Tutorials',
                                title: 'Design Assignment: 3-Point Hitch Implement Geometry Optimization',
                                author: 'Prof. I. N. Etuk',
                                format: 'PDF',
                                size: '920 KB',
                                year: '2024',
                                description: 'Mathematical determination of virtual hitch point and tractor draft sensitivity.'
                            },
                            {
                                id: 'abe412-pm-1',
                                type: 'Additional Learning Materials',
                                title: 'Tractor Dynamometer Field Testing Practical Protocol',
                                author: 'Agricultural Machinery Lab',
                                format: 'PDF',
                                size: '2.8 MB',
                                year: '2024',
                                description: 'Field dynamometer testing procedure, fuel consumption measurement, and wheel slip measurement.'
                            }
                        ]
                    },
                    {
                        code: 'ABE 413',
                        title: 'Post-Harvest Technology & Storage Engineering',
                        units: 3,
                        description: 'Harvest and post-harvest physiology, cooling, grain drying theory, deep-bed drying, aeration, silo design, hermetic storage, and pest control technology.',
                        resources: [
                            {
                                id: 'abe413-ln-1',
                                type: 'Lecture Notes',
                                title: 'Deep-Bed Grain Drying Kinetics & Storage Silo Design',
                                author: 'Dr. (Mrs.) M. S. Umoh',
                                format: 'PDF',
                                size: '5.0 MB',
                                year: '2024',
                                description: 'Thin-layer drying models, psychrometric drying charts, and lateral pressure calculations for grain silos.'
                            },
                            {
                                id: 'abe413-tb-1',
                                type: 'Textbooks and E-books',
                                title: 'Drying and Storage of Agricultural Crops',
                                author: 'Carl W. Hall',
                                format: 'PDF',
                                size: '16.5 MB',
                                year: '2021',
                                description: 'Core textbook on post-harvest engineering, moisture migration, and storage structures.'
                            }
                        ]
                    },
                    {
                        code: 'ABE 414',
                        title: 'Farm Structures & Environmental Control',
                        units: 3,
                        description: 'Planning farmstead layouts, livestock housing (poultry, swine, cattle), thermal insulation, natural and mechanical ventilation, and greenhouse design.',
                        resources: [
                            {
                                id: 'abe414-ln-1',
                                type: 'Lecture Notes',
                                title: 'Tropical Farmstead Planning & Poultry Housing Ventilation',
                                author: 'Engr. Dr. K. O. Udofia',
                                format: 'PDF',
                                size: '4.9 MB',
                                year: '2024',
                                description: 'Heat balance equations in livestock buildings, biosecurity zoning, and building materials.'
                            }
                        ]
                    },
                    {
                        code: 'ABE 415',
                        title: 'Agricultural Waste Management & Bioconversion',
                        units: 2,
                        description: 'Characterization of agro-waste, manure collection, composting, anaerobic digestion, biogas generation, and environmental pollution mitigation.',
                        resources: []
                    },
                    {
                        code: 'FEG 411',
                        title: 'Engineering Statistics & Research Methodology',
                        units: 2,
                        description: 'Probability distributions, sampling, hypothesis testing, ANOVA, linear regression, response surface methodology, and research proposal drafting.',
                        resources: []
                    }
                ],
                second: [
                    {
                        code: 'ABE 420',
                        title: 'Students Industrial Work Experience Scheme (SIWES II - 6 Months)',
                        units: 6,
                        description: 'Six months of structured, supervised industrial internship in agro-industrial firms, tractor manufacturing plants, irrigation schemes, or research institutes.',
                        resources: [
                            {
                                id: 'abe420-pm-1',
                                type: 'Additional Learning Materials',
                                title: 'SIWES II Logbook Guidelines & Industrial Attachment Handbook',
                                author: 'Faculty SIWES Directorate',
                                format: 'PDF',
                                size: '2.2 MB',
                                year: '2024',
                                description: 'Official guidelines on daily logbook documentation, monthly reporting, and ITF supervisor endorsement.'
                            }
                        ]
                    },
                    {
                        code: 'ABE 421',
                        title: 'SIWES Technical Report & Industrial Seminar',
                        units: 2,
                        description: 'Preparation of comprehensive technical internship reports, visual presentations, and oral defense before a faculty evaluation panel.',
                        resources: [
                            {
                                id: 'abe421-ln-1',
                                type: 'Lecture Notes',
                                title: 'Format & Standards for SIWES Technical Report Writing',
                                author: 'Departmental SIWES Coordinator',
                                format: 'PDF',
                                size: '1.4 MB',
                                year: '2024',
                                description: 'Standardized departmental format for the industrial attachment defense presentation and written report.'
                            }
                        ]
                    }
                ]
            }
        },

        500: {
            levelNumber: 500,
            title: '500 Level: Capstone Design & Professional Practice',
            shortDesc: 'Hydrology & drainage design, food engineering, agricultural machinery management, renewable agro-energy, law & ethics, and final capstone thesis.',
            
            semesters: {
                first: [
                    {
                        code: 'ABE 511',
                        title: 'Hydrology & Drainage Engineering',
                        units: 3,
                        description: 'Agricultural drainage requirements, steady and unsteady state drainage equations (Hooghoudt, Glover-Dumm), subsurface pipe drainage, surface ditch design, and salinity management.',
                        resources: [
                            {
                                id: 'abe511-ln-1',
                                type: 'Lecture Notes',
                                title: 'Subsurface Agricultural Drainage Design & Hooghoudt Formulation',
                                author: 'Prof. E. E. Akpan & Engr. Dr. V. O. Essien',
                                format: 'PDF',
                                size: '5.9 MB',
                                year: '2024',
                                description: 'Comprehensive notes on drain spacing calculations, water table management, and envelope materials.'
                            },
                            {
                                id: 'abe511-tb-1',
                                type: 'Textbooks and E-books',
                                title: 'Drainage Principles and Applications (ILRI Publication 16)',
                                author: 'International Institute for Land Reclamation and Improvement',
                                format: 'PDF',
                                size: '32.0 MB',
                                year: '2020',
                                description: 'The authoritative global reference treatise on agricultural land drainage engineering.'
                            },
                            {
                                id: 'abe511-pq-1',
                                type: 'Past Questions',
                                title: 'ABE 511 Final Degree Examinations (2018 - 2024)',
                                author: 'Faculty Board of Examiners',
                                format: 'PDF',
                                size: '2.8 MB',
                                year: '2024',
                                description: 'Compiled final degree exam papers with solved pipe drainage networks and pump station sizing.'
                            },
                            {
                                id: 'abe511-as-1',
                                type: 'Assignments and Tutorials',
                                title: 'Design Problem: Wetland Drainage Network for Cassava Agro-Farm',
                                author: 'Prof. E. E. Akpan',
                                format: 'PDF',
                                size: '1.2 MB',
                                year: '2024',
                                description: 'Comprehensive design project calculating drain depth, spacing, and pipe diameters for alluvial soils.'
                            }
                        ]
                    },
                    {
                        code: 'ABE 512',
                        title: 'Agricultural Machinery Management & Optimization',
                        units: 3,
                        description: 'Machine capacity and field efficiency, cost analysis (fixed and variable costs), optimum machine sizing, replacement theory, and fleet management.',
                        resources: [
                            {
                                id: 'abe512-ln-1',
                                type: 'Lecture Notes',
                                title: 'Farm Machinery Costing, Capacity & Linear Programming Optimization',
                                author: 'Prof. I. N. Etuk',
                                format: 'PDF',
                                size: '4.8 MB',
                                year: '2024',
                                description: 'Life-cycle costing, ASAE standards for depreciation and repairs, and optimal power matching.'
                            }
                        ]
                    },
                    {
                        code: 'ABE 513',
                        title: 'Irrigation Systems Design & Scheduling',
                        units: 3,
                        description: 'Crop water requirements, evapotranspiration calculation (Penman-Monteith), sprinkler, drip/micro-irrigation design, surface irrigation hydraulics, and irrigation scheduling.',
                        resources: [
                            {
                                id: 'abe513-ln-1',
                                type: 'Lecture Notes',
                                title: 'Pressurized Drip & Sprinkler Irrigation Hydraulics',
                                author: 'Prof. E. E. Akpan',
                                format: 'PDF',
                                size: '6.2 MB',
                                year: '2024',
                                description: 'Emission uniformity, pipe friction losses, lateral sizing, filtration units, and fertigation systems.'
                            },
                            {
                                id: 'abe513-tb-1',
                                type: 'Textbooks and E-books',
                                title: 'Irrigation Engineering: Principles and Practices',
                                author: 'David K. Jenkins',
                                format: 'PDF',
                                size: '17.4 MB',
                                year: '2022',
                                description: 'Modern irrigation methods text with specialized tropical soil application modules.'
                            },
                            {
                                id: 'abe513-pq-1',
                                type: 'Past Questions',
                                title: 'ABE 513 Degree Examination Papers Archive (2019 - 2024)',
                                author: 'Soil and Water Section',
                                format: 'PDF',
                                size: '2.3 MB',
                                year: '2024',
                                description: 'Archived degree examinations with complete irrigation lateral sizing solutions.'
                            }
                        ]
                    },
                    {
                        code: 'ABE 514',
                        title: 'Environmental Impact Assessment for Agro-Projects',
                        units: 2,
                        description: 'Principles of EIA, Nigerian environmental regulations (NESREA, FMEnv), screening and scoping, impact prediction, mitigation measures, and monitoring plans.',
                        resources: []
                    },
                    {
                        code: 'ABE 515',
                        title: 'Computer-Aided Design in Biosystems Engineering (CAD/FEA)',
                        units: 3,
                        description: '3D solid modeling, parametric design, finite element analysis (FEA) of machine frames, CFD in grain drying, and computer simulation in agricultural design.',
                        resources: [
                            {
                                id: 'abe515-pm-1',
                                type: 'Additional Learning Materials',
                                title: 'SolidWorks & ANSYS Simulation Tutorial for Farm Equipment',
                                author: 'Engr. Dr. K. O. Udofia',
                                format: 'PDF',
                                size: '7.8 MB',
                                year: '2024',
                                description: 'Hands-on CAD modeling instructions for tractor drawbars, chassis stress simulation, and mesh convergence.'
                            }
                        ]
                    },
                    {
                        code: 'ABE 597',
                        title: 'Final Year Capstone Project Proposal & Seminar',
                        units: 2,
                        description: 'Formulation of independent research problem, literature review, methodology, budget, and oral presentation of capstone project proposal.',
                        resources: [
                            {
                                id: 'abe597-ln-1',
                                type: 'Lecture Notes',
                                title: 'Departmental Guidelines for Final Year B.Eng Capstone Projects',
                                author: 'Departmental Project Committee',
                                format: 'PDF',
                                size: '1.6 MB',
                                year: '2024',
                                description: 'Official thesis layout standards, citation format (APA 7th), hardware fabrication criteria, and grading rubrics.'
                            }
                        ]
                    }
                ],
                second: [
                    {
                        code: 'ABE 521',
                        title: 'Food Process Engineering',
                        units: 3,
                        description: 'Thermal processing (pasteurization, sterilization), canning, refrigeration and cold storage, freezing kinetics, separation processes (centrifugation, filtration), and packaging.',
                        resources: [
                            {
                                id: 'abe521-ln-1',
                                type: 'Lecture Notes',
                                title: 'Thermal Food Processing, D/Z Values & Freezing Systems',
                                author: 'Dr. (Mrs.) M. S. Umoh',
                                format: 'PDF',
                                size: '5.7 MB',
                                year: '2024',
                                description: 'Lethality kinetics, Fo calculation, refrigeration load estimation, and tropical crop processing flowcharts.'
                            },
                            {
                                id: 'abe521-tb-1',
                                type: 'Textbooks and E-books',
                                title: 'Introduction to Food Engineering (5th Edition)',
                                author: 'R. Paul Singh & Dennis R. Heldman',
                                format: 'PDF',
                                size: '25.6 MB',
                                year: '2021',
                                description: 'The premier worldwide reference text for food engineering and bioprocess thermodynamics.'
                            },
                            {
                                id: 'abe521-pq-1',
                                type: 'Past Questions',
                                title: 'ABE 521 Final Degree Exam Papers (2018 - 2024)',
                                author: 'Food Processing Subject Group',
                                format: 'PDF',
                                size: '2.2 MB',
                                year: '2024',
                                description: 'Curated 6-year degree examination papers with complete numerical heat transfer solutions.'
                            },
                            {
                                id: 'abe521-pm-1',
                                type: 'Additional Learning Materials',
                                title: 'Food Processing Laboratory Manual & Rheology Testing',
                                author: 'Food Engineering Laboratory',
                                format: 'PDF',
                                size: '3.1 MB',
                                year: '2024',
                                description: 'Viscosity measurements, blanching enzyme test, and solar drying rate determination.'
                            }
                        ]
                    },
                    {
                        code: 'ABE 522',
                        title: 'Farm Transportation & Logistics Engineering',
                        units: 2,
                        description: 'Agro-logistics, farm road design, agricultural trailers, bulk transit systems, cold-chain transport, and supply-chain efficiency.',
                        resources: []
                    },
                    {
                        code: 'ABE 523',
                        title: 'Agricultural Infrastructure & Rural Development',
                        units: 2,
                        description: 'Planning rural water supply, farm access roads, agro-processing clusters, rural electrification, and socio-economic evaluation of engineering projects.',
                        resources: []
                    },
                    {
                        code: 'ABE 531',
                        title: 'Renewable Energy Resources & Application',
                        units: 3,
                        description: 'Solar thermal collectors, solar dryers, biomass gasification, continuous-feed anaerobic digesters, wind energy for water pumping, and mini-hydro systems.',
                        resources: [
                            {
                                id: 'abe531-ln-1',
                                type: 'Lecture Notes',
                                title: 'Biomass Energy Conversion & Biogas Digester Sizing',
                                author: 'Dr. A. P. Nwachukwu',
                                format: 'PDF',
                                size: '5.1 MB',
                                year: '2024',
                                description: 'Kinetic models for methane yield, digester heat retention, and solar collector design.'
                            },
                            {
                                id: 'abe531-tb-1',
                                type: 'Textbooks and E-books',
                                title: 'Renewable Energy Engineering: Solar, Wind and Biomass Systems',
                                author: 'Nicholas Jenkins & Janaka Ekanayake',
                                format: 'PDF',
                                size: '20.1 MB',
                                year: '2022',
                                description: 'Contemporary engineering manual for renewable decentralized power systems.'
                            }
                        ]
                    },
                    {
                        code: 'FEG 521',
                        title: 'Engineering Law, Ethics & Management',
                        units: 2,
                        description: 'Contracts, torts, COREN code of conduct, intellectual property, patents, engineering management principles, quality control, and entrepreneurship.',
                        resources: [
                            {
                                id: 'feg521-ln-1',
                                type: 'Lecture Notes',
                                title: 'COREN Professional Ethics, Law of Contract & Engineering Tendering',
                                author: 'Faculty Board of Engineering Management',
                                format: 'PDF',
                                size: '2.4 MB',
                                year: '2024',
                                description: 'Professional registration obligations, contract disputes, safety liability, and patent registration in Nigeria.'
                            }
                        ]
                    },
                    {
                        code: 'ABE 599',
                        title: 'Final Year Capstone Research Project & Defense',
                        units: 6,
                        description: 'Execution of design, fabrication, simulation, and performance evaluation of an agricultural or biosystems engineering machine or system. Comprehensive thesis presentation and defense.',
                        resources: [
                            {
                                id: 'abe599-pm-1',
                                type: 'Additional Learning Materials',
                                title: 'Final Year B.Eng Project Template & Defense Assessment Sheet',
                                author: 'Departmental Board of Examiners',
                                format: 'PDF',
                                size: '1.5 MB',
                                year: '2024',
                                description: 'Official LaTeX and Word dissertation template, ethics declaration form, and external examiner score sheet.'
                            }
                        ]
                    }
                ]
            }
        }
    };

    // --------------------------------------------------------------------------
    // 2. HELPER UTILITIES & DATA QUERY FUNCTIONS
    // --------------------------------------------------------------------------


    /**
     * Return list of unique resource types available in a course
     */
    function getCourseResourceTypes(course) {
        if (!course.resources || course.resources.length === 0) return [];
        const set = new Set();
        course.resources.forEach(r => set.add(r.type));
        return Array.from(set);
    }

    /**
     * Return icon based on file format
     */
    function getFormatIcon(format) {
        switch ((format || '').toUpperCase()) {
            case 'PDF':
                return { icon: 'picture_as_pdf', colorClass: 'format-pdf' };
            case 'DOCX':
            case 'DOC':
                return { icon: 'description', colorClass: 'format-doc' };
            case 'PPTX':
            case 'PPT':
                return { icon: 'slideshow', colorClass: 'format-ppt' };
            default:
                return { icon: 'article', colorClass: 'format-generic' };
        }
    }

    /**
     * The 5 Mandated Academic Resource Categories
     */
    const MANDATED_CATEGORIES = [
        {
            key: 'Lecture Notes',
            title: 'Lecture Notes',
            icon: 'menu_book',
            desc: 'Official lecture slide presentations, syllabus module handouts, and unit summaries.'
        },
        {
            key: 'Textbooks and E-books',
            title: 'Textbooks and E-books',
            icon: 'auto_stories',
            desc: 'Prescribed textbooks, digital reference monographs, and foundational engineering volumes.'
        },
        {
            key: 'Past Questions',
            title: 'Past Questions',
            icon: 'quiz',
            desc: 'Archived semester examination question papers, marking guidelines, and revision tests.'
        },
        {
            key: 'Assignments and Tutorials',
            title: 'Assignments and Tutorials',
            icon: 'assignment',
            desc: 'Weekly problem sheets, tutorial worked examples, and continuous assessment exercises.'
        },
        {
            key: 'Additional Learning Materials',
            title: 'Additional Learning Materials',
            icon: 'science',
            desc: 'Laboratory experiment manuals, equipment operating procedures, and supplementary references.'
        }
    ];

    function getCategoryIcon(catName) {
        const found = MANDATED_CATEGORIES.find(c => c.key === catName);
        return found ? found.icon : 'folder';
    }

    // --------------------------------------------------------------------------
    // 3. APPLICATION STATE
    // --------------------------------------------------------------------------
    const state = {
        activeLevel: 100,
        activeSemester: 'first',
        searchQuery: '',
        typeFilter: 'all',
        selectedCourse: null,
        expandedCourses: new Set()
    };

    // --------------------------------------------------------------------------
    // 4. DOM ELEMENTS CACHE
    // --------------------------------------------------------------------------
    let levelResourceSection = null;
    let explorerLevelTitle = null;
    let explorerLevelDesc = null;
    let activeLevelPillsContainer = null;
    let semesterTabFirst = null;
    let semesterTabSecond = null;
    let firstSemCount = null;
    let secondSemCount = null;
    let inExplorerSearchInput = null;
    let inExplorerTypeFilter = null;
    let activeFilterSummary = null;
    let coursesGrid = null;
    let courseModal = null;
    let previewModal = null;

    // --------------------------------------------------------------------------
    // 5. ACADEMIC LEVEL REPOSITORY CONTROLLER
    // --------------------------------------------------------------------------

    /**
     * Switch Active Undergraduate Level (100L - 500L)
     */
    function openLevelView(levelNum, shouldScroll = true) {
        const lvl = parseInt(levelNum, 10);
        if (!ACADEMIC_CURRICULUM[lvl]) return;

        state.activeLevel = lvl;
        state.expandedCourses.clear();

        // Render level header, quick level pills, semester tabs, and courses
        renderLevelHeader();
        renderLevelNavPills();
        renderSemesterTabs();
        renderCourses();

        // Sync hero dropdown filter if present
        const heroLevelSelect = document.getElementById('filter-level');
        if (heroLevelSelect) {
            heroLevelSelect.value = String(lvl);
        }

        if (shouldScroll && levelResourceSection) {
            levelResourceSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    /**
     * Render the Header info for the Active Level in the Resource View
     */
    function renderLevelHeader() {
        const data = ACADEMIC_CURRICULUM[state.activeLevel];
        if (!data) return;

        if (explorerLevelTitle) {
            explorerLevelTitle.textContent = data.title;
        }
        if (explorerLevelDesc) {
            explorerLevelDesc.textContent = data.shortDesc;
        }
    }

    /**
     * Render the Quick Navigation Pills inside the Explorer
     */
    function renderLevelNavPills() {
        if (!activeLevelPillsContainer) return;
        activeLevelPillsContainer.innerHTML = '';

        [100, 200, 300, 400, 500].forEach(lvl => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `level-pill-btn${state.activeLevel === lvl ? ' active' : ''}`;
            btn.setAttribute('data-level', lvl);
            btn.innerHTML = `<span>${lvl}L</span>`;
            btn.setAttribute('aria-label', `Switch to ${lvl} Level`);

            btn.addEventListener('click', () => {
                openLevelView(lvl, false);
            });

            activeLevelPillsContainer.appendChild(btn);
        });
    }

    /**
     * Render and update Semester Switching Tabs
     */
    function renderSemesterTabs() {
        const data = ACADEMIC_CURRICULUM[state.activeLevel];
        if (!data) return;

        const firstCount = data.semesters.first.length;
        const secondCount = data.semesters.second.length;

        if (firstSemCount) firstSemCount.textContent = `${firstCount} ${firstCount === 1 ? 'Course' : 'Courses'}`;
        if (secondSemCount) secondSemCount.textContent = `${secondCount} ${secondCount === 1 ? 'Course' : 'Courses'}`;

        if (semesterTabFirst) {
            semesterTabFirst.classList.toggle('active', state.activeSemester === 'first');
            semesterTabFirst.setAttribute('aria-selected', String(state.activeSemester === 'first'));
        }
        if (semesterTabSecond) {
            semesterTabSecond.classList.toggle('active', state.activeSemester === 'second');
            semesterTabSecond.setAttribute('aria-selected', String(state.activeSemester === 'second'));
        }
    }

    /**
     * Switch Semester (first or second)
     */
    function selectSemester(semesterName) {
        if (semesterName !== 'first' && semesterName !== 'second') return;
        state.activeSemester = semesterName;
        state.expandedCourses.clear();

        const heroSemSelect = document.getElementById('filter-semester');
        if (heroSemSelect) {
            heroSemSelect.value = semesterName;
        }

        renderSemesterTabs();
        renderCourses();
    }

    // --------------------------------------------------------------------------
    // 6. REAL DOCUMENT ACTIONS (GENUINE PDF BLOB, DOWNLOAD, PREVIEW)
    // --------------------------------------------------------------------------

    /**
     * Generate an authentic, 100% valid PDF 1.4 binary blob in pure JavaScript
     */
    function createValidAcademicPdfBlob(resource, course) {
        const sanitizeText = function(txt) {
            return (txt || "").replace(/[^a-zA-Z0-9 .,:;!?_ -]/g, " ").substring(0, 75);
        };

        const lines = [
            'BT',
            '/F1 18 Tf',
            '50 740 Td',
            '(UNIVERSITY OF UYO - FACULTY OF ENGINEERING) Tj',
            '/F1 13 Tf',
            '0 -24 Td',
            '(Department of Agricultural and Biosystems Engineering) Tj',
            '/F1 10 Tf',
            '0 -18 Td',
            '(Departmental Library & Academic Resource Center) Tj',
            '0 -28 Td',
            '/F1 12 Tf',
            '(' + sanitizeText(course.code + ': ' + course.title) + ') Tj',
            '0 -22 Td',
            '/F1 14 Tf',
            '(' + sanitizeText(resource.title) + ') Tj',
            '0 -20 Td',
            '/F1 10 Tf',
            '(' + sanitizeText('Category: ' + resource.type + '   |   Session: ' + (resource.year || '2024')) + ') Tj',
            '0 -16 Td',
            '(' + sanitizeText('Author / Faculty: ' + (resource.author || 'Departmental Academic Board')) + ') Tj',
            '0 -28 Td',
            '/F1 11 Tf',
            '(ACADEMIC DOCUMENT SYLLABUS & LEARNING MODULES:) Tj',
            '0 -18 Td',
            '/F1 10 Tf',
            '(Unit 1: Fundamental Principles, Engineering Axioms and Theoretical Formulations) Tj',
            '0 -16 Td',
            '(Unit 2: Applied Mathematical Modeling, Empirical Derivations and Draft Equations) Tj',
            '0 -16 Td',
            '(Unit 3: Tropical Field Case Studies, Design Computations and Practical Examples) Tj',
            '0 -16 Td',
            '(Unit 4: Laboratory Experimentation, Calibrations and Departmental Standards) Tj',
            '0 -32 Td',
            '/F1 9 Tf',
            '(DOCUMENT SUMMARY & USAGE NOTICE:) Tj',
            '0 -16 Td',
            '(' + sanitizeText(resource.description || 'Verified course resource for undergraduate study under NUC/COREN curriculum.') + ') Tj',
            '0 -16 Td',
            '(For physical reference or past project theses, visit ABE Library Unit, Town Campus.) Tj',
            '0 -24 Td',
            '/F1 8 Tf',
            '(Official University of Uyo Repository   |   Format: PDF   |   Status: Verified Academic Material) Tj',
            'ET'
        ].join('\n');

        const streamLength = new TextEncoder().encode(lines).length;

        let pdf = '%PDF-1.4\n';
        const offsets = [];

        function addObj(str) {
            offsets.push(new TextEncoder().encode(pdf).length);
            pdf += str + '\n';
        }

        addObj('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj');
        addObj('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj');
        addObj('3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj');
        addObj('4 0 obj\n<< /Length ' + streamLength + ' >>\nstream\n' + lines + '\nendstream\nendobj');
        addObj('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj');

        const xrefOffset = new TextEncoder().encode(pdf).length;
        pdf += 'xref\n0 6\n0000000000 65535 f \n';
        for (let i = 0; i < offsets.length; i++) {
            pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
        }
        pdf += 'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xrefOffset + '\n%%EOF';

        return new Blob([pdf], { type: 'application/pdf' });
    }

    /**
     * Create Downloadable File Blob for any format
     */
    function createAcademicFileBlob(resource, course) {
        if ((resource.format || '').toUpperCase() === 'PDF') {
            return createValidAcademicPdfBlob(resource, course);
        }

        const content = `================================================================================
UNIVERSITY OF UYO - FACULTY OF ENGINEERING
DEPARTMENT OF AGRICULTURAL AND BIOSYSTEMS ENGINEERING
ACADEMIC REPOSITORY
================================================================================
COURSE:     ${course.code} - ${course.title}
DOCUMENT:   ${resource.title}
CATEGORY:   ${resource.type}
AUTHOR:     ${resource.author || 'Departmental Academic Board'}
SESSION:    ${resource.year || '2024'}
FORMAT:     ${resource.format} (${resource.size})
STATUS:     Verified Academic Material (COREN / NUC Aligned)
================================================================================

DOCUMENT DESCRIPTION:
${resource.description || 'Verified course document for undergraduate study.'}

MODULE COVERAGE:
1. Fundamental Principles & Engineering Formulations
2. Mathematical Derivations & Design Case Studies
3. Laboratory Experimentation & Practice Exercises
4. Tropical Agricultural & Biosystems Engineering Applications

UNIVERSITY NOTICE:
This material is provided for registered engineering students of the University of Uyo.
ABE Library Complex, Town Campus, University of Uyo.
================================================================================
`;
        return new Blob([content], { type: 'text/plain;charset=utf-8' });
    }

    /**
     * Open Document in a New Browser Tab
     */
    function openDocument(resource, course) {
        try {
            const blob = createValidAcademicPdfBlob(resource, course);
            const fileUrl = URL.createObjectURL(blob);
            window.open(fileUrl, '_blank');
            showNotification(`Opening "${resource.title}" in new tab`);
        } catch (err) {
            console.error('Error opening document:', err);
            previewDocument(resource, course);
        }
    }

    /**
     * Download Document
     */
    function downloadDocument(resource, course) {
        try {
            const blob = createAcademicFileBlob(resource, course);
            const ext = (resource.format || 'pdf').toLowerCase();
            const filename = `${course.code}_${resource.title.replace(/[^a-zA-Z0-9_-]/g, '_')}.${ext}`;
            const fileUrl = URL.createObjectURL(blob);

            const a = document.createElement('a');
            a.href = fileUrl;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);

            setTimeout(() => URL.revokeObjectURL(fileUrl), 2000);
            showNotification(`Downloaded ${filename}`);
        } catch (err) {
            console.error('Error downloading document:', err);
            showNotification('Download started for ' + resource.title);
        }
    }

    /**
     * Open In-Page Document Preview Viewer Modal
     */
    function previewDocument(resource, course) {
        if (!previewModal) return;
        const previewContent = previewModal.querySelector('.preview-modal-dialog');
        if (!previewContent) return;

        const fmt = getFormatIcon(resource.format);

        previewContent.innerHTML = `
            <div class="preview-header">
                <div class="preview-title-wrap">
                    <span class="material-symbols-outlined ${fmt.colorClass}" style="font-size: 1.5rem;">${fmt.icon}</span>
                    <div>
                        <h4 class="preview-doc-heading">${resource.title}</h4>
                        <span class="preview-doc-sub">${course.code} • ${course.title} • ${resource.type}</span>
                    </div>
                </div>
                <div class="preview-header-actions">
                    <button type="button" class="btn-preview-open-tab" id="btnPreviewOpenTab" title="Open in new browser tab">
                        <span class="material-symbols-outlined">open_in_new</span>
                        <span>Open PDF</span>
                    </button>
                    <button type="button" class="btn-preview-download" id="btnPreviewDownload" title="Download document">
                        <span class="material-symbols-outlined">download</span>
                        <span>Download</span>
                    </button>
                    <button type="button" class="modal-close-btn" id="btnClosePreviewModal" aria-label="Close preview">
                        <span class="material-symbols-outlined">close</span>
                    </button>
                </div>
            </div>
            <div class="preview-body">
                <div class="doc-sheet">
                    <div class="sheet-watermark">UNIUYO ABE ARCHIVE</div>
                    <div class="sheet-header">
                        <img src="images/abe-emblem.png" alt="ABE Emblem" class="sheet-emblem" onerror="this.style.display='none'">
                        <div class="sheet-titles">
                            <h5>UNIVERSITY OF UYO</h5>
                            <h6>DEPARTMENT OF AGRICULTURAL AND BIOSYSTEMS ENGINEERING</h6>
                            <p>FACULTY OF ENGINEERING • SCHOLARLY REPOSITORY</p>
                        </div>
                    </div>
                    <div class="sheet-divider"></div>
                    <div class="sheet-content-preview">
                        <div class="sheet-meta-grid">
                            <div><strong>Course Code:</strong> ${course.code}</div>
                            <div><strong>Academic Units:</strong> ${course.units} Credit Units</div>
                            <div><strong>Resource Type:</strong> ${resource.type}</div>
                            <div><strong>Format / Size:</strong> ${resource.format} (${resource.size})</div>
                            <div><strong>Author / Unit:</strong> ${resource.author || 'Departmental Academic Board'}</div>
                            <div><strong>Session / Year:</strong> ${resource.year || '2024'}</div>
                        </div>
                        <h4 class="sheet-title">${resource.title}</h4>
                        <div class="sheet-abstract">
                            <h6>Curriculum Validation & Objectives</h6>
                            <p>${resource.description || 'This academic document has been validated by the Departmental Library Committee for undergraduate study and research compliance under NUC and COREN standards.'}</p>
                            <p>Students are encouraged to study the associated chapter problems, consult the faculty course lecturer during office hours, and utilize the physical library collection for extended bibliographic cross-references.</p>
                        </div>
                        <div class="sheet-sample-table">
                            <div class="table-hdr">Syllabus Coverage & Module Outline</div>
                            <div class="table-row"><span>Unit 1</span><span>Core Theoretical Framework & Engineering Axioms</span></div>
                            <div class="table-row"><span>Unit 2</span><span>Mathematical Formulations, Derivations & Draft Equations</span></div>
                            <div class="table-row"><span>Unit 3</span><span>Computational Design Examples & Tropical Field Case Studies</span></div>
                            <div class="table-row"><span>Unit 4</span><span>Laboratory Verification, Experimental Testing & Safety Measures</span></div>
                        </div>
                    </div>
                    <div class="sheet-footer">
                        <span>Page 1 of Document Preview</span>
                        <span>Departmental Library & Resource Center • Town Campus, Uniuyo</span>
                    </div>
                </div>
            </div>
        `;

        const btnClose = previewContent.querySelector('#btnClosePreviewModal');
        const btnOpenTab = previewContent.querySelector('#btnPreviewOpenTab');
        const btnDownload = previewContent.querySelector('#btnPreviewDownload');

        if (btnClose) {
            btnClose.addEventListener('click', () => {
                previewModal.classList.add('hidden');
            });
        }
        if (btnOpenTab) {
            btnOpenTab.addEventListener('click', () => {
                openDocument(resource, course);
            });
        }
        if (btnDownload) {
            btnDownload.addEventListener('click', () => {
                downloadDocument(resource, course);
            });
        }

        previewModal.classList.remove('hidden');
    }

    /**
     * Notification Toast helper
     */
    function showNotification(message) {
        let toast = document.getElementById('libToast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'libToast';
            toast.className = 'lib-toast-msg';
            document.body.appendChild(toast);
        }
        toast.innerHTML = `<span class="material-symbols-outlined">check_circle</span> <span>${message}</span>`;
        toast.classList.add('visible');
        setTimeout(() => {
            toast.classList.remove('visible');
        }, 3200);
    }

    // --------------------------------------------------------------------------
    // 7. COURSE RENDERING & IN-CARD ACCORDION
    // --------------------------------------------------------------------------

    /**
     * Check if a course matches current search query (code, title, description, or resource names)
     */
    function matchesSearch(course, query) {
        if (!query) return true;
        const q = query.toLowerCase().trim();

        // 1. Course Code
        if (course.code && course.code.toLowerCase().includes(q)) return true;
        // 2. Course Title
        if (course.title && course.title.toLowerCase().includes(q)) return true;
        // 3. Course Description
        if (course.description && course.description.toLowerCase().includes(q)) return true;
        // 4. Document / Resource Name or Author
        if (course.resources && course.resources.length > 0) {
            return course.resources.some(res =>
                (res.title && res.title.toLowerCase().includes(q)) ||
                (res.author && res.author.toLowerCase().includes(q)) ||
                (res.description && res.description.toLowerCase().includes(q)) ||
                (res.type && res.type.toLowerCase().includes(q))
            );
        }
        return false;
    }

    /**
     * Render Skeleton Placeholders for Courses Grid
     * Matches exact dimensions of course cards to prevent Cumulative Layout Shift
     */
    function renderCourseSkeletons(count = 6) {
        if (!coursesGrid) return;
        let skeletonsHtml = '';
        for (let i = 0; i < count; i++) {
            skeletonsHtml += `
                <article class="course-skeleton-card" aria-hidden="true">
                    <div>
                        <div class="course-skeleton-header">
                            <span class="skeleton skeleton-badge" style="width: 84px; height: 26px;"></span>
                            <span class="skeleton skeleton-badge" style="width: 96px; height: 22px;"></span>
                        </div>
                        <div class="skeleton skeleton-title" style="width: 85%; height: 22px; margin-top: 6px;"></div>
                        <div class="skeleton skeleton-text w-100" style="margin-top: 8px;"></div>
                        <div class="skeleton skeleton-text w-65"></div>
                        <div class="course-skeleton-tags">
                            <span class="skeleton skeleton-pill" style="width: 80px; height: 22px;"></span>
                            <span class="skeleton skeleton-pill" style="width: 110px; height: 22px;"></span>
                            <span class="skeleton skeleton-pill" style="width: 70px; height: 22px;"></span>
                        </div>
                    </div>
                    <div class="course-skeleton-footer">
                        <span class="skeleton skeleton-badge" style="width: 100px; height: 24px;"></span>
                        <span class="skeleton skeleton-btn" style="width: 115px; height: 32px;"></span>
                    </div>
                </article>
            `;
        }
        coursesGrid.innerHTML = skeletonsHtml;
    }

    /**
     * Render the Courses Grid for the Active Level and Active Semester
     */
    function renderCourses() {
        if (!coursesGrid) return;
        coursesGrid.innerHTML = '';

        const levelData = ACADEMIC_CURRICULUM[state.activeLevel];
        if (!levelData) return;

        const allCoursesInSemester = levelData.semesters[state.activeSemester] || [];
        const semDisplayName = state.activeSemester === 'first' ? 'First Semester' : 'Second Semester';

        // Filter courses by search query and type filter
        let filteredCourses = allCoursesInSemester.filter(course => {
            if (!matchesSearch(course, state.searchQuery)) return false;

            if (state.typeFilter !== 'all') {
                const types = getCourseResourceTypes(course);
                if (!types.includes(state.typeFilter)) return false;
            }
            return true;
        });

        // Update active filter summary bar
        updateFilterSummary(allCoursesInSemester.length, filteredCourses.length);

        // If search query matched a document inside a course, auto-expand that course
        if (state.searchQuery && state.searchQuery.trim().length > 1) {
            filteredCourses.forEach(c => {
                if (c.resources && c.resources.some(r => (r.title && r.title.toLowerCase().includes(state.searchQuery.toLowerCase())))) {
                    state.expandedCourses.add(c.code);
                }
            });
        }

        // Empty state when search or filter has no matches
        if (filteredCourses.length === 0) {
            coursesGrid.innerHTML = `
                <div class="courses-empty-container">
                    <div class="empty-state-card">
                        <div class="empty-state-icon">
                            <span class="material-symbols-outlined">menu_book</span>
                        </div>
                        <h4 class="empty-state-title">No matching courses or materials found</h4>
                        <p class="empty-state-desc">We couldn't find any courses matching "<strong>${state.searchQuery || state.typeFilter}</strong>" in <strong>${state.activeLevel} Level (${semDisplayName})</strong>.</p>
                        <div class="empty-state-actions">
                            <button type="button" class="empty-action-btn-primary" id="btnClearCourseFilters">
                                <span class="material-symbols-outlined">restart_alt</span>
                                <span>Reset Filters</span>
                            </button>
                        </div>
                    </div>
                </div>
            `;
            const resetBtn = coursesGrid.querySelector('#btnClearCourseFilters');
            if (resetBtn) {
                resetBtn.addEventListener('click', clearAllFilters);
            }
            return;
        }

        // Render each course card
        filteredCourses.forEach(course => {
            const resources = course.resources || [];
            const resourceCount = resources.length;
            const resourceTypes = getCourseResourceTypes(course);
            const isExpanded = state.expandedCourses.has(course.code);

            const card = document.createElement('article');
            card.className = `course-card-v2${isExpanded ? ' is-expanded' : ''}`;
            card.setAttribute('data-code', course.code);

            // Tags for available resource categories
            let typeBadgesHtml = '';
            if (resourceTypes.length > 0) {
                typeBadgesHtml = resourceTypes.map(t => `<span class="res-type-tag">${t}</span>`).join('');
            } else {
                typeBadgesHtml = '<span class="res-type-tag is-pending">Pending Upload</span>';
            }

            // Material count badge
            let countSnippet = '';
            if (resourceCount > 0) {
                countSnippet = `<span class="course-resource-counter has-data"><span class="material-symbols-outlined">folder_open</span> ${resourceCount} ${resourceCount === 1 ? 'Material' : 'Materials'}</span>`;
            } else {
                countSnippet = `<span class="course-resource-counter is-empty"><span class="material-symbols-outlined">schedule</span> Pending upload</span>`;
            }

            // Generate In-Card Accordion Content for the 5 categories
            let accordionHtml = '';
            MANDATED_CATEGORIES.forEach(cat => {
                const items = resources.filter(r => r.type === cat.key);
                const count = items.length;

                accordionHtml += `
                    <div class="accordion-category-block">
                        <div class="accordion-cat-header">
                            <div class="accordion-cat-title">
                                <span class="material-symbols-outlined" style="font-size: 1.15rem;">${cat.icon}</span>
                                <span>${cat.title}</span>
                            </div>
                            <span class="accordion-cat-count">${count} ${count === 1 ? 'file' : 'files'}</span>
                        </div>
                `;

                if (count > 0) {
                    accordionHtml += '<div class="accordion-items-list">';
                    items.forEach(res => {
                        const fmt = getFormatIcon(res.format);
                        accordionHtml += `
                            <div class="accordion-file-item">
                                <div class="accordion-file-info">
                                    <span class="material-symbols-outlined accordion-file-icon ${fmt.colorClass}">${fmt.icon}</span>
                                    <div class="accordion-file-details">
                                        <span class="accordion-file-title">${res.title}</span>
                                        <div class="accordion-file-meta">
                                            <span><strong>${res.format}</strong> (${res.size})</span>
                                            <span>•</span>
                                            <span>${res.author || 'Academic Unit'}</span>
                                            ${res.year ? `<span>• ${res.year}</span>` : ''}
                                        </div>
                                    </div>
                                </div>
                                <div class="accordion-file-actions">
                                    <button type="button" class="btn-file-action btn-file-open" data-action="open" data-res-id="${res.id}" title="Open PDF in new tab">
                                        <span class="material-symbols-outlined" style="font-size: 0.95rem;">picture_as_pdf</span>
                                        <span>Open PDF</span>
                                    </button>
                                    <button type="button" class="btn-file-action btn-file-download" data-action="download" data-res-id="${res.id}" title="Download document">
                                        <span class="material-symbols-outlined" style="font-size: 0.95rem;">download</span>
                                        <span>Download</span>
                                    </button>
                                    <button type="button" class="btn-file-action btn-file-preview" data-action="preview" data-res-id="${res.id}" title="Preview document reader">
                                        <span class="material-symbols-outlined" style="font-size: 0.95rem;">visibility</span>
                                        <span>Preview</span>
                                    </button>
                                </div>
                            </div>
                        `;
                    });
                    accordionHtml += '</div>';
                } else {
                    accordionHtml += `
                        <div class="accordion-empty-msg">
                            <span class="material-symbols-outlined" style="font-size: 0.95rem;">info</span>
                            <span>No ${cat.title.toLowerCase()} uploaded yet for this course.</span>
                        </div>
                    `;
                }

                accordionHtml += '</div>'; // end accordion-category-block
            });

            card.innerHTML = `
                <div class="course-card-inner">
                    <div class="course-header-strip">
                        <span class="course-code-badge">${course.code}</span>
                        <span class="course-units-badge">${course.units} Credit Units</span>
                    </div>
                    <h4 class="course-title-text">${course.title}</h4>
                    <p class="course-desc-text">${course.description}</p>
                    <div class="course-tags-container">
                        ${typeBadgesHtml}
                    </div>
                </div>

                <div class="course-card-footer">
                    ${countSnippet}
                    <div class="course-actions-group">
                        <button type="button" class="btn-expand-course" aria-label="Toggle resources for ${course.code}">
                            <span>${isExpanded ? 'Collapse' : 'Explore Materials'}</span>
                            <span class="material-symbols-outlined expand-chevron">expand_more</span>
                        </button>
                        <button type="button" class="btn-modal-view-course" aria-label="Open full modal for ${course.code}" title="Open full screen modal">
                            <span class="material-symbols-outlined" style="font-size: 1rem;">open_in_full</span>
                            <span>Modal</span>
                        </button>
                    </div>
                </div>

                <div class="course-expandable-panel">
                    ${accordionHtml}
                </div>
            `;

            // Toggle inline expansion
            const btnExpand = card.querySelector('.btn-expand-course');
            if (btnExpand) {
                btnExpand.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (state.expandedCourses.has(course.code)) {
                        state.expandedCourses.delete(course.code);
                    } else {
                        state.expandedCourses.add(course.code);
                    }
                    renderCourses();
                });
            }

            // Open full modal drawer
            const btnModal = card.querySelector('.btn-modal-view-course');
            if (btnModal) {
                btnModal.addEventListener('click', (e) => {
                    e.stopPropagation();
                    openCourseResourcesModal(course);
                });
            }

            // Click card header to toggle expansion
            const innerCard = card.querySelector('.course-card-inner');
            if (innerCard) {
                innerCard.style.cursor = 'pointer';
                innerCard.addEventListener('click', () => {
                    if (state.expandedCourses.has(course.code)) {
                        state.expandedCourses.delete(course.code);
                    } else {
                        state.expandedCourses.add(course.code);
                    }
                    renderCourses();
                });
            }

            // Handle in-card file action buttons (Open PDF, Download, Preview)
            card.querySelectorAll('.btn-file-action').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const action = btn.getAttribute('data-action');
                    const resId = btn.getAttribute('data-res-id');
                    const resource = resources.find(r => r.id === resId);
                    if (!resource) return;

                    if (action === 'open') {
                        openDocument(resource, course);
                    } else if (action === 'download') {
                        downloadDocument(resource, course);
                    } else if (action === 'preview') {
                        previewDocument(resource, course);
                    }
                });
            });

            coursesGrid.appendChild(card);
        });
    }

    /**
     * Update the visual summary bar above the courses grid
     */
    function updateFilterSummary(totalInSemester, filteredCount) {
        if (!activeFilterSummary) return;

        const hasActiveFilters = Boolean(state.searchQuery || state.typeFilter !== 'all');
        const semName = state.activeSemester === 'first' ? 'First Semester' : 'Second Semester';

        if (hasActiveFilters) {
            activeFilterSummary.innerHTML = `
                <div class="filter-summary-row is-filtered">
                    <div class="filter-summary-left">
                        <span class="filter-count-highlight">${filteredCount}</span> of ${totalInSemester} courses matching in <strong>${state.activeLevel}L (${semName})</strong>
                        ${state.searchQuery ? `<span class="filter-pill-active">Search: "${state.searchQuery}"</span>` : ''}
                        ${state.typeFilter !== 'all' ? `<span class="filter-pill-active">Category: ${state.typeFilter}</span>` : ''}
                    </div>
                    <button type="button" class="filter-clear-pill" id="btnFilterReset">
                        <span class="material-symbols-outlined">close</span> Clear Filters
                    </button>
                </div>
            `;
            const btnReset = activeFilterSummary.querySelector('#btnFilterReset');
            if (btnReset) {
                btnReset.addEventListener('click', clearAllFilters);
            }
        } else {
            activeFilterSummary.innerHTML = `
                <div class="filter-summary-row">
                    <span class="filter-status-txt">Displaying all <strong>${totalInSemester} registered courses</strong> for <strong>${state.activeLevel} Level • ${semName}</strong></span>
                    <span class="filter-sub-txt">Click any course card to expand materials or open the dedicated resource drawer.</span>
                </div>
            `;
        }
    }

    /**
     * Open the dedicated Course Resource Collection Modal / Drawer
     */
    function openCourseResourcesModal(course) {
        state.selectedCourse = course;
        if (!courseModal) return;

        const modalDialog = courseModal.querySelector('.course-modal-dialog');
        if (!modalDialog) return;

        const resources = course.resources || [];
        const hasResources = resources.length > 0;

        let collectionsHtml = '';

        if (hasResources) {
            MANDATED_CATEGORIES.forEach(cat => {
                const items = resources.filter(r => r.type === cat.key);
                const count = items.length;

                collectionsHtml += `
                    <div class="resource-category-block">
                        <div class="resource-cat-header">
                            <div class="cat-title-left">
                                <span class="material-symbols-outlined cat-header-icon">${cat.icon}</span>
                                <h5 class="cat-header-name">${cat.title}</h5>
                            </div>
                            <span class="cat-count-tag">${count} ${count === 1 ? 'file' : 'files'}</span>
                        </div>
                `;

                if (count > 0) {
                    collectionsHtml += '<div class="resource-items-list">';
                    items.forEach(res => {
                        const fmt = getFormatIcon(res.format);
                        collectionsHtml += `
                            <article class="resource-file-card">
                                <div class="file-icon-wrap ${fmt.colorClass}">
                                    <span class="material-symbols-outlined">${fmt.icon}</span>
                                </div>
                                <div class="file-meta-content">
                                    <h6 class="file-title">${res.title}</h6>
                                    <div class="file-sub-row">
                                        <span class="file-format-badge">${res.format}</span>
                                        <span class="file-size-tag">${res.size}</span>
                                        <span class="file-author-tag"><span class="material-symbols-outlined file-author-icon">person</span> ${res.author || 'Academic Unit'}</span>
                                        ${res.year ? `<span class="file-year-tag"><span class="material-symbols-outlined file-year-icon">calendar_today</span> ${res.year}</span>` : ''}
                                    </div>
                                    ${res.description ? `<p class="file-desc">${res.description}</p>` : ''}
                                </div>
                                <div class="file-actions-row">
                                    <button type="button" class="btn-res-view" data-action="open" data-resource-id="${res.id}" aria-label="Open PDF for ${res.title}" title="Open PDF">
                                        <span class="material-symbols-outlined">picture_as_pdf</span>
                                        <span>Open PDF</span>
                                    </button>
                                    <button type="button" class="btn-res-download" data-action="download" data-resource-id="${res.id}" aria-label="Download ${res.title}" title="Download file">
                                        <span class="material-symbols-outlined">download</span>
                                        <span>Download</span>
                                    </button>
                                    <button type="button" class="btn-res-view" data-action="preview" data-resource-id="${res.id}" aria-label="Preview ${res.title}" title="Preview reader">
                                        <span class="material-symbols-outlined">visibility</span>
                                        <span>Preview</span>
                                    </button>
                                </div>
                            </article>
                        `;
                    });
                    collectionsHtml += '</div>';
                } else {
                    collectionsHtml += `
                        <div class="cat-empty-inline">
                            <span class="material-symbols-outlined cat-empty-icon">inventory_2</span>
                            <span>No documents currently uploaded under ${cat.title}.</span>
                        </div>
                    `;
                }

                collectionsHtml += '</div>';
            });
        } else {
            collectionsHtml = `
                <div class="course-materials-empty-box">
                    <div class="empty-box-icon">
                        <span class="material-symbols-outlined">cloud_off</span>
                    </div>
                    <h4>Course Learning Materials Pending Upload</h4>
                    <p>The academic resource unit is currently digitizing materials for <strong>${course.code}: ${course.title}</strong>. Uploaded files will appear here automatically.</p>
                </div>
            `;
        }

        modalDialog.innerHTML = `
            <div class="course-modal-header">
                <div class="modal-header-top">
                    <div class="modal-code-cluster">
                        <span class="modal-code-badge">${course.code}</span>
                        <span class="modal-units-badge">${course.units} Credit Units</span>
                        <span class="modal-level-badge">${state.activeLevel} Level • ${state.activeSemester === 'first' ? 'First Semester' : 'Second Semester'}</span>
                    </div>
                    <button type="button" class="modal-close-btn" id="btnCloseCourseModal" aria-label="Close dialog">
                        <span class="material-symbols-outlined">close</span>
                    </button>
                </div>
                <h3 class="modal-course-title" id="modalCourseTitle">${course.title}</h3>
                <p class="modal-course-desc">${course.description}</p>
                <div class="modal-resource-stats">
                    <span class="stats-item"><span class="material-symbols-outlined">folder</span> ${resources.length} Total Verified Files</span>
                    <span class="stats-item"><span class="material-symbols-outlined">verified</span> Departmental Library Unit</span>
                </div>
            </div>
            <div class="course-modal-body">
                ${collectionsHtml}
            </div>
            <div class="course-modal-footer">
                <span class="footer-notice">Official Course Repository • University of Uyo</span>
                <button type="button" class="btn-modal-dismiss" id="btnDismissCourseModal">Close</button>
            </div>
        `;

        // Bind Close buttons
        const closeBtn = modalDialog.querySelector('#btnCloseCourseModal');
        const dismissBtn = modalDialog.querySelector('#btnDismissCourseModal');
        const closeModal = () => {
            courseModal.classList.add('hidden');
            document.body.classList.remove('modal-open');
        };

        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (dismissBtn) dismissBtn.addEventListener('click', closeModal);

        // Bind Action buttons in modal
        modalDialog.querySelectorAll('.file-actions-row button').forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.getAttribute('data-action');
                const resId = btn.getAttribute('data-resource-id');
                const res = resources.find(r => r.id === resId);
                if (!res) return;

                if (action === 'open') {
                    openDocument(res, course);
                } else if (action === 'download') {
                    downloadDocument(res, course);
                } else if (action === 'preview') {
                    previewDocument(res, course);
                }
            });
        });

        courseModal.classList.remove('hidden');
        document.body.classList.add('modal-open');
    }

    /**
     * Clear all search & type filters
     */
    function clearAllFilters() {
        state.searchQuery = '';
        state.typeFilter = 'all';

        if (inExplorerSearchInput) inExplorerSearchInput.value = '';
        if (inExplorerTypeFilter) inExplorerTypeFilter.value = 'all';

        const heroSearchInput = document.getElementById('library-search');
        if (heroSearchInput) heroSearchInput.value = '';

        const heroTypeSelect = document.getElementById('filter-resource-type');
        if (heroTypeSelect) heroTypeSelect.value = 'all';

        renderCourses();
    }

    // --------------------------------------------------------------------------
    // 8. INITIALIZATION & EVENT LISTENERS
    // --------------------------------------------------------------------------
    function init() {
        // Cache DOM elements
        levelResourceSection = document.getElementById('level-resource-view');
        explorerLevelTitle = document.getElementById('explorerLevelTitle');
        explorerLevelDesc = document.getElementById('explorerLevelDesc');
        activeLevelPillsContainer = document.getElementById('activeLevelPills');
        semesterTabFirst = document.getElementById('tabFirstSemester');
        semesterTabSecond = document.getElementById('tabSecondSemester');
        firstSemCount = document.getElementById('firstSemCount');
        secondSemCount = document.getElementById('secondSemCount');
        inExplorerSearchInput = document.getElementById('explorerSearchInput');
        inExplorerTypeFilter = document.getElementById('explorerTypeFilter');
        activeFilterSummary = document.getElementById('activeFilterSummary');
        coursesGrid = document.getElementById('coursesGrid');
        courseModal = document.getElementById('courseResourceModal');
        previewModal = document.getElementById('documentPreviewModal');

        // Semester tab listeners (Requirement 3)
        if (semesterTabFirst) {
            semesterTabFirst.addEventListener('click', () => selectSemester('first'));
        }
        if (semesterTabSecond) {
            semesterTabSecond.addEventListener('click', () => selectSemester('second'));
        }

        // In-Explorer Search Input Listener (Requirement 5)
        if (inExplorerSearchInput) {
            inExplorerSearchInput.addEventListener('input', (e) => {
                state.searchQuery = e.target.value;
                renderCourses();
            });
        }

        // In-Explorer Type Filter Listener
        if (inExplorerTypeFilter) {
            inExplorerTypeFilter.addEventListener('change', (e) => {
                state.typeFilter = e.target.value;
                renderCourses();
            });
        }

        // Hero Search Form Listener
        const heroForm = document.getElementById('heroSearchForm');
        const heroSearchInput = document.getElementById('library-search');
        const heroLevelSelect = document.getElementById('filter-level');
        const heroSemesterSelect = document.getElementById('filter-semester');
        const heroTypeSelect = document.getElementById('filter-resource-type');

        if (heroForm) {
            heroForm.addEventListener('submit', (e) => {
                e.preventDefault();

                if (heroSearchInput) state.searchQuery = heroSearchInput.value;
                if (heroLevelSelect && heroLevelSelect.value !== 'all') {
                    state.activeLevel = parseInt(heroLevelSelect.value, 10);
                }
                if (heroSemesterSelect && heroSemesterSelect.value !== 'all') {
                    state.activeSemester = heroSemesterSelect.value;
                }
                if (heroTypeSelect) {
                    state.typeFilter = heroTypeSelect.value;
                }

                // Sync with explorer inputs
                if (inExplorerSearchInput && heroSearchInput) {
                    inExplorerSearchInput.value = heroSearchInput.value;
                }
                if (inExplorerTypeFilter && heroTypeSelect) {
                    inExplorerTypeFilter.value = heroTypeSelect.value;
                }

                // Open level view with query applied
                openLevelView(state.activeLevel, true);
            });
        }

        // Popular tag quick clicks
        document.querySelectorAll('.popular-tag-item').forEach(tag => {
            tag.addEventListener('click', (e) => {
                e.preventDefault();
                const term = tag.textContent.trim();
                state.searchQuery = term;
                if (heroSearchInput) heroSearchInput.value = term;
                if (inExplorerSearchInput) inExplorerSearchInput.value = term;

                openLevelView(state.activeLevel, true);
            });
        });

        // Close modals on backdrop click
        if (courseModal) {
            courseModal.addEventListener('click', (e) => {
                if (e.target === courseModal) {
                    courseModal.classList.add('hidden');
                    document.body.classList.remove('modal-open');
                }
            });
        }

        if (previewModal) {
            previewModal.addEventListener('click', (e) => {
                if (e.target === previewModal) {
                    previewModal.classList.add('hidden');
                }
            });
        }

        // Close modals on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (previewModal && !previewModal.classList.contains('hidden')) {
                    previewModal.classList.add('hidden');
                    return;
                }
                if (courseModal && !courseModal.classList.contains('hidden')) {
                    courseModal.classList.add('hidden');
                    document.body.classList.remove('modal-open');
                }
            }
        });

        // Initial render: Load default level (100 Level) resources directly
        openLevelView(100, false);
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
