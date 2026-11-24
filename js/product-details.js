/**
 * ASK Elevators - Product Details Page Handler
 * Renders dedicated single-product detail page with photo on medial side & detailed info on side
 */

const PRODUCT_DATABASE = {
    'passenger-01': {
        id: 'passenger-01',
        category: 'passenger',
        categoryName: 'Passenger Lifts',
        categoryHref: 'products-&-services.html#passenger',
        tag: 'Commercial & Residential',
        title: 'Deluxe Stainless Steel & Wood Finish Passenger Elevator',
        design: 'Design 01',
        type: 'Passenger Lift',
        image: 'assets/images/products/passenger-lift-ask-elevators.webp',
        desc: 'Engineered for smooth, jerk-free vertical transit with premium architectural hairline stainless steel, ambient warm LED ceiling panels, rich natural wood laminate accents, and precision microprocessor controls. Designed to enhance the prestige of premium residential bungalows, corporate towers, and commercial complexes across Pune.',
        specs: [
            { icon: 'users', label: 'Capacity', val: '4–20 Passengers (272 kg – 1360 kg)' },
            { icon: 'gauge', label: 'Max Speed', val: 'Up to 2.5 m/s' },
            { icon: 'cpu', label: 'Drive Type', val: 'Permanent Magnet Synchronous (PMSM) / VVVF' },
            { icon: 'shield', label: 'Door System', val: 'Automatic Center Opening Sliding Doors' },
            { icon: 'layers', label: 'Cabin Material', val: '304 Hairline Stainless Steel & Wood Finish' },
            { icon: 'sun', label: 'Lighting', val: 'Ambient Warm LED Diffused Ceiling Panels' },
            { icon: 'zap', label: 'Energy Saving', val: 'Up to 40% Conservation via Regenerative Drive' },
            { icon: 'check-circle', label: 'Standards', val: 'IS 14665 Compliant Safety Standards' }
        ],
        highlights: [
            '<strong>VVVF Closed-Loop Vector Drive:</strong> Whisper-quiet operation and smooth acceleration/deceleration with zero jerk.',
            '<strong>154-Beam Infrared Light Curtain:</strong> Full-height multi-beam sensors prevent door strikes on passengers and luggage.',
            '<strong>Automatic Rescue Device (ARD):</strong> Safely lands cabin to nearest floor and opens doors automatically during power cuts.',
            '<strong>Emergency Cabin Alarm & Intercom:</strong> 24/7 direct cabin-to-ground two-way emergency communication system.',
            '<strong>Microprocessor Group Control:</strong> Intelligent traffic dispatching ensures minimum waiting times during peak traffic.',
            '<strong>Local Pune Service Team:</strong> 24/7 emergency breakdown support and certified technicians stationed locally.'
        ],
        quoteProduct: 'passenger'
    },
    'passenger-02': {
        id: 'passenger-02',
        category: 'passenger',
        categoryName: 'Passenger Lifts',
        categoryHref: 'products-&-services.html#passenger',
        tag: 'Panoramic Glass Elegance',
        title: 'Capsule Panoramic Glass Elevator',
        design: 'Design 02',
        type: 'Capsule Lift',
        image: 'assets/images/products/capsule-panoramic-lift-ask-elevators.webp',
        desc: 'Architecturally striking glass-walled capsule elevator offering breathtaking 180° to 360° panoramic sightseeing views. Ideal for shopping malls, luxury hotels, corporate headquarters, and upscale private residences in Pune.',
        specs: [
            { icon: 'users', label: 'Capacity', val: '6–26 Passengers (408 kg – 1768 kg)' },
            { icon: 'gauge', label: 'Max Speed', val: '1.0 m/s to 2.5 m/s' },
            { icon: 'cpu', label: 'Drive Type', val: 'Gearless PMSM Energy Saver' },
            { icon: 'shield', label: 'Glass Specs', val: 'Multi-Layer Laminated Toughened Safety Glass' },
            { icon: 'layers', label: 'Framework', val: 'Gold / Hairline 304 Stainless Steel' },
            { icon: 'sun', label: 'Illumination', val: 'Integrated Under-Cabin & Ring LED Lighting' },
            { icon: 'zap', label: 'Energy Saving', val: 'Eco Sleep Mode & Regenerative Drive' },
            { icon: 'check-circle', label: 'Application', val: 'Iconic Façade & Atrium Feature' }
        ],
        highlights: [
            '<strong>180°–360° Panoramic Sightseeing:</strong> High-transparency curved safety glass walls creating an iconic architectural statement.',
            '<strong>Acoustic & Thermal Insulation:</strong> Double laminated safety glass eliminates outdoor vibration and shaft noise.',
            '<strong>Full-Height Infrared Sensors:</strong> Smart door protection ensuring complete safety for families and visitors.',
            '<strong>ARD Battery Backup:</strong> Automatic floor evacuation during unexpected power interruptions.',
            '<strong>Designer Fixtures:</strong> Premium touch button panels, digital position indicators, and voice synthesizer.'
        ],
        quoteProduct: 'capsule'
    },
    'mrl-01': {
        id: 'mrl-01',
        category: 'mrl',
        categoryName: 'M.R.L Elevators',
        categoryHref: 'products-&-services.html#mrl',
        tag: 'Eco-Smart & Machine Room-Less',
        title: 'Permanent Magnet Gearless MRL Elevator',
        design: 'Design 01',
        type: 'M.R.L Lift',
        image: 'assets/images/products/mrl-lift-ask-elevators.webp',
        desc: 'Eliminates the bulky rooftop machine room by mounting a compact, whisper-quiet gearless PMSM motor inside the hoistway, freeing valuable rooftop terrace space and saving up to 40% on monthly electrical bills.',
        specs: [
            { icon: 'users', label: 'Capacity', val: '4–16 Passengers (272 kg – 1088 kg)' },
            { icon: 'gauge', label: 'Max Speed', val: '1.0 m/s to 1.75 m/s' },
            { icon: 'cpu', label: 'Motor', val: 'Permanent Magnet Synchronous (PMSM) Gearless' },
            { icon: 'layers', label: 'Headroom', val: 'Reduced Overhead Requirement (3600 mm)' },
            { icon: 'shield', label: 'Shaft Efficiency', val: '100% Hoistway Internal Placement' },
            { icon: 'zap', label: 'Energy Efficiency', val: 'Up to 40% Electricity Savings' }
        ],
        highlights: [
            '<strong>Zero Rooftop Machine Room:</strong> Preserves penthouse views and rooftop terrace recreation space.',
            '<strong>Grease-Free PMSM Traction:</strong> Eco-friendly gearless technology requiring zero motor oil lubricants.',
            '<strong>Whisper-Quiet Transit (<50dB):</strong> High-precision roller guide rails prevent vibration transmission.',
            '<strong>Integrated Rescue Device:</strong> Automatic floor levelling in emergency power outage scenarios.'
        ],
        quoteProduct: 'mrl'
    },
    'mrl-02': {
        id: 'mrl-02',
        category: 'mrl',
        categoryName: 'M.R.L Elevators',
        categoryHref: 'products-&-services.html#mrl',
        tag: 'Compact Hoistway',
        title: 'Low-Headroom Architectural MRL Cabin',
        design: 'Design 02',
        type: 'M.R.L Modern',
        image: 'assets/images/products/mrl-modern-elevator-ask-elevators.webp',
        desc: 'Custom engineered for tight shafts with reduced overhead and shallow pit depths. Equipped with regenerative braking, ultra-smooth roller guide rails, and sleek dot-matrix COP fixtures.',
        specs: [
            { icon: 'users', label: 'Capacity', val: '4–10 Passengers' },
            { icon: 'gauge', label: 'Speed', val: 'Up to 1.5 m/s' },
            { icon: 'cpu', label: 'Drive', val: 'Compact Gearless Hoistway Drive' },
            { icon: 'shield', label: 'Pit Depth', val: 'Shallow Pit Friendly (1200 mm)' }
        ],
        highlights: [
            '<strong>Architectural Flexibility:</strong> Fits into tight architectural spaces without costly civil shaft alterations.',
            '<strong>Microprocessor Collective:</strong> Smooth dispatch algorithm minimizing wait and travel intervals.'
        ],
        quoteProduct: 'mrl_modern'
    },
    'residential-01': {
        id: 'residential-01',
        category: 'residential',
        categoryName: 'Residential Lifts',
        categoryHref: 'products-&-services.html#residential',
        tag: 'Private Residence Luxury',
        title: 'Panoramic Glass Home Bungalow Lift',
        design: 'Design 01',
        type: 'Home Lift',
        image: 'assets/images/products/residential-home-elevator-ask-elevators.webp',
        desc: 'Architectural residential glass lift engineered for villas, row houses, and duplex homes. Operates efficiently on standard single-phase 230V household power with zero shaft pit requirements.',
        specs: [
            { icon: 'users', label: 'Capacity', val: '2–6 Persons (200 kg – 450 kg)' },
            { icon: 'gauge', label: 'Speed', val: '0.3 m/s to 0.5 m/s' },
            { icon: 'zap', label: 'Power Supply', val: 'Single Phase 230V (Domestic Power)' },
            { icon: 'shield', label: 'Pit Depth', val: 'Zero Pit / Shallow 150mm Pit' }
        ],
        highlights: [
            '<strong>Plug & Play Domestic Supply:</strong> Plugs directly into standard household single-phase electrical supply.',
            '<strong>Battery Emergency Egress:</strong> Guarantees automatic descent and door opening even in total power failure.',
            '<strong>Child & Senior Safety:</strong> Smooth jerk-free gentle start and stop for elderly family members.'
        ],
        quoteProduct: 'residential'
    },
    'residential-02': {
        id: 'residential-02',
        category: 'residential',
        categoryName: 'Residential Lifts',
        categoryHref: 'products-&-services.html#residential',
        tag: 'Minimal Footprint',
        title: 'Compact Villa Designer Wood & Glass Cabin',
        design: 'Design 02',
        type: 'Villa Lift',
        image: 'assets/images/products/villa-designer-lift-ask-elevators.webp',
        desc: 'Space-saving residential cabin fitting inside stairwell voids or outdoor glass shafts. Features gentle start-stop transitions, child safety interlocks, and voice prompt assistance.',
        specs: [
            { icon: 'users', label: 'Capacity', val: '2–4 Persons' },
            { icon: 'gauge', label: 'Drive', val: 'Smooth Traction / Hydraulic' },
            { icon: 'shield', label: 'Safety', val: 'Child Safety Interlocks & Key Switch' }
        ],
        highlights: [
            '<strong>Stairwell Void Friendly:</strong> Utilizes unused central staircase spaces without altering structural walls.',
            '<strong>Ultra-Quiet Transit:</strong> Acoustically insulated cabin panels for undisturbed home quietness.'
        ],
        quoteProduct: 'residential_villa'
    },
    'hydraulic-01': {
        id: 'hydraulic-01',
        category: 'hydraulic',
        categoryName: 'Hydraulic Lifts',
        categoryHref: 'products-&-services.html#hydraulic',
        tag: 'Low Pit & Overhead Solution',
        title: 'Electro-Hydraulic Precision Passenger Elevator',
        design: 'Design 01',
        type: 'Hydraulic Passenger',
        image: 'assets/images/products/hydraulic-lift-ask-elevators.webp',
        desc: 'Operated by heavy-duty hydraulic power units with precision proportional valves. Ideal for low-rise buildings, private homes, and heritage properties where overhead clearance is limited.',
        specs: [
            { icon: 'users', label: 'Capacity', val: '4–13 Passengers' },
            { icon: 'gauge', label: 'Speed', val: '0.4 m/s to 0.63 m/s' },
            { icon: 'cpu', label: 'Power Unit', val: 'Submerged Motor & Blain Proportional Valves' },
            { icon: 'shield', label: 'Headroom', val: 'Ultra-Low Headroom Friendly' }
        ],
        highlights: [
            '<strong>No Rooftop Load:</strong> All structural loads rest directly on the ground floor foundation.',
            '<strong>Automatic Manual Descent:</strong> Simple manual valve release safely brings car down without electricity.'
        ],
        quoteProduct: 'hydraulic'
    },
    'hydraulic-02': {
        id: 'hydraulic-02',
        category: 'hydraulic',
        categoryName: 'Hydraulic Lifts',
        categoryHref: 'products-&-services.html#hydraulic',
        tag: 'Industrial Strength',
        title: 'Direct-Acting Industrial Hydraulic Goods Lift',
        design: 'Design 02',
        type: 'Heavy Hydraulic',
        image: 'assets/images/products/heavy-hydraulic-goods-lift-ask-elevators.webp',
        desc: 'Heavy-tonnage hydraulic freight lift engineered for factory floors, automotive workshops, and warehouses handling bulky equipment and pallet trolleys.',
        specs: [
            { icon: 'layers', label: 'Payload', val: '1,000 kg to 5,000 kg' },
            { icon: 'shield', label: 'Floor Level', val: 'Anti-Creep Electronic Levelling' }
        ],
        highlights: [
            '<strong>Rupture Valve Safety:</strong> Immediate pipe rupture check prevents any uncontrolled car descent.',
            '<strong>Heavy Structural Steel:</strong> Reinforced chequered plate steel platform built for forklift loading.'
        ],
        quoteProduct: 'heavy_hydraulic'
    },
    'goods-01': {
        id: 'goods-01',
        category: 'goods',
        categoryName: 'Goods Lifts',
        categoryHref: 'products-&-services.html#goods',
        tag: 'Heavy Cargo & Pallets',
        title: 'Heavy-Duty Industrial Cage Goods Lift',
        design: 'Design 01',
        type: 'Goods Lift',
        image: 'assets/images/products/goods-lift-ask-elevators.webp',
        desc: 'Industrial freight lift featuring heavy gauge steel enclosures, non-slip chequered flooring, and reinforced collapsible / bi-parting doors for demanding manufacturing facilities.',
        specs: [
            { icon: 'layers', label: 'Payload', val: '500 kg to 5,000 kg' },
            { icon: 'shield', label: 'Enclosure', val: 'Heavy Gauge Wire Mesh / Steel Sheet' }
        ],
        highlights: [
            '<strong>Forklift & Pallet Rated:</strong> Reinforced structural underframe resists concentrated point loads.',
            '<strong>Interlocked Safety Gates:</strong> Hoistway doors cannot open unless car is stationary at landing.'
        ],
        quoteProduct: 'goods'
    },
    'goods-02': {
        id: 'goods-02',
        category: 'goods',
        categoryName: 'Goods Lifts',
        categoryHref: 'products-&-services.html#goods',
        tag: 'Warehouse & Logistics',
        title: 'Warehouse Freight & Pallet Cargo Elevator',
        design: 'Design 02',
        type: 'Freight Elevator',
        image: 'assets/images/products/freight-elevator-warehouse-ask-elevators.webp',
        desc: 'Enclosed goods elevator optimized for e-commerce distribution hubs, pharmaceutical warehouses, and multi-storey industrial plants.',
        specs: [
            { icon: 'layers', label: 'Payload', val: '1,000 kg to 4,000 kg' },
            { icon: 'gauge', label: 'Speed', val: '0.35 m/s to 0.75 m/s' }
        ],
        highlights: [
            '<strong>Heavy Bumper Strips:</strong> 304 SS bump protection prevents wall damage from rolling carts.',
            '<strong>Overload Alarm:</strong> Digital strain gauge monitors load threshold continuously.'
        ],
        quoteProduct: 'freight'
    },
    'hospital-01': {
        id: 'hospital-01',
        category: 'hospital',
        categoryName: 'Hospital Stretcher',
        categoryHref: 'products-&-services.html#hospital',
        tag: 'Healthcare Transit',
        title: 'Deep-Cabin Medical Stretcher & Bed Elevator',
        design: 'Design 01',
        type: 'Hospital Stretcher',
        image: 'assets/images/products/hospital-stretcher-lift-ask-elevators.webp',
        desc: 'Specially dimensioned to accommodate hospital stretchers, intensive care ICU beds, wheelchairs, and attending medical personnel with micro-levelling accuracy.',
        specs: [
            { icon: 'users', label: 'Capacity', val: '15 to 26 Persons (1020 kg – 1768 kg)' },
            { icon: 'shield', label: 'Levelling', val: 'Jerk-Free Levelling within ±3mm' },
            { icon: 'cpu', label: 'Special Mode', val: 'Code-Blue Priority Emergency Mode' }
        ],
        highlights: [
            '<strong>Jerk-Free ±3mm Levelling:</strong> Zero threshold bump ensures smooth rolling for post-surgery patients.',
            '<strong>Code-Blue Emergency Override:</strong> Medical staff key bypasses landing calls in critical emergencies.'
        ],
        quoteProduct: 'hospital'
    },
    'hospital-02': {
        id: 'hospital-02',
        category: 'hospital',
        categoryName: 'Hospital Stretcher',
        categoryHref: 'products-&-services.html#hospital',
        tag: 'Sterile & Anti-Bacterial',
        title: 'Trauma Center Sanitized Medical Elevator',
        design: 'Design 02',
        type: 'ICU & Trauma',
        image: 'assets/images/products/hospital-trauma-lift-ask-elevators.webp',
        desc: 'Features antimicrobial stainless steel walls, wide telescopic automatic doors, bump protection bumpers, and infrared light curtains that prevent door strikes on beds.',
        specs: [
            { icon: 'shield', label: 'Hygiene', val: 'Antimicrobial Hairline Stainless Steel' },
            { icon: 'layers', label: 'Doors', val: 'Telescopic Wide Center Opening' }
        ],
        highlights: [
            '<strong>Sanitized Environment:</strong> Easy-to-sterilize surfaces conforming to NABH healthcare facility guidelines.',
            '<strong>Full-Height Light Curtain:</strong> Protects medical lines, IV poles, and equipment during transit.'
        ],
        quoteProduct: 'hospital_icu'
    },
    'parking-01': {
        id: 'parking-01',
        category: 'parking',
        categoryName: 'Car Parking System',
        categoryHref: 'products-&-services.html#parking',
        tag: 'Smart Space Multiplier',
        title: 'Automated Multi-Level Stack Car Parking',
        design: 'Design 01',
        type: 'Stack Parking',
        image: 'assets/images/products/stack-car-parking-system-ask-elevators.webp',
        desc: 'Doubles or triples vehicle parking capacity on identical ground footprints using heavy structural steel frames, hydraulic scissor lifts, and automated push-button control.',
        specs: [
            { icon: 'layers', label: 'Density', val: '2x to 3x Parking Density' },
            { icon: 'shield', label: 'Vehicles', val: 'Suits Sedans & Heavy SUVs (up to 2,600 kg)' },
            { icon: 'cpu', label: 'Safety', val: 'Mechanical Anti-Fall Safety Interlocks' }
        ],
        highlights: [
            '<strong>Double Space Yield:</strong> Converts single parking slot into 2 or 3 independent vehicle bays.',
            '<strong>Anti-Fall Mechanical Locks:</strong> Ensures complete security of elevated vehicles under all conditions.'
        ],
        quoteProduct: 'parking_stack'
    },
    'escalators-01': {
        id: 'escalators-01',
        category: 'escalators',
        categoryName: 'Escalators',
        categoryHref: 'products-&-services.html#escalators',
        tag: 'High Foot-Traffic Retail',
        title: 'Heavy-Duty Commercial Shopping Mall Escalators',
        design: 'Design 01',
        type: 'Mall Escalator',
        image: 'assets/images/products/commercial-escalator-ask-elevators.webp',
        desc: 'Featuring crystal glass balustrades, integrated skirt LED lighting, yellow border stainless steel safety steps, and intelligent micro-step variable frequency eco drives.',
        specs: [
            { icon: 'gauge', label: 'Inclination', val: '30° / 35° Inclination' },
            { icon: 'users', label: 'Traffic', val: 'Up to 9,000 Persons / Hour' },
            { icon: 'sun', label: 'Lighting', val: 'LED Skirt & Handrail Illumination' }
        ],
        highlights: [
            '<strong>Variable Eco Speed:</strong> Automatic sensor reduces speed when empty, saving up to 50% idle energy.',
            '<strong>Skirt & Comb Safety Switches:</strong> Immediate automatic stop if any object enters step comb teeth.'
        ],
        quoteProduct: 'escalator_mall'
    },
    'dumbwaiter-01': {
        id: 'dumbwaiter-01',
        category: 'dumbwaiter',
        categoryName: 'Dumb Waiter',
        categoryHref: 'products-&-services.html#dumbwaiter',
        tag: 'Hotels & Hospitality',
        title: 'Food & Kitchen Service Dumb Waiter',
        design: 'Design 01',
        type: 'Restaurant Dumbwaiter',
        image: 'assets/images/products/dumb-waiter-food-lift-ask-elevators.webp',
        desc: 'Food-grade stainless steel 304 service lift transferring hot dishes, cutlery, and kitchen inventory between multi-tier restaurant and hotel floors.',
        specs: [
            { icon: 'layers', label: 'Payload', val: '50 kg to 250 kg' },
            { icon: 'shield', label: 'Material', val: 'Food-Grade Stainless Steel 304' }
        ],
        highlights: [
            '<strong>Hygienic Removable Shelves:</strong> Easy wash down surfaces compliant with FSSAI hygiene standards.',
            '<strong>Bi-Parting Vertical Doors:</strong> Counterweighted vertical sliding doors optimize kitchen floor room.'
        ],
        quoteProduct: 'dumbwaiter'
    },
    'dumbwaiter-02': {
        id: 'dumbwaiter-02',
        category: 'dumbwaiter',
        categoryName: 'Dumb Waiter',
        categoryHref: 'products-&-services.html#dumbwaiter',
        tag: 'Hospitals, Labs & Banks',
        title: 'Commercial Document & Medical Specimen Dumbwaiter',
        design: 'Design 02',
        type: 'Compact Service Lift',
        image: 'assets/images/products/commercial-dumbwaiter-lift-ask-elevators.webp',
        desc: 'Compact vertical dumbwaiter for transferring pathology lab specimens, pharmacy medicines, legal documents, and currency across corporate buildings.',
        specs: [
            { icon: 'layers', label: 'Payload', val: '50 kg to 150 kg' },
            { icon: 'shield', label: 'Security', val: 'Key-Locked Floor Call Stations' }
        ],
        highlights: [
            '<strong>Secure Transit:</strong> Prevents unauthorized access to sensitive documents and medical supplies.'
        ],
        quoteProduct: 'dumbwaiter_office'
    },
    'service-01': {
        id: 'service-01',
        category: 'service',
        categoryName: 'Lift Service',
        categoryHref: 'products-&-services.html#service',
        tag: 'Zero-Downtime Care',
        title: 'Scheduled Preventive Maintenance & Safety Inspection',
        design: 'Design 01',
        type: 'Preventive Service',
        image: 'assets/images/products/lift-service-engineer-ask-elevators.webp',
        desc: 'Rigorous multi-point preventive safety audits covering brake assemblies, rope tensions, safety switches, governor calibrations, and door sensor alignments.',
        specs: [
            { icon: 'shield', label: 'Audit', val: '54-Point Mandatory Inspection' },
            { icon: 'cpu', label: 'Frequency', val: 'Monthly / Bi-Monthly Visits' }
        ],
        highlights: [
            '<strong>Certified Engineers:</strong> Experienced elevator technicians performing precision safety tuning.',
            '<strong>Compliance Logs:</strong> Full inspection reports submitted for Maharashtra Lift Inspector compliance.'
        ],
        quoteProduct: 'service_amc'
    },
    'service-02': {
        id: 'service-02',
        category: 'service',
        categoryName: 'Lift Service',
        categoryHref: 'products-&-services.html#service',
        tag: 'Rapid Response Pune',
        title: '24/7 Emergency Breakdown & Diagnostic Support',
        design: 'Design 02',
        type: 'Emergency Support',
        image: 'assets/images/products/emergency-elevator-breakdown-service-ask-elevators.webp',
        desc: 'Emergency passenger rescue and breakdown rectification helpline operating 24 hours a day, 365 days a year across Pune, PCMC, and surrounding industrial belts.',
        specs: [
            { icon: 'gauge', label: 'Response Time', val: 'Under 30–45 Mins in Pune' },
            { icon: 'shield', label: 'Availability', val: '24 Hours / 7 Days a Week' }
        ],
        highlights: [
            '<strong>Rapid Breakdown Attendance:</strong> Mobile service vans stocked with essential emergency spares.',
            '<strong>Direct Hotlines:</strong> Speak immediately to senior technical controllers.'
        ],
        quoteProduct: 'emergency_service'
    },
    'modification-01': {
        id: 'modification-01',
        category: 'modification',
        categoryName: 'Lift Modification',
        categoryHref: 'products-&-services.html#modification',
        tag: 'Control Modernization',
        title: 'Microprocessor & VVVF Drive Modernization Package',
        design: 'Design 01',
        type: 'Controller Retrofit',
        image: 'assets/images/products/elevator-controller-modernization-ask-elevators.webp',
        desc: 'Upgrade aging relay logic panels to contemporary 32-bit digital microprocessor controllers with integrated closed-loop VVVF drives to eliminate breakdowns and cut power consumption.',
        specs: [
            { icon: 'cpu', label: 'Control', val: '32-Bit Microprocessor Controller' },
            { icon: 'zap', label: 'Power Reduction', val: 'Up to 35% Electricity Savings' }
        ],
        highlights: [
            '<strong>Zero Breakdown Relays:</strong> Solid-state digital logic replaces failure-prone mechanical relays.',
            '<strong>Feather-Touch Car Stations:</strong> Modern digital LED push buttons and dot-matrix displays.'
        ],
        quoteProduct: 'controller_modernization'
    },
    'modification-02': {
        id: 'modification-02',
        category: 'modification',
        categoryName: 'Lift Modification',
        categoryHref: 'products-&-services.html#modification',
        tag: 'Safety & Aesthetics',
        title: 'Automatic Door Conversion & Cabin Overhaul',
        design: 'Design 02',
        type: 'Door Conversion',
        image: 'assets/images/products/automatic-elevator-doors-ask-elevators.webp',
        desc: 'Convert hazardous manual collapsible gates to modern automatic stainless steel sliding doors with full-height infrared safety sensors and designer cabin wall panels.',
        specs: [
            { icon: 'shield', label: 'Door System', val: 'Auto Sliding Doors with VVVF Operator' },
            { icon: 'layers', label: 'Safety', val: 'Full-Height Infrared Light Curtain' }
        ],
        highlights: [
            '<strong>Eliminates Manual Gates:</strong> Upgrades old lifts to modern apartment complex safety standards.',
            '<strong>Complete Aesthetic Refurbishment:</strong> New ceiling, flooring, handrails, and lighting.'
        ],
        quoteProduct: 'door_conversion'
    },
    'maintenance-01': {
        id: 'maintenance-01',
        category: 'maintenance',
        categoryName: 'Lift Maintenance',
        categoryHref: 'products-&-services.html#maintenance',
        tag: 'Full Care Contract',
        title: 'Comprehensive AMC Maintenance Package',
        design: 'Design 01',
        type: 'Maintenance AMC',
        image: 'assets/images/products/lift-service-maintenance-ask-elevators.webp',
        desc: 'All-inclusive service agreement covering free replacement of worn parts, emergency breakdown visits, regulatory compliance checks, and regular preventive servicing.',
        specs: [
            { icon: 'shield', label: 'Parts Coverage', val: '100% Genuine Spare Parts Covered' },
            { icon: 'cpu', label: 'Repairs', val: 'Zero Extra Labor or Repair Bills' }
        ],
        highlights: [
            '<strong>All Parts & Service Included:</strong> Complete peace of mind for society committees and facility heads.',
            '<strong>Fixed Annual Cost:</strong> Protects against unexpected large repair bills.'
        ],
        quoteProduct: 'comprehensive_amc'
    },
    'maintenance-02': {
        id: 'maintenance-02',
        category: 'maintenance',
        categoryName: 'Lift Maintenance',
        categoryHref: 'products-&-services.html#maintenance',
        tag: 'Genuine Components',
        title: 'Genuine OEM Spares & Safety Retrofits',
        design: 'Design 02',
        type: 'OEM Spares',
        image: 'assets/images/products/designer-elevator-cabin-ask-elevators.webp',
        desc: 'Supply and precision installation of genuine steel wire ropes, traction sheaves, speed governors, roller guide shoes, door lock contacts, and push button panels.',
        specs: [
            { icon: 'shield', label: 'Spares', val: '100% Genuine Certified OEM Spares' },
            { icon: 'layers', label: 'Ropes', val: 'IS / ISO Certified Steel Traction Ropes' }
        ],
        highlights: [
            '<strong>Guaranteed Durability:</strong> Tested OEM parts extending elevator lifespan and guaranteeing passenger safety.'
        ],
        quoteProduct: 'oem_spares'
    }
};

// SVG Icon Helper
function getIconSvg(name) {
    switch (name) {
        case 'users':
            return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>';
        case 'gauge':
            return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>';
        case 'cpu':
            return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="15" x2="23" y2="15"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="15" x2="4" y2="15"></line></svg>';
        case 'shield':
            return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>';
        case 'layers':
            return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>';
        case 'sun':
            return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
        case 'zap':
            return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>';
        default:
            return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Parse URL Parameter
    const params = new URLSearchParams(window.location.search);
    let productId = params.get('id') || params.get('product') || 'passenger-01';

    // Normalize keys (e.g. 'passenger' -> 'passenger-01')
    if (!PRODUCT_DATABASE[productId]) {
        if (PRODUCT_DATABASE[productId + '-01']) {
            productId = productId + '-01';
        } else {
            productId = 'passenger-01';
        }
    }

    const prod = PRODUCT_DATABASE[productId];
    if (!prod) return;

    // 2. Update Page Titles & Meta
    document.title = `${prod.title} | ASK Elevators Pune`;

    // 3. Update Breadcrumb
    const bcCategory = document.getElementById('detailBcCategory');
    const bcProduct = document.getElementById('detailBcProduct');
    if (bcCategory) {
        bcCategory.textContent = prod.categoryName;
        bcCategory.href = prod.categoryHref;
    }
    if (bcProduct) {
        bcProduct.textContent = prod.title;
    }

    // 4. Update Media Column (Left)
    const mainImg = document.getElementById('detailMainImg');
    const pillDesign = document.getElementById('detailPillDesign');
    const pillType = document.getElementById('detailPillType');
    if (mainImg) {
        mainImg.src = prod.image;
        mainImg.alt = `${prod.title} - ASK Elevators`;
        mainImg.title = `${prod.title} - ASK Elevators`;
    }
    if (pillDesign) pillDesign.textContent = prod.design;
    if (pillType) pillType.textContent = prod.type;

    // 5. Update Info Column (Right)
    const tagEl = document.getElementById('detailTag');
    const titleEl = document.getElementById('detailTitle');
    const descEl = document.getElementById('detailDesc');
    const specsGrid = document.getElementById('detailSpecsGrid');
    const highlightsList = document.getElementById('detailHighlightsList');
    const quoteBtn = document.getElementById('detailQuoteBtn');
    const waBtn = document.getElementById('detailWaBtn');

    if (tagEl) tagEl.textContent = prod.tag;
    if (titleEl) titleEl.textContent = prod.title;
    if (descEl) descEl.textContent = prod.desc;

    // Specs Grid
    if (specsGrid && prod.specs) {
        specsGrid.innerHTML = prod.specs.map(spec => `
            <div class="product-detail-spec-chip">
                ${getIconSvg(spec.icon)}
                <div>
                    <span style="display:block; font-size:11px; color:#64748b; font-weight:600; text-transform:uppercase;">${spec.label}</span>
                    <strong style="color:#0f172a; font-size:13.5px;">${spec.val}</strong>
                </div>
            </div>
        `).join('');
    }

    // Highlights List
    if (highlightsList && prod.highlights) {
        highlightsList.innerHTML = prod.highlights.map(item => `
            <li>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span>${item}</span>
            </li>
        `).join('');
    }

    // Buttons
    if (quoteBtn) {
        quoteBtn.href = `contact.html?product=${prod.quoteProduct}`;
    }
    if (waBtn) {
        const waMsg = encodeURIComponent(`Hi ASK Elevators, I would like to get a quote and specifications for: ${prod.title} (${prod.type}).`);
        waBtn.href = `https://wa.me/919960000228?text=${waMsg}`;
    }

    // 6. Populate "Other Designs in this Category"
    const relatedContainer = document.getElementById('detailRelatedContainer');
    if (relatedContainer) {
        const related = Object.values(PRODUCT_DATABASE).filter(p => p.category === prod.category && p.id !== prod.id);
        if (related.length > 0) {
            relatedContainer.innerHTML = related.map(rel => `
                <div class="product-two-card">
                    <div class="product-two-img-box">
                        <img src="${rel.image}" alt="${rel.title} - ASK Elevators" title="${rel.title} - ASK Elevators">
                        <div class="product-two-design-pill"><span class="dot"></span> ${rel.design}</div>
                        <div class="product-two-type-pill">${rel.type}</div>
                    </div>
                    <div class="product-two-body">
                        <span class="product-two-tag">${rel.tag}</span>
                        <h3 class="product-two-title">${rel.title}</h3>
                        <p class="product-two-desc">${rel.desc.substring(0, 140)}...</p>
                        <div class="product-two-actions" style="margin-top:16px;">
                            <a href="product-details.html?id=${rel.id}" class="btn-card-explore" style="background:#0878C9; color:#fff; padding:10px 18px; border-radius:10px; text-decoration:none; font-weight:700; font-size:13.5px; display:inline-flex; align-items:center; gap:6px;">
                                Explore Details &rarr;
                            </a>
                            <a href="contact.html?product=${rel.quoteProduct}" class="btn-card-quote">Get Quote</a>
                        </div>
                    </div>
                </div>
            `).join('');
        } else {
            const relatedWrap = document.getElementById('detailRelatedWrap');
            if (relatedWrap) relatedWrap.style.display = 'none';
        }
    }
});

