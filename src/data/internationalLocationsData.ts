import { InternationalRegionId } from '../types';

export interface ExportIndustryCard {
  id: string;
  name: string;
  description: string;
  image: string;
  applications: string[];
}

export interface ExportMarketItem {
  slug: string;
  name: string;
  regionId: InternationalRegionId;
  regionLabel: string;
  isPriority?: boolean;
  priorityBadge?: string;
  headlineFocus: string;
  corridorTagline: string;
  shippingGateway: string;
  transitWindow: string;
  operatingConditions: string;
  hubs: string[];
  sectors: string[];
  recommendedComponents: string[];
}

export interface ExportRegionMeta {
  id: InternationalRegionId;
  name: string;
  shortName: string;
  heading: string;
  tagline: string;
  intro: string;
  defaultGateway: string;
  defaultTransit: string;
  operatingConditions: string;
  industryCards: ExportIndustryCard[];
}

const IMG_FACTORY = '/src/assets/images/sony_engineers_factory_floor_1795670520128.jpg';
const IMG_ROLLERS = '/src/assets/images/sony_engineers_conveyor_rollers_1795670532618.jpg';
const IMG_IMPACT = '/assets/aistudio/Impact-Conveyor-Roller_7297186e.jpg';
const IMG_PULLEY = '/src/assets/images/conveyor_drive_pulley_1795759276922.jpg';
const IMG_GEARS = '/src/assets/images/industrial_gearbox_gears_1795759278560.jpg';
const IMG_FRAME = '/src/assets/images/conveyor_idler_frame_1795759275148.jpg';

export const EXPORT_REGIONS: Record<InternationalRegionId, ExportRegionMeta> = {
  'tier-1': {
    id: 'tier-1',
    name: 'International Tier 1 Markets',
    shortName: 'Tier 1 Global',
    heading: 'Conveyor Roller & Idler Exporter for Tier 1 Global Mining & Industrial Markets',
    tagline: 'Chile, Indonesia, Vietnam, Philippines, Malaysia, Peru, Argentina, Brazil, Laos & Uruguay',
    intro:
      'Sony Engineers manufactures and exports heavy-duty MS conveyor rollers, impact idlers, troughing frames, rubber & ceramic lagged pulleys, industrial gears and crusher spares from Gujarat, India to high-demand mining, coal, cement, nickel, copper and port markets across Southeast Asia and South America.',
    defaultGateway: 'Mundra & Nhava Sheva (JNPT) Sea Ports, India',
    defaultTransit: 'FOB India / CIF Destination Port Sea Freight',
    operatingConditions:
      'Engineered for high-tonnage copper & nickel mines, humid tropical coal belts, coastal ports and continuous 24/7 cement plants.',
    industryCards: [
      {
        id: 't1-mining',
        name: 'Copper, Nickel, Coal & Iron Ore Mining',
        description:
          'Extra heavy-duty impact rollers, reinforced carrying idlers and ceramic-lagged drive pulleys built for abrasive ore extraction and overland transfer belts.',
        image: IMG_IMPACT,
        applications: [
          'Primary & secondary ore crushing lines',
          'High-tonnage coal & mineral transfer belts',
          'Long-distance overland mining conveyors',
        ],
      },
      {
        id: 't1-cement',
        name: 'Cement, Limestone & Aggregate Plants',
        description:
          'Dust-sealed MS steel rollers, self-aligning idlers and heavy troughing frames supporting limestone quarries, clinker kilns and aggregate screening.',
        image: IMG_FACTORY,
        applications: [
          'Limestone & clinker bulk conveyors',
          'Stone crusher & aggregate screening',
          'High-dust cement kiln & packing lines',
        ],
      },
      {
        id: 't1-ports',
        name: 'Seaports & Bulk Commodity Terminals',
        description:
          'Corrosion-protected HDPE/nylon rollers, head & tail pulleys and snub pulleys for coastal mineral, coal, grain and fertilizer ship-loading terminals.',
        image: IMG_PULLEY,
        applications: [
          'Coastal coal & ore export terminals',
          'Grain, fertilizer & agro-bulk berths',
          'High-humidity marine conveyor systems',
        ],
      },
      {
        id: 't1-oem',
        name: 'EPC Contractors, Smelters & Industrial Spares',
        description:
          'Custom-drawn conveyor frames, industrial gearboxes, crusher jaws, springs, J-hooks and wire mesh supplied to international EPC and plant maintenance teams.',
        image: IMG_GEARS,
        applications: [
          'Custom drawings to ISO / DIN / CEMA specs',
          'Smelter & thermal power plant CHP lines',
          'Containerized FCL & LCL export shipments',
        ],
      },
    ],
  },
  'middle-east': {
    id: 'middle-east',
    name: 'Middle East & GCC Markets',
    shortName: 'Middle East',
    heading: 'Conveyor Roller & Idler Exporter for the Middle East & GCC',
    tagline: 'UAE, Saudi Arabia, Oman, Qatar, Kuwait, Bahrain, Jordan, Iraq & Turkey',
    intro:
      'Directly connected via short Arabian Sea & Gulf shipping lanes from Gujarat ports, Sony Engineers supplies desert-duty MS conveyor rollers, impact idlers, carrying frames, lagged pulleys and crusher spares across the Middle East.',
    defaultGateway: 'Mundra, Hazira & Pipavav Ports (Gujarat, India)',
    defaultTransit: 'Fast 5–14 Days Sea Freight to Gulf & Middle East Ports',
    operatingConditions:
      'Multi-labyrinth dustproof bearing seals and high-temperature grease engineered for 50°C+ desert quarries, gabbro crushers, cement plants and coastal terminals.',
    industryCards: [
      {
        id: 'me-quarry',
        name: 'Gabbro, Limestone & Aggregate Quarries',
        description:
          'Heavy-duty impact rollers, carrying idlers, crusher jaws, springs and vibrating wire mesh built for high-abrasion stone crushing plants across the Gulf.',
        image: IMG_IMPACT,
        applications: [
          'Gabbro & limestone rock crushers',
          'Infrastructure aggregate & road plants',
          'Gypsum & quarry screening conveyors',
        ],
      },
      {
        id: 'me-cement',
        name: 'Cement, Clinker & Ready-Mix Facilities',
        description:
          'Dust-sealed MS carrying rollers, return idlers and rubber-lagged drive pulleys built for continuous 24/7 Middle East cement and clinker plants.',
        image: IMG_FACTORY,
        applications: [
          'Raw limestone & clinker transport',
          'Batching & cement grinding lines',
          'High-ambient heat kiln feed conveyors',
        ],
      },
      {
        id: 'me-ports',
        name: 'GCC Bulk Ports, Steel & Aluminium Smelters',
        description:
          'Corrosion-resistant HDPE/nylon rollers, heavy head & tail pulleys and troughing frames for Gulf seaports, steelworks and smelter handling lines.',
        image: IMG_PULLEY,
        applications: [
          'Bulk cargo & clinker export berths',
          'Steel mill & DRI raw material belts',
          'Alumina, sulphur & fertilizer terminals',
        ],
      },
      {
        id: 'me-epc',
        name: 'Middle East EPC Contractors & OEM Supply',
        description:
          'Precision CNC-fabricated frames, custom-shaft rollers and industrial gearboxes manufactured to EPC project drawings with full export documentation.',
        image: IMG_FRAME,
        applications: [
          'Custom EPC drawing fabrication',
          'Anti-corrosive seaworthy export packing',
          'Rapid spare parts replenishment',
        ],
      },
    ],
  },
  'uae-emirates': {
    id: 'uae-emirates',
    name: 'UAE – All 7 Emirates',
    shortName: 'UAE (7 Emirates)',
    heading: 'Conveyor Roller & Idler Supplier Across All 7 Emirates of the UAE',
    tagline: 'Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah & Fujairah',
    intro:
      'From Jebel Ali & ICAD industrial hubs to the heavy stone quarries of Ras Al Khaimah and Fujairah, Sony Engineers exports heavy-duty MS conveyor rollers, impact idlers, frames, pulleys, gears and crusher spares across all 7 Emirates of the United Arab Emirates.',
    defaultGateway: 'Direct Gujarat Ports to Jebel Ali, Khalifa Port, Port Khalid & Port of Fujairah',
    defaultTransit: '5–8 Days Direct Sea Transit to UAE Ports',
    operatingConditions:
      'Built for extreme UAE desert heat, fine quarry dust in RAK & Fujairah, coastal humidity in Dubai & Abu Dhabi, and continuous aggregate & cement operations.',
    industryCards: [
      {
        id: 'uae-quarry',
        name: 'RAK & Fujairah Gabbro & Limestone Quarries',
        description:
          'Heavy-duty impact rollers, reinforced carrying idlers, crusher jaws, J-hooks and wire mesh for the UAE’s largest rock crushing and aggregate export corridors.',
        image: IMG_IMPACT,
        applications: [
          'Khor Khwair & Fujairah quarry belts',
          'Primary & secondary jaw/cone crushers',
          'High-impact rock loading chutes',
        ],
      },
      {
        id: 'uae-cement',
        name: 'UAE Cement, Clinker & Ready-Mix Plants',
        description:
          'Dustproof MS steel rollers, self-aligning idlers and diamond rubber-lagged drive pulleys serving integrated cement and concrete plants across the Emirates.',
        image: IMG_FACTORY,
        applications: [
          'Clinker & limestone belt lines',
          'Concrete batching & sand washing',
          'Continuous 24/7 cement production',
        ],
      },
      {
        id: 'uae-ports',
        name: 'Jebel Ali, Khalifa Port & Coastal Terminals',
        description:
          'Corrosion-resistant HDPE/nylon rollers, ceramic-coated pulleys and heavy steel frames for UAE seaports, bulk logistics hubs and industrial free zones.',
        image: IMG_PULLEY,
        applications: [
          'JAFZA & KIZAD bulk cargo terminals',
          'Salt, fertilizer & steel raw materials',
          'Coastal moisture-sealed conveyor lines',
        ],
      },
      {
        id: 'uae-industrial',
        name: 'Dubai, Sharjah & Ajman Manufacturing & OEMs',
        description:
          'Custom-engineered rollers, return frames and gearboxes supplied to UAE material handling OEMs, steel fabricators, recycling plants and EPC contractors.',
        image: IMG_ROLLERS,
        applications: [
          'Material handling OEMs & traders',
          'Waste recycling & sorting conveyors',
          'Warehouse & automated industrial belts',
        ],
      },
    ],
  },
  africa: {
    id: 'africa',
    name: 'Africa – All 54 Countries',
    shortName: 'Africa (54 Countries)',
    heading: 'Conveyor Roller & Idler Exporter Serving All 54 Countries in Africa',
    tagline: '14 First Commercial Priority Mining & Cement Hubs + Complete 54-Country Pan-African Coverage',
    intro:
      'Sony Engineers manufactures and exports rugged MS conveyor rollers, impact idlers, carrying & return frames, head & tail pulleys, industrial gears and crusher spares from Gujarat, India to mining, cement, quarry, coal, phosphate and bulk port projects across all 54 African nations.',
    defaultGateway: 'Mundra & Nhava Sheva (JNPT) to East, Southern, West & North African Seaports',
    defaultTransit: 'Direct FCL / LCL Sea Freight with Inland Corridor Packing',
    operatingConditions:
      'Heavy-wall steel shells, multi-labyrinth dust/mud seals and heavy-duty bearings built for remote African mine sites, abrasive ore, cement dust and tough quarry duty.',
    industryCards: [
      {
        id: 'af-mining',
        name: 'Copper, Gold, Coal, Iron Ore & Platinum Mining',
        description:
          'Heavy-duty impact rollers, steel carrying idlers, self-aligning frames and ceramic-lagged pulleys built for South Africa, Zambia, DRC, Ghana, Tanzania and Botswana mines.',
        image: IMG_IMPACT,
        applications: [
          'Copper, cobalt & gold ore conveyors',
          'Coal, iron ore & platinum extraction',
          'Primary crushing & overland belts',
        ],
      },
      {
        id: 'af-cement',
        name: 'Cement, Limestone & Clinker Plants Across Africa',
        description:
          'Dust-sealed MS carrying rollers, return idlers and rubber-lagged pulleys engineered for integrated cement plants in Nigeria, Kenya, Egypt, Ethiopia, Morocco and Tanzania.',
        image: IMG_FACTORY,
        applications: [
          'Limestone quarry to kiln belts',
          'Clinker grinding & cement dispatch',
          'High-dust 24/7 cement operations',
        ],
      },
      {
        id: 'af-ports',
        name: 'African Bulk Ports & Mineral Export Terminals',
        description:
          'Corrosion-resistant HDPE rollers, heavy head/tail pulleys and snub pulleys for Mombasa, Dar es Salaam, Durban, Maputo, Walvis Bay, Casablanca, Tema and Lagos terminals.',
        image: IMG_PULLEY,
        applications: [
          'Bulk mineral & coal export berths',
          'Phosphate, clinker & fertilizer cargo',
          'High-capacity ship-loading conveyors',
        ],
      },
      {
        id: 'af-quarry',
        name: 'Stone Quarries, Aggregates & Crusher Spares',
        description:
          'Complete replacement conveyor rollers, troughing frames, industrial gearboxes, crusher jaws, springs, J-hooks and vibrating wire mesh for infrastructure projects.',
        image: IMG_GEARS,
        applications: [
          'Granite, basalt & limestone crushers',
          'Highway & construction aggregate plants',
          'Containerized maintenance spare kits',
        ],
      },
    ],
  },
};

export const TIER1_COUNTRIES: ExportMarketItem[] = [
  {
    slug: 'chile',
    name: 'Chile',
    regionId: 'tier-1',
    regionLabel: 'Tier 1 International',
    isPriority: true,
    priorityBadge: 'Initial Priority Focus',
    headlineFocus: 'Copper, Lithium, Iron Ore Mining & Pacific Port Terminals',
    corridorTagline: 'Antofagasta, Atacama, Valparaíso, Santiago & Northern Mining Corridors',
    shippingGateway: 'Mundra / Nhava Sheva (India) to Ports of Antofagasta, San Antonio, Valparaíso & Mejillones',
    transitWindow: 'Export FCL / LCL Sea Freight (FOB India / CIF Chile Ports)',
    operatingConditions:
      'Engineered for high-altitude Atacama copper mines, heavy abrasive ore impact zones, fine desert mineral dust and continuous long-distance overland belts.',
    hubs: ['Antofagasta Mining Belt', 'Atacama & Copiapó', 'Valparaíso & San Antonio', 'Santiago Industrial', 'Iquique & Mejillones', 'Concepción'],
    sectors: ['Copper & Molybdenum Mining', 'Lithium & Mineral Processing', 'Cement & Aggregate Plants', 'Pacific Bulk Export Ports'],
    recommendedComponents: ['Impact Roller', 'Carrying Roller', 'Ceramic Coated Pulley', 'Self Aligning Carrying Idler', 'Carrying Frame'],
  },
  {
    slug: 'indonesia',
    name: 'Indonesia',
    regionId: 'tier-1',
    regionLabel: 'Tier 1 International',
    isPriority: true,
    priorityBadge: 'Initial Priority Focus',
    headlineFocus: 'Coal Mining, Nickel Smelters, Cement & Palm/Bulk Terminals',
    corridorTagline: 'Kalimantan Coal Belts, Sulawesi Nickel Parks, Java Cement & Sumatra Ports',
    shippingGateway: 'Mundra / Nhava Sheva (India) to Tanjung Priok (Jakarta), Surabaya, Balikpapan & Makassar',
    transitWindow: 'Direct Sea Freight to Indonesia Ports (FOB / CIF)',
    operatingConditions:
      'Moisture-resistant labyrinth seals and ceramic/rubber lagged pulleys designed for tropical monsoon coal handling, sticky laterite nickel ore and coastal humidity.',
    hubs: ['Jakarta & West Java', 'Surabaya & East Java', 'Balikpapan & Samarinda', 'South Kalimantan Coal Belt', 'Morowali & Sulawesi Nickel', 'Medan & Sumatra'],
    sectors: ['Thermal Coal Mining & Barging', 'Nickel Smelters & Mining', 'Integrated Cement Plants', 'Port & Bulk Cargo Terminals'],
    recommendedComponents: ['Carrying Roller', 'Impact Roller', 'HDPE Roller', 'Ceramic Coated Pulley', 'Return Frame'],
  },
  {
    slug: 'vietnam',
    name: 'Vietnam',
    regionId: 'tier-1',
    regionLabel: 'Tier 1 International',
    isPriority: true,
    priorityBadge: 'Initial Priority Focus',
    headlineFocus: 'Cement Megaplants, Coal Power, Stone Quarries & Coastal Ports',
    corridorTagline: 'Hai Phong, Quang Ninh Coal Belt, Ho Chi Minh City, Da Nang & Industrial Zones',
    shippingGateway: 'Mundra / Nhava Sheva (India) to Hai Phong, Cat Lai (Ho Chi Minh) & Cai Mep Ports',
    transitWindow: 'Fast Southeast Asia Sea Freight (FOB / CIF Vietnam)',
    operatingConditions:
      'Precision-balanced MS rollers and sealed bearings suited for high-humidity cement clinker lines, Quang Ninh coal belts and stone aggregate plants.',
    hubs: ['Hai Phong Port & Cement Belt', 'Quang Ninh Coal Corridor', 'Ho Chi Minh City & Binh Duong', 'Hanoi & Northern Industrial', 'Da Nang & Central Vietnam', 'Vung Tau & Cai Mep'],
    sectors: ['Cement & Clinker Export Plants', 'Coal Mining & Thermal Power', 'Stone Quarries & Steel Mills', 'Seaport Bulk Handling'],
    recommendedComponents: ['Carrying Roller', 'Return Roller', 'Rubber Lagged Pulley', 'Carrying Frame', 'Self Aligning Return Idler'],
  },
  {
    slug: 'philippines',
    name: 'Philippines',
    regionId: 'tier-1',
    regionLabel: 'Tier 1 International',
    isPriority: true,
    priorityBadge: 'Initial Priority Focus',
    headlineFocus: 'Nickel & Copper Mining, Cement Manufacturing & Inter-Island Ports',
    corridorTagline: 'Luzon Cement Corridor, Cebu, Mindanao Nickel & Bulk Cargo Terminals',
    shippingGateway: 'Mundra / Nhava Sheva (India) to Ports of Manila, Cebu, Subic & Davao',
    transitWindow: 'Sea Freight to Philippine Ports (FOB India / CIF)',
    operatingConditions:
      'Corrosion-resistant HDPE/coated steel rollers and moisture-sealed bearings engineered for coastal tropical quarries, nickel mining and island cement plants.',
    hubs: ['Metro Manila & Calabarzon', 'Cebu Industrial & Cement', 'Surigao & Mindanao Mining', 'Subic & Batangas Ports', 'Davao & Cagayan de Oro', 'Iloilo'],
    sectors: ['Nickel, Gold & Copper Mining', 'Cement & Limestone Plants', 'Aggregate & Quarry Plants', 'Coastal Port Bulk Terminals'],
    recommendedComponents: ['HDPE Roller', 'Impact Roller', 'Head Pulley', 'Carrying Frame', 'Wire Mesh'],
  },
  {
    slug: 'malaysia',
    name: 'Malaysia',
    regionId: 'tier-1',
    regionLabel: 'Tier 1 International',
    isPriority: true,
    priorityBadge: 'Initial Priority Focus',
    headlineFocus: 'Quarries, Cement Plants, Bulk Ports, Palm Biomass & Heavy Industry',
    corridorTagline: 'Selangor/Port Klang, Perak Limestone, Johor, Penang, Kuantan & Sarawak',
    shippingGateway: 'Mundra / Nhava Sheva (India) to Port Klang, Penang, Pasir Gudang (Johor) & Kuantan',
    transitWindow: 'Short Sea Freight to Malaysian Ports (FOB / CIF)',
    operatingConditions:
      'Heavy-duty MS, HDPE and rubber-lagged rollers built for granite/limestone quarries, humid tropical biomass/coal handling and coastal bulk terminals.',
    hubs: ['Port Klang & Selangor', 'Ipoh & Perak Quarry Belt', 'Johor & Pasir Gudang', 'Penang & Northern Corridor', 'Kuantan Industrial Port', 'Sarawak & Sabah'],
    sectors: ['Granite & Limestone Quarries', 'Cement & Ready-Mix Plants', 'Bulk Ports & Thermal Power', 'Palm Biomass & Steel Plants'],
    recommendedComponents: ['Steel Roller', 'Rubber Lagging Roller', 'Impact Frame', 'Rubber Lagged Pulley', 'Gears'],
  },
  {
    slug: 'peru',
    name: 'Peru',
    regionId: 'tier-1',
    regionLabel: 'Tier 1 International',
    isPriority: true,
    priorityBadge: 'Initial Priority Focus',
    headlineFocus: 'Copper, Gold, Zinc & Silver Mining plus Andean Cement & Ports',
    corridorTagline: 'Lima/Callao, Arequipa, Cajamarca, Moquegua, Trujillo & Mineral Export Ports',
    shippingGateway: 'Mundra / Nhava Sheva (India) to Port of Callao, Matarani, Ilo & Salaverry',
    transitWindow: 'Export FCL / LCL Sea Freight (FOB India / CIF Peru)',
    operatingConditions:
      'High-load impact rollers, reinforced shaft assemblies and ceramic drive pulleys built for high-altitude Andean ore crushing and mineral concentrate ports.',
    hubs: ['Lima & Port of Callao', 'Arequipa & Matarani', 'Cajamarca Mining Belt', 'Moquegua & Tacna', 'Trujillo & La Libertad', 'Cusco & Apurímac'],
    sectors: ['Copper, Zinc & Gold Mining', 'Mineral Beneficiation Plants', 'Cement & Limestone Quarries', 'Pacific Mineral Export Ports'],
    recommendedComponents: ['Impact Roller', 'Carrying Roller', 'Ceramic Coated Pulley', 'Impact Frame', 'Jaws'],
  },
  {
    slug: 'argentina',
    name: 'Argentina',
    regionId: 'tier-1',
    regionLabel: 'Tier 1 International',
    headlineFocus: 'Grain & Bulk River Ports, Lithium/Copper Mining & Cement Plants',
    corridorTagline: 'Rosario Port Belt, Buenos Aires, Córdoba, San Juan & Mendoza Mining',
    shippingGateway: 'Mundra / Nhava Sheva (India) to Buenos Aires, Rosario & Bahía Blanca Ports',
    transitWindow: 'Export Sea Freight (FOB India / CIF Argentina)',
    operatingConditions:
      'Low-friction carrying idlers and dust-sealed bearings engineered for high-throughput Rosario grain/bulk terminals, cement works and Andean mining.',
    hubs: ['Buenos Aires Industrial', 'Rosario Bulk Port Corridor', 'Córdoba Quarries', 'San Juan Mining Belt', 'Mendoza & Salta', 'Bahía Blanca Port'],
    sectors: ['Grain & Bulk Export Terminals', 'Lithium, Gold & Copper Mining', 'Cement & Aggregate Quarries', 'Steel & Industrial Plants'],
    recommendedComponents: ['Carrying Roller', 'Nylon Roller', 'Head Pulley', 'Tail Pulley', 'Self Aligning Carrying Idler'],
  },
  {
    slug: 'brazil',
    name: 'Brazil',
    regionId: 'tier-1',
    regionLabel: 'Tier 1 International',
    headlineFocus: 'Iron Ore Mining, Steel, Bulk Ports, Cement & Agribusiness Terminals',
    corridorTagline: 'Minas Gerais Iron Ore, Pará, São Paulo/Santos, Paranaguá & Espírito Santo',
    shippingGateway: 'Mundra / Nhava Sheva (India) to Ports of Santos, Paranaguá, Vitória & Itaqui',
    transitWindow: 'Containerized Export Sea Freight (FOB / CIF Brazil)',
    operatingConditions:
      'Extra heavy-duty MS shells, impact idlers and high-traction pulleys supporting massive iron ore tonnages, steel mills and Atlantic bulk export berths.',
    hubs: ['Minas Gerais Mining Belt', 'São Paulo & Port of Santos', 'Pará & Carajás Corridor', 'Vitória & Tubarão Port', 'Paranaguá Bulk Terminal', 'Rio de Janeiro'],
    sectors: ['Iron Ore & Bauxite Mining', 'Integrated Steel & Pelletizing', 'Bulk Grain & Mineral Ports', 'Cement & Stone Quarries'],
    recommendedComponents: ['Impact Roller', 'Steel Roller', 'Ceramic Coated Pulley', 'Carrying Frame', 'Self Aligning Return Idler'],
  },
  {
    slug: 'laos',
    name: 'Laos',
    regionId: 'tier-1',
    regionLabel: 'Tier 1 International',
    headlineFocus: 'Potash, Copper, Gold Mining, Cement & Hydropower Infrastructure',
    corridorTagline: 'Vientiane, Savannakhet, Khammouane Cement Belt & Northern Mining Zones',
    shippingGateway: 'Mundra / Nhava Sheva via Laem Chabang (Thailand) / Hai Phong (Vietnam) Transit to Laos',
    transitWindow: 'Export Sea + Cross-Border Transit Packing',
    operatingConditions:
      'Corrosion-resistant HDPE and heavy-duty MS rollers built for potash salt extraction, copper/gold crushing and regional cement manufacturing.',
    hubs: ['Vientiane Industrial Zone', 'Khammouane Cement Belt', 'Savannakhet SEZ', 'Luang Prabang', 'Champasak', 'Xaisomboun Mining'],
    sectors: ['Potash, Copper & Gold Mining', 'Cement & Limestone Plants', 'Stone Crushers & Quarries', 'Hydropower & Rail Infrastructure'],
    recommendedComponents: ['HDPE Roller', 'Impact Roller', 'Carrying Frame', 'Head Pulley', 'Springs'],
  },
  {
    slug: 'uruguay',
    name: 'Uruguay',
    regionId: 'tier-1',
    regionLabel: 'Tier 1 International',
    headlineFocus: 'Port Bulk Cargo, Wood-Pulp, Cement, Grain & Aggregate Handling',
    corridorTagline: 'Montevideo Port, Nueva Palmira, Paysandú, Minas & Fray Bentos Corridors',
    shippingGateway: 'Mundra / Nhava Sheva (India) to Port of Montevideo & Nueva Palmira',
    transitWindow: 'Export Sea Freight (FOB India / CIF Montevideo)',
    operatingConditions:
      'Precision-balanced rollers and moisture-resistant pulleys suited for port grain & woodchip handling, limestone cement works and aggregate crushing.',
    hubs: ['Montevideo Port & Industrial', 'Nueva Palmira Bulk Port', 'Minas & Lavalleja Cement', 'Paysandú', 'Fray Bentos', 'Colonia'],
    sectors: ['Port Grain & Bulk Terminals', 'Woodchip & Pulp Conveyors', 'Cement & Limestone Plants', 'Aggregate & Quarry Handling'],
    recommendedComponents: ['Carrying Roller', 'Return Roller', 'Rubber Lagged Pulley', 'Return Frame', 'Guide Roller'],
  },
];

export const MIDDLE_EAST_COUNTRIES: ExportMarketItem[] = [
  {
    slug: 'uae',
    name: 'United Arab Emirates (UAE)',
    regionId: 'middle-east',
    regionLabel: 'Middle East & GCC',
    isPriority: true,
    priorityBadge: 'All 7 Emirates Covered',
    headlineFocus: 'All 7 Emirates – Quarries, Cement, Bulk Ports, Steel & EPC Projects',
    corridorTagline: 'Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah & Fujairah',
    shippingGateway: 'Mundra & Hazira (Gujarat) to Jebel Ali, Khalifa Port, Port Khalid & Port of Fujairah',
    transitWindow: '5–8 Days Direct Sea Transit from Gujarat Ports',
    operatingConditions:
      'Desert-duty multi-labyrinth sealing and heavy-wall shells engineered for RAK/Fujairah gabbro quarries, cement megaplants and Dubai/Abu Dhabi port terminals.',
    hubs: ['Abu Dhabi & ICAD/KIZAD', 'Dubai & Jebel Ali (JAFZA)', 'Sharjah & Sajaa', 'Ras Al Khaimah Quarries', 'Fujairah Quarries & Port', 'Ajman & Umm Al Quwain'],
    sectors: ['Gabbro & Limestone Quarries', 'Cement & Ready-Mix Plants', 'Ports, Steel & Aluminium', 'EPC Contractors & OEMs'],
    recommendedComponents: ['Impact Roller', 'Carrying Roller', 'Rubber Lagged Pulley', 'Carrying Frame', 'Jaws'],
  },
  {
    slug: 'saudi-arabia',
    name: 'Saudi Arabia',
    regionId: 'middle-east',
    regionLabel: 'Middle East & GCC',
    isPriority: true,
    priorityBadge: 'Key GCC Market',
    headlineFocus: 'Cement Plants, Vision 2030 Quarries, Phosphate/Mineral Mining & Ports',
    corridorTagline: 'Riyadh, Dammam/Jubail, Jeddah, Yanbu, Ras Al-Khair & Wa’ad Al-Shamal',
    shippingGateway: 'Mundra & Nhava Sheva (India) to Dammam, Jeddah Islamic Port, Jubail & Yanbu',
    transitWindow: '7–14 Days Sea Freight to KSA Ports (FOB / CIF)',
    operatingConditions:
      'High-temperature grease and dustproof labyrinth seals engineered for 50°C+ desert aggregate crushers, phosphate mines and massive cement plants.',
    hubs: ['Riyadh Industrial Cities', 'Dammam & Jubail Industrial', 'Jeddah & Western Quarries', 'Yanbu Industrial City', 'Ras Al-Khair Mining Hub', 'Qassim & Eastern Cement Belt'],
    sectors: ['Cement & Clinker Megaplants', 'Phosphate, Gold & Bauxite Mining', 'Mega-Project Aggregate Quarries', 'Red Sea & Gulf Bulk Ports'],
    recommendedComponents: ['Impact Roller', 'Steel Roller', 'Ceramic Coated Pulley', 'Self Aligning Carrying Idler', 'Impact Frame'],
  },
  {
    slug: 'oman',
    name: 'Oman',
    regionId: 'middle-east',
    regionLabel: 'Middle East & GCC',
    isPriority: true,
    priorityBadge: 'Dedicated Export Page',
    headlineFocus: 'Gabbro & Gypsum Quarries, Cement Plants, Chromite Mines & Oman Ports',
    corridorTagline: 'Muscat, Sohar Port & Freezone, Salalah, Duqm SEZ, Nizwa & Sur',
    shippingGateway: 'Mundra, Hazira & Pipavav (Gujarat) directly to Sohar, Muscat, Salalah & Duqm',
    transitWindow: '5–9 Days Short Arabian Sea Transit',
    operatingConditions:
      'Built for Oman’s high-temperature desert quarries, Salalah gypsum mines, Raysut/Muscat cement works and Sohar/Duqm coastal bulk terminals.',
    hubs: ['Muscat & Rusayl', 'Sohar Port & Freezone', 'Salalah Free Zone', 'Duqm SEZ', 'Nizwa Industrial', 'Sur & Raysut'],
    sectors: ['Gabbro, Limestone & Gypsum Quarries', 'Cement & Clinker Plants', 'Chromite & Copper Mining', 'Ports & Steel Plants'],
    recommendedComponents: ['Impact Roller', 'Carrying Roller', 'Ceramic Coated Pulley', 'Carrying Frame', 'Wire Mesh'],
  },
  {
    slug: 'qatar',
    name: 'Qatar',
    regionId: 'middle-east',
    regionLabel: 'Middle East & GCC',
    headlineFocus: 'Cement Plants, Gabbro Aggregate Yards, Mesaieed & Hamad Port Terminals',
    corridorTagline: 'Doha Industrial Area, Mesaieed Industrial City, Ras Laffan & Hamad Port',
    shippingGateway: 'Mundra & Nhava Sheva (India) directly to Hamad Port & Mesaieed Port',
    transitWindow: '6–10 Days Direct Gulf Sea Freight',
    operatingConditions:
      'Sand-sealed bearings and corrosion-protected steel/HDPE rollers engineered for coastal humidity, bulk gabbro import terminals and cement works.',
    hubs: ['Mesaieed Industrial City', 'Doha Industrial Area', 'Hamad Port Bulk Terminals', 'Ras Laffan Industrial', 'Umm Bab Cement Belt', 'Al Khor'],
    sectors: ['Bulk Gabbro & Aggregate Yards', 'Cement & Concrete Plants', 'Steel & Petrochemical Bulk', 'Port Cargo Terminals'],
    recommendedComponents: ['Carrying Roller', 'HDPE Roller', 'Head Pulley', 'Return Frame', 'Guide Roller'],
  },
  {
    slug: 'kuwait',
    name: 'Kuwait',
    regionId: 'middle-east',
    regionLabel: 'Middle East & GCC',
    headlineFocus: 'Shuaiba Cement & Aggregate Terminals, Construction Materials & Ports',
    corridorTagline: 'Shuaiba Industrial Area, Shuwaikh Port, Mina Abdullah & Subhan',
    shippingGateway: 'Mundra & Nhava Sheva (India) to Shuwaikh Port & Shuaiba Port',
    transitWindow: '8–12 Days Sea Freight to Kuwait Ports',
    operatingConditions:
      'High-heat desert-grade sealing and abrasion-resistant shells built for bulk aggregate handling, cement grinding plants and port offloading lines.',
    hubs: ['Shuaiba Industrial Area', 'Shuwaikh Port & Industrial', 'Mina Abdullah', 'Subhan Industrial', 'Al Jahra Quarry Belt', 'Al Ahmadi'],
    sectors: ['Cement Grinding & Clinker', 'Bulk Aggregate & Sand Plants', 'Port Material Handling', 'Industrial Recycling & Steel'],
    recommendedComponents: ['Carrying Roller', 'Impact Roller', 'Rubber Lagged Pulley', 'Carrying Frame', 'Snub Pulley'],
  },
  {
    slug: 'bahrain',
    name: 'Bahrain',
    regionId: 'middle-east',
    regionLabel: 'Middle East & GCC',
    headlineFocus: 'Aluminium Smelters, Iron Ore Pelletizing, Cement & Khalifa Bin Salman Port',
    corridorTagline: 'Hidd Industrial Area, Askar, Sitra, Alba Corridor & Salman Industrial City',
    shippingGateway: 'Mundra & Nhava Sheva (India) to Khalifa Bin Salman Port (KBSP)',
    transitWindow: '7–11 Days Gulf Sea Freight',
    operatingConditions:
      'Marine-grade coated rollers, HDPE rollers and lagged pulleys engineered for coastal humidity, iron ore pellets, alumina and bulk port conveyors.',
    hubs: ['Salman Industrial City (Hidd)', 'Sitra Industrial Area', 'Askar & Alba Smelter Belt', 'Khalifa Bin Salman Port', 'Ma’ameer', 'Mina Salman'],
    sectors: ['Aluminium & Alumina Handling', 'Iron Ore Pelletizing & Steel', 'Cement & Ready-Mix Plants', 'Bulk Port Terminals'],
    recommendedComponents: ['HDPE Roller', 'Steel Roller', 'Ceramic Coated Pulley', 'Self Aligning Carrying Idler', 'Gears'],
  },
  {
    slug: 'jordan',
    name: 'Jordan',
    regionId: 'middle-east',
    regionLabel: 'Middle East & GCC',
    headlineFocus: 'Phosphate & Potash Mining, Cement Manufacturing & Aqaba Bulk Port',
    corridorTagline: 'Aqaba Special Economic Zone, Dead Sea Potash, Amman, Zarqa & Ma’an Mines',
    shippingGateway: 'Mundra & Nhava Sheva (India) directly to Port of Aqaba',
    transitWindow: '12–18 Days Sea Freight to Port of Aqaba',
    operatingConditions:
      'Corrosion-resistant HDPE/nylon rollers for Dead Sea potash brines and heavy dust-sealed MS idlers for Eshidiya/Al-Hasa phosphate and cement lines.',
    hubs: ['Port of Aqaba (ASEZA)', 'Dead Sea Potash Corridor', 'Ma’an & Eshidiya Phosphate', 'Amman & Sahab Industrial', 'Zarqa & Mafraq', 'Karak & Tafilah'],
    sectors: ['Phosphate Mining & Terminals', 'Dead Sea Potash Handling', 'Cement & Limestone Quarries', 'Fertilizer & Chemical Plants'],
    recommendedComponents: ['HDPE Roller', 'Nylon Roller', 'Impact Roller', 'Rubber Lagged Pulley', 'Carrying Frame'],
  },
  {
    slug: 'iraq',
    name: 'Iraq',
    regionId: 'middle-east',
    regionLabel: 'Middle East & GCC',
    headlineFocus: 'Cement Factories, Aggregate Quarries, Reconstruction Plants & Umm Qasr Port',
    corridorTagline: 'Basra/Umm Qasr, Baghdad, Najaf, Karbala, Sulaymaniyah & Erbil Cement Belts',
    shippingGateway: 'Mundra & Nhava Sheva (India) to Port of Umm Qasr & Khor Al Zubair',
    transitWindow: '8–14 Days Sea Freight to Umm Qasr',
    operatingConditions:
      'Heavy-duty dustproof rollers and reinforced frames built for extreme desert temperatures, integrated cement plants and stone crushing sites.',
    hubs: ['Basra & Umm Qasr Port', 'Sulaymaniyah Cement Belt', 'Erbil Industrial Zone', 'Baghdad & Central Iraq', 'Najaf & Karbala Cement', 'Mosul & Kirkuk'],
    sectors: ['Integrated Cement Plants', 'Limestone & Gypsum Quarries', 'Bulk Port Cargo Handling', 'Steel & Reconstruction Projects'],
    recommendedComponents: ['Carrying Roller', 'Impact Roller', 'Head Pulley', 'Tail Pulley', 'Jaws'],
  },
  {
    slug: 'turkey',
    name: 'Turkey',
    regionId: 'middle-east',
    regionLabel: 'Middle East & GCC',
    headlineFocus: 'Cement Export Plants, Coal & Boron Mining, Steel Mills & Ports',
    corridorTagline: 'Istanbul/Marmara, Izmir, Mersin, Iskenderun Steel Belt, Ankara & Zonguldak',
    shippingGateway: 'Mundra & Nhava Sheva (India) to Mersin, Ambarli (Istanbul), Izmir & Iskenderun Ports',
    transitWindow: '15–22 Days Sea Freight to Turkish Ports',
    operatingConditions:
      'Precision-balanced MS rollers, impact idlers and lagged pulleys engineered to ISO/DIN dimensions for Europe-facing cement, steel and mining producers.',
    hubs: ['Marmara & Istanbul Industrial', 'Iskenderun Steel Corridor', 'Mersin & Adana Cement Belt', 'Izmir & Aegean Ports', 'Zonguldak & Soma Coal', 'Ankara & Eskişehir'],
    sectors: ['Cement & Clinker Export Plants', 'Steel, Iron & Ferro-Alloys', 'Coal, Boron & Marble Mining', 'Bulk Ports & Crusher OEMs'],
    recommendedComponents: ['Steel Roller', 'Impact Roller', 'Ceramic Coated Pulley', 'Self Aligning Return Idler', 'Carrying Frame'],
  },
];

export const UAE_EMIRATES: ExportMarketItem[] = [
  {
    slug: 'abu-dhabi',
    name: 'Abu Dhabi',
    regionId: 'uae-emirates',
    regionLabel: 'UAE – Emirate',
    isPriority: true,
    priorityBadge: 'UAE Capital Hub',
    headlineFocus: 'ICAD, KIZAD, Khalifa Port, Al Ain Quarries, Steel & Aluminium Belts',
    corridorTagline: 'Mussafah/ICAD, KEZAD (KIZAD), Khalifa Port, Al Ain & Ruwais Industrial Hubs',
    shippingGateway: 'Direct Gujarat Ports to Khalifa Port & Zayed Port (Abu Dhabi)',
    transitWindow: '5–8 Days Sea Freight to Khalifa Port',
    operatingConditions:
      'Heavy-duty dustproof rollers and marine-grade pulleys engineered for KIZAD industrial zones, steel/aluminium plants and Al Ain aggregate quarries.',
    hubs: ['ICAD & Mussafah Industrial', 'KEZAD (KIZAD) & Khalifa Port', 'Al Ain Quarry & Cement Belt', 'Ruwais Industrial Complex', 'Taweelah Smelter Corridor', 'Mafraq'],
    sectors: ['Aluminium, Steel & Metallurgy', 'Al Ain Quarries & Cement', 'Khalifa Port Bulk Cargo', 'Oilfield & EPC Infrastructure'],
    recommendedComponents: ['Carrying Roller', 'Impact Roller', 'HDPE Roller', 'Ceramic Coated Pulley', 'Carrying Frame'],
  },
  {
    slug: 'dubai',
    name: 'Dubai',
    regionId: 'uae-emirates',
    regionLabel: 'UAE – Emirate',
    isPriority: true,
    priorityBadge: 'JAFZA & GCC Trade Hub',
    headlineFocus: 'Jebel Ali Free Zone (JAFZA), Dubai Industrial City, Cement & EPC Procurement',
    corridorTagline: 'Jebel Ali Port, JAFZA, Dubai Industrial City, Al Quoz & National Industries Park',
    shippingGateway: 'Direct Gujarat Ports to Jebel Ali Port (Dubai)',
    transitWindow: '5–7 Days Express Sea Transit to Jebel Ali',
    operatingConditions:
      'Precision rollers, frames, pulleys and containerized OEM spare packages serving Dubai’s cement plants, recycling units, ports and GCC re-export hubs.',
    hubs: ['Jebel Ali Port & JAFZA', 'Dubai Industrial City (DIC)', 'National Industries Park', 'Al Quoz & Ras Al Khor', 'Dubai Investments Park', 'Hatta Quarry Belt'],
    sectors: ['EPC Contractors & GCC Traders', 'Cement & Ready-Mix Plants', 'Port Bulk Cargo & Warehousing', 'Recycling & Material Handling OEMs'],
    recommendedComponents: ['Carrying Roller', 'Rubber Lagging Roller', 'Head Pulley', 'Tail Pulley', 'Gears'],
  },
  {
    slug: 'sharjah',
    name: 'Sharjah',
    regionId: 'uae-emirates',
    regionLabel: 'UAE – Emirate',
    headlineFocus: 'Sajaa Industrial Area, Hamriyah Free Zone, Cement, Steel & Crusher OEMs',
    corridorTagline: 'Al Sajaa Industrial, Hamriyah Free Zone (HFZA), Port Khalid & Industrial Areas 1–18',
    shippingGateway: 'Direct Gujarat Ports to Port Khalid, Hamriyah Port & Jebel Ali',
    transitWindow: '5–8 Days Sea Transit to Sharjah Ports',
    operatingConditions:
      'Heavy-duty MS rollers, troughing frames and replacement crusher spares supporting Sharjah’s dense manufacturing, steel rolling and cement clusters.',
    hubs: ['Al Sajaa Industrial Area', 'Hamriyah Free Zone & Port', 'Sharjah Industrial Areas 1–18', 'Port Khalid', 'Al Dhaid Quarry Corridor', 'Khor Fakkan Port'],
    sectors: ['Steel Rolling & Fabrication', 'Cement & Concrete Products', 'Crusher Equipment & Spares', 'Port & Bulk Storage Terminals'],
    recommendedComponents: ['Steel Roller', 'Impact Frame', 'Return Frame', 'Rubber Lagged Pulley', 'Wire Mesh'],
  },
  {
    slug: 'ajman',
    name: 'Ajman',
    regionId: 'uae-emirates',
    regionLabel: 'UAE – Emirate',
    headlineFocus: 'Ajman Industrial Area, Ajman Free Zone, Manufacturing & Bulk Handling',
    corridorTagline: 'Al Jurf Industrial, New Industrial Area, Ajman Port & Free Zone',
    shippingGateway: 'Direct Gujarat Ports to Ajman Port / Sharjah / Jebel Ali',
    transitWindow: '5–8 Days Sea Freight to UAE Ports',
    operatingConditions:
      'Reliable MS, nylon and rubber-lagged rollers supplied directly to Ajman’s industrial fabrication workshops, batching plants and trading stockists.',
    hubs: ['Ajman New Industrial Area', 'Al Jurf Industrial Zone', 'Ajman Free Zone & Port', 'Manama & Masfout Quarries', 'Emirates Road Corridor'],
    sectors: ['Engineering & Fabrication Units', 'Concrete & Building Materials', 'Recycling & Packaging Lines', 'Industrial Spares Distributors'],
    recommendedComponents: ['Carrying Roller', 'Return Roller', 'Nylon Roller', 'Snub Pulley', 'J Hooks'],
  },
  {
    slug: 'umm-al-quwain',
    name: 'Umm Al Quwain',
    regionId: 'uae-emirates',
    regionLabel: 'UAE – Emirate',
    headlineFocus: 'Umm Al Quwain Cement, Industrial Zones, Aggregate & Marine Logistics',
    corridorTagline: 'Umm Al Thuoob Industrial, UAQ Free Trade Zone, Cement Corridor & Port',
    shippingGateway: 'Direct Gujarat Ports to Ahmed Bin Rashid Port (UAQ) / Hamriyah / Jebel Ali',
    transitWindow: '5–8 Days Sea Freight to Northern Emirates',
    operatingConditions:
      'Dustproof carrying idlers, return rollers and reinforced frames tailored for UAQ’s cement plants, steel fabrication yards and building-material hubs.',
    hubs: ['Umm Al Thuoob Industrial', 'UAQ Free Trade Zone', 'Ahmed Bin Rashid Port', 'Al Rafaah Industrial', 'Falaj Al Mualla Corridor'],
    sectors: ['Cement & Clinker Grinding', 'Steel & Marine Fabrication', 'Aggregate & Building Materials', 'Bulk Material Warehousing'],
    recommendedComponents: ['Carrying Roller', 'Impact Roller', 'Carrying Frame', 'Head Pulley', 'Springs'],
  },
  {
    slug: 'ras-al-khaimah',
    name: 'Ras Al Khaimah',
    regionId: 'uae-emirates',
    regionLabel: 'UAE – Emirate',
    isPriority: true,
    priorityBadge: 'Major Quarry & Cement Hub',
    headlineFocus: 'Khor Khwair Quarries, RAK Cement Megaplants, Ceramics & Saqr Port',
    corridorTagline: 'Khor Khwair, Saqr Port (Middle East’s Largest Bulk Port), Al Ghail & Al Hamra',
    shippingGateway: 'Direct Gujarat Ports to Saqr Port (RAK) & Jebel Ali',
    transitWindow: '5–8 Days Direct Sea Transit to RAK',
    operatingConditions:
      'Extra heavy-duty impact rollers, steel carrying idlers, ceramic lagged pulleys and crusher jaws built for RAK’s massive limestone quarries and Saqr Port export lines.',
    hubs: ['Khor Khwair Quarry Belt', 'Saqr Port Bulk Terminal', 'Al Ghail Industrial Park', 'Al Hamra Industrial Zone', 'RAKEZ Industrial Zones', 'Digdaga & Khatt'],
    sectors: ['Limestone & Gabbro Quarries', 'Integrated Cement Plants', 'Saqr Port Bulk Rock Export', 'Ceramic & Mineral Processing'],
    recommendedComponents: ['Impact Roller', 'Ceramic Coated Pulley', 'Self Aligning Carrying Idler', 'Impact Frame', 'Jaws'],
  },
  {
    slug: 'fujairah',
    name: 'Fujairah',
    regionId: 'uae-emirates',
    regionLabel: 'UAE – Emirate',
    isPriority: true,
    priorityBadge: 'Major Gabbro Quarry Hub',
    headlineFocus: 'Hajar Mountain Gabbro Quarries, Stone Crushers, Cement & Port of Fujairah',
    corridorTagline: 'Port of Fujairah, Al Hayl Industrial, Dibba Quarries & Masafi Crusher Belt',
    shippingGateway: 'Direct Gujarat Ports to Port of Fujairah (East Coast UAE)',
    transitWindow: '4–7 Days Short Direct Sea Transit to Port of Fujairah',
    operatingConditions:
      'Built for relentless abrasive gabbro rock impact, high-capacity stone crusher plants and direct conveyor rock-loading lines at Port of Fujairah.',
    hubs: ['Port of Fujairah Bulk Berths', 'Al Hayl Industrial Zone', 'Dibba Al-Fujairah Quarries', 'Siji & Masafi Crusher Belt', 'Qidfa & Mirbah', 'Fujairah Free Zone'],
    sectors: ['Gabbro & Basalt Stone Crushers', 'Cement & Clinker Plants', 'Port Rock-Loading Conveyors', 'Aggregate Export Terminals'],
    recommendedComponents: ['Impact Roller', 'Carrying Roller', 'Rubber Lagged Pulley', 'Wire Mesh', 'Springs'],
  },
];

// 14 First Commercial Priority African countries with exact user-specified sector focus
const AFRICA_PRIORITY_COUNTRIES: ExportMarketItem[] = [
  {
    slug: 'south-africa',
    name: 'South Africa',
    regionId: 'africa',
    regionLabel: 'Africa – First Commercial Priority',
    isPriority: true,
    priorityBadge: 'First Commercial Priority',
    headlineFocus: 'Mining, Coal, Iron Ore, Platinum & Cement Conveyor Systems',
    corridorTagline: 'Johannesburg/Gauteng, Mpumalanga Coal, Northern Cape Iron Ore, Rustenburg & Durban/Richards Bay',
    shippingGateway: 'Mundra / Nhava Sheva (India) to Durban, Richards Bay, Cape Town & Port Elizabeth',
    transitWindow: '16–22 Days Sea Freight to South African Ports',
    operatingConditions:
      'Heavy-wall steel shells, precision bearings and ceramic-lagged drive pulleys engineered for SABS/ISO-grade coal, platinum, iron ore and cement operations.',
    hubs: ['Johannesburg & Ekurhuleni', 'Mpumalanga Coal Belt', 'Richards Bay Coal Terminal', 'Rustenburg Platinum Belt', 'Northern Cape Iron Ore', 'Durban & Cape Town Ports'],
    sectors: ['Coal Mining & Power CHP', 'Iron Ore & Platinum Mining', 'Cement & Aggregate Quarries', 'Bulk Export Port Terminals'],
    recommendedComponents: ['Impact Roller', 'Steel Roller', 'Ceramic Coated Pulley', 'Self Aligning Carrying Idler', 'Carrying Frame'],
  },
  {
    slug: 'kenya',
    name: 'Kenya',
    regionId: 'africa',
    regionLabel: 'Africa – First Commercial Priority',
    isPriority: true,
    priorityBadge: 'First Commercial Priority',
    headlineFocus: 'Cement, Quarry, Mining & Mombasa Bulk Port Operations',
    corridorTagline: 'Mombasa Port, Athi River Cement Belt, Nairobi, Kisumu & Naivasha Industrial Corridors',
    shippingGateway: 'Mundra / Nhava Sheva (India) directly to Port of Mombasa',
    transitWindow: '10–14 Days Direct East Africa Sea Freight',
    operatingConditions:
      'Dust-sealed MS carrying rollers and heavy impact idlers built for Athi River/Mombasa cement plants, basalt quarries and Mombasa bulk cargo berths.',
    hubs: ['Port of Mombasa', 'Athi River Cement Corridor', 'Nairobi Industrial Area', 'Kilifi & Kwale Mining', 'Kisumu & Eldoret', 'Nakuru'],
    sectors: ['Integrated Cement Plants', 'Stone Quarries & Crushers', 'Mineral Sands & Soda Ash Mining', 'Mombasa Port Bulk Handling'],
    recommendedComponents: ['Carrying Roller', 'Impact Roller', 'Rubber Lagged Pulley', 'Carrying Frame', 'Wire Mesh'],
  },
  {
    slug: 'tanzania',
    name: 'Tanzania',
    regionId: 'africa',
    regionLabel: 'Africa – First Commercial Priority',
    isPriority: true,
    priorityBadge: 'First Commercial Priority',
    headlineFocus: 'Gold/Mining, Cement Plants, Stone Quarries & Dar es Salaam Port',
    corridorTagline: 'Dar es Salaam, Tanga Cement Corridor, Mwanza/Geita Gold Belt, Dodoma & Mtwara',
    shippingGateway: 'Mundra / Nhava Sheva (India) directly to Dar es Salaam & Tanga Ports',
    transitWindow: '11–16 Days Direct East Africa Sea Freight',
    operatingConditions:
      'Reinforced impact rollers, dustproof bearings and heavy pulleys built for gold ore crushing, coastal cement plants and infrastructure stone quarries.',
    hubs: ['Dar es Salaam Port & Industrial', 'Tanga Cement Corridor', 'Geita & Mwanza Gold Belt', 'Mtwara Cement Zone', 'Arusha & Dodoma', 'Shinyanga Mining'],
    sectors: ['Gold & Mineral Mining', 'Cement & Clinker Plants', 'Stone Quarries & Aggregate', 'Port Bulk Cargo Terminals'],
    recommendedComponents: ['Impact Roller', 'Carrying Roller', 'Ceramic Coated Pulley', 'Impact Frame', 'Jaws'],
  },
  {
    slug: 'zambia',
    name: 'Zambia',
    regionId: 'africa',
    regionLabel: 'Africa – First Commercial Priority',
    isPriority: true,
    priorityBadge: 'First Commercial Priority',
    headlineFocus: 'Copper Mining Belt, Mineral Concentrators & Cement Plants',
    corridorTagline: 'Kitwe, Ndola, Chingola, Solwezi (Copperbelt & North-Western) & Lusaka/Chilanga',
    shippingGateway: 'Mundra / Nhava Sheva via Dar es Salaam / Durban / Beira to Zambia Copperbelt',
    transitWindow: 'Export Sea + Inland Containerized Transit',
    operatingConditions:
      'Extra heavy-duty copper-ore impact rollers, steel carrying idlers and ceramic-lagged pulleys built for abrasive ore transfer and lime/cement plants.',
    hubs: ['Kitwe & Chingola Copperbelt', 'Ndola Cement & Industrial', 'Solwezi & Kalumbila Mines', 'Lusaka & Chilanga Cement', 'Mufulira & Luanshya', 'Choma Coal Belt'],
    sectors: ['Copper & Cobalt Mining', 'Ore Crushing & Concentrators', 'Integrated Cement & Lime Plants', 'Coal & Industrial Handling'],
    recommendedComponents: ['Impact Roller', 'Steel Roller', 'Ceramic Coated Pulley', 'Self Aligning Carrying Idler', 'Carrying Frame'],
  },
  {
    slug: 'zimbabwe',
    name: 'Zimbabwe',
    regionId: 'africa',
    regionLabel: 'Africa – First Commercial Priority',
    isPriority: true,
    priorityBadge: 'First Commercial Priority',
    headlineFocus: 'Platinum, Lithium, Gold & Coal Mining, Cement & Stone Quarries',
    corridorTagline: 'Harare, Bulawayo, Great Dyke Platinum/Chrome, Hwange Coal & Gweru',
    shippingGateway: 'Mundra / Nhava Sheva via Beira / Maputo / Durban to Harare & Bulawayo',
    transitWindow: 'Export Sea + Regional Corridor Packing',
    operatingConditions:
      'Rugged dust-sealed MS rollers, impact idlers and crusher spares engineered for lithium/gold/chrome mines, Hwange coal lines and cement factories.',
    hubs: ['Harare Industrial & Cement', 'Bulawayo & Colleen Bawn', 'Hwange Coal & Power Belt', 'Zvimba & Great Dyke Mines', 'Gweru & Kwekwe', 'Mutare'],
    sectors: ['Gold, Platinum, Lithium & Chrome Mining', 'Coal Handling & Power', 'Cement & Limestone Plants', 'Stone Quarries & Crushers'],
    recommendedComponents: ['Impact Roller', 'Carrying Roller', 'Head Pulley', 'Return Frame', 'Springs'],
  },
  {
    slug: 'ghana',
    name: 'Ghana',
    regionId: 'africa',
    regionLabel: 'Africa – First Commercial Priority',
    isPriority: true,
    priorityBadge: 'First Commercial Priority',
    headlineFocus: 'Gold Mining, Cement Grinding, Quarries & Tema/Takoradi Ports',
    corridorTagline: 'Tema Port, Accra, Takoradi, Tarkwa, Obuasi Gold Belt & Kumasi',
    shippingGateway: 'Mundra / Nhava Sheva (India) to Tema Port & Takoradi Port',
    transitWindow: '20–28 Days West Africa Sea Freight',
    operatingConditions:
      'Moisture- and dust-sealed carrying/impact rollers built for Tarkwa/Obuasi gold crushers, coastal clinker grinding plants and granite quarries.',
    hubs: ['Tema Port & Cement Zone', 'Takoradi Port & Bulk', 'Tarkwa & Obuasi Gold Belt', 'Accra Industrial Area', 'Kumasi Quarries', 'Bauxite & Manganese Belt'],
    sectors: ['Gold, Bauxite & Manganese Mining', 'Cement & Clinker Grinding', 'Granite & Aggregate Quarries', 'Coastal Bulk Ports'],
    recommendedComponents: ['Impact Roller', 'HDPE Roller', 'Rubber Lagged Pulley', 'Carrying Frame', 'Wire Mesh'],
  },
  {
    slug: 'nigeria',
    name: 'Nigeria',
    regionId: 'africa',
    regionLabel: 'Africa – First Commercial Priority',
    isPriority: true,
    priorityBadge: 'First Commercial Priority',
    headlineFocus: 'Cement Megaplants, Granite Quarries, Solid Minerals & Aggregate Plants',
    corridorTagline: 'Lagos/Apapa, Ogun State Cement Belt, Obajana/Kogi, Abuja, Kano & Port Harcourt',
    shippingGateway: 'Mundra / Nhava Sheva (India) to Apapa/Tin Can (Lagos), Lekki & Onne Ports',
    transitWindow: '22–30 Days Sea Freight to Nigerian Ports',
    operatingConditions:
      'Heavy-duty MS rollers, impact idlers and rubber-lagged pulleys engineered for Africa’s largest cement corridors and high-output granite quarries.',
    hubs: ['Lagos & Lekki Deep Sea Port', 'Ogun State Cement Corridor', 'Obajana & Kogi Limestone', 'Abuja Quarry Belt', 'Port Harcourt & Onne', 'Kano & Sokoto Cement'],
    sectors: ['Integrated Cement Megaplants', 'Granite & Basalt Quarries', 'Solid Minerals & Limestone Mining', 'Aggregate & Infrastructure Crushers'],
    recommendedComponents: ['Carrying Roller', 'Impact Roller', 'Rubber Lagged Pulley', 'Self Aligning Return Idler', 'Jaws'],
  },
  {
    slug: 'democratic-republic-of-the-congo',
    name: 'Democratic Republic of the Congo',
    regionId: 'africa',
    regionLabel: 'Africa – First Commercial Priority',
    isPriority: true,
    priorityBadge: 'First Commercial Priority',
    headlineFocus: 'Copper, Cobalt & Mineral Processing Plants (Katanga Belt)',
    corridorTagline: 'Lubumbashi, Kolwezi, Likasi (Katanga Copperbelt), Kinshasa & Matadi Port',
    shippingGateway: 'Mundra / Nhava Sheva via Dar es Salaam / Durban / Walvis Bay / Matadi',
    transitWindow: 'Containerized Heavy Mining Export Freight',
    operatingConditions:
      'Extra heavy-duty abrasive-resistant impact rollers, reinforced steel idlers and ceramic-lagged drive pulleys built for continuous copper/cobalt ore belts.',
    hubs: ['Kolwezi Copper-Cobalt Hub', 'Lubumbashi Mining Corridor', 'Likasi & Fungurume', 'Kinshasa & Kongo Central', 'Matadi Port', 'Kivu & Ituri Mining'],
    sectors: ['Copper & Cobalt Mining', 'Hydrometallurgy & Ore Crushing', 'Cement & Limestone Works', 'Heavy Overland Belt Systems'],
    recommendedComponents: ['Impact Roller', 'Steel Roller', 'Ceramic Coated Pulley', 'Impact Frame', 'Gears'],
  },
  {
    slug: 'morocco',
    name: 'Morocco',
    regionId: 'africa',
    regionLabel: 'Africa – First Commercial Priority',
    isPriority: true,
    priorityBadge: 'First Commercial Priority',
    headlineFocus: 'Phosphate Mining & Terminals, Cement Plants & Industrial Mining',
    corridorTagline: 'Casablanca, Jorf Lasfar, Khouribga, Benguerir, Safi & Tanger Med',
    shippingGateway: 'Mundra / Nhava Sheva (India) to Casablanca, Tanger Med & Jorf Lasfar Ports',
    transitWindow: '18–25 Days Sea Freight to Moroccan Ports',
    operatingConditions:
      'Corrosion-resistant HDPE/MS rollers and high-efficiency dustproof idlers built for massive phosphate overland belts, fertilizer complexes and cement kilns.',
    hubs: ['Jorf Lasfar Phosphate & Port', 'Khouribga & Benguerir Mines', 'Casablanca Industrial Hub', 'Tanger Med & Northern Cement', 'Safi & Agadir', 'Marrakech & Meknes'],
    sectors: ['Phosphate Mining & Fertilizer', 'Cement & Clinker Plants', 'Metallic & Barite Mining', 'Atlantic & Mediterranean Bulk Ports'],
    recommendedComponents: ['HDPE Roller', 'Carrying Roller', 'Ceramic Coated Pulley', 'Self Aligning Carrying Idler', 'Carrying Frame'],
  },
  {
    slug: 'egypt',
    name: 'Egypt',
    regionId: 'africa',
    regionLabel: 'Africa – First Commercial Priority',
    isPriority: true,
    priorityBadge: 'First Commercial Priority',
    headlineFocus: 'Cement Megaplants, Limestone Quarries, Phosphate/Gold Mining & Ports',
    corridorTagline: 'Cairo/Helwan, Ain Sokhna, Beni Suef Cement Belt, Alexandria, Suez & Red Sea Mines',
    shippingGateway: 'Mundra / Nhava Sheva (India) directly to Ain Sokhna, Alexandria & Damietta Ports',
    transitWindow: '11–16 Days Direct Red Sea / Suez Freight',
    operatingConditions:
      'High-heat desert labyrinth seals and heavy steel shells engineered for Egypt’s massive cement production lines, limestone quarries and Red Sea phosphate mines.',
    hubs: ['Ain Sokhna & Suez SCZONE', 'Beni Suef & Minya Cement Belt', 'Cairo & 10th of Ramadan', 'Alexandria & El Dekheila Port', 'Red Sea Phosphate & Gold', 'Aswan & Qena'],
    sectors: ['Integrated Cement Megaplants', 'Limestone & Marble Quarries', 'Phosphate & Gold Mining', 'Suez & Mediterranean Bulk Ports'],
    recommendedComponents: ['Carrying Roller', 'Impact Roller', 'Rubber Lagged Pulley', 'Return Frame', 'Head Pulley'],
  },
  {
    slug: 'mozambique',
    name: 'Mozambique',
    regionId: 'africa',
    regionLabel: 'Africa – First Commercial Priority',
    isPriority: true,
    priorityBadge: 'First Commercial Priority',
    headlineFocus: 'Tete Coal Mining, Heavy Mineral Sands, Cement & Maputo/Beira/Nacala Ports',
    corridorTagline: 'Maputo Port, Beira, Nacala Corridor, Tete/Moatize Coal & Moma Mineral Sands',
    shippingGateway: 'Mundra / Nhava Sheva (India) directly to Maputo, Beira & Nacala Ports',
    transitWindow: '12–18 Days Direct Indian Ocean Sea Freight',
    operatingConditions:
      'Corrosion-protected rollers and heavy coal-handling idlers engineered for Moatize coal belts, coastal mineral sands and major Southern African export ports.',
    hubs: ['Port of Maputo & Matola', 'Beira Port & Corridor', 'Nacala Deep-Water Port', 'Tete & Moatize Coalfields', 'Nampula Mineral Sands', 'Sofala Cement Belt'],
    sectors: ['Coal Mining & Washeries', 'Heavy Mineral Sands & Graphite', 'Maputo, Beira & Nacala Bulk Ports', 'Cement & Quarry Plants'],
    recommendedComponents: ['Impact Roller', 'HDPE Roller', 'Ceramic Coated Pulley', 'Carrying Frame', 'Tail Pulley'],
  },
  {
    slug: 'namibia',
    name: 'Namibia',
    regionId: 'africa',
    regionLabel: 'Africa – First Commercial Priority',
    isPriority: true,
    priorityBadge: 'First Commercial Priority',
    headlineFocus: 'Uranium, Diamond, Lithium & Copper Mining, Walvis Bay Port & Bulk Handling',
    corridorTagline: 'Walvis Bay Port, Swakopmund/Erongo Mining Belt, Windhoek, Otjiwarongo & Lüderitz',
    shippingGateway: 'Mundra / Nhava Sheva (India) to Port of Walvis Bay',
    transitWindow: '20–26 Days Sea Freight to Walvis Bay',
    operatingConditions:
      'Desert sand-sealed and coastal salt-air resistant rollers built for Erongo open-pit mines, Otjiwarongo cement works and Walvis Bay bulk mineral terminals.',
    hubs: ['Port of Walvis Bay', 'Erongo & Swakopmund Mines', 'Windhoek Industrial', 'Otjiwarongo Cement Belt', 'Tsumeb & Kombat Mining', 'Lüderitz Port'],
    sectors: ['Uranium, Copper & Lithium Mining', 'Walvis Bay Bulk Export Port', 'Salt, Cement & Bulk Handling', 'Desert Quarry & Crusher Plants'],
    recommendedComponents: ['HDPE Roller', 'Impact Roller', 'Carrying Roller', 'Rubber Lagged Pulley', 'Self Aligning Return Idler'],
  },
  {
    slug: 'botswana',
    name: 'Botswana',
    regionId: 'africa',
    regionLabel: 'Africa – First Commercial Priority',
    isPriority: true,
    priorityBadge: 'First Commercial Priority',
    headlineFocus: 'Diamond, Coal, Copper-Nickel & Soda Ash Mining Conveyors',
    corridorTagline: 'Gaborone, Palapye/Morupule Coal, Jwaneng, Orapa, Francistown & Sua Pan',
    shippingGateway: 'Mundra / Nhava Sheva via Durban / Walvis Bay to Gaborone & Francistown',
    transitWindow: 'Export Sea + Cross-Border Containerized Delivery',
    operatingConditions:
      'Desert dustproof labyrinth seals and corrosion-resistant HDPE/MS rollers built for Morupule coal, diamond kimberlite crushing and Sua Pan soda ash plants.',
    hubs: ['Palapye & Morupule Coal Belt', 'Gaborone Industrial', 'Orapa & Letlhakane Mines', 'Jwaneng Mining Zone', 'Francistown & Selebi-Phikwe', 'Sua Pan Soda Ash'],
    sectors: ['Coal Mining & Thermal Power', 'Diamond & Copper-Nickel Mining', 'Soda Ash & Mineral Processing', 'Quarry & Aggregate Crushers'],
    recommendedComponents: ['Impact Roller', 'HDPE Roller', 'Steel Roller', 'Head Pulley', 'Carrying Frame'],
  },
  {
    slug: 'ethiopia',
    name: 'Ethiopia',
    regionId: 'africa',
    regionLabel: 'Africa – First Commercial Priority',
    isPriority: true,
    priorityBadge: 'First Commercial Priority',
    headlineFocus: 'Cement Plants, Stone Quarries, Aggregate Crushers & Potash/Minerals',
    corridorTagline: 'Addis Ababa, Mugher/Derba Cement Corridor, Dire Dawa, Mekelle, Hawassa & Modjo Dry Port',
    shippingGateway: 'Mundra / Nhava Sheva (India) via Port of Djibouti to Modjo Dry Port & Addis Ababa',
    transitWindow: '10–15 Days Sea Freight to Djibouti + Dry Port Transit',
    operatingConditions:
      'Heavy-duty carrying idlers, impact rollers, crusher jaws and wire mesh engineered for Ethiopia’s rapidly expanding cement plants and highland basalt quarries.',
    hubs: ['Addis Ababa & Dukem Industrial', 'Mugher & Derba Cement Belt', 'Dire Dawa Industrial & Cement', 'Modjo Dry Port Corridor', 'Hawassa & Adama', 'Mekelle & Bahir Dar'],
    sectors: ['Integrated Cement Factories', 'Basalt & Limestone Quarries', 'Aggregate & Road Crushers', 'Mining & Industrial Parks'],
    recommendedComponents: ['Carrying Roller', 'Impact Roller', 'Carrying Frame', 'Rubber Lagged Pulley', 'Jaws'],
  },
];

// Remaining 40 African countries (making exact 54 African countries total!)
interface CompactAfricaSeed {
  slug: string;
  name: string;
  subRegion: 'North Africa' | 'West Africa' | 'Central Africa' | 'East Africa' | 'Southern Africa';
  focus: string;
  gateway: string;
  hubs: string[];
  sectors: string[];
}

const AFRICA_OTHER_40_SEEDS: CompactAfricaSeed[] = [
  {
    slug: 'algeria',
    name: 'Algeria',
    subRegion: 'North Africa',
    focus: 'Cement Plants, Phosphate & Iron Ore Mining, Stone Quarries & Ports',
    gateway: 'Algiers, Oran, Skikda & Annaba Ports',
    hubs: ['Algiers Industrial', 'Oran & Arzew', 'Annaba Steel & Port', 'Tébessa Phosphate Belt', 'Constantine & Sétif'],
    sectors: ['Cement & Clinker Plants', 'Phosphate & Iron Ore Mining', 'Aggregate & Stone Quarries', 'Mediterranean Bulk Ports'],
  },
  {
    slug: 'angola',
    name: 'Angola',
    subRegion: 'Southern Africa',
    focus: 'Cement, Quarries, Diamond/Iron Mining & Luanda/Lobito Bulk Ports',
    gateway: 'Port of Luanda & Port of Lobito',
    hubs: ['Luanda Industrial & Port', 'Lobito & Benguela Corridor', 'Huambo', 'Lubango Quarries', 'Lunda Mining Region'],
    sectors: ['Cement & Building Materials', 'Granite & Limestone Quarries', 'Diamond & Iron Ore Mining', 'Port Bulk Cargo Terminals'],
  },
  {
    slug: 'benin',
    name: 'Benin',
    subRegion: 'West Africa',
    focus: 'Cement Plants, Limestone Quarries & Port of Cotonou Bulk Handling',
    gateway: 'Port of Cotonou (Benin)',
    hubs: ['Cotonou Port & Industrial', 'Onigbolo Cement Belt', 'Porto-Novo', 'Sèmè-Kpodji', 'Parakou'],
    sectors: ['Cement & Clinker Grinding', 'Limestone & Aggregate Quarries', 'Port Bulk Handling', 'Agro-Bulk & Grain Conveyors'],
  },
  {
    slug: 'burkina-faso',
    name: 'Burkina Faso',
    subRegion: 'West Africa',
    focus: 'Gold Mining, Zinc/Manganese Extraction, Cement & Stone Quarries',
    gateway: 'Tema (Ghana) / Abidjan (Côte d’Ivoire) / Lomé (Togo) Transit Corridors',
    hubs: ['Ouagadougou Industrial', 'Bobo-Dioulasso', 'Houndé & Essakane Gold Belts', 'Koudougou', 'Kaya Mining Zone'],
    sectors: ['Gold & Mineral Mining', 'Ore Crushing & Screening', 'Cement Grinding Plants', 'Stone & Aggregate Quarries'],
  },
  {
    slug: 'burundi',
    name: 'Burundi',
    subRegion: 'East Africa',
    focus: 'Mining (Nickel, Gold, Rare Earths), Cement & Construction Quarries',
    gateway: 'Dar es Salaam (Tanzania) / Mombasa (Kenya) Transit to Bujumbura',
    hubs: ['Bujumbura Industrial & Port', 'Gitega', 'Musongati Mineral Belt', 'Ngozi', 'Rumonge'],
    sectors: ['Nickel & Mineral Mining', 'Stone Quarries & Crushers', 'Cement & Construction Materials', 'Lake Tanganyika Bulk Logistics'],
  },
  {
    slug: 'cabo-verde',
    name: 'Cabo Verde',
    subRegion: 'West Africa',
    focus: 'Island Ports, Pozzolana/Aggregate Quarries & Concrete Batching Plants',
    gateway: 'Porto Grande (Mindelo) & Port of Praia',
    hubs: ['Praia Industrial & Port', 'Mindelo (São Vicente)', 'Sal Island Infrastructure', 'Boa Vista', 'Santo Antão Quarries'],
    sectors: ['Island Bulk Port Handling', 'Basalt & Aggregate Quarries', 'Concrete & Construction Plants', 'Marine-Grade Coastal Conveyors'],
  },
  {
    slug: 'cameroon',
    name: 'Cameroon',
    subRegion: 'Central Africa',
    focus: 'Cement Plants, Bauxite/Iron Ore, Stone Quarries & Douala/Kribi Ports',
    gateway: 'Port of Douala & Kribi Deep Sea Port',
    hubs: ['Douala Industrial & Port', 'Kribi Deep Sea Port', 'Yaoundé Quarries', 'Figuil Cement Zone', 'Limbe & Edéa'],
    sectors: ['Cement & Clinker Grinding', 'Stone Quarries & Infrastructure', 'Bauxite & Iron Ore Projects', 'Coastal Port Bulk Terminals'],
  },
  {
    slug: 'central-african-republic',
    name: 'Central African Republic',
    subRegion: 'Central Africa',
    focus: 'Gold & Mineral Mining, Aggregate Quarries & Regional Construction',
    gateway: 'Port of Douala / Kribi (Cameroon) Inland Transit to Bangui',
    hubs: ['Bangui Industrial Zone', 'Berbérati Mining Belt', 'Bambari', 'Bouar', 'Nola'],
    sectors: ['Gold & Mineral Extraction', 'Stone Crushers & Quarries', 'Construction Aggregate Plants', 'Timber & Bulk Material Handling'],
  },
  {
    slug: 'chad',
    name: 'Chad',
    subRegion: 'Central Africa',
    focus: 'Cement Plants, Stone Quarries, Natron/Minerals & Infrastructure',
    gateway: 'Port of Douala / Kribi (Cameroon) Corridor to N’Djamena',
    hubs: ['N’Djamena Industrial', 'Baoré Cement Corridor', 'Moundou', 'Abéché', 'Pala Mining Belt'],
    sectors: ['Cement Manufacturing', 'Limestone & Aggregate Quarries', 'Gold & Mineral Processing', 'Desert-Duty Bulk Conveyors'],
  },
  {
    slug: 'comoros',
    name: 'Comoros',
    subRegion: 'East Africa',
    focus: 'Port Bulk Unloading, Aggregate Crushers & Island Construction Materials',
    gateway: 'Port of Moroni & Port of Mutsamudu (Anjouan)',
    hubs: ['Moroni Port (Grande Comore)', 'Mutsamudu Port (Anjouan)', 'Fomboni (Mohéli)', 'Mitsamiouli'],
    sectors: ['Island Port Bulk Handling', 'Volcanic Rock & Aggregate Crushers', 'Cement Bagging & Storage', 'Marine Corrosion-Resistant Belts'],
  },
  {
    slug: 'republic-of-the-congo',
    name: 'Republic of the Congo',
    subRegion: 'Central Africa',
    focus: 'Potash & Iron Ore Mining, Cement Plants & Pointe-Noire Deep-Water Port',
    gateway: 'Autonomous Port of Pointe-Noire',
    hubs: ['Pointe-Noire Port & Industrial', 'Brazzaville', 'Dolisie & Loutété Cement Belt', 'Kouilou Potash Zone', 'Oyo'],
    sectors: ['Potash & Iron Ore Mining', 'Integrated Cement Plants', 'Pointe-Noire Bulk Port', 'Stone Quarries & Timber Lines'],
  },
  {
    slug: 'cote-divoire',
    name: 'Côte d’Ivoire',
    subRegion: 'West Africa',
    focus: 'Gold & Manganese Mining, Cement Grinding, Quarries & Abidjan/San-Pédro Ports',
    gateway: 'Port of Abidjan & Port of San-Pédro',
    hubs: ['Abidjan Port & Yopougon', 'San-Pédro Mineral Port', 'Yamoussoukro', 'Bouaké & Korhogo Gold Belt', 'Man & Western Iron Belt'],
    sectors: ['Gold, Manganese & Nickel Mining', 'Cement & Clinker Plants', 'Abidjan & San-Pédro Bulk Ports', 'Agro-Bulk & Quarry Crushers'],
  },
  {
    slug: 'djibouti',
    name: 'Djibouti',
    subRegion: 'East Africa',
    focus: 'Horn of Africa Bulk Port Terminals, Salt/Gypsum & Regional Transit Hub',
    gateway: 'Port of Djibouti, Doraleh Multipurpose Port & Tadjourah Potash Port',
    hubs: ['Doraleh Bulk Terminal', 'Djibouti Free Zone', 'Tadjourah Mineral Port', 'Lake Assal Salt Corridor', 'Ali Sabieh Cement'],
    sectors: ['Bulk Grain, Fertilizer & Clinker Ports', 'Salt & Gypsum Handling', 'Cement & Quarry Operations', 'Regional Horn of Africa Logistics'],
  },
  {
    slug: 'equatorial-guinea',
    name: 'Equatorial Guinea',
    subRegion: 'Central Africa',
    focus: 'Port Bulk Logistics, Aggregate Quarries & Construction Material Plants',
    gateway: 'Port of Malabo & Port of Bata',
    hubs: ['Malabo Port & Industrial', 'Bata Port & Mainland', 'Luba Freeport', 'Oyala / Ciudad de la Paz', 'Ebebiyin'],
    sectors: ['Port Bulk Cargo Handling', 'Stone Quarries & Aggregate', 'Concrete & Cement Terminals', 'Industrial Oilfield Logistics'],
  },
  {
    slug: 'eritrea',
    name: 'Eritrea',
    subRegion: 'East Africa',
    focus: 'Copper, Zinc, Gold & Potash Mining, Cement & Massawa Red Sea Port',
    gateway: 'Port of Massawa & Port of Assab',
    hubs: ['Massawa Port & Cement Belt', 'Asmara Industrial', 'Bisha & Zara Mining Belts', 'Colluli Potash Corridor', 'Keren'],
    sectors: ['Copper, Zinc & Gold Mining', 'Potash & Salt Extraction', 'Cement & Limestone Plants', 'Red Sea Bulk Port Terminals'],
  },
  {
    slug: 'eswatini',
    name: 'Eswatini',
    subRegion: 'Southern Africa',
    focus: 'Coal & Iron Ore Mining, Sugar Mill Bagasse Conveyors & Stone Quarries',
    gateway: 'Maputo (Mozambique) / Durban & Richards Bay (South Africa) Corridors',
    hubs: ['Matsapha Industrial Estate', 'Mbabane & Manzini', 'Maloma Anthracite Coal Belt', 'Simunye & Big Bend Sugar Belt', 'Ngwenya'],
    sectors: ['Anthracite Coal & Mineral Mining', 'Sugar Mill Cane & Bagasse Belts', 'Stone Quarries & Aggregate', 'Timber & Woodchip Handling'],
  },
  {
    slug: 'gabon',
    name: 'Gabon',
    subRegion: 'Central Africa',
    focus: 'Manganese Mining (Moanda), Iron Ore, Cement & Owendo Mineral Port',
    gateway: 'Port of Owendo (Libreville) & Port-Gentil',
    hubs: ['Libreville & Owendo Mineral Port', 'Moanda & Franceville Manganese', 'Nkok SEZ Industrial', 'Port-Gentil', 'Belinga Iron Corridor'],
    sectors: ['Manganese & Iron Ore Mining', 'Owendo Bulk Export Port', 'Cement & Limestone Quarries', 'Wood Processing & Industrial SEZ'],
  },
  {
    slug: 'gambia',
    name: 'Gambia',
    subRegion: 'West Africa',
    focus: 'Port of Banjul Bulk Terminals, Mineral Sands & Construction Aggregates',
    gateway: 'Port of Banjul',
    hubs: ['Banjul Port & Industrial', 'Kanifing & Serekunda', 'Brikama', 'Sanyang Mineral Corridor'],
    sectors: ['Port Bulk Cargo & Cement', 'Heavy Mineral Sands Handling', 'Aggregate & Concrete Batching', 'Agro-Bulk & Groundnut Conveyors'],
  },
  {
    slug: 'guinea',
    name: 'Guinea',
    subRegion: 'West Africa',
    focus: 'World-Scale Bauxite, Iron Ore & Gold Mining plus Coastal Export Ports',
    gateway: 'Port of Conakry, Port Kamsar & Dapilon Bauxite Terminals',
    hubs: ['Boké & Kamsar Bauxite Belt', 'Conakry Port & Industrial', 'Simandou Iron Ore Corridor', 'Siguiri Gold Belt', 'Kindia & Fria'],
    sectors: ['Bauxite & Alumina Mining', 'Iron Ore & Gold Extraction', 'High-Tonnage Port Export Belts', 'Cement & Quarry Plants'],
  },
  {
    slug: 'guinea-bissau',
    name: 'Guinea-Bissau',
    subRegion: 'West Africa',
    focus: 'Port of Bissau Bulk Handling, Phosphate/Bauxite & Aggregate Projects',
    gateway: 'Port of Bissau',
    hubs: ['Bissau Port & Industrial', 'Farim Phosphate Corridor', 'Bafatá', 'Boé Mineral Zone'],
    sectors: ['Bulk Port Handling', 'Phosphate & Mineral Projects', 'Stone Quarries & Construction', 'Agro-Bulk Processing'],
  },
  {
    slug: 'lesotho',
    name: 'Lesotho',
    subRegion: 'Southern Africa',
    focus: 'Diamond Mining (Letšeng), Highland Water Infrastructure & Stone Quarries',
    gateway: 'Port of Durban (South Africa) Inland Freight Corridor to Maseru',
    hubs: ['Maseru Industrial Area', 'Mokhotlong & Letšeng Mines', 'Botha-Bothe Quarries', 'Maputsoe', 'Mafeteng'],
    sectors: ['Diamond Ore Crushing & Screening', 'Basalt Stone Quarries', 'Highland Dam & Infra Aggregate', 'Industrial Material Handling'],
  },
  {
    slug: 'liberia',
    name: 'Liberia',
    subRegion: 'West Africa',
    focus: 'Iron Ore Mining (Nimba/Bong), Gold Mining & Buchanan/Monrovia Bulk Ports',
    gateway: 'Freeport of Monrovia & Port of Buchanan',
    hubs: ['Monrovia Freeport & Industrial', 'Port of Buchanan Iron Terminal', 'Nimba & Yekepa Iron Ore', 'Bong Range Mining', 'Grand Cape Mount Gold'],
    sectors: ['Iron Ore Mining & Export Ports', 'Gold Ore Crushing Lines', 'Cement Grinding & Quarries', 'Bulk Cargo Port Terminals'],
  },
  {
    slug: 'libya',
    name: 'Libya',
    subRegion: 'North Africa',
    focus: 'Integrated Cement Plants, Steelworks (Misrata), Quarries & Mediterranean Ports',
    gateway: 'Misrata, Tripoli, Benghazi & Khoms Ports',
    hubs: ['Misrata Steel & Port Zone', 'Tripoli & Khoms Cement Belt', 'Benghazi & Zliten', 'Tobruk', 'Sabha Quarry Corridor'],
    sectors: ['Cement & Limestone Factories', 'Direct-Reduction Steelworks', 'Desert Stone & Aggregate Quarries', 'Mediterranean Bulk Ports'],
  },
  {
    slug: 'madagascar',
    name: 'Madagascar',
    subRegion: 'East Africa',
    focus: 'Nickel-Cobalt (Ambatovy), Ilmenite Mineral Sands, Graphite & Toamasina Port',
    gateway: 'Port of Toamasina, Port d’Ehoala & Mahajanga',
    hubs: ['Toamasina Port & Refinery', 'Moramanga / Ambatovy Belt', 'Antananarivo Industrial', 'Fort Dauphin (Ehoala Port)', 'Mahajanga Cement Belt'],
    sectors: ['Nickel, Cobalt & Graphite Mining', 'Ilmenite Mineral Sands', 'Cement & Stone Quarries', 'Indian Ocean Bulk Ports'],
  },
  {
    slug: 'malawi',
    name: 'Malawi',
    subRegion: 'Southern Africa',
    focus: 'Cement Plants, Coal & Mineral Sands Mining, Quarries & Agro-Processing',
    gateway: 'Nacala & Beira (Mozambique) Corridors to Blantyre & Lilongwe',
    hubs: ['Blantyre Industrial & Cement', 'Lilongwe', 'Mzuzu & Karonga Coal Belt', 'Mangochi & Zomba Quarries', 'Salima'],
    sectors: ['Cement & Limestone Plants', 'Coal & Rare Earth Mining', 'Granite Quarries & Crushers', 'Sugar & Grain Bulk Conveyors'],
  },
  {
    slug: 'mali',
    name: 'Mali',
    subRegion: 'West Africa',
    focus: 'Gold & Lithium Mining, Cement Plants & Stone Crushing Operations',
    gateway: 'Dakar (Senegal) & Abidjan (Côte d’Ivoire) Freight Corridors to Bamako',
    hubs: ['Bamako Industrial Zone', 'Kayes & Sadiola Gold Belt', 'Sikasso & Goulamina Lithium', 'Koulikoro', 'Kéniéba Mining Corridor'],
    sectors: ['Gold & Lithium Ore Mining', 'Cement & Limestone Plants', 'Stone Crushers & Aggregate', 'Desert-Duty Overland Conveyors'],
  },
  {
    slug: 'mauritania',
    name: 'Mauritania',
    subRegion: 'West Africa',
    focus: 'Iron Ore Mining (Zouérat), Gold/Copper & Nouadhibou/Nouakchott Ports',
    gateway: 'Port of Nouadhibou & Port of Nouakchott',
    hubs: ['Nouadhibou Iron Ore Terminal', 'Zouérat Mining Corridor', 'Nouakchott Port & Cement', 'Tasiast & Akjoujt Mines'],
    sectors: ['Iron Ore Mining & Ship-Loading', 'Gold & Copper Crushing', 'Cement & Gypsum Plants', 'Saharan Desert-Sealed Belts'],
  },
  {
    slug: 'mauritius',
    name: 'Mauritius',
    subRegion: 'East Africa',
    focus: 'Port Louis Bulk Terminals, Stone Crushers, Sugar/Biomass Power & Cement',
    gateway: 'Port Louis (Mauritius)',
    hubs: ['Port Louis Bulk Terminal', 'Plaine Lauzun & Riche Terre', 'Beau Vallon & Central Quarries', 'Flacq & Savanne'],
    sectors: ['Port Bulk Coal, Grain & Cement', 'Basalt Stone Crushers', 'Bagasse & Biomass Power Plants', 'Coastal Corrosion-Resistant Belts'],
  },
  {
    slug: 'niger',
    name: 'Niger',
    subRegion: 'West Africa',
    focus: 'Uranium, Coal & Gold Mining, Cement Manufacturing & Quarries',
    gateway: 'Port of Cotonou (Benin) & Lomé (Togo) Corridors to Niamey',
    hubs: ['Niamey Industrial', 'Arlit & Agadez Mining Belt', 'Malbaza Cement Zone', 'Dosso & Tahoua', 'Zinder'],
    sectors: ['Uranium, Coal & Gold Mining', 'Cement & Limestone Plants', 'Quarry & Aggregate Crushers', 'Desert Dustproof Conveyors'],
  },
  {
    slug: 'rwanda',
    name: 'Rwanda',
    subRegion: 'East Africa',
    focus: 'Cement Plants (CIMERWA), Tin/Tantalum/Tungsten Mining & Stone Quarries',
    gateway: 'Dar es Salaam (Tanzania) / Mombasa (Kenya) Corridors to Kigali',
    hubs: ['Kigali Special Economic Zone', 'Rusizi / Bugarama Cement Belt', 'Muhanga & Huye Mining', 'Rubavu & Musanze Quarries'],
    sectors: ['Cement & Limestone Manufacturing', '3T Mineral & Gold Mining', 'Stone Crushers & Road Aggregate', 'Industrial Park Material Handling'],
  },
  {
    slug: 'sao-tome-and-principe',
    name: 'São Tomé and Príncipe',
    subRegion: 'Central Africa',
    focus: 'Island Port Bulk Cargo, Stone Aggregate Crushers & Construction Materials',
    gateway: 'Port of Ana Chaves (São Tomé)',
    hubs: ['São Tomé Port & Industrial', 'Neves', 'Santo António (Príncipe)', 'Trindade'],
    sectors: ['Port Bulk Cargo Handling', 'Aggregate & Stone Crushers', 'Concrete & Building Materials', 'Marine-Grade Coastal Rollers'],
  },
  {
    slug: 'senegal',
    name: 'Senegal',
    subRegion: 'West Africa',
    focus: 'Cement Megaplants, Phosphate & Zircon Mining, Gold & Port of Dakar',
    gateway: 'Port of Dakar & Bargny-Sendou Bulk Mineral Port',
    hubs: ['Dakar Port & Diamniadio', 'Rufisque & Bargny Cement Belt', 'Thiès & Taïba Phosphate', 'Kédougou Gold Belt', 'Diogo Zircon Corridor'],
    sectors: ['Integrated Cement & Clinker', 'Phosphate, Zircon & Gold Mining', 'Dakar & Bargny Bulk Ports', 'Stone Quarries & Infrastructure'],
  },
  {
    slug: 'seychelles',
    name: 'Seychelles',
    subRegion: 'East Africa',
    focus: 'Port Victoria Bulk Handling, Granite Quarries & Marine Infrastructure',
    gateway: 'Port Victoria (Mahé, Seychelles)',
    hubs: ['Port Victoria & Providence Industrial', 'Mahé Granite Quarries', 'Praslin', 'Ile Perseverance'],
    sectors: ['Granite Crushing & Aggregate', 'Port Bulk Cargo & Cement', 'Marine Corrosion-Resistant HDPE Belts', 'Construction & Recycling'],
  },
  {
    slug: 'sierra-leone',
    name: 'Sierra Leone',
    subRegion: 'West Africa',
    focus: 'Iron Ore (Tonkolili/Marampa), Rutile, Bauxite & Pepel/Freetown Ports',
    gateway: 'Port of Freetown & Pepel Bulk Mineral Port',
    hubs: ['Freetown Port & Industrial', 'Pepel Iron Ore Port', 'Tonkolili & Lunsar Mines', 'Moyamba Rutile & Bauxite', 'Bo & Kenema'],
    sectors: ['Iron Ore Mining & Beneficiation', 'Rutile, Bauxite & Diamond Mining', 'Mineral Export Port Conveyors', 'Cement Grinding & Quarries'],
  },
  {
    slug: 'somalia',
    name: 'Somalia',
    subRegion: 'East Africa',
    focus: 'Mogadishu, Berbera & Bosaso Bulk Ports, Quarries & Construction Plants',
    gateway: 'Port of Berbera, Port of Mogadishu & Port of Bosaso',
    hubs: ['Berbera Port & Cement Belt', 'Mogadishu Port & Industrial', 'Bosaso Port', 'Hargeisa Quarries', 'Kismayo'],
    sectors: ['Bulk Port Cargo & Grain', 'Limestone & Gypsum Quarries', 'Cement & Concrete Plants', 'Infrastructure Aggregate Crushers'],
  },
  {
    slug: 'south-sudan',
    name: 'South Sudan',
    subRegion: 'East Africa',
    focus: 'Aggregate Quarries, Cement Projects, Gold Mining & Infrastructure',
    gateway: 'Port of Mombasa (Kenya) / Djibouti Inland Corridors to Juba',
    hubs: ['Juba Industrial & Quarries', 'Kapoeta Mineral Zone', 'Wau', 'Malakal', 'Nimule Corridor'],
    sectors: ['Stone Quarries & Road Crushers', 'Cement & Concrete Batching', 'Gold & Mineral Exploration', 'Heavy Bulk Construction'],
  },
  {
    slug: 'sudan',
    name: 'Sudan',
    subRegion: 'North Africa',
    focus: 'Cement Plants, Gold & Chromite Mining, Sugar Mills & Port Sudan Bulk Hub',
    gateway: 'Port Sudan (Red Sea)',
    hubs: ['Port Sudan Bulk Terminal', 'Atbara Cement Corridor', 'Khartoum & Omdurman', 'Red Sea Gold Mining Belt', 'Kenana & White Nile'],
    sectors: ['Cement & Limestone Factories', 'Gold & Chromite Mining', 'Port Sudan Bulk Grain & Cargo', 'Sugar Mill & Agro Conveyors'],
  },
  {
    slug: 'togo',
    name: 'Togo',
    subRegion: 'West Africa',
    focus: 'Phosphate Mining & Export, Clinker/Cement Plants & Deep-Water Port of Lomé',
    gateway: 'Autonomous Port of Lomé & Kpémé Phosphate Terminal',
    hubs: ['Port of Lomé & Free Zone', 'Kpémé Phosphate Wharf', 'Tabligbo Cement & Clinker Belt', 'Hahotoé Mines', 'Kara'],
    sectors: ['Phosphate Mining & Terminals', 'Integrated Cement & Clinker', 'Port of Lomé Bulk Logistics', 'Stone Quarries & Crushers'],
  },
  {
    slug: 'tunisia',
    name: 'Tunisia',
    subRegion: 'North Africa',
    focus: 'Gafsa Phosphate Mining, Cement Plants, Chemical/Fertilizer & Bulk Ports',
    gateway: 'Port of Radès, Sfax, Gabès & Bizerte Ports',
    hubs: ['Gafsa Phosphate Basin', 'Gabès Chemical & Port', 'Sfax & Bizerte Cement', 'Tunis & Radès Port', 'Enfidha & Kairouan'],
    sectors: ['Phosphate & Fertilizer Handling', 'Cement & Limestone Plants', 'Salt, Gypsum & Quarries', 'Mediterranean Bulk Ports'],
  },
  {
    slug: 'uganda',
    name: 'Uganda',
    subRegion: 'East Africa',
    focus: 'Cement Megaplants (Tororo/Hima), Limestone, Gold/Copper & Granite Quarries',
    gateway: 'Port of Mombasa (Kenya) & Dar es Salaam (Tanzania) Corridors to Kampala',
    hubs: ['Kampala & Namanve Industrial', 'Tororo Cement & Phosphate Belt', 'Kasese / Hima Cement Zone', 'Jinja Steel & Industrial', 'Karamoja Marble & Minerals'],
    sectors: ['Integrated Cement Plants', 'Limestone, Gold & Phosphate Mining', 'Granite & Basalt Quarries', 'Steel, Sugar & Agro Conveyors'],
  },
];

const AFRICA_OTHER_40_COUNTRIES: ExportMarketItem[] = AFRICA_OTHER_40_SEEDS.map((seed) => ({
  slug: seed.slug,
  name: seed.name,
  regionId: 'africa',
  regionLabel: `Africa – ${seed.subRegion}`,
  isPriority: false,
  headlineFocus: seed.focus,
  corridorTagline: seed.hubs.join(', '),
  shippingGateway: `Mundra / Nhava Sheva (India) to ${seed.gateway}`,
  transitWindow: 'Export FCL / LCL Sea Freight (FOB India / CIF Port)',
  operatingConditions: `Heavy-duty dust-sealed MS rollers, impact idlers, troughing frames and lagged pulleys engineered for ${seed.name}’s mining, cement, quarry and bulk handling projects.`,
  hubs: seed.hubs,
  sectors: seed.sectors,
  recommendedComponents: ['Carrying Roller', 'Impact Roller', 'Carrying Frame', 'Rubber Lagged Pulley', 'Head Pulley'],
}));

export const AFRICA_COUNTRIES: ExportMarketItem[] = [
  ...AFRICA_PRIORITY_COUNTRIES,
  ...AFRICA_OTHER_40_COUNTRIES,
].sort((a, b) => a.name.localeCompare(b.name));

export const ALL_INTERNATIONAL_MARKETS: ExportMarketItem[] = [
  ...TIER1_COUNTRIES,
  ...MIDDLE_EAST_COUNTRIES,
  ...UAE_EMIRATES,
  ...AFRICA_COUNTRIES,
];

export function getMarketsByRegion(regionId: InternationalRegionId): ExportMarketItem[] {
  switch (regionId) {
    case 'tier-1':
      return TIER1_COUNTRIES;
    case 'middle-east':
      return MIDDLE_EAST_COUNTRIES;
    case 'uae-emirates':
      return UAE_EMIRATES;
    case 'africa':
      return AFRICA_COUNTRIES;
  }
}

export function getExportMarket(
  regionId: InternationalRegionId,
  slug: string
): ExportMarketItem | undefined {
  return getMarketsByRegion(regionId).find((m) => m.slug === slug.toLowerCase());
}

export function getExportMarketByAnySlug(slug: string): ExportMarketItem | undefined {
  return ALL_INTERNATIONAL_MARKETS.find((m) => m.slug === slug.toLowerCase());
}

export const INTERNATIONAL_STATS = {
  tier1Count: TIER1_COUNTRIES.length,
  tier1PriorityCount: TIER1_COUNTRIES.filter((c) => c.isPriority).length,
  middleEastCount: MIDDLE_EAST_COUNTRIES.length,
  uaeEmiratesCount: UAE_EMIRATES.length,
  africaCount: AFRICA_COUNTRIES.length,
  africaPriorityCount: AFRICA_COUNTRIES.filter((c) => c.isPriority).length,
  totalCount: ALL_INTERNATIONAL_MARKETS.length,
};
