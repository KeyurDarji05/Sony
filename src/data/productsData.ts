import { ProductItem, ProductCategoryMeta, IndustryServed } from '../types';

export const PRODUCT_CATEGORIES: ProductCategoryMeta[] = [
  {
    id: 'roller',
    name: 'Roller',
    seoTitle: 'MS Conveyor Roller Manufacturer in India | Sony Engineers',
    metaDescription:
      'Sony Engineers manufactures and supplies MS conveyor rollers, carrying rollers, impact rollers, return rollers, HDPE & nylon rollers in India. Contact us for quotations.',
    tagline:
      'MS carrying, impact, return, guide, nylon, steel, HDPE & rubber lagging conveyor rollers manufactured to customer drawings.',
    image: '/src/assets/images/sony_engineers_conveyor_rollers_1795670532618.jpg',
  },
  {
    id: 'frame',
    name: 'Frame',
    seoTitle: 'Conveyor Idler Frame Manufacturer in India | Sony Engineers',
    metaDescription:
      'Sony Engineers manufactures industrial conveyor idler frames for carrying, impact, return and self-aligning idler assemblies across India. Enquire for customized frame requirements.',
    tagline:
      'Carrying frames, impact frames, return frames & self-aligning carrying and return idler assemblies.',
    image: '/src/assets/images/conveyor_idler_frame_1795759275898.jpg',
  },
  {
    id: 'pulley',
    name: 'Pulley',
    seoTitle: 'Conveyor Pulley Manufacturer in India | Sony Engineers',
    metaDescription:
      'Sony Engineers manufactures and supplies industrial conveyor pulleys, including head, tail, snub, ceramic coated and rubber lagged pulleys in India. Contact us for quotations.',
    tagline:
      'Head pulleys, tail pulleys, snub pulleys, ceramic coated pulleys & diamond rubber lagged drive drums.',
    image: '/src/assets/images/conveyor_drive_pulley_1795759276922.jpg',
  },
  {
    id: 'gears',
    name: 'Gears',
    seoTitle: 'Industrial Gearbox & Gears Supplier in India | Sony Engineers',
    metaDescription:
      'Sony Engineers supplies industrial gears and speed reduction gearboxes for mechanical power transmission and conveyor drive applications in India.',
    tagline:
      'Precision-cut industrial gears and heavy-duty gearboxes for mechanical power transmission and conveyor drives.',
    image: '/src/assets/images/industrial_gearbox_gears_1795759278560.jpg',
  },
  {
    id: 'spares',
    name: 'Spares',
    seoTitle: 'Conveyor Spare Parts Supplier in India | Sony Engineers',
    metaDescription:
      'Sony Engineers supplies industrial conveyor spare parts, including springs, J-hooks, jaws and wire mesh for material handling applications in India.',
    tagline:
      'Industrial conveyor spare parts including springs, J-hooks, crusher jaws & vibrating screen wire mesh.',
    image: '/src/assets/images/conveyor_spares_parts_1795759279587.jpg',
  },
];

export const PRODUCTS_DATA: ProductItem[] = [
  // ===================== ROLLER =====================
  {
    id: 'carrying-roller',
    name: 'Carrying Roller',
    category: 'roller',
    seoTitle: 'MS Conveyor Roller & Carrying Roller Manufacturer in India | Sony Engineers',
    shortDesc:
      'Mild steel carrying rollers engineered for dependable bulk material transportation across industrial belt conveyor systems.',
    fullDesc:
      'Sony Engineers manufactures mild steel carrying conveyor rollers according to customer specifications, including roller diameter, face length, shaft dimensions, bearing arrangements and surface finish. Designed for smooth material transportation and long service life across demanding bulk handling applications.',
    features: [
      'Robust mild steel ERW / seamless tube construction',
      'Customizable roller dimensions, shaft steps & end flats',
      'Multi-labyrinth dust & moisture resistant bearing seals',
      'Low rotational resistance for continuous industrial duty',
    ],
    applications: [
      'Mining conveyors',
      'Cement plants',
      'Stone crusher plants',
      'Quarry & aggregate handling',
    ],
    ctaLabel: 'Request Carrying Roller Quotation',
    image: '/src/assets/images/sony_engineers_conveyor_rollers_1795670532618.jpg',
    specifications: {
      'Diameter Range': '89mm, 108mm, 133mm, 159mm',
      'Length': '300mm to 2000mm (customizable)',
      'Bearing Type': '6204, 6205, 6305, 6306 ZZ / 2RS',
      'Shaft Material': 'EN8 / Bright Bar Steel',
    },
  },
  {
    id: 'impact-roller',
    name: 'Impact Roller',
    category: 'roller',
    seoTitle: 'Impact Roller & Impact Idler Manufacturer in India | Sony Engineers',
    shortDesc:
      'Shock-absorbing rubber ring impact rollers installed at conveyor loading and transfer zones to protect the belt.',
    fullDesc:
      'Sony Engineers manufactures and supplies heavy-duty impact rollers for industrial conveyor loading and transfer points. Resilient rubber cushioning rings absorb the shock of falling lumps, protecting the conveyor belt carcass and bearing assembly.',
    features: [
      'High-abrasion shock-absorbing rubber discs',
      'Protects conveyor belt carcass at loading & chute zones',
      'Heavy-duty steel core & sealed ball bearings',
      'Engineered according to lump size & drop height',
    ],
    applications: [
      'Mining & mineral transfer chutes',
      'Cement limestone hoppers',
      'Stone crushing & aggregate plants',
      'Coal handling systems',
    ],
    ctaLabel: 'Request Impact Roller Quotation',
    image: '/assets/aistudio/Impact-Conveyor-Roller_7297186e.jpg',
    specifications: {
      'Disc Material': 'Abrasion-resistant natural / synthetic rubber',
      'Diameter': '89mm to 159mm',
      'Application': 'Loading & transfer impact zones',
      'Bearing': 'Pre-lubricated sealed ball bearings',
    },
  },
  {
    id: 'return-roller',
    name: 'Return Roller',
    category: 'roller',
    seoTitle: 'Return Roller & Return Idler Manufacturer in India | Sony Engineers',
    shortDesc:
      'Precision-balanced return rollers designed to support and align the return side of industrial belt conveyor systems.',
    fullDesc:
      'Sony Engineers manufactures and supplies return rollers that maintain reliable conveyor belt support and alignment during the belt return run. Available in plain steel shell or rubber ring designs according to belt width and operating conditions.',
    features: [
      'Smooth rotational balance across full belt widths',
      'Anti-corrosive industrial primer & enamel finish',
      'Minimizes return-run belt wear and mistracking',
      'Pre-lubricated sealed bearing assemblies',
    ],
    applications: [
      'Bulk material belt conveyors',
      'Cement & thermal power plants',
      'Sand washery & coal handling lines',
    ],
    ctaLabel: 'Enquire for Return Rollers',
    image:
      '/assets/aistudio/crossing-roller-conveyor-production-line-conveyor-roller-transportation-objects-2048x1365_bb59b7ff.jpg',
    specifications: {
      'Variants': 'Plain steel, Rubber ring, Spiral return',
      'Diameter': '89mm to 159mm',
      'Belt Width': '500mm to 1800mm',
    },
  },
  {
    id: 'guide-roller',
    name: 'Guide Roller',
    category: 'roller',
    seoTitle: 'Conveyor Guide Roller Manufacturer in India | Sony Engineers',
    shortDesc:
      'Side-mounted vertical guide and training rollers that prevent belt wandering and protect belt edges.',
    fullDesc:
      'Guide rollers are mounted vertically along the conveyor edge or integrated onto self-aligning idler frames to assist belt tracking and prevent lateral drift against structural stringers.',
    features: [
      'Prevents belt edge fraying & lateral wandering',
      'Heavy-duty threaded stud or adjustable bracket mounting',
      'Wear-resistant hardened steel or polymer outer shell',
      'Smooth low-friction sealed bearing assembly',
    ],
    applications: [
      'Long overland belt conveyors',
      'Self-aligning carrying & return idler sets',
      'High-speed industrial transfer conveyors',
    ],
    ctaLabel: 'Request Guide Roller Quotation',
    image: '/src/assets/images/sony_engineers_conveyor_rollers_1795670532618.jpg',
    specifications: {
      'Diameter': '50mm to 89mm',
      'Mounting': 'Vertical stud / adjustable side bracket',
      'Shell Material': 'Mild Steel / Rubber coated / Nylon',
    },
  },
  {
    id: 'nylon-roller',
    name: 'Nylon Roller',
    category: 'roller',
    seoTitle: 'Nylon Conveyor Roller Manufacturer in India | Sony Engineers',
    shortDesc:
      'Lightweight, rust-proof engineering nylon rollers ideal for chemical, fertilizer, salt, and packaging conveyors.',
    fullDesc:
      'Manufactured from high-grade engineering nylon (PA6/PA66), these rollers deliver quiet operation, complete corrosion immunity, and reduced rotational inertia for chemical, fertilizer, sugar, and package handling lines.',
    features: [
      '100% rust and chemical corrosion resistant',
      'Ultra-low operational noise & smooth rotation',
      'Lightweight construction lowers drive motor load',
      'Non-marking shell ideal for clean handling lines',
    ],
    applications: [
      'Chemical & fertilizer plants',
      'Sugar & salt processing conveyors',
      'Packaging & warehouse automation lines',
    ],
    ctaLabel: 'Request Nylon Roller Quotation',
    image: '/src/assets/images/conveyor_polymer_rollers_1795759278370.jpg',
    specifications: {
      'Shell Material': 'Virgin Cast Nylon (PA6)',
      'Diameter': '63mm to 133mm',
      'Operating Temp': '-20°C to +85°C',
      'Application': 'Chemical, salt, sugar & packaging plants',
    },
  },
  {
    id: 'steel-roller',
    name: 'Steel Roller',
    category: 'roller',
    seoTitle: 'Heavy Duty MS Steel Conveyor Roller Manufacturer in India | Sony Engineers',
    shortDesc:
      'Heavy-duty mild steel and stainless steel conveyor rollers built for continuous industrial material handling.',
    fullDesc:
      'Sony Engineers offers heavy-duty MS and stainless steel conveyor roller manufacturing for industrial belt conveyor applications where shell thickness, shaft strength, and bearing durability are critical for continuous operation.',
    features: [
      'Thick-walled ERW / seamless steel tube body',
      'Precision-machined concentric bearing housings',
      'Available in painted, powder-coated or SS304 finish',
      'Custom-built to technical drawings for OEM & EPC projects',
    ],
    applications: [
      'Steel & sponge iron plants',
      'Mining & iron ore handling',
      'Heavy manufacturing & pallet lines',
    ],
    ctaLabel: 'Request Steel Roller Quotation',
    image:
      '/assets/aistudio/crossing-roller-conveyor-production-line-conveyor-roller-transportation-objects-2048x1365_bb59b7ff.jpg',
    specifications: {
      'Tube Grade': 'IS 9295 / Seamless Mild Steel / SS304',
      'Diameter': '50mm to 159mm',
      'Wall Thickness': '3.0mm to 6.0mm',
    },
  },
  {
    id: 'hdpe-roller',
    name: 'HDPE Roller',
    category: 'roller',
    seoTitle: 'HDPE & Polymer Conveyor Roller Manufacturer in India | Sony Engineers',
    shortDesc:
      'Wear-resistant, lightweight HDPE conveyor rollers engineered for wet, corrosive, and sticky bulk material environments.',
    fullDesc:
      'HDPE conveyor rollers combine a high-density polyethylene shell with a precision steel shaft and multi-labyrinth bearing seal. Known for wear resistance, low friction, non-stick behavior, and chemical immunity in wet or abrasive industrial environments.',
    features: [
      'Up to 45% lighter than equivalent mild steel rollers',
      'Non-stick surface minimizes sticky material caking',
      'Impervious to moisture, acids, alkalis & coastal air',
      'Noticeable reduction in conveyor noise & startup torque',
    ],
    applications: [
      'Sand washery & wet mineral plants',
      'Port terminals & coastal bulk handling',
      'Chemical, salt & coal handling conveyors',
    ],
    ctaLabel: 'Request HDPE Roller Quotation',
    image: '/src/assets/images/conveyor_polymer_rollers_1795759278370.jpg',
    specifications: {
      'Shell Material': 'High-Density Polyethylene (HDPE / UHMWPE)',
      'Diameter': '89mm to 159mm',
      'Sealing': 'Multi-stage waterproof labyrinth seal',
    },
  },
  {
    id: 'rubber-lagging-roller',
    name: 'Rubber Lagging Roller',
    category: 'roller',
    seoTitle: 'Rubber Lagging Conveyor Roller Manufacturer in India | Sony Engineers',
    shortDesc:
      'Steel rollers bonded with wear-resistant rubber lagging for improved belt grip, vibration damping, and surface protection.',
    fullDesc:
      'Rubber lagging rollers feature vulcanized plain, chevron, or spiral rubber sleeves bonded securely onto mild steel roller shells. Designed for wet, abrasive, or high-slip conveyors where enhanced traction and belt cleaning are essential.',
    features: [
      'Vulcanized high-grade wear-resistant rubber coating',
      'Prevents belt slippage and reduces sticky buildup',
      'Dampens operational vibration and noise',
      'Available in plain, diamond or chevron groove patterns',
    ],
    applications: [
      'Wet coal & clay return runs',
      'Inclined aggregate & cement conveyors',
      'High-traction belt support stations',
    ],
    ctaLabel: 'Request Rubber Lagging Roller Quote',
    image: '/src/assets/images/conveyor_polymer_rollers_1795759278370.jpg',
    specifications: {
      'Rubber Hardness': '60–65 Shore A',
      'Lagging Thickness': '6mm to 15mm',
      'Core': 'Heavy-duty MS steel roller shell',
    },
  },

  // ===================== FRAME =====================
  {
    id: 'carrying-frame',
    name: 'Carrying Frame',
    category: 'frame',
    seoTitle: 'Troughing & Carrying Idler Frame Manufacturer in India | Sony Engineers',
    shortDesc:
      'Rigid 3-roll troughing carrying idler frames supporting conveyor belts in 20°, 30°, and 45° profiles.',
    fullDesc:
      'Sony Engineers manufactures carrying and troughing idler frames that support the carrying side of belt conveyors and maintain a consistent trough profile during bulk material transportation. Manufactured according to belt width, troughing angle, and customer drawings.',
    features: [
      'Precision welded IS 2062 structural mild steel channels',
      'Accurate 20°, 30° & 45° troughing angles',
      'Quick drop-in roller slots for fast plant maintenance',
      'Anti-corrosive red oxide primer & industrial enamel finish',
    ],
    applications: [
      'Mining & mineral conveyors',
      'Cement & limestone handling plants',
      'Quarry, coal & aggregate systems',
    ],
    ctaLabel: 'Request Carrying Frame Quotation',
    image: '/src/assets/images/conveyor_idler_frame_1795759275898.jpg',
    specifications: {
      'Belt Width': '500mm to 1800mm',
      'Troughing Angles': '20°, 30°, 45°',
      'Material': 'IS 2062 Structural Mild Steel',
    },
  },
  {
    id: 'impact-frame',
    name: 'Impact Frame',
    category: 'frame',
    seoTitle: 'Impact Idler Frame Manufacturer in India | Sony Engineers',
    shortDesc:
      'Gusset-reinforced heavy-duty impact idler frames engineered to withstand high drop loads under transfer chutes.',
    fullDesc:
      'Built with heavier structural channel bases and reinforced side brackets, our impact frames support impact rubber-disc roller assemblies at conveyor loading stations to absorb severe lump drop shocks without structural deflection.',
    features: [
      'Gusset-reinforced brackets for high shock load resistance',
      'Heavy-gauge channel base resists bending & vibration',
      'Precision-slotted seats for heavy-duty impact rollers',
      'Built for primary crushers & aggregate feed hoppers',
    ],
    applications: [
      'Stone crusher discharge zones',
      'Mining & iron ore loading hoppers',
      'Cement clinker & limestone transfer points',
    ],
    ctaLabel: 'Request Impact Frame Quotation',
    image: '/assets/aistudio/Impact-Conveyor-Roller_7297186e.jpg',
    specifications: {
      'Construction': 'Heavy-duty MS channel with gusset plates',
      'Belt Width': '500mm to 1800mm',
      'Application': 'Material drop & transfer chutes',
    },
  },
  {
    id: 'return-frame',
    name: 'Return Frame',
    category: 'frame',
    seoTitle: 'Return Idler Frame Manufacturer in India | Sony Engineers',
    shortDesc:
      'Durable flat and V-return idler frames and drop brackets for stable empty-belt return support.',
    fullDesc:
      'Return idler frames and drop brackets suspend flat single-roll or 2-roll V-return rollers securely beneath conveyor stringers, preserving return-belt alignment and preventing belt sag.',
    features: [
      'Available in flat single-roll and 10° V-return designs',
      'Slotted mounting feet for quick alignment on stringers',
      'Corrosion-resistant industrial paint coating',
      'Manufactured to match existing plant bolt pitch',
    ],
    applications: [
      'Long bulk handling belt conveyors',
      'Power plants & coal handling units',
      'Aggregate & mineral processing lines',
    ],
    ctaLabel: 'Request Return Frame Quotation',
    image: '/src/assets/images/conveyor_idler_frame_1795759275898.jpg',
    specifications: {
      'Configuration': 'Flat Return / 10° V-Return',
      'Belt Width': '500mm to 1800mm',
      'Material': 'Mild Steel fabricated brackets & base',
    },
  },
  {
    id: 'self-aligning-carrying-idler',
    name: 'Self Aligning Carrying Idler',
    category: 'frame',
    seoTitle: 'Self Aligning Carrying Idler Manufacturer in India | Sony Engineers',
    shortDesc:
      'Swivel-mounted carrying idler assembly designed to automatically correct loaded belt misalignment.',
    fullDesc:
      'Sony Engineers manufactures self-aligning carrying conveyor idlers that assist belt tracking in industrial belt conveyor systems. A heavy-duty central pivot bearing and side guide rollers automatically steer wandering loaded belts back on center.',
    features: [
      'Automatic belt tracking correction during loaded operation',
      'Heavy-duty sealed central swivel pivot bearing',
      'Equipped with side training guide rollers',
      'Prevents belt edge damage and material spillage',
    ],
    applications: [
      'Overland & long-center conveyors',
      'Cement, mining & quarry belt systems',
      'Thermal power & bulk terminal conveyors',
    ],
    ctaLabel: 'Get Self-Aligning Carrying Idler Quote',
    image: '/src/assets/images/conveyor_idler_frame_1795759275898.jpg',
    specifications: {
      'Pivot Assembly': 'Taper roller / ball bearing central pivot',
      'Troughing Angle': '20°, 30°, 45°',
      'Belt Width': '500mm to 1600mm',
    },
  },
  {
    id: 'self-aligning-return-idler',
    name: 'Self Aligning Return Idler',
    category: 'frame',
    seoTitle: 'Self Aligning Return Idler Manufacturer in India | Sony Engineers',
    shortDesc:
      'Pivoting return idler frame that automatically stabilizes the return belt ahead of the tail pulley.',
    fullDesc:
      'Installed along the return run ahead of the tail pulley, our self-aligning return idlers pivot smoothly on a dustproof central shaft to correct return-side belt drift before material loading begins.',
    features: [
      'Keeps return belt centered entering the tail pulley',
      'Dustproof sealed central pivot housing',
      'Vertical side guide rollers respond immediately to drift',
      'Easy bolt-on retrofit to standard conveyor stringers',
    ],
    applications: [
      'Bulk material conveyor return runs',
      'Cement, steel & coal handling plants',
      'Ports & mineral processing terminals',
    ],
    ctaLabel: 'Get Self-Aligning Return Idler Quote',
    image: '/src/assets/images/conveyor_idler_frame_1795759275898.jpg',
    specifications: {
      'Type': 'Flat or V-return self-aligning assembly',
      'Belt Width': '500mm to 1600mm',
      'Finish': 'Industrial primer & enamel paint',
    },
  },

  // ===================== PULLEY =====================
  {
    id: 'head-pulley',
    name: 'Head Pulley',
    category: 'pulley',
    seoTitle: 'Head Pulley & Drive Pulley Manufacturer in India | Sony Engineers',
    shortDesc:
      'Industrial conveyor head and drive pulleys engineered for discharge arrangements and reliable torque transfer.',
    fullDesc:
      'Sony Engineers manufactures industrial head and drive pulleys positioned at the conveyor discharge end to transfer rotational drive power smoothly to the belt. Built to customer drum diameter, belt width, shaft dimensions, and lagging specifications.',
    features: [
      'Dynamically balanced for smooth high-torque drive',
      'Thick rolled steel shell with continuous welded end discs',
      'Heavy-duty EN8 / EN19 shaft with keyed or locking assembly',
      'Available bare machined, rubber lagged, or ceramic coated',
    ],
    applications: [
      'Main conveyor drive heads',
      'Mining, cement & steel plant conveyors',
      'Quarrying & aggregate discharge lines',
    ],
    ctaLabel: 'Request Head Pulley Quotation',
    image: '/src/assets/images/conveyor_drive_pulley_1795759276922.jpg',
    specifications: {
      'Diameter Range': '315mm to 1250mm',
      'Face Width': '600mm to 2000mm',
      'Shaft Material': 'EN8 / EN19 / EN24 Forged Steel',
      'Hub Connection': 'Keyed / Taper Lock / Locking Element',
    },
  },
  {
    id: 'tail-pulley',
    name: 'Tail Pulley',
    category: 'pulley',
    seoTitle: 'Conveyor Tail Pulley Manufacturer in India | Sony Engineers',
    shortDesc:
      'Robust loading-end tail pulleys available in crowned solid drum or self-cleaning wing configurations.',
    fullDesc:
      'Sony Engineers manufactures conveyor tail pulleys installed at the loading or return end to guide and tension the conveyor belt cleanly. Discussed and fabricated according to belt width, shaft dimensions, drum diameter, and conveyor design.',
    features: [
      'Crowned shell profile assists natural belt tracking',
      'Available in solid drum or self-cleaning wing design',
      'Precision-machined concentric bearing journals',
      'Compatible with screw & gravity take-up tensioners',
    ],
    applications: [
      'Conveyor feed & take-up ends',
      'Stone crushers & quarry plants',
      'Bulk material return arrangements',
    ],
    ctaLabel: 'Request Tail Pulley Quotation',
    image: '/src/assets/images/conveyor_drive_pulley_1795759276922.jpg',
    specifications: {
      'Design': 'Plain Drum / Crowned Drum / Wing Pulley',
      'Diameter': '250mm to 1000mm',
      'Shell Material': 'IS 2062 Structural Mild Steel',
    },
  },
  {
    id: 'snub-pulley',
    name: 'Snub Pulley',
    category: 'pulley',
    seoTitle: 'Snub Pulley Manufacturer & Supplier in India | Sony Engineers',
    shortDesc:
      'Precision snub pulleys used to redirect the belt path and increase wrap angle around the drive pulley.',
    fullDesc:
      'Sony Engineers manufactures and supplies industrial snub pulleys used in belt conveyor drive arrangements to change the belt path and increase the arc of contact with the drive pulley for dependable traction.',
    features: [
      'Increases drive pulley wrap angle for higher traction',
      'Precision machined steel shell & rigid shaft',
      'Compact pillow-block bearing fitment',
      'Available bare machined or plain rubber lagged',
    ],
    applications: [
      'High-torque head drive assemblies',
      'Inclined & long-distance belt conveyors',
      'Cement, mining & power plant drives',
    ],
    ctaLabel: 'Request Snub Pulley Quotation',
    image: '/src/assets/images/conveyor_drive_pulley_1795759276922.jpg',
    specifications: {
      'Diameter': '200mm to 630mm',
      'Face Finish': 'Machined bare steel or plain rubber lagged',
      'Balancing': 'Static / Dynamic balanced',
    },
  },
  {
    id: 'ceramic-coated-pulley',
    name: 'Ceramic Coated Pulley',
    category: 'pulley',
    seoTitle: 'Ceramic Coated Conveyor Pulley Manufacturer in India | Sony Engineers',
    shortDesc:
      'High-traction alumina ceramic tile lagged pulleys engineered for wet, muddy, and high-tension conveyor drives.',
    fullDesc:
      'Ceramic coated pulleys combine heavy-duty steel drums with high-alumina dimpled ceramic tiles vulcanized into rubber lagging. They deliver maximum drive grip and abrasion resistance in wet, muddy, or steep mining and quarry conveyors.',
    features: [
      '92%+ high-alumina dimpled ceramic tiles for peak grip',
      'Prevents belt slippage in wet, muddy & steep lines',
      'Water-shedding grooves channel slurry away cleanly',
      'Significantly extends pulley shell wear life',
    ],
    applications: [
      'Mining & iron ore overland conveyors',
      'Sand washery & wet coal drives',
      'High-tension steep inclined conveyors',
    ],
    ctaLabel: 'Request Ceramic Pulley Quotation',
    image: '/src/assets/images/conveyor_drive_pulley_1795759276922.jpg',
    specifications: {
      'Ceramic Grade': '92%–95% Al2O3 High-Alumina Tiles',
      'Lagging Thickness': '12mm to 20mm',
      'Application': 'High-tension, wet & abrasive mining drives',
    },
  },
  {
    id: 'rubber-lagged-pulley',
    name: 'Rubber Lagged Pulley',
    category: 'pulley',
    seoTitle: 'Rubber Lagged Conveyor Pulley Manufacturer in India | Sony Engineers',
    shortDesc:
      'Diamond and herringbone grooved rubber lagged pulleys engineered for superior belt grip and drum protection.',
    fullDesc:
      'Rubber lagged pulleys feature hot-vulcanized or high-bond diamond/herringbone grooved rubber sheets over a machined steel drum. The grooving expels moisture and fines while improving friction and protecting the steel shell.',
    features: [
      'Diamond or herringbone grooving for reliable traction',
      'Wear-resistant 60–65 Shore A rubber compound',
      'Shields steel drum against abrasion and corrosion',
      'Lowers required belt tension and reduces belt wear',
    ],
    applications: [
      'Cement & aggregate head drives',
      'Bulk material handling conveyors',
      'Industrial processing & port terminals',
    ],
    ctaLabel: 'Request Rubber Lagged Pulley Quote',
    image: '/src/assets/images/conveyor_drive_pulley_1795759276922.jpg',
    specifications: {
      'Groove Pattern': 'Diamond / Herringbone / Plain',
      'Lagging Thickness': '10mm to 16mm',
      'Bonding': 'Hot vulcanized / High-strength bonded',
    },
  },

  // ===================== GEARS =====================
  {
    id: 'industrial-gears',
    name: 'Industrial Gears & Gearboxes',
    category: 'gears',
    seoTitle: 'Industrial Gearbox & Gears Supplier in India | Sony Engineers',
    shortDesc:
      'Industrial gearboxes and precision-cut helical, bevel, and worm gears for conveyor drive power transmission.',
    fullDesc:
      'Sony Engineers supplies industrial gearboxes and precision-machined gear sets designed for mechanical power transmission and conveyor drive applications. Built with case-hardened alloy steel gearing and rugged housings for dependable torque delivery.',
    features: [
      'Case-hardened and profile-ground alloy steel gears',
      'Helical, bevel-helical, spur, and worm drive configurations',
      'High thermal and mechanical torque capacity',
      'Rugged leak-proof cast iron housings for continuous duty',
    ],
    applications: [
      'Conveyor head drive units',
      'Bucket elevators & screw conveyors',
      'Crushers & heavy industrial machinery',
    ],
    ctaLabel: 'Request Industrial Gearbox Quotation',
    image: '/src/assets/images/industrial_gearbox_gears_1795759278560.jpg',
    specifications: {
      'Gear Types': 'Helical, Bevel-Helical, Spur & Worm Gears',
      'Mounting': 'Foot mounted / Shaft mounted / Flange mounted',
      'Material': 'Case-hardened EN24 / 20MnCr5 Alloy Steel',
      'Reduction Ratio': 'Standard & custom industrial ratios',
    },
  },

  // ===================== SPARES =====================
  {
    id: 'spares-spring',
    name: 'Spring',
    category: 'spares',
    seoTitle: 'Industrial Conveyor Spring Supplier in India | Sony Engineers',
    shortDesc:
      'High-tensile industrial tension, compression, and vibrating screen coil springs for material handling equipment.',
    fullDesc:
      'Precision-wound industrial springs manufactured from high-tensile spring steel for conveyor belt cleaners, take-up tensioners, vibrating feeders, and stone crusher screening decks.',
    features: [
      'High-tensile spring steel wire for fatigue resistance',
      'Heat-treated for consistent load deflection under vibration',
      'Available in compression, tension & screen spring types',
      'Custom wire diameters, coil counts & end hooks',
    ],
    applications: [
      'Vibrating screens & feeders',
      'Conveyor belt cleaners & tensioners',
      'Stone crusher & quarry machinery',
    ],
    ctaLabel: 'Request Conveyor Spring Quotation',
    image: '/src/assets/images/conveyor_spares_parts_1795759279587.jpg',
    specifications: {
      'Material': 'EN47 / Spring Steel / Stainless Steel',
      'Types': 'Compression, Tension & Vibrating Screen Springs',
      'Finish': 'Black oxide, Powder coated or Galvanized',
    },
  },
  {
    id: 'spares-j-hooks',
    name: 'J Hooks',
    category: 'spares',
    seoTitle: 'Conveyor J-Hooks & Fasteners Supplier in India | Sony Engineers',
    shortDesc:
      'Heavy-duty mild steel and galvanized J-hooks for vibrating screen clamping, conveyor hoods, and structural frames.',
    fullDesc:
      'Sony Engineers supplies threaded industrial J-hooks and clamping bolts used to secure vibrating screen wire meshes, conveyor covers, and structural steel assemblies across quarries, cement plants, and bulk handling lines.',
    features: [
      'Precision rolled threads with matching hex nuts & washers',
      'Zinc-plated or hot-dip galvanized corrosion protection',
      'High tensile strength resists loosening under vibration',
      'Custom thread diameters, shank lengths & hook bends',
    ],
    applications: [
      'Vibrating screen mesh clamping',
      'Conveyor hood & structural mounting',
      'Aggregate & quarry plant maintenance',
    ],
    ctaLabel: 'Request J-Hooks Quotation',
    image: '/src/assets/images/conveyor_spares_parts_1795759279587.jpg',
    specifications: {
      'Material': 'Mild Steel / High-Tensile 8.8 / SS304',
      'Thread Size': 'M10 to M24 (custom sizes available)',
      'Coating': 'Zinc plated / Hot-dip galvanized',
    },
  },
  {
    id: 'spares-jaws',
    name: 'Jaws',
    category: 'spares',
    seoTitle: 'Crusher Jaws & Coupling Jaws Supplier in India | Sony Engineers',
    shortDesc:
      'Abrasion-resistant manganese steel crusher jaw plates and drive coupling jaws for stone crushing and conveyors.',
    fullDesc:
      'We supply durable fixed and swing crusher jaw plates along with precision drive coupling jaws built to handle abrasive stone, limestone, and aggregate processing operations with reliable wear life.',
    features: [
      'High-manganese steel for extreme impact & wear resistance',
      'Precision seating faces for secure equipment fitment',
      'Reversible tooth profiles extend operational service life',
      'Supports continuous quarry & aggregate plant uptime',
    ],
    applications: [
      'Stone crusher & quarry plants',
      'Mining & mineral sizing equipment',
      'Conveyor drive shaft couplings',
    ],
    ctaLabel: 'Request Jaws Quotation',
    image: '/src/assets/images/conveyor_spares_parts_1795759279587.jpg',
    specifications: {
      'Material': 'High-Manganese Steel (Mn14 / Mn18) / Cast Iron',
      'Variants': 'Fixed Jaw, Swing Jaw & Drive Coupling Jaws',
      'Application': 'Aggregate crushers & conveyor power transmission',
    },
  },
  {
    id: 'spares-wire-mesh',
    name: 'Wire Mesh',
    category: 'spares',
    seoTitle: 'Vibrating Screen Wire Mesh Supplier in India | Sony Engineers',
    shortDesc:
      'High-carbon spring steel crimped wire mesh screens for vibrating screens, quarries, and mineral grading.',
    fullDesc:
      'Crimped and woven high-tensile spring steel wire mesh engineered for vibrating screens and aggregate grading decks. Designed for accurate sizing, abrasion resistance, and fast changeouts.',
    features: [
      'High-carbon spring steel wire for extended abrasion life',
      'Accurate square & slotted apertures for clean grading',
      'Double-crimped weave locks wire intersections rigidly',
      'Available with side tension hooks for quick replacement',
    ],
    applications: [
      'Stone crusher vibrating screens',
      'Sand washery & aggregate sizing',
      'Mining & mineral grading plants',
    ],
    ctaLabel: 'Request Wire Mesh Quotation',
    image: '/src/assets/images/conveyor_spares_parts_1795759279587.jpg',
    specifications: {
      'Material': 'High-Carbon Spring Steel (65Mn) / Stainless Steel',
      'Aperture Size': '2mm to 100mm',
      'Wire Diameter': '1.2mm to 12mm',
    },
  },
];

export const INDUSTRIES_SERVED: IndustryServed[] = [
  {
    id: 'cement',
    name: 'Cement Manufacturing Plants',
    seoTitle: 'Cement Plant Conveyor Rollers & Idlers Manufacturer in India',
    description:
      'Continuous transportation of limestone, clinker, coal, raw materials and finished products with dust-sealed MS conveyor rollers, idlers, frames and pulleys.',
    iconName: 'Factory',
    image: '/src/assets/images/sony_engineers_factory_floor_1795670520128.jpg',
    components: [
      'MS Conveyor Rollers',
      'Heavy Duty Steel Rollers',
      'Carrying & Return Idlers',
      'Impact Idlers & Frames',
      'Head & Tail Pulleys',
    ],
    applications: [
      'Limestone transportation',
      'Raw material handling',
      'Clinker conveying',
      'Coal & aggregate handling',
    ],
  },
  {
    id: 'mining',
    name: 'Mining & Mineral Processing',
    seoTitle: 'Mining Conveyor Rollers & Idlers Manufacturer in India',
    description:
      'Heavy-duty rollers, impact idlers, self-aligning frames and ceramic/rubber lagged pulleys engineered for extraction, crushing, screening and mineral transport.',
    iconName: 'ShieldCheck',
    image: '/src/assets/images/conveyor_drive_pulley_1795759276922.jpg',
    components: [
      'Heavy Duty Carrying Rollers',
      'Rubber Disc Impact Rollers',
      'Self-Aligning Carrying & Return Idlers',
      'Ceramic Coated & Rubber Lagged Pulleys',
    ],
    applications: [
      'Iron ore transportation',
      'Coal & limestone conveying',
      'Copper ore & mineral processing',
      'Aggregate & quarry operations',
    ],
  },
  {
    id: 'stone-crusher',
    name: 'Stone Crusher & Aggregate Plants',
    seoTitle: 'Stone Crusher Conveyor Roller Manufacturer India',
    description:
      'Rugged impact rollers, reinforced carrying frames, vibrating screen wire mesh, J-hooks, springs and crusher jaws built for continuous quarry duty.',
    iconName: 'Package',
    image:
      '/assets/aistudio/crossing-roller-conveyor-production-line-conveyor-roller-transportation-objects-2048x1365_bb59b7ff.jpg',
    components: [
      'Impact Rollers & Impact Frames',
      'Carrying & Return Rollers',
      'Wire Mesh, J-Hooks, Springs & Jaws',
      'Head & Tail Drum Pulleys',
    ],
    applications: [
      'Primary & secondary crushing',
      'Aggregate grading & screening',
      'Sand washery & quarry feeding',
    ],
  },
  {
    id: 'steel-power',
    name: 'Steel, Power & Bulk Terminals',
    seoTitle: 'Steel & Power Plant Conveyor Roller Manufacturer India',
    description:
      'Dependable rollers, frames, drive pulleys and industrial gearboxes supporting coal handling, sponge iron, pellet plants and port terminals.',
    iconName: 'Cpu',
    image: '/assets/aistudio/cutting-steel-with-a-laser-1-1536x1024_e74cac6a.jpg',
    components: [
      'MS & Heavy Duty Steel Rollers',
      'Troughing & Return Idler Frames',
      'Drive, Head & Snub Pulleys',
      'Industrial Gears & Gearboxes',
    ],
    applications: [
      'Thermal power coal handling',
      'Sponge iron & pellet manufacturing',
      'Port bulk material terminals',
    ],
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Manufacturing & Production Floor',
    category: 'Manufacturing Facility',
    image: '/src/assets/images/sony_engineers_factory_floor_1795670520128.jpg',
    desc: 'State-of-the-art machinery and precision fabrication shop in GIDC, V.U. Nagar, Anand.',
  },
  {
    id: 'g2',
    title: 'Precision MS Conveyor Rollers Assembly',
    category: 'Conveyor Rollers',
    image: '/src/assets/images/sony_engineers_conveyor_rollers_1795670532618.jpg',
    desc: 'High-speed welding and bearing fitment for carrying, steel, and impact rollers.',
  },
  {
    id: 'g3',
    title: 'Heavy Duty Idler Frames Fabrication',
    category: 'Conveyor Frames',
    image: '/src/assets/images/conveyor_idler_frame_1795759275898.jpg',
    desc: 'Rigid troughing carrying, impact, and return idler frames fabricated to technical specifications.',
  },
  {
    id: 'g4',
    title: 'Conveyor Head & Tail Pulleys',
    category: 'Conveyor Pulleys',
    image: '/src/assets/images/conveyor_drive_pulley_1795759276922.jpg',
    desc: 'Dynamically balanced drive drums with heavy-duty diamond rubber lagging and ceramic coatings.',
  },
  {
    id: 'g5',
    title: 'Industrial Gears & Drive Setup',
    category: 'Industrial Applications',
    image: '/src/assets/images/industrial_gearbox_gears_1795759278560.jpg',
    desc: 'Reliable helical and bevel gearboxes supplied for bulk material handling drives.',
  },
  {
    id: 'g6',
    title: 'CNC Laser Steel Cutting & Quality Inspection',
    category: 'Team & Workplace',
    image: '/assets/aistudio/cutting-steel-with-a-laser-1-1536x1024_e74cac6a.jpg',
    desc: 'Precision CNC laser cutting and dimensional checks for conveyor frames, brackets and spares.',
  },
];
