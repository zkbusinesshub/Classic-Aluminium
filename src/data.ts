/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceItem, FAQItem, Project, GalleryItem, Testimonial } from './types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'alu-sliding-windows',
    title: 'Aluminium Sliding Windows',
    description: 'High-precision sliding window systems crafted with premium-grade aluminium frames. Provides smooth operation, noise reduction, and excellent weatherproofing.',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=800',
    features: ['Smooth slider rails with heavy-duty bearings', 'Premium grade powder coating or anodizing', 'Double-pane safety glass options', 'Excellent wind and rain resistance'],
    benefits: ['Saves interior space', 'Very easy to clean and maintain', 'Enhanced thermal insulation', 'Extremely durable against rusting'],
    category: 'windows-doors'
  },
  {
    id: 'alu-sliding-doors',
    title: 'Aluminium Sliding Doors',
    description: 'Elegant, ultra-wide glass panels with robust aluminium profiles. Perfect for patios, commercial entries, and connecting rooms while maximizing natural light.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800',
    features: ['Multi-track sliding configurations', 'Heavy-duty safety locks and handles', 'Custom height and width matching', 'Brush gaskets for air-tight seal'],
    benefits: ['Unobstructed panoramic outdoor views', 'Smooth, effortless glide action', 'Flood interiors with warm daylight', 'Robust security & durability'],
    category: 'windows-doors'
  },
  {
    id: 'casement-windows',
    title: 'Casement Windows',
    description: 'Classic side-hinged aluminium windows that open outwards. Designed for maximum ventilation, high security, and a beautiful architectural appearance.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
    features: ['Heavy-duty friction stays and hinges', 'Multi-point locking mechanism', 'Econ-friendly airtight EPDM rubber seals', 'Opens fully up to 90 degrees'],
    benefits: ['Captures maximum fresh air flow', 'Highest level of security seal', 'Superb acoustic sound isolation', 'Contemporary minimalist style'],
    category: 'windows-doors'
  },
  {
    id: 'office-partitions',
    title: 'Office Partitions',
    description: 'Premium aluminium framed partitions designed to divide corporate work spaces efficiently while maintaining an open, elegant, and professional ambiance.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    features: ['Slimline lightweight aluminium framing', 'Integrated cabling and wiring channels', 'Acoustic glass or laminated board infill', 'Quick demountable and relocatable setup'],
    benefits: ['Optimizes workplace acoustics', 'Cost-effective alternative to drywall', 'Creates private spaces instantly', 'Adds premium modern aesthetic'],
    category: 'partitions-cabins'
  },
  {
    id: 'glass-partitions',
    title: 'Glass Partitions',
    description: 'Seamless glass partition walls with minimal metal trim, delivering a luxury, transparent, and spacious feeling for high-end offices and modern homes.',
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800',
    features: ['Frameless or slim-profile designs', 'Premium 10mm or 12mm toughened glass', 'High-grade silicone joints', 'Optional sandblast frosted designs'],
    benefits: ['Maximizes daylight penetration', 'Creates high-end executive look', 'Excellent acoustic barrier', 'Maintains visual collaboration'],
    category: 'partitions-cabins'
  },
  {
    id: 'toughened-glass',
    title: 'Toughened Glass Installation',
    description: 'Expert supply and installation of tempered safety glass. Crucial for heavy-use environments requiring up to 5x higher resistance to thermal and impact loads.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800',
    features: ['Impact resistant safety tempering', 'Precision polished bevel edges', 'Custom cutout configurations', 'Certified quality standards compliance'],
    benefits: ['Maximum human safety protection', 'Withstands extreme temperature shifts', 'Structural rigidity for frameless use', 'High resistance to scratching'],
    category: 'glazing-cladding'
  },
  {
    id: 'glass-installation-12mm',
    title: '12mm Glass Installation',
    description: 'Professional engineering and installation of heavy-duty 12mm thick toughened glass. Tailored for commercial facades, partitions, and self-supporting structures.',
    image: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=800',
    features: ['Heavy-grade architectural glass', 'Custom templates & drilling', 'Structural structural-silicone sealant', 'High wind-load rated installation'],
    benefits: ['Superior acoustic reduction', 'Maximum structural safety load', 'Premium heavy-glass feel', 'Beautiful crystal-clear appearance'],
    category: 'glazing-cladding'
  },
  {
    id: 'patch-fittings',
    title: 'Patch Fittings',
    description: 'Modern glass architecture hardware systems. Elegant stainless steel patch fittings that hold toughened glass panels securely in glass doors and entry systems.',
    image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&q=80&w=800',
    features: ['Grade-304/316 brushed stainless steel', 'Hydraulic floor springs integration', 'High weight load capacity pivot hardware', 'Elegant lockable patch covers'],
    benefits: ['Frameless aesthetic', 'Smooth 180-degree swing mechanism', 'Adjustable closing speeds', 'Superior corrosion resistance'],
    category: 'glazing-cladding'
  },
  {
    id: 'acp-cladding',
    title: 'ACP Cladding (Aluminium Composite Panel)',
    description: 'Premium exterior and interior facade cladding using high-grade Aluminium Composite Panels. Delivers rich, modern, rust-proof, and weather-resistant finishes.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
    features: ['High-grade fire-retardant core', 'PVDF weather-proof exterior coating', 'Heavy-duty steel/aluminium grid backing', 'Wide range of solid/metallic/wood textures'],
    benefits: ['Transforms outdated facades instantly', 'Lightweight, low load on structures', 'Completely waterproof and UV-proof', 'Excellent insulation properties'],
    category: 'glazing-cladding'
  },
  {
    id: 'structural-glazing',
    title: 'Structural Glazing',
    description: 'Sophisticated commercial facade system where glass panels are directly bonded to the structural frame using high-strength silicone, hiding external metal trims.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800',
    features: ['Seamless curtain wall exterior look', 'Double-glazed structural thermal units', 'High wind resistance silicone bonding', 'Engineered heavy alum columns'],
    benefits: ['Stunning monolithic high-rise look', 'Superior weather tightness', 'Energy efficient heat control', 'Excellent structural durability'],
    category: 'glazing-cladding'
  },
  {
    id: 'curtain-walls',
    title: 'Curtain Walls',
    description: 'Non-structural outer covering of buildings made of aluminium framing and glass panels, engineered to resist wind and rain while filling multi-floor buildings with daylight.',
    image: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=800',
    features: ['Stick or unitized assembly systems', 'Integrated pressure plates & caps', 'High solar thermal performance', 'Engineered deflection and movement joints'],
    benefits: ['Iconic skyscraper appearance', 'Enhances workspace productivity', 'Complete protection against rain/wind', 'Substantial energy savings'],
    category: 'glazing-cladding'
  },
  {
    id: 'upvc-windows',
    title: 'UPVC Windows',
    description: 'High-performance Unplasticized Polyvinyl Chloride windows. Offers extreme weather durability, zero rust, superb soundproof properties, and high energy efficiency.',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    features: ['Multi-chambered profile design', 'Galvanized steel internal reinforcement', 'Dual-seal EPDM gaskets', 'High UV-stable formulation'],
    benefits: ['Zero-maintenance (no paint needed)', 'Maximum acoustic soundproofing', 'Highest energy/thermal insulation', 'Completely corrosion & termite proof'],
    category: 'windows-doors'
  },
  {
    id: 'alu-profile-work',
    title: 'Aluminium Profile Work',
    description: 'Custom profile systems for architectural accents, LED channels, frame trims, structural tracks, and customized extrusion setups according to design needs.',
    image: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&q=80&w=800',
    features: ['Architectural grade extrusions', 'Precision CNC cutting & jointing', 'Custom colored powder finishes', 'Architect-spec detail drawings'],
    benefits: ['Perfect clean geometry', 'Lightweight structural support', 'Sleek premium visual highlights', 'Versatile modern details'],
    category: 'other'
  },
  {
    id: 'kitchen-cabinets',
    title: 'Kitchen Cabinets',
    description: 'Durable, lightweight, and modern aluminium modular kitchen cabinets. Completely waterproof, pest-proof, fire-resistant, and styled in rich textures and glass fronts.',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800',
    features: ['Heavy-gauge aluminium framing', 'Pest-proof composite infill boards', 'Soft-close hydraulic hinges', 'Smooth pull-out steel drawer systems'],
    benefits: ['100% waterproof (no swelling like wood)', 'Termite and fireproof protection', 'Sleek, hygienic, and easy to clean', 'Retains finish value for decades'],
    category: 'kitchens-wardrobes'
  },
  {
    id: 'modular-kitchen',
    title: 'Modular Kitchen Fabrication',
    description: 'Complete high-end custom aluminium modular kitchens. Includes tall units, bottle pull-outs, modular baskets, glass shutters, chimney hoods, and beautiful breakfast counters.',
    image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&q=80&w=800',
    features: ['Ergonomic L-shape, U-shape, or Parallel layouts', 'High gloss ACP or glass-backed shutters', 'Granite or premium quartz slab matching', 'Stainless steel modular baskets'],
    benefits: ['Perfect space utilization', 'Rapid on-site installation', 'No dampness or foul wood odors', 'Modern, luxury culinary space'],
    category: 'kitchens-wardrobes'
  },
  {
    id: 'wardrobes',
    title: 'Aluminium Wardrobes',
    description: 'Modern, high-durability wardrobes made of robust aluminium frameworks, premium composite backing panels, and sliding glass or high-gloss panel shutters.',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=800',
    features: ['Sliding or swing panel options', 'Integrated drawer vaults & hanging rods', 'Internal LED sensor light channels', 'Dust-proof bumper strips'],
    benefits: ['High weight storage capacity', 'Zero moisture rotting/warping', 'High-end wardrobe bedroom aesthetics', 'Long term maintenance-free use'],
    category: 'kitchens-wardrobes'
  },
  {
    id: 'glass-cupboards',
    title: 'Glass Cupboards',
    description: 'Premium storage display units featuring full toughened glass doors, luxury aluminium corner profiles, and integrated LED spotlights. Perfect for trophies, crockery, or showrooms.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    features: ['Slim aluminium decorative borders', 'Adjustable safety glass shelves', 'Concealed LED strip profiles', 'Magnetic push-to-open locks'],
    benefits: ['Stunning showroom display effect', 'Dustproof premium storage', 'Illuminates valuable collectibles', 'Elegant minimal presence'],
    category: 'kitchens-wardrobes'
  },
  {
    id: 'hospital-glass-cabins',
    title: 'Hospital Glass Cabins',
    description: 'Hygienic, easy-to-sanitize glass and aluminium cabins. Custom fabricated for ICUs, consulting rooms, patient bays, and testing labs with airtight sliding seals.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800',
    features: ['Clinical-grade anti-microbial coatings', 'Sleek seamless aluminium tracks', 'Integrated privacy blinds or smart glass', 'Quick access double sliding doors'],
    benefits: ['Maintains sterile, washable surfaces', 'Provides critical visual monitoring', 'Excellent acoustic patient privacy', 'Rapid clean fabrication design'],
    category: 'partitions-cabins'
  },
  {
    id: 'office-cabins',
    title: 'Office Cabins',
    description: 'Executive glass cabins custom fabricated using top-tier aluminium channels. Delivers superior acoustics and a luxury feel for CEOs and leadership rooms.',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=800',
    features: ['Sound-dampening gasket profiles', 'Solid core matching premium doors', 'Frosted band branding or pattern designs', 'Pre-wired data and electrical modules'],
    benefits: ['Confidential conversation privacy', 'Commands modern professional authority', 'Abundant workplace daylight', 'Boosts focus and team motivation'],
    category: 'partitions-cabins'
  },
  {
    id: 'balcony-glass-railings',
    title: 'Balcony Glass Railings',
    description: 'Stunning frameless or spigot-supported glass railings for balconies, staircases, and terraces. Provides robust safety barriers without blocking beautiful views.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800',
    features: ['12mm extra-tough laminated glass', 'Rustproof solid SS-316 spigots or base tracks', 'Heavy duty aluminium floor channels', 'Sleek custom handrails in steel or wood'],
    benefits: ['Creates ultra-modern resort facade', 'Completely open and panoramic feel', 'Extreme impact and wind resistance', 'Increases property valuation'],
    category: 'glazing-cladding'
  },
  {
    id: 'commercial-shopfront',
    title: 'Commercial Shop Front Glass',
    description: 'Eye-catching glass showrooms facades with robust structural aluminium framing. High security and crystal-clear display to attract customers into retail showrooms.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800',
    features: ['Thick toughened glass panes', 'Heavy duty anchor patch pivot hinges', 'Commercial grade deadlock systems', 'Brushed stainless steel push-pull bars'],
    benefits: ['Creates inviting and premium entrance', 'Safe high impact store security', 'Maximum display exposure to foot traffic', 'Completely weather-sealed protection'],
    category: 'glazing-cladding'
  },
  {
    id: 'mosquito-mesh',
    title: 'Mosquito Mesh Installation',
    description: 'Premium insect protection systems integrated seamlessly into aluminium sliding windows, casements, or custom pleated mesh doors.',
    image: 'https://images.unsplash.com/photo-1522441815192-d9f04eb0615c?auto=format&fit=crop&q=80&w=800',
    features: ['Durable fiberglass or SS mesh screen', 'Removable or retractable rolling frames', 'Heavy duty sliding mesh tracks', 'High tearing & UV resistance'],
    benefits: ['Uncompromised ventilation airflow', 'Keeps out mosquitoes and insects', 'Easy to clean and highly durable', 'Sleek, barely-visible aesthetics'],
    category: 'other'
  },
  {
    id: 'custom-fab',
    title: 'Custom Aluminium Fabrication',
    description: 'Bespoke aluminium fabrication tailored for unique architectural specifications, custom displays, protective boxes, machine covers, and modern grills.',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800',
    features: ['Bespoke structural drafting', 'High grade alloy selection', 'Precision TIG/MIG welding and milling', 'Custom powder matching colors'],
    benefits: ['Executes any complex design sketch', 'High dimensional accuracy', 'Lightweight and rust-proof', 'Unparalleled craftsmanship quality'],
    category: 'other'
  }
];

export const PROCESS_STEPS = [
  { step: '01', title: 'Consultation', desc: 'Discuss your goals, layout requirements, and material preferences in-depth.' },
  { step: '02', title: 'Site Visit', desc: 'Our technical experts visit your location to inspect structural conditions.' },
  { step: '03', title: 'Measurements', desc: 'Precision laser measuring to ensure perfectly fitting fabrications.' },
  { step: '04', title: 'Quotation', desc: 'Transparent, detailed pricing breakdown with premium material selections.' },
  { step: '05', title: 'Design & 3D Review', desc: 'Custom drawings and layouts detailing profiles, glass types, and finishes.' },
  { step: '06', title: 'Material Selection', desc: 'Choose from high-grade aluminium profiles, glass thickness, and locks.' },
  { step: '07', title: 'Fabrication', desc: 'Precision cutting, milling, and assembly in our state-of-the-art facility.' },
  { step: '08', title: 'Installation', desc: 'Skilled on-site fitment by Mohsin Pathan and our specialized erection crew.' },
  { step: '09', title: 'Final Inspection', desc: 'Strict alignment, lock checks, sealant checks, and smooth operation testing.' },
  { step: '10', title: 'Project Handover', desc: 'Thorough cleaning and handover of the completed space with a big smile.' }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Luxury Villa Glass Facade & Sliding Doors',
    category: 'Residential',
    description: 'Complete fabrication and erection of sleek structural glazing panels, 12mm glass balcony railings, and slim-profile premium aluminium sliding patio doors for a high-end villa.',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800'
    ],
    completionDate: '2026-04-12',
    location: 'Jubilee Hills, Hyderabad',
    status: 'completed'
  },
  {
    id: 'proj-2',
    title: 'Modern Corporate Office Frameless Partitions',
    category: 'Office',
    description: 'A massive 8,000 sq ft office fit-out consisting of elegant glass partitions with matte black aluminium tracks, 12mm toughened glass cabins, and premium heavy-duty patch-fitting swing doors.',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800'
    ],
    completionDate: '2026-05-30',
    location: 'Hitech City, Hyderabad',
    status: 'completed'
  },
  {
    id: 'proj-3',
    title: 'L-Shaped Premium Aluminium Modular Kitchen',
    category: 'Residential',
    description: 'Designed and fabricated a 100% waterproof and termite-free modular kitchen utilizing wood-textured ACP cabinet shutters, champagne-gold anodized frames, and soft-close hydraulic systems.',
    images: [
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&q=80&w=800'
    ],
    completionDate: '2026-02-18',
    location: 'Boduppal, Hyderabad',
    status: 'completed'
  },
  {
    id: 'proj-4',
    title: 'Multi-Floor Structural Glazing & ACP Cladding',
    category: 'Commercial',
    description: 'Facade modernization of a 4-story commercial building using dark grey PVDF-coated Aluminium Composite Panels paired with solar-control blue toughened glass structural glazing.',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800'
    ],
    completionDate: '2026-06-05',
    location: 'Secunderabad, Telangana',
    status: 'completed'
  },
  {
    id: 'proj-5',
    title: 'Hospital ICU Cabins & Consulting Bays',
    category: 'Hospital',
    description: 'Fabrication of sterile, airtight sliding glass cabins and office consulting rooms for a multi-specialty healthcare facility using specialized anti-bacterial aluminium alloy trims.',
    images: [
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800'
    ],
    completionDate: '2026-01-22',
    location: 'Gachibowli, Hyderabad',
    status: 'completed'
  },
  {
    id: 'proj-6',
    title: 'High-End Showroom Toughened Glass Frontage',
    category: 'Showroom',
    description: 'Stunning 12-meter-wide frameless storefront using 12mm extra-clear toughened glass with heavy-duty top and bottom patch fittings, floor springs, and massive polished stainless steel locks.',
    images: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800'
    ],
    completionDate: '2026-03-08',
    location: 'Kukatpally, Hyderabad',
    status: 'completed'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'g-1', title: 'Modular Kitchen ACP', category: 'Kitchens & Wardrobes', imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800', description: 'Champagne gold aluminium modular kitchen cabinets' },
  { id: 'g-2', title: 'Modern Sliding Window', category: 'Sliding Windows & Doors', imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=800', description: 'Soundproof sliding glass window in charcoal framework' },
  { id: 'g-3', title: 'Executive Cabin Partition', category: 'Office & Cabins', imageUrl: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800', description: 'Executive glass office cabin with minimal grey profiles' },
  { id: 'g-4', title: 'Hospital ICU Cabin', category: 'Hospital Cabins', imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800', description: 'Clean room hospital partitions and sliding panels' },
  { id: 'g-5', title: 'Glass Display Cupboard', category: 'Kitchens & Wardrobes', imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800', description: 'Warm-lit glass cupboard with premium gold metal frames' },
  { id: 'g-6', title: 'Balcony Glass Railing', category: 'Glass Railings', imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800', description: 'Frameless toughened glass railing on stainless steel spigots' },
  { id: 'g-7', title: 'ACP Facade Exterior', category: 'ACP & Glazing', imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800', description: 'Exterior building composite cladding system' },
  { id: 'g-8', title: 'Toughened Glass Entrance', category: 'Showroom Fronts', imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800', description: 'Luxury showroom double-door patch-fitting glass layout' },
  { id: 'g-9', title: 'Fabrication On-site Work', category: 'Fabrication Team', imageUrl: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800', description: 'Our experienced fabrication team polishing joints' },
  { id: 'g-10', title: 'Aluminium Sliding Patio Door', category: 'Sliding Windows & Doors', imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800', description: 'High-end sliding patio system for premium residency' }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Do you charge for site visits and measurements?',
    answer: 'No, we provide 100% FREE site visits, professional laser measurements, and initial consultations for all residential and commercial projects in Hyderabad and surrounding areas.',
    category: 'pricing'
  },
  {
    id: 'faq-2',
    question: 'How long does a typical office glass partition installation take?',
    answer: 'Once measurements are finalized and materials are fabricated at our workshop (usually takes 3 to 5 days), the actual on-site installation of a glass partition is completed within 1 to 2 days with minimal disruption to your daily operations.',
    category: 'process'
  },
  {
    id: 'faq-3',
    question: 'Why choose Aluminium kitchen cabinets over traditional wooden cabinets?',
    answer: 'Aluminium kitchen cabinets are 100% waterproof, fireproof, and termite-proof. Unlike wood, they will never rot, warp, swell, or absorb moisture and kitchen oil odors, retaining their high-end look and mechanical integrity for decades.',
    category: 'technical'
  },
  {
    id: 'faq-4',
    question: 'What is the difference between normal glass and toughened (tempered) glass?',
    answer: 'Toughened glass undergoes a rapid high-temperature heating and cooling tempering process, making it 4 to 5 times stronger than standard annealed glass. If broken, it shatters into tiny, harmless blunt pieces instead of sharp dangerous shards, making it mandatory for office partitions, doors, and railings.',
    category: 'technical'
  },
  {
    id: 'faq-5',
    question: 'Do you provide any warranty on your work?',
    answer: 'Yes! We offer a 2-year written warranty on our fabrication craftsmanship, alignment, and sealants, alongside standard manufacturer warranties on premium hardware accessories, hydraulic floor springs, and locks.',
    category: 'general'
  },
  {
    id: 'faq-6',
    question: 'What geographical areas do you service?',
    answer: 'Our main workshop is located in Boduppal, Hyderabad, and we actively service all residential and commercial projects across Medchal-Malkajgiri, Rangareddy, Hyderabad, and surrounding regions of Telangana.',
    category: 'general'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    author: 'Kiran Kumar Reddy',
    role: 'IT Director, NeoTech Labs',
    text: 'Sajid and Mohsin Pathan did an incredible job with our office partition works in Hitech City. The 12mm glass partitions are perfectly soundproofed and aligned. Professional execution and clean finish.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    date: '2026-05-15',
    approved: true
  },
  {
    id: 't-2',
    author: 'Anjali Sharma',
    role: 'Homeowner, Boduppal',
    text: 'I ordered a complete aluminium modular kitchen for my villa. It is completely termite-free and waterproof. Unlike my previous wooden cabinets, there is no swelling. The champagne-gold finish is breathtaking!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    date: '2026-03-22',
    approved: true
  },
  {
    id: 't-3',
    author: 'Dr. Suresh Naidu',
    role: 'Managing Director, CareFirst Clinic',
    text: 'Classic Aluminium fabricated patient cabins and ICU sections for our clinic in Gachibowli. Their team, led by Sajid Pathan, accommodated all our medical design requests. Finished on-time and within budget.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=150',
    date: '2026-01-10',
    approved: true
  }
];
