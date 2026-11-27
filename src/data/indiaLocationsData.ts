export interface CityCoverage {
  slug: string;
  name: string;
  description: string;
  industrialFocus: string;
  hubs: string[];
  sectors: string[];
}

export interface StateIndustryCard {
  id: string;
  name: string;
  description: string;
  image: string;
  applications: string[];
}

export interface StateCoverage {
  id: string;
  stateName: string;
  heading: string;
  corridorTagline: string;
  intro: string;
  logisticsHighlight: string;
  dispatchTimeline: string;
  operatingConditions: string;
  keyIndustries: StateIndustryCard[];
  cities: CityCoverage[];
}

const IMG_FACTORY = '/src/assets/images/sony_engineers_factory_floor_1795670520128.jpg';
const IMG_ROLLERS = '/src/assets/images/sony_engineers_conveyor_rollers_1795670532618.jpg';
const IMG_IMPACT = '/assets/aistudio/Impact-Conveyor-Roller_7297186e.jpg';
const IMG_PULLEY = '/src/assets/images/conveyor_drive_pulley_1795759276922.jpg';
const IMG_GEARS = '/src/assets/images/industrial_gearbox_gears_1795759278560.jpg';
const IMG_FRAME = '/src/assets/images/conveyor_idler_frame_1795759275148.jpg';

export const INDIA_STATE_COVERAGE: StateCoverage[] = [
  {
    id: 'gujarat',
    stateName: 'Gujarat',
    heading: 'Conveyor Roller Manufacturer in Gujarat',
    corridorTagline: 'GIDC Industrial Estates, Ceramic Clusters, Ports & Chemical Corridors',
    intro:
      'Headquartered in GIDC, V.U. Nagar, Anand, Sony Engineers is Gujarat’s trusted manufacturer of MS conveyor rollers, impact idlers, carrying frames, head & tail pulleys, gears and spares.',
    logisticsHighlight:
      'Same-day and next-day dispatch across Central, North, South Gujarat, Saurashtra and Kutch directly from our Anand manufacturing unit.',
    dispatchTimeline: '1–2 Days Direct Dispatch Across Gujarat',
    operatingConditions:
      'Engineered for continuous 24/7 ceramic & chemical units, abrasive salt & mineral handling in Kutch, and high-tonnage port bulk terminals.',
    keyIndustries: [
      {
        id: 'gj-chemical',
        name: 'Chemical, Fertilizer & Petrochemical Plants',
        description:
          'Corrosion-resistant HDPE, nylon and rubber-lagged rollers plus sealed carrying idlers built for Bharuch, Ankleshwar, Dahej and Vadodara process industries.',
        image: IMG_ROLLERS,
        applications: [
          'Chemical & fertilizer bagging conveyors',
          'Corrosion-prone salt & soda ash belts',
          'Bharuch, Ankleshwar & Vadodara GIDC plants',
        ],
      },
      {
        id: 'gj-ceramic',
        name: 'Ceramic, Refractory & Foundry Units',
        description:
          'Precision MS steel rollers, self-aligning idlers and heavy-duty troughing frames supporting raw clay, feldspar and silica handling in Morbi and Rajkot.',
        image: IMG_FRAME,
        applications: [
          'Morbi ceramic raw material conveyors',
          'Rajkot foundry & casting material lines',
          'Abrasive clay & frit belt handling',
        ],
      },
      {
        id: 'gj-mining',
        name: 'Kutch Mining, Cement & Stone Crushers',
        description:
          'Heavy-duty impact rollers, crusher jaws, springs and ceramic-coated pulleys engineered for limestone, lignite and aggregate plants across Kutch and Saurashtra.',
        image: IMG_IMPACT,
        applications: [
          'Kutch & Bhuj cement & lignite plants',
          'Stone crusher & aggregate screening',
          'High-impact loading transfer chutes',
        ],
      },
      {
        id: 'gj-ports',
        name: 'Gujarat Ports & Bulk Cargo Terminals',
        description:
          'High-load carrying rollers, rubber lagged drive pulleys and industrial gearboxes for coastal bulk coal, clinker and mineral terminals.',
        image: IMG_PULLEY,
        applications: [
          'Mundra, Kandla & Bhavnagar bulk cargo',
          'High-speed ship-loading belt lines',
          'Coastal moisture-sealed idler assemblies',
        ],
      },
    ],
    cities: [
      {
        slug: 'ahmedabad',
        name: 'Ahmedabad',
        description: 'MS conveyor rollers, industrial conveyor idlers and pulley requirements.',
        industrialFocus: 'Engineering OEMs, Vatva/Naroda/Sanand/Changodar GIDC manufacturing & EPC contractors.',
        hubs: ['Vatva GIDC', 'Naroda GIDC', 'Sanand Industrial Estate', 'Changodar & Bavla'],
        sectors: ['EPC Contractors & OEMs', 'Engineering & Fabrication', 'Packaging & Warehouse Lines', 'Cement & Construction Batching'],
      },
      {
        slug: 'vadodara',
        name: 'Vadodara',
        description: 'Conveyor rollers and material handling components for industrial applications.',
        industrialFocus: 'Makarpura, Nandesari, Savli and Halol industrial belt process plants and heavy engineering.',
        hubs: ['Makarpura GIDC', 'Nandesari GIDC', 'Savli GIDC', 'Waghodia & Halol'],
        sectors: ['Chemical & Petrochemical', 'Heavy Engineering Plants', 'Power & Utilities', 'Bulk Material Handling'],
      },
      {
        slug: 'anand',
        name: 'Anand',
        description: 'Conveyor roller manufacturing and industrial component enquiries.',
        industrialFocus: 'Direct factory supply from our GIDC V.U. Nagar, Anand manufacturing unit with zero middleman markup.',
        hubs: ['V.U. Nagar GIDC', 'Vitthal Udyognagar', 'Karamsad & Bakrol', 'Sojitra & Borsad'],
        sectors: ['OEM Machinery Builders', 'Dairy & Agro Processing', 'Local Stone & Sand Plants', 'Custom Fabrication & Spares'],
      },
      {
        slug: 'bharuch',
        name: 'Bharuch',
        description: 'Conveyor rollers and idlers for industrial plants.',
        industrialFocus: 'Dahej SEZ, Vilayat and Panoli chemical, fertilizer and port bulk handling facilities.',
        hubs: ['Dahej SEZ & PCPIR', 'Vilayat GIDC', 'Bharuch GIDC', 'Jhagadia Industrial Area'],
        sectors: ['Fertilizer & Chemical Plants', 'Dahej Port Bulk Cargo', 'Mineral & Silica Processing', 'Captive Power Coal Handling'],
      },
      {
        slug: 'ankleshwar',
        name: 'Ankleshwar',
        description: 'Conveyor components for chemical and manufacturing industries.',
        industrialFocus: 'Asia’s major chemical hub requiring corrosion-resistant HDPE, nylon and sealed MS conveyor rollers.',
        hubs: ['Ankleshwar GIDC', 'Panoli GIDC', 'Jhagadia GIDC', 'Valia Industrial Belt'],
        sectors: ['Chemical Processing Units', 'Bulk Bag & Powder Handling', 'Pharmaceutical Utilities', 'Corrosion-Resistant Conveyors'],
      },
      {
        slug: 'rajkot',
        name: 'Rajkot',
        description: 'Industrial conveyor rollers and fabricated components.',
        industrialFocus: 'Metoda, Shapar-Veraval and Aji GIDC foundry, engineering and crusher equipment builders.',
        hubs: ['Shapar-Veraval GIDC', 'Metoda GIDC', 'Aji Industrial Estate', 'Kuvadva Industrial Area'],
        sectors: ['Foundry & Casting Plants', 'Crusher & Machinery OEMs', 'Auto & Heavy Forging', 'Aggregate & Quarry Units'],
      },
      {
        slug: 'morbi',
        name: 'Morbi',
        description: 'Conveyor rollers and material handling components for industrial units.',
        industrialFocus: 'India’s ceramic capital needing abrasion-resistant carrying rollers, return idlers and pulleys for raw clay and tile lines.',
        hubs: ['8A National Highway Ceramic Belt', 'Jetpar Road Industrial Zone', 'Halvad Road Units', 'Wankaner Ceramic Cluster'],
        sectors: ['Ceramic & Vitrified Tile Plants', 'Raw Clay & Feldspar Handling', 'Refractory & Quartz Crushing', 'Paper & Packaging Mills'],
      },
      {
        slug: 'bhavnagar',
        name: 'Bhavnagar',
        description: 'Conveyor idlers, rollers and pulley enquiries.',
        industrialFocus: 'Steel rolling mills, Alang recycling corridor, salt works and cement grinding units.',
        hubs: ['Chitra GIDC', 'Sihor Industrial Area', 'Alang Industrial Belt', 'Mahuva & Ghogha'],
        sectors: ['Steel Rolling & Scrap Handling', 'Salt & Mineral Processing', 'Cement & Limestone Plants', 'Port & Coastal Logistics'],
      },
      {
        slug: 'kutch',
        name: 'Kutch',
        description: 'Conveyor rollers for mining and bulk material handling applications.',
        industrialFocus: 'Cement megaplants, lignite mines, salt refineries, Mundra & Kandla bulk cargo terminals.',
        hubs: ['Mundra Port & SEZ', 'Gandhidham & Kandla', 'Anjar Industrial Belt', 'Panandhro & Nakhatrana'],
        sectors: ['Cement & Clinker Plants', 'Lignite & Bentonite Mining', 'Port Coal & Bulk Terminals', 'Salt & Soda Ash Handling'],
      },
      {
        slug: 'bhuj',
        name: 'Bhuj',
        description: 'Industrial conveyor components and roller requirements.',
        industrialFocus: 'Bentonite, bauxite, limestone crushing and heavy civil infrastructure conveyors in Kutch.',
        hubs: ['Bhuj GIDC', 'Madhapar Industrial Zone', 'Bhachau Corridor', 'Mundra-Bhuj Highway'],
        sectors: ['Bentonite & Mineral Crushing', 'Stone Quarry & Aggregate Plants', 'Cement Ancillary Units', 'Heavy Infrastructure Projects'],
      },
      {
        slug: 'gandhinagar',
        name: 'Gandhinagar',
        description: 'Conveyor rollers and idlers for industrial projects.',
        industrialFocus: 'Kalol, Chhatral, Kadi and Gandhinagar GIDC engineering, agro and EPC project hubs.',
        hubs: ['Gandhinagar GIDC', 'Kalol GIDC', 'Chhatral Industrial Estate', 'Kadi & Mansa Belt'],
        sectors: ['EPC Project Procurement', 'Engineering & Machinery Units', 'Grain & Fertilizer Handling', 'Industrial Automation Lines'],
      },
    ],
  },
  {
    id: 'rajasthan',
    stateName: 'Rajasthan',
    heading: 'Conveyor Roller Supplier in Rajasthan',
    corridorTagline: 'India’s Premier Cement, Limestone, Marble, Zinc & Mineral Belt',
    intro:
      'Sony Engineers supplies heavy-duty MS conveyor rollers, impact idlers, carrying frames and drive pulleys across Rajasthan’s cement plants, limestone mines and stone crusher clusters.',
    logisticsHighlight:
      'Direct NH-48 / NH-27 highway freight from Anand, Gujarat delivers rapid turnaround to Udaipur, Chittorgarh, Jodhpur, Jaipur and Kota.',
    dispatchTimeline: '2–3 Days Road Freight from Gujarat',
    operatingConditions:
      'Built with dustproof multi-labyrinth bearing seals to combat fine limestone, marble, gypsum and desert quarry dust in extreme heat.',
    keyIndustries: [
      {
        id: 'rj-cement',
        name: 'Cement & Clinker Manufacturing Plants',
        description:
          'Heavy-duty carrying idlers, garland frames, return rollers and rubber-lagged pulleys engineered for Chittorgarh, Nagaur, Pali and Kota cement corridors.',
        image: IMG_FACTORY,
        applications: [
          'Limestone crusher to kiln belts',
          'Clinker & gypsum handling lines',
          'Cement packing & dispatch conveyors',
        ],
      },
      {
        id: 'rj-mining',
        name: 'Lead, Zinc, Rock Phosphate & Mineral Mining',
        description:
          'Impact rollers, steel rollers, ceramic-coated pulleys and self-aligning idlers for Udaipur, Bhilwara and Jaisalmer mines.',
        image: IMG_IMPACT,
        applications: [
          'Primary & secondary ore crushing',
          'Abrasive quartz, feldspar & phosphate',
          'Deep-trough long overland conveyors',
        ],
      },
      {
        id: 'rj-quarry',
        name: 'Stone Crushers, Marble & Aggregate Plants',
        description:
          'Complete replacement conveyor rollers, crusher jaws, vibrating screen wire mesh, J-hooks and springs for Rajasthan’s stone belts.',
        image: IMG_ROLLERS,
        applications: [
          'Granite, sandstone & marble quarries',
          'Road aggregate crushing plants',
          'Sand & grit screening conveyors',
        ],
      },
      {
        id: 'rj-power',
        name: 'Thermal Power & RIICO Industrial Units',
        description:
          'Coal handling rollers, snub pulleys, gearboxes and heavy structural frames for power plants and RIICO estates in Kota, Jaipur and Jodhpur.',
        image: IMG_GEARS,
        applications: [
          'Coal handling plant (CHP) conveyors',
          'Ash & biomass transfer lines',
          'RIICO engineering & EPC factories',
        ],
      },
    ],
    cities: [
      {
        slug: 'chittorgarh',
        name: 'Chittorgarh',
        description: 'Conveyor rollers for cement and mineral processing applications.',
        industrialFocus: 'India’s cement capital with major integrated cement plants, limestone quarries and clinker grinding lines.',
        hubs: ['Nimbahera Cement Corridor', 'Chanderia Industrial Area', 'Shambhupura Limestone Belt', 'Kapasan Road'],
        sectors: ['Integrated Cement Plants', 'Limestone Mining & Crushing', 'Zinc Smelting & Minerals', 'Captive Power Coal Belts'],
      },
      {
        slug: 'udaipur',
        name: 'Udaipur',
        description: 'Conveyor idlers and rollers for mining and industrial material handling.',
        industrialFocus: 'Zinc, rock phosphate, soapstone, calcite and marble mining belts in southern Rajasthan.',
        hubs: ['Madri Industrial Area', 'Sukher Marble Belt', 'Debari & Jhamarkotra', 'Kaladwas RIICO'],
        sectors: ['Zinc & Lead Mining', 'Rock Phosphate & Minerals', 'Marble & Stone Processing', 'Mineral Grinding Plants'],
      },
      {
        slug: 'jaisalmer',
        name: 'Jaisalmer',
        description: 'Conveyor components for mining and mineral handling requirements.',
        industrialFocus: 'SMS-grade limestone quarries, gypsum mines and desert aggregate conveyors operating in extreme sand and heat.',
        hubs: ['Sanu Limestone Belt', 'Mohangarh Gypsum Zone', 'Jaisalmer RIICO', 'Pokhran Quarry Belt'],
        sectors: ['SMS-Grade Limestone Mining', 'Gypsum & Desert Quarries', 'Stone Crushing Plants', 'Dust-Sealed Overland Belts'],
      },
      {
        slug: 'jodhpur',
        name: 'Jodhpur',
        description: 'Industrial conveyor rollers and pulley requirements.',
        industrialFocus: 'Boranada, Basni and Mandore industrial estates plus sandstone quarries and mineral processors.',
        hubs: ['Boranada RIICO', 'Basni Industrial Area', 'Mandore & Soorsagar Quarries', 'Salawas Industrial Zone'],
        sectors: ['Sandstone & Aggregate Quarries', 'Mineral & Guar Gum Plants', 'Engineering & Fabrication', 'Bulk Warehousing Lines'],
      },
      {
        slug: 'nagaur',
        name: 'Nagaur',
        description: 'Conveyor rollers for mineral and bulk material handling.',
        industrialFocus: 'Rich limestone, gypsum, china clay and marble clusters including Makrana, Gotan and Mundwa cement belts.',
        hubs: ['Gotan Limestone Belt', 'Mundwa Cement Zone', 'Makrana Marble Cluster', 'Nagaur RIICO'],
        sectors: ['Cement & White Cement Plants', 'Limestone & Gypsum Mining', 'China Clay & Silica Units', 'Crusher & Screening Plants'],
      },
      {
        slug: 'jaipur',
        name: 'Jaipur',
        description: 'MS conveyor rollers and industrial conveyor components.',
        industrialFocus: 'Vishwakarma (VKI), Sitapura and Bagru industrial estates plus EPC contractors and crusher OEMs.',
        hubs: ['VKI Industrial Area', 'Sitapura RIICO', 'Bagru & Shahpura Belt', 'Kotputli Cement Corridor'],
        sectors: ['EPC & Material Handling OEMs', 'Stone Crusher & Aggregate', 'Steel & Fabrication Units', 'Cement Grinding Plants'],
      },
      {
        slug: 'kota',
        name: 'Kota',
        description: 'Conveyor idlers and rollers for industrial plants.',
        industrialFocus: 'Thermal power stations, Kota stone quarries, fertilizer complexes and chemical plants.',
        hubs: ['Indraprastha Industrial Area', 'Ramganj Mandi Stone Belt', 'Kota Thermal Corridor', 'Gadepan Fertilizer Zone'],
        sectors: ['Thermal Power Coal Handling', 'Fertilizer & Chemical Plants', 'Kota Stone Quarries', 'Cement & Limestone Plants'],
      },
      {
        slug: 'bhilwara',
        name: 'Bhilwara',
        description: 'Conveyor rollers and material handling components.',
        industrialFocus: 'Rampura Agucha zinc mines, soapstone/mica mineral belts and captive power & textile boiler coal lines.',
        hubs: ['RIICO Hamirgarh', 'Pur Road Industrial Area', 'Gulabpura & Agucha Belt', 'Mandalgarh Quarry Zone'],
        sectors: ['Lead-Zinc & Mineral Mining', 'Textile Boiler Coal Conveyors', 'Quartz & Feldspar Crushing', 'Captive Power Plants'],
      },
    ],
  },
  {
    id: 'odisha',
    stateName: 'Odisha',
    heading: 'Conveyor Idler Supplier in Odisha',
    corridorTagline: 'India’s Steel, Iron Ore, Coal, Aluminium & Paradip Port Corridor',
    intro:
      'Sony Engineers supplies heavy-duty MS conveyor rollers, impact idlers, self-aligning frames and ceramic-coated pulleys engineered for Odisha’s high-tonnage steel, mining and port operations.',
    logisticsHighlight:
      'Reliable scheduled pan-India freight from Anand, Gujarat directly to steel plants, mines and port terminals across Odisha.',
    dispatchTimeline: '4–5 Days Insured Road Freight to Odisha',
    operatingConditions:
      'Heavy-gauge steel shells, reinforced shaft ends and multi-stage sealing built for iron ore fines, wet monsoon coal and continuous smelter duty.',
    keyIndustries: [
      {
        id: 'od-steel',
        name: 'Integrated Steel, Sponge Iron & Pellet Plants',
        description:
          'High-load carrying rollers, heat-tolerant steel idlers, heavy drive pulleys and troughing frames for Rourkela, Angul, Jharsuguda and Kalinganagar.',
        image: IMG_FACTORY,
        applications: [
          'Blast furnace raw material conveyors',
          'Sponge iron & sinter plant lines',
          'Iron ore pelletizing plants',
        ],
      },
      {
        id: 'od-mining',
        name: 'Iron Ore, Chromite & Manganese Mining',
        description:
          'Heavy impact rollers, self-aligning carrying & return idlers and abrasive-duty crusher spares for Keonjhar and Sundargarh mining belts.',
        image: IMG_IMPACT,
        applications: [
          'Barbil & Joda iron ore mines',
          'Crushing & beneficiation plants',
          'High-impact ore loading chutes',
        ],
      },
      {
        id: 'od-coal',
        name: 'Coal Handling & Aluminium Smelter Power Plants',
        description:
          'Dustproof carrying idlers, rubber lagged pulleys and gearboxes for Talcher-Angul and Ib Valley thermal power and smelter complexes.',
        image: IMG_GEARS,
        applications: [
          'Coal handling plant (CHP) belts',
          'Bauxite & alumina conveying',
          'Boiler feed & ash handling lines',
        ],
      },
      {
        id: 'od-port',
        name: 'Paradip Port & Bulk Cargo Terminals',
        description:
          'Corrosion-resistant HDPE/MS rollers and ceramic-lagged head pulleys supporting coastal iron ore, coal and fertilizer ship-loading lines.',
        image: IMG_PULLEY,
        applications: [
          'Paradip Port iron ore & coal berths',
          'Fertilizer & coastal bulk handling',
          'High-speed stacker-reclaimer belts',
        ],
      },
    ],
    cities: [
      {
        slug: 'rourkela',
        name: 'Rourkela',
        description: 'Conveyor rollers for steel and industrial material handling.',
        industrialFocus: 'Major steel plants, sponge iron clusters, refractory works and heavy fabrication hubs in Sundargarh district.',
        hubs: ['Rourkela Industrial Estate', 'Kalunga Industrial Area', 'Rajgangpur Cement Belt', 'Lathikata Sponge Iron Zone'],
        sectors: ['Integrated Steel Plants', 'Sponge Iron & Refractories', 'Cement & Limestone Plants', 'Heavy Fabrication & OEMs'],
      },
      {
        slug: 'angul',
        name: 'Angul',
        description: 'Conveyor idlers for coal and industrial handling applications.',
        industrialFocus: 'Talcher coalfields, mega steel plants, aluminium smelters and thermal power generation hubs.',
        hubs: ['Talcher Coalfield Belt', 'Angul Steel & Smelter Zone', 'Chhendipada Industrial Corridor', 'Banarpal'],
        sectors: ['Coal Mining & CHP Plants', 'Integrated Steel & Power', 'Aluminium Smelters', 'Bulk Material Transfer'],
      },
      {
        slug: 'jharsuguda',
        name: 'Jharsuguda',
        description: 'Conveyor rollers for industrial and power-related applications.',
        industrialFocus: 'Ib Valley coalfields, aluminium smelters, captive thermal power plants and sponge iron units.',
        hubs: ['Ib Valley Coal Belt', 'Brajrajnagar & Belpahar', 'Jharsuguda Industrial Zone', 'Katarbaga'],
        sectors: ['Aluminium & Alumina Plants', 'Thermal Power Coal Belts', 'Sponge Iron & Steel', 'Coal Washeries'],
      },
      {
        slug: 'keonjhar',
        name: 'Keonjhar',
        description: 'Conveyor rollers for mining and mineral handling.',
        industrialFocus: 'India’s richest iron ore and manganese mining belt including Barbil, Joda and Koida mineral corridors.',
        hubs: ['Barbil Mining Belt', 'Joda Iron Ore Zone', 'Banspani & Jurudi', 'Keonjhar Crusher Cluster'],
        sectors: ['Iron Ore Mining & Crushing', 'Pellet & Beneficiation Plants', 'Manganese & Chromite Mines', 'Heavy Impact Transfer Lines'],
      },
      {
        slug: 'sundargarh',
        name: 'Sundargarh',
        description: 'Industrial conveyor rollers and idler requirements.',
        industrialFocus: 'Iron ore, limestone, dolomite mines and sponge iron units spanning Koida, Bonai and Rajgangpur.',
        hubs: ['Koida Mining Sector', 'Rajgangpur Industrial Belt', 'Bonai Mineral Zone', 'Sundargarh Industrial Area'],
        sectors: ['Iron Ore & Dolomite Mines', 'Cement & Limestone Plants', 'Sponge Iron Furnaces', 'Mineral Screening Plants'],
      },
      {
        slug: 'paradip',
        name: 'Paradip',
        description: 'Conveyor components for bulk material handling applications.',
        industrialFocus: 'Major eastern seaport bulk coal, iron ore, fertilizer and refinery material handling terminals.',
        hubs: ['Paradip Port Trust Zone', 'Paradip Industrial Area', 'PCPIR & Refinery Corridor', 'Bulk Cargo Berths'],
        sectors: ['Port Bulk Cargo Conveyors', 'Fertilizer & Sulphur Handling', 'Iron Ore & Coal Export Lines', 'Coastal Corrosion-Resistant Belts'],
      },
      {
        slug: 'bhubaneswar',
        name: 'Bhubaneswar',
        description: 'Industrial conveyor rollers and pulley enquiries.',
        industrialFocus: 'EPC corporate headquarters, Mancheswar/Khordha industrial estates and regional project procurement offices.',
        hubs: ['Mancheswar Industrial Estate', 'Khordha & Info Valley', 'Chandaka Industrial Area', 'Cuttack-Bhubaneswar Corridor'],
        sectors: ['Mining & Steel EPC Procurement', 'Regional OEMs & Contractors', 'Crusher & Infrastructure Projects', 'Warehouse & Industrial Units'],
      },
    ],
  },
  {
    id: 'chhattisgarh',
    stateName: 'Chhattisgarh',
    heading: 'Conveyor Roller Manufacturer for Chhattisgarh',
    corridorTagline: 'Steel, Sponge Iron, Coal, Thermal Power & Cement Powerhouse',
    intro:
      'Sony Engineers manufactures heavy-duty MS conveyor rollers, impact rollers, carrying & return idlers, frames and pulleys for Chhattisgarh’s steel, coal, cement and power hubs.',
    logisticsHighlight:
      'Consistent pan-India road dispatch from Anand, Gujarat directly to Raipur, Bhilai, Korba, Bilaspur, Durg and Raigarh plants.',
    dispatchTimeline: '3–4 Days Road Freight from Gujarat',
    operatingConditions:
      'Engineered to handle abrasive coal, iron ore, sponge iron char and cement clinker under continuous 24-hour heavy-load plant cycles.',
    keyIndustries: [
      {
        id: 'cg-steel',
        name: 'Steel, Sponge Iron & Rolling Mills',
        description:
          'Heavy-duty steel rollers, carrying idlers, troughing frames and drive pulleys for Bhilai, Raipur, Urla, Siltara and Raigarh steel plants.',
        image: IMG_FACTORY,
        applications: [
          'Sponge iron kiln feed & discharge',
          'Blast furnace & sinter conveyors',
          'Rolling mill & induction furnace lines',
        ],
      },
      {
        id: 'cg-coal',
        name: 'Coal Mining, Washeries & Power Plants',
        description:
          'Impact rollers, ceramic lagged drive pulleys and dust-sealed return idlers built for Korba, Bilaspur and Raigarh coal belts.',
        image: IMG_IMPACT,
        applications: [
          'SECL coal handling & washeries',
          'Super thermal power coal belts',
          'High-moisture wet coal conveyors',
        ],
      },
      {
        id: 'cg-cement',
        name: 'Cement & Limestone Processing Clusters',
        description:
          'Precision carrying & self-aligning idlers and snub pulleys serving Baloda Bazar, Raipur and Bilaspur cement facilities.',
        image: IMG_FRAME,
        applications: [
          'Limestone crushing & stockpiling',
          'Clinker & fly-ash handling',
          'Bulk cement dispatch lines',
        ],
      },
      {
        id: 'cg-spares',
        name: 'Crusher Spares, Gearboxes & OEM Supply',
        description:
          'Complete range of industrial gears, crusher jaws, vibrating screen wire mesh, J-hooks and springs for continuous plant maintenance.',
        image: IMG_GEARS,
        applications: [
          'Stone & ore crusher maintenance',
          'Heavy-duty conveyor drive gearboxes',
          'Shutdown spare parts packages',
        ],
      },
    ],
    cities: [
      {
        slug: 'raipur',
        name: 'Raipur',
        description: 'Industrial conveyor rollers and material handling components.',
        industrialFocus: 'Urla and Siltara industrial areas—India’s largest concentration of sponge iron, steel rolling and cement plants.',
        hubs: ['Urla Industrial Area', 'Siltara Industrial Growth Centre', 'Bhanpuri & Rawabhata', 'Baloda Bazar Cement Belt'],
        sectors: ['Sponge Iron & Steel Plants', 'Cement Manufacturing', 'Material Handling OEMs', 'Crusher & Bulk Logistics'],
      },
      {
        slug: 'bhilai',
        name: 'Bhilai',
        description: 'Conveyor idlers and rollers for steel and industrial applications.',
        industrialFocus: 'Integrated steel plant ecosystem, heavy fabrication contractors and allied metallurgy industries.',
        hubs: ['Bhilai Industrial Area', 'Hathkhoj Heavy Industrial Zone', 'Nandini Limestone Belt', 'Charoda'],
        sectors: ['Integrated Steel & Metallurgy', 'Heavy Fabrication & EPC', 'Limestone & Dolomite Handling', 'Slag & Sinter Conveyors'],
      },
      {
        slug: 'korba',
        name: 'Korba',
        description: 'Conveyor rollers for coal and power-related material handling.',
        industrialFocus: 'Power capital of Chhattisgarh with opencast coal mines, coal washeries, thermal power stations and aluminium smelters.',
        hubs: ['Gevra & Dipka Coalfields', 'Kusmunda Coal Belt', 'Korba Thermal Power Corridor', 'Balco Industrial Zone'],
        sectors: ['Thermal Power Coal Handling', 'Opencast Coal Mines & Washeries', 'Aluminium Smelter Handling', 'Heavy-Duty Impact Zones'],
      },
      {
        slug: 'bilaspur',
        name: 'Bilaspur',
        description: 'Conveyor components for industrial and mining applications.',
        industrialFocus: 'Coal logistics hub, cement plants, power stations and Sirgitti/Tifra industrial zones.',
        hubs: ['Sirgitti Industrial Area', 'Tifra Industrial Estate', 'Sipat Power Corridor', 'Bilaspur Coal Sidings'],
        sectors: ['Coal Sidings & Power Plants', 'Cement & Fly-Ash Handling', 'Mining Contractors', 'Aggregate & Crusher Units'],
      },
      {
        slug: 'durg',
        name: 'Durg',
        description: 'Industrial conveyor rollers and idler frames.',
        industrialFocus: 'Borai industrial estate, steel ancillaries, stone crushers and mineral processing plants.',
        hubs: ['Borai Industrial Growth Centre', 'Durg-Bhilai Industrial Belt', 'Dalli Rajhara Ore Corridor', 'Anjora'],
        sectors: ['Iron Ore & Steel Ancillaries', 'Stone Crusher Plants', 'Engineering & Fabrication', 'Bulk Material Conveyors'],
      },
      {
        slug: 'raigarh',
        name: 'Raigarh',
        description: 'Conveyor rollers for mining and bulk material handling.',
        industrialFocus: 'Major steel, sponge iron, coal mining and captive power generation belt in eastern Chhattisgarh.',
        hubs: ['Tamnar Coal & Power Belt', 'Punjipathra Industrial Area', 'Gharghoda Coal Zone', 'Raigarh Steel Corridor'],
        sectors: ['Integrated Steel & Sponge Iron', 'Coal Mines & Washeries', 'Captive Thermal Power', 'Pellet & Sinter Plants'],
      },
    ],
  },
  {
    id: 'maharashtra',
    stateName: 'Maharashtra',
    heading: 'Conveyor Roller Supplier in Maharashtra',
    corridorTagline: 'MIDC Manufacturing Hubs, EPC Headquarters, Vidarbha Coal & Cement Belts',
    intro:
      'Sony Engineers supplies MS conveyor rollers, carrying & impact idlers, self-aligning frames, pulleys and spares directly to Maharashtra’s MIDC manufacturing hubs, ports and Vidarbha mines.',
    logisticsHighlight:
      'Direct NH-48 express highway connectivity from Anand, Gujarat enables rapid overnight to 2-day delivery across Mumbai, Pune, Nashik and Vidarbha.',
    dispatchTimeline: '1–3 Days Fast Freight via NH-48',
    operatingConditions:
      'Precision-balanced rollers for automated MIDC assembly plants plus rugged dustproof idlers for Chandrapur/Nagpur coal and cement mines.',
    keyIndustries: [
      {
        id: 'mh-oem',
        name: 'MIDC Engineering, Auto & Material Handling OEMs',
        description:
          'Precision steel, nylon and rubber-lagged rollers manufactured to tight concentricity tolerances for Pune, Nashik and Sambhajinagar MIDC factories.',
        image: IMG_ROLLERS,
        applications: [
          'OEM conveyor system builders',
          'Automated assembly & warehouse lines',
          'Pimpri-Chinchwad, Chakan & Waluj MIDC',
        ],
      },
      {
        id: 'mh-coal',
        name: 'Vidarbha Coal, Cement & Thermal Power Plants',
        description:
          'Heavy-duty impact rollers, carrying idlers and ceramic-lagged drive pulleys built for Chandrapur and Nagpur mines and cement works.',
        image: IMG_IMPACT,
        applications: [
          'Chandrapur cement & coal belts',
          'Nagpur & Koradi thermal power CHP',
          'Manganese & limestone mining',
        ],
      },
      {
        id: 'mh-ports',
        name: 'Mumbai, JNPT & Coastal Bulk Terminals',
        description:
          'Corrosion-resistant HDPE rollers, head & tail pulleys and turnkey EPC export packages for Mumbai-based industrial project buyers.',
        image: IMG_PULLEY,
        applications: [
          'EPC contractor project procurement',
          'Port bulk cargo & fertilizer belts',
          'Chemical & packaging plants in Navi Mumbai',
        ],
      },
      {
        id: 'mh-infra',
        name: 'Stone Crushers, Sugar & Agro Processing',
        description:
          'Return rollers, troughing frames, gears, springs and wire mesh for aggregate crushers and sugar mills across western and central Maharashtra.',
        image: IMG_GEARS,
        applications: [
          'Basalt stone crusher plants',
          'Sugar mill bagasse & cane conveyors',
          'Sand washery & highway infra projects',
        ],
      },
    ],
    cities: [
      {
        slug: 'pune',
        name: 'Pune',
        description: 'Industrial conveyor rollers and idler assemblies.',
        industrialFocus: 'Pimpri-Chinchwad, Chakan, Ranjangaon and Bhosari MIDC material handling OEMs, EPCs and heavy engineering units.',
        hubs: ['Chakan MIDC', 'Pimpri-Chinchwad & Bhosari MIDC', 'Ranjangaon MIDC', 'Talegaon & Pirangut'],
        sectors: ['Conveyor & Material Handling OEMs', 'Auto & Heavy Engineering', 'Stone Crushers & Infra', 'Sugar & Agro Plants'],
      },
      {
        slug: 'mumbai',
        name: 'Mumbai',
        description: 'Conveyor rollers, pulleys and industrial components.',
        industrialFocus: 'Corporate EPC procurement offices, Taloja/TTC Navi Mumbai MIDC plants and JNPT port bulk logistics.',
        hubs: ['TTC Navi Mumbai MIDC', 'Taloja Industrial Area', 'Ambernath & Bhiwandi', 'JNPT & Port Corridor'],
        sectors: ['EPC Project Contractors', 'Port & Bulk Cargo Handling', 'Chemical & Process Units', 'Export Project Procurement'],
      },
      {
        slug: 'nagpur',
        name: 'Nagpur',
        description: 'Conveyor rollers for mining and bulk material handling.',
        industrialFocus: 'Butibori & Hingna MIDC factories, WCL coalfields, manganese mines and thermal power plants.',
        hubs: ['Butibori MIDC', 'Hingna MIDC', 'Kalmeshwar & Kamptee', 'Koradi & Khaparkheda Power Belt'],
        sectors: ['Coal & Manganese Mining', 'Thermal Power Plants', 'Steel & Ferro-Alloy Units', 'Bulk Logistics & Warehousing'],
      },
      {
        slug: 'chandrapur',
        name: 'Chandrapur',
        description: 'Conveyor components for coal and mineral handling.',
        industrialFocus: 'Major cement clusters, super thermal power stations and opencast coal mines in eastern Maharashtra.',
        hubs: ['Chandrapur MIDC', 'Ballarpur & Rajura Coal Belt', 'Gadchandur & Awarpur Cement Zone', 'Ghugus'],
        sectors: ['Integrated Cement Plants', 'Coal Mining & CHP Lines', 'Super Thermal Power Plants', 'Limestone Crushing'],
      },
      {
        slug: 'nashik',
        name: 'Nashik',
        description: 'Industrial conveyor rollers and material handling products.',
        industrialFocus: 'Ambad, Satpur and Sinnar MIDC engineering manufacturers, aggregate crushers and thermal power stations.',
        hubs: ['Ambad MIDC', 'Satpur MIDC', 'Sinnar & Malegaon MIDC', 'Eklahare Power Corridor'],
        sectors: ['Engineering & OEM Fabrication', 'Stone Crusher & Aggregate', 'Power & Boiler Coal Belts', 'Agro & Food Processing'],
      },
      {
        slug: 'chhatrapati-sambhajinagar',
        name: 'Chhatrapati Sambhajinagar',
        description: 'Conveyor rollers and idlers for manufacturing applications.',
        industrialFocus: 'Waluj, Shendra-Bidkin (AURIC) and Chikalthana MIDC industrial plants, steel rolling and packaging lines.',
        hubs: ['Waluj MIDC', 'Shendra & Bidkin AURIC', 'Chikalthana MIDC', 'Jalna Steel Corridor'],
        sectors: ['Manufacturing & Auto Units', 'Steel & Rolling Mills', 'Beverage & Packaging Conveyors', 'Aggregate & Infra Plants'],
      },
    ],
  },
  {
    id: 'karnataka',
    stateName: 'Karnataka',
    heading: 'Conveyor Roller Manufacturer Serving Karnataka',
    corridorTagline: 'Ballari-Hosapete Iron Ore & Steel Belt, Bengaluru OEMs & Mangaluru Port',
    intro:
      'Sony Engineers manufactures heavy-duty MS conveyor rollers, impact idlers, carrying frames and drive pulleys serving Karnataka’s iron ore mines, steel hubs, EPC firms and coastal ports.',
    logisticsHighlight:
      'Reliable NH-48 / NH-50 freight from Anand, Gujarat directly to Ballari, Hosapete, Bengaluru and Mangaluru industrial projects.',
    dispatchTimeline: '3–4 Days Direct Road Dispatch',
    operatingConditions:
      'Built for abrasive iron ore dust in Ballari-Hosapete, high-humidity coastal salt air in Mangaluru, and precision OEM tolerances in Bengaluru.',
    keyIndustries: [
      {
        id: 'ka-mining',
        name: 'Iron Ore Mining & Steel Plants (Ballari-Hosapete)',
        description:
          'Extra heavy-duty impact rollers, steel carrying idlers, self-aligning frames and ceramic-lagged pulleys built for Toranagallu, Sandur and Hosapete.',
        image: IMG_IMPACT,
        applications: [
          'Iron ore crushing & screening lines',
          'Integrated steel & pellet conveyors',
          'Sponge iron & beneficiation plants',
        ],
      },
      {
        id: 'ka-oem',
        name: 'Bengaluru EPC Contractors & Machinery OEMs',
        description:
          'Custom-drawn MS rollers, nylon/HDPE rollers and complete idler assemblies supplied to Bengaluru’s crusher OEMs and project engineering companies.',
        image: IMG_ROLLERS,
        applications: [
          'Peenya & Bommasandra OEM units',
          'Turnkey mining & cement EPCs',
          'Granite & aggregate plant builders',
        ],
      },
      {
        id: 'ka-port',
        name: 'Mangaluru Port, Fertilizer & Coastal Bulk Handling',
        description:
          'Corrosion-resistant HDPE rollers, rubber-lagged pulleys and sealed bearings for New Mangalore Port, pellet export and petrochemical cargo.',
        image: IMG_PULLEY,
        applications: [
          'New Mangalore Port bulk berths',
          'Iron ore pellet & coal terminals',
          'Coastal fertilizer & refinery handling',
        ],
      },
      {
        id: 'ka-cement',
        name: 'Granite Quarries, Cement & Power Plants',
        description:
          'Complete carrying/return frames, drive gearboxes, crusher jaws and vibrating screen mesh supporting Karnataka’s quarries and power stations.',
        image: IMG_GEARS,
        applications: [
          'Granite & stone crusher plants',
          'Thermal power coal conveyors',
          'Cement grinding & clinker lines',
        ],
      },
    ],
    cities: [
      {
        slug: 'ballari',
        name: 'Ballari',
        description: 'Conveyor rollers for mining and mineral handling.',
        industrialFocus: 'India’s premier iron ore mining, pelletizing and integrated steel corridor spanning Toranagallu and Sandur.',
        hubs: ['Toranagallu Steel Corridor', 'Sandur Iron Ore Belt', 'Ballari KIADB Industrial Area', 'Kudatini Power Zone'],
        sectors: ['Integrated Steel Plants', 'Iron Ore Mining & Crushing', 'Pellet & Sponge Iron Units', 'Thermal Power Coal Handling'],
      },
      {
        slug: 'hosapete',
        name: 'Hosapete',
        description: 'Conveyor idlers for mining and industrial material handling.',
        industrialFocus: 'Heart of Vijayanagara’s iron ore beneficiation, sponge iron furnaces, steel plants and mineral logistics.',
        hubs: ['Hosapete-Koppal Steel Belt', 'Taranagar & Vyasanakere', 'Mariyammanahalli Ore Zone', 'Munirabad Industrial Area'],
        sectors: ['Iron Ore Beneficiation', 'Sponge Iron & Induction Steel', 'Mineral Crushing & Screening', 'Heavy Belt Transfer Lines'],
      },
      {
        slug: 'bengaluru',
        name: 'Bengaluru',
        description: 'Industrial conveyor rollers and pulley requirements.',
        industrialFocus: 'Peenya, Bommasandra, Bidadi and Nelamangala machinery OEMs, EPC headquarters and aggregate crushers.',
        hubs: ['Peenya Industrial Area', 'Bommasandra & Jigani', 'Bidadi KIADB', 'Nelamangala & Dobbaspet'],
        sectors: ['Crusher & Conveyor OEMs', 'EPC Engineering Firms', 'Automated Logistics & Warehousing', 'Granite & Ready-Mix Plants'],
      },
      {
        slug: 'mangaluru',
        name: 'Mangaluru',
        description: 'Conveyor rollers for industrial and bulk material handling.',
        industrialFocus: 'New Mangalore Port bulk terminals, Baikampady industrial area, pellet export plants and coastal chemical units.',
        hubs: ['Baikampady Industrial Area', 'New Mangalore Port (NMPA)', 'Mangalore SEZ (MSEZ)', 'Panambur Bulk Corridor'],
        sectors: ['Port Bulk Coal & Ore Handling', 'Pellet & Fertilizer Terminals', 'Corrosion-Resistant HDPE Belts', 'Petrochemical & Cargo Plants'],
      },
    ],
  },
  {
    id: 'jharkhand',
    stateName: 'Jharkhand',
    heading: 'Conveyor Roller Supplier in Jharkhand',
    corridorTagline: 'India’s Steel, Coking Coal, Iron Ore & Heavy Engineering Heartland',
    intro:
      'Sony Engineers supplies heavy-duty MS conveyor rollers, impact idlers, troughing frames and lagged pulleys built for Jharkhand’s steel plants, coal washeries and mineral mines.',
    logisticsHighlight:
      'Insured heavy-freight dispatch from Anand, Gujarat directly to Jamshedpur, Dhanbad, Ranchi and Bokaro industrial estates.',
    dispatchTimeline: '4–5 Days Road Freight to Jharkhand',
    operatingConditions:
      'Reinforced heavy-wall pipes, precision bearing housings and labyrinth seals engineered for abrasive coking coal, iron ore and steel slag.',
    keyIndustries: [
      {
        id: 'jh-steel',
        name: 'Integrated Steel & Metallurgy Plants',
        description:
          'High-tonnage carrying rollers, return idlers, troughing frames and head/tail pulleys supporting Jamshedpur and Bokaro steelworks.',
        image: IMG_FACTORY,
        applications: [
          'Coke oven & blast furnace belts',
          'Sinter, slag & raw material yards',
          'Adityapur & Bokaro steel ancillaries',
        ],
      },
      {
        id: 'jh-coal',
        name: 'Coking Coal Mines & Coal Washeries',
        description:
          'Impact rollers, ceramic coated drive pulleys and self-aligning idlers designed for Dhanbad, Jharia and Ramgarh coal handling plants.',
        image: IMG_IMPACT,
        applications: [
          'Opencast coal crushing & loading',
          'Coal washery wet & abrasive belts',
          'Railway siding rapid-loading systems',
        ],
      },
      {
        id: 'jh-heavy',
        name: 'Heavy Engineering, Refractories & Cement',
        description:
          'Custom-built conveyor frames, industrial gearboxes and fabricated pulleys for Ranchi and Singhbhum engineering and cement plants.',
        image: IMG_FRAME,
        applications: [
          'Heavy machinery & foundry plants',
          'Refractory & bauxite processing',
          'Cement grinding & slag handling',
        ],
      },
      {
        id: 'jh-spares',
        name: 'Mining Crusher Spares & Maintenance Kits',
        description:
          'Springs, J-hooks, crusher jaws, wire mesh and replacement rollers supplied promptly for mine and plant maintenance schedules.',
        image: IMG_GEARS,
        applications: [
          'Primary & secondary stone crushers',
          'Vibrating screen & feeder spares',
          'Emergency breakdown roller lots',
        ],
      },
    ],
    cities: [
      {
        slug: 'jamshedpur',
        name: 'Jamshedpur',
        description: 'Conveyor rollers for steel and manufacturing industries.',
        industrialFocus: 'Integrated steel manufacturing, Adityapur industrial hub and Singhbhum iron ore/copper processing.',
        hubs: ['Adityapur Industrial Area', 'Gamharia Steel Cluster', 'Jamshedpur Works Belt', 'Ghatshila Mineral Zone'],
        sectors: ['Integrated Steel Plants', 'Slag Cement & Refractories', 'Auto & Heavy Engineering', 'Iron Ore & Copper Handling'],
      },
      {
        slug: 'dhanbad',
        name: 'Dhanbad',
        description: 'Conveyor rollers for coal handling and mining applications.',
        industrialFocus: 'Coal capital of India with BCCL mines, coking coal washeries, coke plants and thermal power coal belts.',
        hubs: ['Jharia Coalfield Belt', 'Nirsa & Mugma Refractory Zone', 'Sindri Industrial Area', 'Govindpur & Katras'],
        sectors: ['Coal Mining & Washeries', 'Coke Oven & Coal Sidings', 'Thermal Power CHP Plants', 'Refractory & Stone Crushers'],
      },
      {
        slug: 'ranchi',
        name: 'Ranchi',
        description: 'Industrial conveyor rollers and idlers.',
        industrialFocus: 'Heavy engineering enterprises, mining PSU procurement offices, Namkum/Tatisilwai industrial estates and stone crushers.',
        hubs: ['Tatisilwai Industrial Area', 'Namkum & Kokar Industrial Zone', 'Hatia Heavy Engineering Belt', 'Ramgarh-Ranchi Corridor'],
        sectors: ['Mining PSU & EPC Procurement', 'Heavy Engineering Units', 'Stone Crusher & Aggregate', 'Bauxite & Mineral Handling'],
      },
      {
        slug: 'bokaro',
        name: 'Bokaro',
        description: 'Conveyor components for steel and bulk material handling.',
        industrialFocus: 'Major public-sector steelworks, BIADA industrial estate, cement grinding units and Chandrapura/Tenughat power stations.',
        hubs: ['Bokaro Industrial Area (BIADA)', 'Balidih Industrial Estate', 'Chandrapura & Bermo Coal Belt', 'Chas'],
        sectors: ['Integrated Steel Works', 'Thermal Power Coal Belts', 'Slag Cement & Refractories', 'Coal Washeries & Sidings'],
      },
    ],
  },
  {
    id: 'madhya-pradesh',
    stateName: 'Madhya Pradesh',
    heading: 'Conveyor Roller Manufacturer in Madhya Pradesh',
    corridorTagline: 'Singrauli Energy Hub, Satna-Rewa Cement Belt & Indore Industrial Corridor',
    intro:
      'Sony Engineers supplies MS conveyor rollers, carrying & impact idlers, conveyor frames and pulleys across Madhya Pradesh’s coal power plants, cement clusters and industrial estates.',
    logisticsHighlight:
      'Fast central India highway transit directly from Anand, Gujarat to Indore, Pithampur, Katni, Satna, Rewa and Singrauli.',
    dispatchTimeline: '2–4 Days Direct Road Dispatch',
    operatingConditions:
      'Dust-sealed bearings and heavy-wall MS shells built for limestone cement plants, thermal power coal handling and marble/bauxite mines.',
    keyIndustries: [
      {
        id: 'mp-cement',
        name: 'Satna, Rewa & Maihar Cement Corridor',
        description:
          'Heavy-duty carrying rollers, return idlers, troughing frames and drive pulleys engineered for central India’s highest-density cement cluster.',
        image: IMG_FACTORY,
        applications: [
          'Limestone quarry to plant belts',
          'Clinker & gypsum transfer lines',
          'High-dust kiln & packing conveyors',
        ],
      },
      {
        id: 'mp-power',
        name: 'Singrauli Coal & Super Thermal Power Plants',
        description:
          'Heavy-duty impact rollers, ceramic coated pulleys and self-aligning idlers designed for NCL coalfields and mega power stations.',
        image: IMG_IMPACT,
        applications: [
          'Opencast coal crushing & CHP lines',
          'Long-distance overland coal belts',
          'Ash & lignite transfer conveyors',
        ],
      },
      {
        id: 'mp-minerals',
        name: 'Katni Limestone, Bauxite & Mineral Processing',
        description:
          'Abrasion-resistant steel rollers, crusher jaws, springs and wire mesh for lime kilns, marble quarries and refractory units.',
        image: IMG_FRAME,
        applications: [
          'Lime & dolomite crushing lines',
          'Bauxite & refractory clay belts',
          'Marble & aggregate screening plants',
        ],
      },
      {
        id: 'mp-indore',
        name: 'Indore & Pithampur Manufacturing & OEMs',
        description:
          'Precision MS, nylon and rubber-lagged rollers plus industrial gears supporting central India’s engineering, agro and logistics units.',
        image: IMG_ROLLERS,
        applications: [
          'Pithampur & Sanwer Road factories',
          'Soya, grain & agro bulk conveyors',
          'OEM conveyor & crusher builders',
        ],
      },
    ],
    cities: [
      {
        slug: 'singrauli',
        name: 'Singrauli',
        description: 'Conveyor rollers for coal and power-related material handling.',
        industrialFocus: 'India’s energy capital with giant opencast coal mines, super thermal power stations and aluminium smelters.',
        hubs: ['Waidhan Industrial Zone', 'Vindhyanagar & Shaktinagar', 'Jayant & Nigahi Coal Belt', 'Mahan & Sasan Power Corridor'],
        sectors: ['Super Thermal Power CHP', 'Opencast Coal Mining', 'Aluminium Smelter Belts', 'Overland Bulk Coal Conveyors'],
      },
      {
        slug: 'satna',
        name: 'Satna',
        description: 'Conveyor idlers and rollers for cement and mineral handling.',
        industrialFocus: 'Major cement and limestone hub including Maihar, Bela and Satna integrated cement plants.',
        hubs: ['Satna Cement Belt', 'Maihar Industrial Corridor', 'Sajjanpur & Bela', 'Satna Industrial Area'],
        sectors: ['Integrated Cement Plants', 'Limestone Mining & Crushing', 'Clinker & Coal Handling', 'Captive Power Plants'],
      },
      {
        slug: 'rewa',
        name: 'Rewa',
        description: 'Industrial conveyor rollers and material handling components.',
        industrialFocus: 'Integrated cement factories, limestone quarries and Chorhata industrial units in the Vindhya region.',
        hubs: ['Chorhata Industrial Area', 'Naubasta & Bela Cement Zone', 'Rewa-Satna Highway Belt', 'Mauganj Quarry Belt'],
        sectors: ['Cement Manufacturing Plants', 'Limestone & Stone Crushers', 'Bulk Material Conveyors', 'Infrastructure Projects'],
      },
      {
        slug: 'katni',
        name: 'Katni',
        description: 'Conveyor rollers for mineral processing applications.',
        industrialFocus: 'Famous lime city with dense limestone, dolomite, bauxite, marble and refractory mineral processing plants.',
        hubs: ['Kymore Cement Corridor', 'Katni Lime & Mineral Belt', 'Sleemanabad Marble Zone', 'Lamtara Industrial Area'],
        sectors: ['Limestone & Lime Kilns', 'Bauxite & Refractory Units', 'Cement & Mineral Crushing', 'Marble & Aggregate Plants'],
      },
      {
        slug: 'indore',
        name: 'Indore',
        description: 'Industrial conveyor rollers, idlers and pulleys.',
        industrialFocus: 'Pithampur, Sanwer Road and Dewas industrial corridors with OEMs, agro processors and infrastructure contractors.',
        hubs: ['Pithampur Industrial Area', 'Sanwer Road Industrial Belt', 'Dewas & Rau Corridor', 'Palda & Lasudia'],
        sectors: ['OEM & Engineering Factories', 'Agro, Soya & Grain Handling', 'Stone Crusher & Infra Plants', 'Warehousing & Automation'],
      },
    ],
  },
  {
    id: 'andhra-pradesh',
    stateName: 'Andhra Pradesh',
    heading: 'Conveyor Idler Supplier in Andhra Pradesh',
    corridorTagline: 'Visakhapatnam Steel & Port Corridor plus Rayalaseema Cement & Limestone Belt',
    intro:
      'Sony Engineers supplies heavy-duty MS conveyor rollers, impact idlers, frames, rubber & ceramic lagged pulleys and spares across Andhra Pradesh’s coastal ports, steelworks and cement clusters.',
    logisticsHighlight:
      'Scheduled pan-India freight from Anand, Gujarat directly to Visakhapatnam, Kurnool and Kadapa industrial facilities.',
    dispatchTimeline: '4–5 Days Insured Road Dispatch',
    operatingConditions:
      'Corrosion-protected HDPE & coated MS rollers for coastal Visakhapatnam ports plus dustproof heavy idlers for Rayalaseema cement quarries.',
    keyIndustries: [
      {
        id: 'ap-port',
        name: 'Visakhapatnam Port, Steel & Bulk Terminals',
        description:
          'High-capacity carrying rollers, heavy head & tail pulleys and corrosion-resistant HDPE rollers for Vizag steelworks and port cargo berths.',
        image: IMG_PULLEY,
        applications: [
          'Visakhapatnam & Gangavaram Port belts',
          'Vizag Steel raw material handling',
          'Coastal coal, iron ore & fertilizer lines',
        ],
      },
      {
        id: 'ap-cement',
        name: 'Rayalaseema Cement & Limestone Clusters',
        description:
          'Dust-sealed MS carrying idlers, impact rollers and reinforced troughing frames serving Kurnool, Nandyal and Kadapa cement corridors.',
        image: IMG_FACTORY,
        applications: [
          'Limestone mine to crusher conveyors',
          'Clinker & cement grinding lines',
          'Gypsum & fly-ash handling belts',
        ],
      },
      {
        id: 'ap-mining',
        name: 'Barytes, Dolomite, Quartz & Stone Quarries',
        description:
          'Heavy impact rollers, self-aligning idlers, crusher jaws and wire mesh built for abrasive mineral extraction in Kadapa and Kurnool.',
        image: IMG_IMPACT,
        applications: [
          'Mangampet barytes & mineral mines',
          'Limestone & dolomite crushers',
          'Aggregate & highway quarry plants',
        ],
      },
      {
        id: 'ap-power',
        name: 'Thermal Power, Pharma & Industrial Parks',
        description:
          'Coal handling rollers, return idlers and industrial gearboxes for coastal thermal plants and APIIC industrial estates.',
        image: IMG_GEARS,
        applications: [
          'Thermal power plant CHP lines',
          'APIIC Atchutapuram & Parawada plants',
          'Bulk chemical & cargo handling',
        ],
      },
    ],
    cities: [
      {
        slug: 'visakhapatnam',
        name: 'Visakhapatnam',
        description: 'Conveyor rollers for industrial and bulk material handling.',
        industrialFocus: 'Integrated steelworks, Visakhapatnam & Gangavaram bulk ports, refineries and Atchutapuram/Autonagar industrial zones.',
        hubs: ['Visakhapatnam & Gangavaram Ports', 'Vizag Steel & Gajuwaka Belt', 'Atchutapuram SEZ', 'Autonagar & Parawada'],
        sectors: ['Port Bulk Coal & Ore Terminals', 'Integrated Steel Manufacturing', 'Thermal Power & Refineries', 'Corrosion-Resistant Coastal Belts'],
      },
      {
        slug: 'kurnool',
        name: 'Kurnool',
        description: 'Conveyor rollers for mining and mineral processing.',
        industrialFocus: 'Dense limestone, dolomite, cement manufacturing and stone crushing cluster across Kurnool and Nandyal.',
        hubs: ['Orvakal Industrial Hub', 'Nandyal & Betamcherla Belt', 'Kurnool APIIC Industrial Area', 'Dhone Mineral Zone'],
        sectors: ['Cement & Limestone Plants', 'Dolomite & Slab Quarries', 'Stone Crusher & Aggregate', 'Mineral Beneficiation Lines'],
      },
      {
        slug: 'kadapa',
        name: 'Kadapa',
        description: 'Conveyor idlers and rollers for industrial material handling.',
        industrialFocus: 'Integrated cement corridor (Yerraguntla/Chilamkur), barytes mines and heavy limestone processing.',
        hubs: ['Yerraguntla Cement Corridor', 'Kopparthy Industrial Park', 'Mangampet Barytes Belt', 'Kadapa APIIC Zone'],
        sectors: ['Integrated Cement Factories', 'Barytes & Limestone Mining', 'Thermal Power Coal Conveyors', 'Aggregate & Crusher Plants'],
      },
    ],
  },
  {
    id: 'telangana',
    stateName: 'Telangana',
    heading: 'Conveyor Roller Supplier in Telangana',
    corridorTagline: 'Hyderabad Industrial OEMs, Nalgonda Cement Hub & Ramagundam Coal-Power Belt',
    intro:
      'Sony Engineers supplies MS conveyor rollers, carrying & return rollers, impact idlers, conveyor frames and pulleys across Telangana’s industrial estates, cement plants and coal power corridors.',
    logisticsHighlight:
      'Reliable highway freight from Anand, Gujarat directly to Hyderabad, Nalgonda, Suryapet and Ramagundam industrial sites.',
    dispatchTimeline: '3–4 Days Direct Road Dispatch',
    operatingConditions:
      'High-endurance dustproof idlers and lagged drive pulleys built for Singareni coal belts, Nalgonda cement kilns and Hyderabad OEM factories.',
    keyIndustries: [
      {
        id: 'tg-oem',
        name: 'Hyderabad EPC Contractors & Industrial OEMs',
        description:
          'Custom-drawn MS, nylon and rubber-lagged rollers, troughing frames and gearboxes for Jeedimetla, Patancheru, Balanagar and Pashamylaram units.',
        image: IMG_ROLLERS,
        applications: [
          'EPC & turnkey plant contractors',
          'Crusher & conveyor OEM factories',
          'Granite & ready-mix concrete plants',
        ],
      },
      {
        id: 'tg-cement',
        name: 'Nalgonda & Huzurnagar Cement Corridor',
        description:
          'Heavy-duty carrying idlers, return rollers and rubber-lagged pulleys built for Telangana’s high-capacity cement and limestone cluster.',
        image: IMG_FACTORY,
        applications: [
          'Limestone crushing & kiln feed',
          'Clinker & slag conveying belts',
          'Continuous 24/7 cement packing lines',
        ],
      },
      {
        id: 'tg-coal',
        name: 'Ramagundam Coal Mines & Super Thermal Power',
        description:
          'Heavy impact rollers, ceramic coated drive pulleys and self-aligning idlers engineered for Singareni coal belts and NTPC power stations.',
        image: IMG_IMPACT,
        applications: [
          'Singareni coal handling plants',
          'Super thermal power CHP conveyors',
          'Fertilizer & bulk material transfer',
        ],
      },
      {
        id: 'tg-spares',
        name: 'Quarry, Aggregate & Industrial Spare Parts',
        description:
          'Complete replacement conveyor frames, springs, J-hooks, jaws and vibrating screen wire mesh for granite and aggregate plants.',
        image: IMG_GEARS,
        applications: [
          'Granite & basalt stone crushers',
          'Bulk warehouse & rice mill belts',
          'Rapid plant maintenance spares',
        ],
      },
    ],
    cities: [
      {
        slug: 'hyderabad',
        name: 'Hyderabad',
        description: 'Industrial conveyor rollers and idler assemblies.',
        industrialFocus: 'Patancheru, Jeedimetla, Balanagar, Pashamylaram and Cherlapally OEM factories, EPC offices and granite crushers.',
        hubs: ['Patancheru & Pashamylaram IDA', 'Jeedimetla & Balanagar', 'Cherlapally & Nacharam', 'Tandur Cement Corridor'],
        sectors: ['EPC & Material Handling OEMs', 'Pharma & Chemical Utilities', 'Granite & Aggregate Crushers', 'Cement & Infra Procurement'],
      },
      {
        slug: 'nalgonda',
        name: 'Nalgonda',
        description: 'Conveyor rollers for cement and mineral handling applications.',
        industrialFocus: 'Major cement and limestone manufacturing belt spanning Miryalaguda, Kodad, Huzurnagar and Mattampally.',
        hubs: ['Miryalaguda & Huzurnagar Belt', 'Mattampally Cement Cluster', 'Nalgonda Industrial Area', 'Suryapet-Kodad Corridor'],
        sectors: ['Integrated Cement Plants', 'Limestone Mining & Crushing', 'Clinker & Gypsum Conveyors', 'Rice & Agro Bulk Handling'],
      },
      {
        slug: 'ramagundam',
        name: 'Ramagundam',
        description: 'Conveyor rollers for coal and power-related material handling.',
        industrialFocus: 'Singareni coalfields, NTPC super thermal power plant, RFCL fertilizer complex and Peddapalli cement belts.',
        hubs: ['Ramagundam Coal Belt (SCCL)', 'NTPC Super Thermal Corridor', 'RFCL Fertilizer Zone', 'Peddapalli & Basantnagar'],
        sectors: ['Thermal Power Coal Handling', 'Opencast Coal Mining & CHP', 'Fertilizer Bag & Bulk Belts', 'Cement & Fly-Ash Conveyors'],
      },
    ],
  },
];

export const TOTAL_INDIA_CITIES = INDIA_STATE_COVERAGE.reduce(
  (sum, state) => sum + state.cities.length,
  0
);

export function getStateBySlug(stateSlug: string): StateCoverage | undefined {
  return INDIA_STATE_COVERAGE.find((s) => s.id === stateSlug.toLowerCase());
}

export function getCityBySlug(
  stateSlug: string,
  citySlug: string
): { state: StateCoverage; city: CityCoverage } | undefined {
  const state = getStateBySlug(stateSlug);
  if (!state) return undefined;
  const city = state.cities.find((c) => c.slug === citySlug.toLowerCase());
  if (!city) return undefined;
  return { state, city };
}
