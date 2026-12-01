/* =============================================
   SUPERTECH KAIZEN — CATALOGUE, SPECS & UI LOGIC
   ============================================= */

const PRODUCT_SPECS = {
  'submersible-motors': {
    title: 'Submersible Motors (3"–10" 50/60 Hz)',
    category: 'Motors & Spare Parts',
    quoteCategory: 'Submersible Motors & Spare Parts',
    image: 'productimages/drawings/v4-borewell-submersible.png',
    contain: true,
    pdf: 'datasheets/supertech-export-catalogue-5060hz-motor.pdf',
    pdfLabel: 'Motor Export Catalogue (34p)',
    summary: 'Oil-lubricated and water-lubricated rewindable submersible motors from 3" to 10" engineered to NEMA coupling standards for 50 Hz and 60 Hz installations.',
    specs: [
      ['Frame Sizes', '3", 4", 5", 6", 7", 8", 9" & 10" Rewindable'],
      ['Power Range', '0.25 kW – 150 kW (0.33 HP – 200 HP)'],
      ['Frequency & Voltage', '50 Hz (220–230V 1PH / 380–415V 3PH) & 60 Hz (230V 1PH / 230–460V 3PH)'],
      ['Protection & Insulation', 'IP68 / IP58 · Class B Insulation · Polywrapped / Dual-Coated Enamelled'],
      ['Materials', 'SS304 Stator Shell · SS420 / SS431 Rotor Shaft · FG-200 Cast Iron / SS Cladding'],
      ['Max Immersion & Temp', 'Up to 350 m (6"–10"), 250 m (4"), 100 m (3") · Max Fluid Temp 35°C'],
      ['Cable Length', '3 m Standard (3-Core / 4-Core EPR or PVC)']
    ],
    highlights: [
      'NEMA standard splined shaft coupling & axial thrust bearings (1,500 N up to 60,000 N)',
      'Includes full 50 Hz & 60 Hz submersible cable selection charts',
      'Exploded parts drawings and rewindable serviceability for every frame size'
    ]
  },
  'submersible-pumps': {
    title: 'Submersible Pumps',
    category: 'Pumps',
    quoteCategory: 'Submersible Pumps',
    image: 'productimages/Submersible Pumps.jpeg',
    drawing: 'productimages/drawings/sewage-submersible.png',
    pdf: 'datasheets/supertech-export-catalogue-5060hz-motor.pdf',
    pdfLabel: 'Motor & Pumpset Catalogue',
    summary: 'High-efficiency submersible pumpsets for municipal water supply, dewatering, drainage, and wastewater management across UAE & GCC.',
    specs: [
      ['Drive Compatibility', '3"–10" Water & Oil Lubricated Submersible Motors (50/60 Hz)'],
      ['Protection Rating', 'IP68 Continuous Submersion'],
      ['Voltage Tolerance', '+6% / -10% Allowable Voltage Variation'],
      ['Starts Per Hour', 'Up to 30 Starts/hr (3"–6") · 20 Starts/hr (7"–10")'],
      ['Mounting', 'Vertical / Horizontal Operation']
    ],
    highlights: [
      'Corrosion-resistant SS304 shell and SS420/431 drive shaft',
      'Full OEM spare parts inventory stocked in Sharjah, UAE'
    ]
  },
  'borewell-submersible': {
    title: 'Borewell Submersible Pumps (V3–V8)',
    category: 'Pumps',
    quoteCategory: 'Submersible Pumps',
    image: 'productimages/Borewell Submersible Pumps.jpeg',
    drawing: 'productimages/drawings/v6-borewell-submersible.png',
    pdf: 'datasheets/supertech-export-catalogue-5060hz-motor.pdf',
    pdfLabel: '50/60 Hz Motor Catalogue',
    summary: 'Multistage V3, V4, V5, V6, and V8 borewell submersible pumpsets paired with rewindable motors for deep-well extraction in arid GCC conditions.',
    specs: [
      ['Borewell Series', 'V3 (3"), V4 (4"), V5 (5"), V6 (6"), V8 (8")'],
      ['Power Range', '0.37 kW – 75 kW (0.5 HP – 100 HP)'],
      ['Immersion Depth', '100 m (V3) · 250 m (V4) · 350 m (V5–V8)'],
      ['Coupling Standard', 'NEMA Standard Spline Coupling'],
      ['Components Stocked', 'V4/V6 Bowls, Impellers, Diffusers, NRVs, Couplings & Housings']
    ],
    highlights: [
      'Available in Cast Iron and Stainless Steel hydraulic stages',
      'Backed by V4/V6/SP-series replacement spare parts in stock'
    ]
  },
  'ball-valves': {
    title: 'SKBV Series Ball Valves (2-Pc & 3-Pc)',
    category: 'Valves & Fittings',
    quoteCategory: 'Valves & Fittings',
    image: 'productimages/Valves/Ball Valves.jpeg',
    drawing: 'productimages/drawings/ball-valve.png',
    pdf: 'datasheets/ball-valves.pdf',
    pdfLabel: 'SKBV Ball Valves Datasheet',
    summary: 'Two-piece & three-piece floating ball valves engineered for HVAC, industrial process lines, oil & gas, and water/wastewater plants.',
    specs: [
      ['Series & Construction', 'SKBV Series · 2-Piece & 3-Piece (Full & Reduced Bore)'],
      ['Size Range', 'DN 15 – DN 200 (1/2" to 8" NPS)'],
      ['Pressure Classes', 'Class #150 (20 bar) · Class #300 (51 bar) · Class #800 (136 bar)'],
      ['Body Materials', 'Cast Iron (A126 CI) · Carbon Steel (A216 WCB) · SS (CF8 / CF8M)'],
      ['Seats & Seals', 'Virgin PTFE / RPTFE · Mirror-Finished SS Ball · Anti-Static & Fire-Safe'],
      ['End Connections', 'Flanged (ASME B16.5), BSPT / NPT Threaded, Socket Weld'],
      ['Standards & Testing', 'ISO 17292 · ASME B16.10 · ISO 5208 / API 598 · ISO 5211 Actuator Pad']
    ],
    highlights: [
      'Blowout-proof SS stem with pad-lockable lever or pneumatic/electric actuator option',
      'CED coated Cast Iron & WCB bodies for corrosion protection'
    ]
  },
  'butterfly-valves': {
    title: 'SKBF Series Butterfly Valves',
    category: 'Valves & Fittings',
    quoteCategory: 'Valves & Fittings',
    image: 'productimages/Valves/Butterfly valves.jpeg',
    drawing: 'productimages/drawings/butterfly-valve.png',
    pdf: 'datasheets/butterfly-valve.pdf',
    pdfLabel: 'SKBF Butterfly Valve Datasheet',
    summary: 'Compact wafer-type quarter-turn butterfly valves with triple stem sealing and CED corrosion-resistant coating for water utility and HVAC systems.',
    specs: [
      ['Series & Style', 'SKBF Series · Wafer Type Quarter-Turn'],
      ['Size Range', 'DN 40 – DN 300 (1½" to 12")'],
      ['Pressure Ratings', 'PN10 (10 bar max working) & PN16 (16 bar max working)'],
      ['Max Working Temp', '110°C (230°F)'],
      ['Body & Disc', 'Cast Iron / Ductile Iron Body · DI, CF8, CF8M or Al-Bronze Disc'],
      ['Liner & Stem', 'EPDM / Nitrile / Viton Liner · EN8, SS410 or SS304 Shaft'],
      ['Standards & Testing', 'EN 593 / ISO 5752 · ISO 5211 Mounting · ISO 5208 / API 598 / EN 12266']
    ],
    highlights: [
      'Triple stem O-ring seal prevents external ingress and stem leakage',
      'Available with multi-position flow control lever or gear operator'
    ]
  },
  'gate-valves': {
    title: 'SKGT / SKGL / SKCV Gate, Globe & Check Valves',
    category: 'Valves & Fittings',
    quoteCategory: 'Valves & Fittings',
    image: 'productimages/Valves/Gate Valves.jpeg',
    drawing: 'productimages/drawings/gate-valve.png',
    pdf: 'datasheets/gate-valve.pdf',
    pdfLabel: 'GGC Valves Datasheet (SKGT/SKGL/SKCV)',
    summary: 'Metal-seated flanged and butt-weld Gate (SKGT), Globe (SKGL), and Swing Check (SKCV) valves for high-temperature water, oil & gas, and petrochemical lines.',
    specs: [
      ['Series Covered', 'SKGT Gate (2"–12") · SKGL Globe (2"–10") · SKCV Swing Check (2"–12")'],
      ['Pressure Rating', 'Class #150 (ASME B16.34)'],
      ['Body Materials', 'ASTM A216 WCB · A351 CF8 / CF8M (WC6, WC9, LCB/LCC on request)'],
      ['Working Temp Range', '-29°C to 425°C (WCB) · -254°C to 816°C (CF8 / CF8M)'],
      ['Trim Options', 'Trim #2 (SS304), #5 (Stellite 6), #8 (Stellite/SS410), #12 & #16 (SS316)'],
      ['Standards & Testing', 'API 600 / API 623 / API 6D · ASME B16.10 / B16.5 · API 598 / ISO 5208']
    ],
    highlights: [
      'Seal-welded seat rings & T-slot flexible wedge prevent loosening under thermal cycling',
      'Available with handwheel, gearbox, or automated actuators'
    ]
  },
  'mcc-panels': {
    title: 'MCC & Starter Control Panels',
    category: 'Control Panels',
    quoteCategory: 'Control Panels (MCC/PLC/VFD)',
    image: 'productimages/PANELS/MCC panels.jpeg',
    drawing: 'productimages/drawings/mcc-panel.jpg',
    pdf: 'datasheets/panel-board-brochure.pdf',
    pdfLabel: 'Panel Board Brochure (12p)',
    summary: 'Custom-built Motor Control Centers, DOL, Star-Delta, Auto-Transformer (ATS), and LT Feeder Pillar panels manufactured to ISO 9001-2015 standards.',
    specs: [
      ['Power Capacity', '0.5 kW – 11 kW (1-Phase) · 0.5 kW – 445 kW (3-Phase)'],
      ['Operating Voltage', '24 VAC – 500 VAC, 50 Hz / 60 Hz'],
      ['Enclosure Protection', 'IP42 / IP43 / IP51 / IP53 / IP54 / IP55 / IP65 / IP66 (CRC, FRP or Galvanized)'],
      ['Switchgear Brands', 'Schneider Electric · ABB · Siemens · BCH · L&T · Chint · Teknic'],
      ['Protections Included', 'Overload, Underload, Over/Under Voltage (0–60s) & Single-Phase Preventer'],
      ['Metering & Wiring', 'Digital Ammeter (0–800A) & Voltmeter (0–500V) · Copper Power & Control Wiring']
    ],
    highlights: [
      'Powder-coated RAL 7032/2000 cabinets with auto-manual mode and LED indicators',
      'Optional GSM / GPRS / RS-485 telemetry customization'
    ]
  },
  'plc-panels': {
    title: 'PLC & Pump Automation Control Panels',
    category: 'Control Panels',
    quoteCategory: 'Control Panels (MCC/PLC/VFD)',
    image: 'productimages/PANELS/PLC panels.jpeg',
    drawing: 'productimages/drawings/plc-panel.png',
    pdf: 'datasheets/panel-board-brochure.pdf',
    pdfLabel: 'Panel Board Brochure (12p)',
    summary: 'Programmable Logic Controller (PLC) and pumping station automation panels with remote telemetry, dry-run protection, and level sequencing.',
    specs: [
      ['Power Range', '0.5 kW – 324 kW (Three-Phase) / Up to 30 HP (1 & 2-Phase Submersible)'],
      ['Telemetry Options', 'RS-485 Modbus · GSM / GPRS Remote Monitoring'],
      ['Enclosure Grades', 'IP42 to IP66 Weatherproof Powder-Coated CRC / Galvanized / FRP'],
      ['Control Functions', 'Auto/Manual Sequencing, Dry-Run, Phase Failure & Level Interlocks'],
      ['Switchgear', 'Schneider, Siemens, ABB, BCH & L&T Industrial Components']
    ],
    highlights: [
      'Engineered for pump stations, STP/WTP plants, and multi-pump booster skids',
      'Factory tested prior to dispatch'
    ]
  },
  'vfd-panels': {
    title: 'VFD Drive & Soft Starter Panels',
    category: 'Control Panels',
    quoteCategory: 'Control Panels (MCC/PLC/VFD)',
    image: 'productimages/PANELS/VFD panels.jpeg',
    drawing: 'productimages/drawings/vfd-panel.jpeg',
    pdf: 'datasheets/panel-board-brochure.pdf',
    pdfLabel: 'Panel Board Brochure (12p)',
    summary: 'Variable Frequency Drive (VFD) and soft-starter control panels for smooth motor ramp-up, constant pressure control, and significant energy savings.',
    specs: [
      ['Rated Power', '0.5 kW – 324 kW (3-Phase) · Custom High-kW Builds Available'],
      ['Frequency Range', '47–63 Hz Input · 0–400 Hz Output'],
      ['Enclosure Protection', 'IP54 / IP55 / IP65 Forced-Air Cooled Cabinets'],
      ['Protections', 'Overload (120% 1 min / 150% 10s), Underload, Phase Loss & Surge Arresters'],
      ['Applications', 'Constant-Pressure Boosters, HVAC Chilled Water & Industrial Process Pumps']
    ],
    highlights: [
      'Reduces water hammer and mechanical stress on pumps and pipelines',
      'Integrated bypass contactors and copper busbars available'
    ]
  },
  'solar-pumps': {
    title: 'KE100-PV Solar Pumping Systems & Controllers',
    category: 'Solar Systems',
    quoteCategory: 'Solar Pumping Systems',
    image: 'productimages/Solar Pumps.jpeg',
    drawing: 'productimages/SOLAR/Solar pumping systems.jpeg',
    pdf: 'datasheets/solar-pump-solutions.pdf',
    pdfLabel: 'KE100-PV Solar Solutions (13p)',
    summary: 'MPPT solar submersible & surface pump controllers (AC/DC hybrid) with automatic sunrise wake/sunset sleep, boost module support, and GPRS app monitoring.',
    specs: [
      ['Series & Power Range', 'KE100-PV & Solar Controllers · 3.0 HP – 60 HP (2.2 kW – 45 kW)'],
      ['MPPT Efficiency', 'Up to 99% Automatic Maximum Power Point Tracking'],
      ['DC Input Range', '300–750 V MPPT (800 V Max DC) · 80 V Start with PP100-3R2-PV Boost Module'],
      ['AC Hybrid Input', '1-Phase 220V & 3-Phase 220V / 380–440V Auto-Switch'],
      ['Protection Level', 'IP20 / IP54 / IP65 Weatherproof Cabinets · Dry-Run & Tank-Full Auto Stop'],
      ['Remote Monitoring', 'Optional GPRS Module for Mobile App & Web Portal Telemetry']
    ],
    highlights: [
      'Auto-switches seamlessly between PV solar power and AC grid/generator at dusk',
      'Also includes the 7-page Solar Pump Controller Brochure (datasheets/solar-brochure.pdf)'
    ]
  },
  'solar-pv': {
    title: 'Supertech Kaizen SK-TOP N-Type TOPCon Solar PV (570–600 Wp)',
    category: 'Solar Systems',
    quoteCategory: 'Solar Pumping Systems',
    image: 'productimages/SOLAR/Solar PV panels.jpeg',
    pdf: 'datasheets/topcon-solar-pv-570-600wp.pdf',
    pdfLabel: 'SK-TOP 570–600 Wp Datasheet',
    summary: 'High-efficiency 144 half-cut N-type TOPCon dual-glass bifacial photovoltaic modules built for utility, commercial, and solar pumping arrays.',
    specs: [
      ['Power Output Range', '570 Wp – 600 Wp (Up to 780 Wp Bifacial Gain @ 30% Albedo)'],
      ['Cell Technology', '144 Half-Cut N-Type TOPCon 16BB · Zero LID Loss'],
      ['Module Efficiency', '22.08% – 23.22% (Up to 23.3%) · Bifaciality 80 ± 5%'],
      ['Electrical (600 Wp STC)', 'Vmpp 44.21 V · Impp 13.57 A · Voc 53.80 V · Isc 14.09 A'],
      ['Max System Voltage', '1500 VDC (IEC & UL) · Operating Temp -40°C to +85°C'],
      ['Mechanical & Load', '2278 × 1134 × 33 mm · 31.3 kg · IP68 J-Box · 5400 Pa Snow / 2400 Pa Wind'],
      ['Warranty', '12-Year Product Warranty · 30-Year Linear Power Warranty (87.4% @ 30 yrs)']
    ],
    highlights: [
      'Tempered 2.0 mm dual ARC glass with anodized frame for harsh desert environments',
      'Low temperature coefficient (-0.32%/°C) maximizes yield in high GCC ambient heat'
    ]
  },
  'submersible-cables': {
    title: 'Submersible & Industrial Pump Cables',
    category: 'Pipes & Cables',
    quoteCategory: 'Cables',
    image: 'productimages/CABLES/Submersible cables.jpeg',
    drawing: 'productimages/drawings/submersible-cable.png',
    pdf: 'datasheets/supertech-export-catalogue-5060hz-motor.pdf',
    pdfLabel: 'Motor & Cable Sizing Charts',
    summary: '3-core and 4-core EPR/PVC insulated flat & round submersible motor cables sized for 1-phase 220/230V and 3-phase 230/380/415/460V drops.',
    specs: [
      ['Conductor Sizes', '1.5 mm² to 150 mm² Copper Conductors'],
      ['Configurations', '3-Core & 4-Core (with Dedicated Earth) · EPR / PVC Insulation'],
      ['Standard Motor Lead', '3 m Factory Lead · Custom Drop Lengths Cut to Order'],
      ['Voltage Drop Design', 'Sized for ≤3% Voltage Drop Across 50 Hz & 60 Hz Pump Sets']
    ],
    highlights: [
      'Full 50 Hz & 60 Hz cable sizing charts available in the Motor Export Catalogue (pp. 61–65)'
    ]
  },
  'spares-impellers': {
    title: 'Impellers, Diffusers & Bowls (V4 / V6 / SP Series)',
    category: 'Motors & Spare Parts',
    quoteCategory: 'Submersible Motors & Spare Parts',
    image: 'productimages/spare-parts/IMPELLERS.png',
    contain: true,
    pdf: 'datasheets/supertech-export-catalogue-5060hz-motor.pdf',
    pdfLabel: 'Exploded Parts Catalogue',
    summary: 'Precision-balanced impellers, diffusers, SP-4/SP-5/SP-8.5 bowls, and V4/V6 pump stage housings for rapid pump overhaul and refurbishment.',
    specs: [
      ['Parts Stocked', 'Impellers (Front/Back), Diffusers, V4/V6 Top & First Bowls, SP-4/5/8.5 Bowls'],
      ['Series Coverage', 'V4, V6, SP-4, SP-5 & SP-8.5 Submersible Stages'],
      ['Additional Components', 'V4-NRV Check Valves, Strainers, Flanges & Pressure Cups']
    ],
    highlights: [
      'Direct OEM fit for borewell and multistage centrifugal pumpsets',
      'Click the "Motors & Spare Parts" tab to browse all 37 stocked spare part photos'
    ]
  },
  'spares-seals': {
    title: 'Mechanical Seals, Bearings & Bushes',
    category: 'Motors & Spare Parts',
    quoteCategory: 'Submersible Motors & Spare Parts',
    image: 'productimages/spare-parts/MECHANICAL SEAL - OIL SEAL.png',
    contain: true,
    pdf: 'datasheets/supertech-export-catalogue-5060hz-motor.pdf',
    pdfLabel: 'Motor Assembly Drawings',
    summary: 'Ceramic-carbon mechanical seals, NBR/HBR oil seals, carbon thrust bearings, brass T-bushes, and SS-rubber pump bushes for zero-leakage longevity.',
    specs: [
      ['Seals & Gaskets', 'Mechanical Seals, Oil Seals, SP-5 Gaskets & O-Rings'],
      ['Bearings & Bushes', 'Carbon Thrust Bearings, Carbon Bushes, Brass T-Bushes, SP-46/SP-5 Rubber Bushes'],
      ['Materials', 'Ceramic/Carbon · N.B.R / H.B.R · LTB-4 Brass · S.S. 420 / S.S. 304']
    ],
    highlights: [
      'Matches exploded BOM callouts across 3" to 10" submersible motors'
    ]
  },
  'spares-couplings': {
    title: 'Couplings, Shafts, Hardware & Winding Wire',
    category: 'Motors & Spare Parts',
    quoteCategory: 'Submersible Motors & Spare Parts',
    image: 'productimages/spare-parts/COUPLING.png',
    contain: true,
    pdf: 'datasheets/supertech-export-catalogue-5060hz-motor.pdf',
    pdfLabel: 'Motor Winding & Parts Guide',
    summary: 'NEMA spline couplings (V4, V6-to-V4, V6-to-V6), SS round bars, collets, locking keys, nuts, strainers, and polywrapped/enamelled motor winding wire.',
    specs: [
      ['Couplings & Adapters', 'V4 Coupling, V6-to-V4 IP, V6-to-V6 Coupling, V4 IP & Flanges'],
      ['Shaft & Fasteners', 'SS Round Bars, Collets, Locking Keys, Hex/Dome Nuts & Studs'],
      ['Winding Wire', 'Polywrapped & Dual-Coated Enamelled Submersible Winding Wire']
    ],
    highlights: [
      'Complete motor rewinding and pump assembly hardware stocked in Sharjah'
    ]
  }
};

const SPARE_PARTS = [
  { file: 'BRASS BUSH.png', name: 'Brass Bush', group: 'Bearings & Bushes' },
  { file: 'T-BUSH BRASS.png', name: 'T-Bush Brass', group: 'Bearings & Bushes' },
  { file: 'CARBON BEARING.png', name: 'Carbon Thrust Bearing', group: 'Bearings & Bushes' },
  { file: 'CARBON BUSH.png', name: 'Carbon Bush', group: 'Bearings & Bushes' },
  { file: 'PUMP SS-RUBBER BUSH.png', name: 'Pump SS-Rubber Bush', group: 'Bearings & Bushes' },
  { file: 'SP-46 RUBBER BUSH.png', name: 'SP-46 Rubber Bush', group: 'Bearings & Bushes' },
  { file: 'SP-5 RUBBER BUSH.png', name: 'SP-5 Rubber Bush', group: 'Bearings & Bushes' },
  { file: 'SP5_RUBBER BUSH.png', name: 'SP-5 Rubber Bush (Alt)', group: 'Bearings & Bushes' },
  { file: 'MECHANICAL SEAL - OIL SEAL.png', name: 'Mechanical Seal & Oil Seal', group: 'Seals & Gaskets' },
  { file: 'SP-5 GASKET.png', name: 'SP-5 Gasket', group: 'Seals & Gaskets' },
  { file: 'V6 PRESSURE CUP.png', name: 'V6 Pressure Cup', group: 'Seals & Gaskets' },
  { file: 'IMPELLERS.png', name: 'Pump Impellers', group: 'Hydraulics & Bowls' },
  { file: 'IMPELLER-FRONT.png', name: 'Impeller (Front Profile)', group: 'Hydraulics & Bowls' },
  { file: 'IMPELLER-BACK.png', name: 'Impeller (Back Profile)', group: 'Hydraulics & Bowls' },
  { file: 'DIFFUSER.png', name: 'Stage Diffuser', group: 'Hydraulics & Bowls' },
  { file: 'SP-4 TOP BOWL PART-1.png', name: 'SP-4 Top Bowl (Part 1)', group: 'Hydraulics & Bowls' },
  { file: 'SP-4 TOP BOWL PART-2.png', name: 'SP-4 Top Bowl (Part 2)', group: 'Hydraulics & Bowls' },
  { file: 'SP-5 BOWL.png', name: 'SP-5 Pump Bowl', group: 'Hydraulics & Bowls' },
  { file: 'SP_8-5 FIRST BOWL WITH STRAINER.png', name: 'SP-8.5 First Bowl w/ Strainer', group: 'Hydraulics & Bowls' },
  { file: 'V4 FIRST BOWL.png', name: 'V4 First Bowl', group: 'Hydraulics & Bowls' },
  { file: 'V6 TOP BOWL.png', name: 'V6 Top Bowl', group: 'Hydraulics & Bowls' },
  { file: 'V4 UPPER HOUSING.png', name: 'V4 Upper Housing', group: 'Motor & Pump Housings' },
  { file: 'V6 UPPER HOUSING.png', name: 'V6 Upper Housing', group: 'Motor & Pump Housings' },
  { file: 'V6 LOWER HOUSING.png', name: 'V6 Lower Housing', group: 'Motor & Pump Housings' },
  { file: 'V4-NRV.png', name: 'V4 Non-Return Valve (NRV)', group: 'Hydraulics & Bowls' },
  { file: 'STRAINER.png', name: 'Suction Strainer', group: 'Hydraulics & Bowls' },
  { file: 'COUPLING.png', name: 'Motor-Pump Coupling', group: 'Couplings & Shafts' },
  { file: 'V4 COUPLING.png', name: 'V4 Splined Coupling', group: 'Couplings & Shafts' },
  { file: 'V6 TO V6 COUPLING.png', name: 'V6-to-V6 Coupling', group: 'Couplings & Shafts' },
  { file: 'V4 IP.png', name: 'V4 Intermediate Piece (IP)', group: 'Couplings & Shafts' },
  { file: 'V6 TO V4 IP.png', name: 'V6-to-V4 Intermediate Piece', group: 'Couplings & Shafts' },
  { file: 'FLANGES.png', name: 'Pump & Motor Flanges', group: 'Couplings & Shafts' },
  { file: 'COLLET.png', name: 'Impeller Collet', group: 'Hardware & Winding' },
  { file: 'LOCKING KEY.png', name: 'Shaft Locking Key', group: 'Hardware & Winding' },
  { file: 'NUT.png', name: 'SS Hex & Lock Nuts', group: 'Hardware & Winding' },
  { file: 'ROUND BAR.png', name: 'Stainless Steel Round Bar', group: 'Hardware & Winding' },
  { file: 'WINDING WIRE.png', name: 'Submersible Winding Wire', group: 'Hardware & Winding' }
];

const TECHNICAL_DRAWINGS = [
  { file: 'v3-borewell-submersible.png', name: 'V3 (3") Borewell Submersible Drawing', group: 'Borewell Motors & Pumps', pdf: 'datasheets/supertech-export-catalogue-5060hz-motor.pdf' },
  { file: 'v4-borewell-submersible.png', name: 'V4 (4") Borewell Submersible Drawing', group: 'Borewell Motors & Pumps', pdf: 'datasheets/supertech-export-catalogue-5060hz-motor.pdf' },
  { file: 'v5-borewell-submersible.png', name: 'V5 (5") Borewell Submersible Drawing', group: 'Borewell Motors & Pumps', pdf: 'datasheets/supertech-export-catalogue-5060hz-motor.pdf' },
  { file: 'v6-borewell-submersible.png', name: 'V6 (6") Borewell Submersible Drawing', group: 'Borewell Motors & Pumps', pdf: 'datasheets/supertech-export-catalogue-5060hz-motor.pdf' },
  { file: 'v8-borewell-submersible.png', name: 'V8 (8") Borewell Submersible Drawing', group: 'Borewell Motors & Pumps', pdf: 'datasheets/supertech-export-catalogue-5060hz-motor.pdf' },
  { file: 'openwell-submersible.jpg', name: 'Openwell Submersible Pump Drawing', group: 'Submersible Pumps' },
  { file: 'sewage-submersible.png', name: 'Sewage Submersible Pump Drawing', group: 'Submersible Pumps' },
  { file: 'centrifugal-monoblock.png', name: 'Centrifugal Monoblock Pump Drawing', group: 'Centrifugal Pumps' },
  { file: 'end-suction-centrifugal.png', name: 'End-Suction Centrifugal Pump Drawing', group: 'Centrifugal Pumps' },
  { file: 'horizontal-split-case.png', name: 'Horizontal Split-Case Pump Drawing', group: 'Centrifugal Pumps' },
  { file: 'vertical-inline.png', name: 'Vertical Inline Pump Drawing', group: 'Centrifugal Pumps' },
  { file: 'self-priming.png', name: 'Self-Priming Pump Drawing', group: 'Centrifugal Pumps' },
  { file: 'pressure-booster.png', name: 'Pressure Booster System Drawing', group: 'Booster & Fire Pumps' },
  { file: 'fire-fighting-pump.png', name: 'Fire Fighting Pump System Drawing', group: 'Booster & Fire Pumps' },
  { file: 'ball-valve.png', name: 'Ball Valve Dimensional Drawing', group: 'Valves', pdf: 'datasheets/ball-valves.pdf' },
  { file: 'butterfly-valve.png', name: 'Butterfly Valve Dimensional Drawing', group: 'Valves', pdf: 'datasheets/butterfly-valve.pdf' },
  { file: 'gate-valve.png', name: 'Gate Valve Dimensional Drawing', group: 'Valves', pdf: 'datasheets/gate-valve.pdf' },
  { file: 'nrv-valve.png', name: 'Non-Return (Check) Valve Drawing', group: 'Valves', pdf: 'datasheets/gate-valve.pdf' },
  { file: 'pneumatic-valve.jpg', name: 'Pneumatic Actuated Valve Drawing', group: 'Valves' },
  { file: 'mcc-panel.jpg', name: 'MCC Control Panel Layout Drawing', group: 'Control Panels', pdf: 'datasheets/panel-board-brochure.pdf' },
  { file: 'plc-panel.png', name: 'PLC Automation Panel Drawing', group: 'Control Panels', pdf: 'datasheets/panel-board-brochure.pdf' },
  { file: 'vfd-panel.jpeg', name: 'VFD Drive Panel Layout Drawing', group: 'Control Panels', pdf: 'datasheets/panel-board-brochure.pdf' },
  { file: 'hdpe-pipe.jpg', name: 'HDPE Pipe Profile & Spec Drawing', group: 'Pipes & Cables' },
  { file: 'pvc-pipe.jpg', name: 'PVC Pipe Dimensions Drawing', group: 'Pipes & Cables' },
  { file: 'cpvc-pipe.jpg', name: 'CPVC Pipe Dimensions Drawing', group: 'Pipes & Cables' },
  { file: 'submersible-cable.png', name: 'Submersible Cable Cross-Section', group: 'Pipes & Cables', pdf: 'datasheets/supertech-export-catalogue-5060hz-motor.pdf' },
  { file: 'industrial-cable.png', name: 'Industrial Power Cable Cross-Section', group: 'Pipes & Cables' }
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildDynamicGalleryCards() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  const frag = document.createDocumentFragment();

  SPARE_PARTS.forEach((part, idx) => {
    const id = 'spare-' + idx;
    PRODUCT_SPECS[id] = {
      title: part.name,
      category: 'Motors & Spare Parts · ' + part.group,
      quoteCategory: 'Submersible Motors & Spare Parts',
      image: 'productimages/spare-parts/' + part.file,
      contain: true,
      pdf: 'datasheets/supertech-export-catalogue-5060hz-motor.pdf',
      pdfLabel: 'Motor & Parts Catalogue',
      summary: `${part.name} (${part.group}) — genuine OEM replacement component stocked in Sharjah, UAE for rapid maintenance and pump/motor overhaul.`,
      specs: [
        ['Component Name', part.name],
        ['Subsystem', part.group],
        ['Compatibility', '3"–10" Submersible Motors & V4/V6/SP Borewell Pumps'],
        ['Availability', 'In Stock — Sharjah, UAE (GCC-Wide Dispatch)']
      ],
      highlights: [
        'Precision-machined to OEM tolerances for reliable field replacement',
        'Available individually or as complete overhaul kits'
      ]
    };

    const card = document.createElement('article');
    card.className = 'product-card';
    card.dataset.category = 'spares';
    card.dataset.all = 'hide';
    card.dataset.specId = id;
    card.setAttribute('role', 'listitem');
    card.style.display = 'none';
    card.innerHTML = `
      <div class="product-card-image contain">
        <img src="productimages/spare-parts/${escapeHtml(part.file)}" alt="${escapeHtml(part.name)}" loading="lazy"/>
        <span class="product-card-tag">${escapeHtml(part.group)}</span>
      </div>
      <div class="product-card-body">
        <h3 class="product-card-title">${escapeHtml(part.name)}</h3>
        <p class="product-card-desc">OEM replacement component for submersible motors and multistage borewell pumps.</p>
        <div class="product-card-actions">
          <span class="product-card-cta">Inspect Part <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></span>
          <a href="datasheets/supertech-export-catalogue-5060hz-motor.pdf" class="product-card-pdf" target="_blank" rel="noopener" title="Open Motor & Parts Catalogue PDF">PDF</a>
        </div>
      </div>`;
    frag.appendChild(card);
  });

  TECHNICAL_DRAWINGS.forEach((dwg, idx) => {
    const id = 'drawing-' + idx;
    PRODUCT_SPECS[id] = {
      title: dwg.name,
      category: 'Technical Drawing · ' + dwg.group,
      quoteCategory: dwg.group.includes('Valve') ? 'Valves & Fittings' : dwg.group.includes('Panel') ? 'Control Panels (MCC/PLC/VFD)' : dwg.group.includes('Pipe') ? 'Pipes & Fittings' : 'Industrial Pumps',
      image: 'productimages/drawings/' + dwg.file,
      contain: true,
      pdf: dwg.pdf || null,
      pdfLabel: dwg.pdf ? 'Download Technical Datasheet' : null,
      summary: `Engineering reference drawing for ${dwg.name.replace(' Drawing', '')}. Contact our engineering team for CAD dimensions, flange drilling, or project submittals.`,
      specs: [
        ['Drawing Title', dwg.name],
        ['Equipment Group', dwg.group],
        ['Submittal Support', 'PDF & Engineering Datasheets Available on Request']
      ],
      highlights: [
        'Use the "Request Quote" button to request model-specific dimensional sheets or pump curves'
      ]
    };

    const card = document.createElement('article');
    card.className = 'product-card';
    card.dataset.category = 'drawings';
    card.dataset.all = 'hide';
    card.dataset.specId = id;
    card.setAttribute('role', 'listitem');
    card.style.display = 'none';
    card.innerHTML = `
      <div class="product-card-image contain drawing-bg">
        <img src="productimages/drawings/${escapeHtml(dwg.file)}" alt="${escapeHtml(dwg.name)}" loading="lazy"/>
        <span class="product-card-tag">${escapeHtml(dwg.group)}</span>
      </div>
      <div class="product-card-body">
        <h3 class="product-card-title">${escapeHtml(dwg.name)}</h3>
        <p class="product-card-desc">Technical reference drawing and dimensional overview for project engineering submittals.</p>
        <div class="product-card-actions">
          <span class="product-card-cta">View Drawing <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></span>
          ${dwg.pdf ? `<a href="${escapeHtml(dwg.pdf)}" class="product-card-pdf" target="_blank" rel="noopener" title="Download Datasheet PDF">PDF</a>` : ''}
        </div>
      </div>`;
    frag.appendChild(card);
  });

  grid.appendChild(frag);
}

// Modal logic
function openSpecModal(specId, fallbackCard) {
  const modal = document.getElementById('spec-modal');
  if (!modal) return;

  let spec = specId && PRODUCT_SPECS[specId];
  if (!spec && fallbackCard) {
    const title = fallbackCard.querySelector('.product-card-title')?.textContent?.trim() || 'Product Details';
    const desc = fallbackCard.querySelector('.product-card-desc')?.textContent?.trim() || '';
    const tag = fallbackCard.querySelector('.product-card-tag')?.textContent?.trim() || 'Industrial Supply';
    const img = fallbackCard.querySelector('.product-card-image img')?.getAttribute('src') || '';
    const catMap = {
      pumps: 'Industrial Pumps',
      valves: 'Valves & Fittings',
      panels: 'Control Panels (MCC/PLC/VFD)',
      pipes: title.toLowerCase().includes('cable') ? 'Cables' : 'Pipes & Fittings',
      solar: 'Solar Pumping Systems',
      spares: 'Submersible Motors & Spare Parts'
    };
    spec = {
      title,
      category: tag,
      quoteCategory: catMap[fallbackCard.dataset.category] || 'Industrial Pumps',
      image: img,
      contain: fallbackCard.querySelector('.product-card-image')?.classList.contains('contain'),
      summary: desc,
      specs: [
        ['Category', tag],
        ['Supply Region', 'UAE & GCC-Wide Delivery'],
        ['Quality Standard', '100% Authentic OEM Certified Supply']
      ],
      highlights: [
        'Engineering sizing & selection support available via WhatsApp or quote form'
      ]
    };
  }
  if (!spec) return;

  document.getElementById('spec-modal-category').textContent = spec.category;
  document.getElementById('spec-modal-title').textContent = spec.title;
  document.getElementById('spec-modal-summary').textContent = spec.summary;

  const imgEl = document.getElementById('spec-modal-img');
  const mediaWrap = document.getElementById('spec-modal-media');
  imgEl.src = spec.image;
  imgEl.alt = spec.title;
  mediaWrap.classList.toggle('contain', Boolean(spec.contain));

  // Optional toggle between photo & technical drawing when both exist
  const toggleBtn = document.getElementById('spec-modal-toggle-drawing');
  if (spec.drawing) {
    toggleBtn.style.display = 'inline-flex';
    toggleBtn.dataset.mode = 'photo';
    toggleBtn.textContent = 'View Technical Drawing';
    toggleBtn.onclick = () => {
      const showingDrawing = toggleBtn.dataset.mode === 'drawing';
      imgEl.src = showingDrawing ? spec.image : spec.drawing;
      mediaWrap.classList.toggle('contain', !showingDrawing || Boolean(spec.contain));
      toggleBtn.dataset.mode = showingDrawing ? 'photo' : 'drawing';
      toggleBtn.textContent = showingDrawing ? 'View Technical Drawing' : 'View Product Photo';
    };
  } else {
    toggleBtn.style.display = 'none';
  }

  // Specs table
  const tbody = document.getElementById('spec-modal-table-body');
  tbody.innerHTML = (spec.specs || [])
    .map(([k, v]) => `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`)
    .join('');

  // Highlights
  const highlightsEl = document.getElementById('spec-modal-highlights');
  if (spec.highlights && spec.highlights.length) {
    highlightsEl.style.display = 'block';
    highlightsEl.innerHTML = spec.highlights.map(h => `<li>${escapeHtml(h)}</li>`).join('');
  } else {
    highlightsEl.style.display = 'none';
  }

  // PDF button
  const pdfBtn = document.getElementById('spec-modal-pdf');
  if (spec.pdf) {
    pdfBtn.href = spec.pdf;
    pdfBtn.style.display = 'inline-flex';
    pdfBtn.querySelector('span').textContent = spec.pdfLabel || 'Download Datasheet (PDF)';
  } else {
    pdfBtn.style.display = 'none';
  }

  // Quote button
  const quoteBtn = document.getElementById('spec-modal-quote');
  quoteBtn.onclick = () => {
    closeSpecModal();
    prefillQuoteForm(spec.quoteCategory, spec.title);
  };

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeSpecModal() {
  const modal = document.getElementById('spec-modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  const mobileNav = document.getElementById('mobile-nav');
  if (!mobileNav || !mobileNav.classList.contains('open')) {
    document.body.style.overflow = '';
  }
}

function prefillQuoteForm(categoryValue, productTitle) {
  const select = document.getElementById('product');
  const message = document.getElementById('message');
  const contact = document.getElementById('contact');
  if (select && categoryValue) {
    const match = Array.from(select.options).find(opt => opt.text.trim() === categoryValue || opt.value === categoryValue);
    if (match) select.value = match.value || match.text;
  }
  if (message && productTitle) {
    message.value = `Interested in: ${productTitle}. Please share pricing, availability and technical submittal.`;
  }
  if (contact) {
    window.scrollTo({ top: contact.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    setTimeout(() => document.getElementById('fname')?.focus({ preventScroll: true }), 500);
  }
}

// Form handler (kept global for onsubmit="handleFormSubmit(event)")
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submit-quote-btn');
  btn.disabled = true;
  btn.textContent = 'Sending...';
  setTimeout(() => {
    document.getElementById('quote-form').style.display = 'none';
    document.getElementById('form-success').style.display = 'block';
  }, 1200);
}

document.addEventListener('DOMContentLoaded', () => {
  buildDynamicGalleryCards();

  // Navbar scroll & active section tracking
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
    const sections = ['home', 'about', 'products', 'catalogues', 'why', 'brands', 'contact'];
    let cur = 'home';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 120) cur = id;
    });
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  }, { passive: true });

  // Hero BG
  const heroBg = document.getElementById('hero-bg');
  if (document.readyState === 'complete') heroBg?.classList.add('loaded');
  else window.addEventListener('load', () => heroBg?.classList.add('loaded'));

  // Mobile menu
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  function toggleMenu(open) {
    hamburger.classList.toggle('open', open);
    mobileNav.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  hamburger.addEventListener('click', () => toggleMenu(!mobileNav.classList.contains('open')));
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));

  // Product category tabs
  const tabs = document.querySelectorAll('.product-tab');
  const tabNote = document.getElementById('products-tab-note');
  let filterTimers = [];

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const f = tab.dataset.filter;
      filterTimers.forEach(t => clearTimeout(t));
      filterTimers = [];

      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      if (tabNote) {
        if (f === 'spares') {
          tabNote.textContent = 'Showing Submersible Motors (3"–10") and all 37 stocked OEM Spare Parts. Click any part to inspect or download the catalogue.';
          tabNote.style.display = 'block';
        } else if (f === 'drawings') {
          tabNote.textContent = 'Showing 27 Engineering & Dimensional Drawings across pumps, borewell motors, valves, panels, pipes, and cables. Click any drawing to enlarge.';
          tabNote.style.display = 'block';
        } else {
          tabNote.style.display = 'none';
        }
      }

      const cards = document.querySelectorAll('#products-grid .product-card');
      let d = 0;
      cards.forEach(card => {
        const match = f === 'all' ? card.dataset.all !== 'hide' : card.dataset.category === f;
        if (match) {
          card.style.display = '';
          card.classList.remove('visible');
          const delay = Math.min(d, 260);
          filterTimers.push(setTimeout(() => card.classList.add('visible'), delay));
          d += 25;
        } else {
          card.classList.remove('visible');
          filterTimers.push(setTimeout(() => { card.style.display = 'none'; }, 240));
        }
      });
    });
  });

  // Card click delegation (ignoring direct PDF download clicks)
  const productsGrid = document.getElementById('products-grid');
  if (productsGrid) {
    productsGrid.addEventListener('click', e => {
      if (e.target.closest('a.product-card-pdf')) return;
      const card = e.target.closest('.product-card');
      if (card) openSpecModal(card.dataset.specId, card);
    });
  }

  // Quick Specs buttons in Catalogues section
  document.querySelectorAll('[data-open-spec]').forEach(btn => {
    btn.addEventListener('click', () => openSpecModal(btn.dataset.openSpec));
  });

  // Modal close handlers
  const modal = document.getElementById('spec-modal');
  document.getElementById('spec-modal-close')?.addEventListener('click', closeSpecModal);
  modal?.addEventListener('click', e => { if (e.target === modal) closeSpecModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSpecModal(); });

  // Scroll top
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Intersection observer - reveal
  const ro = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        ro.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el => ro.observe(el));

  // Counter
  const co = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseInt(el.dataset.count, 10);
      if (!target) return;
      const suffix = el.querySelector('.accent')?.outerHTML || '';
      const dur = 1600;
      const start = performance.now();
      function tick(now) {
        const p = Math.min((now - start) / dur, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        el.innerHTML = Math.floor(ease * target) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      co.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => co.observe(el));

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
      }
    });
  });
});
