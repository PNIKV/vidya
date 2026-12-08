const fs = require('fs');
const path = require('path');

const curriculumPath = path.join(__dirname, '..', 'data', 'iti_curriculum.json');
const rawData = JSON.parse(fs.readFileSync(curriculumPath, 'utf8'));

// 25 Modules detailed data
const modulesMeta = [
  // Phase 1
  {
    num: 1,
    icon: '🦺',
    color: '#FF6B35',
    duration: '16 Hours · Practical Workshop',
    overview: 'Master core industrial personal protective equipment, 5S shop floor organization, electrical shock prevention, fire classes, and emergency response procedures.',
    tags: ['PPE & 5S', 'LOTO Safety', 'Fire Extinguishers', 'Shock Rescue'],
    tools: ['Class ABC & CO₂ Fire Extinguishers', '1000V Insulated VDE Hand Tools', 'Digital Earth Resistance Tester', 'Industrial PPE Kit (Gloves, Goggles, Helmet, Boots)', 'Lockout/Tagout (LOTO) Kit'],
    safety: ['Always inspect PPE for wear and tear prior to machine operation.', 'Enforce Lockout/Tagout (LOTO) protocol before servicing any electrical panel.', 'Never use water or foam extinguishers on energized electrical equipment.'],
    projects: [
      { title: 'Shop Floor 5S Audit & Hazard Mapping', desc: 'Conduct a systematic 5S evaluation of a physical workshop, mark hazard zones with BIS compliant color tapes, and set up an emergency response board.' },
      { title: 'LOTO & Electrical Isolation Simulation', desc: 'Execute a verified Lockout/Tagout procedure on a 3-phase industrial machine disconnect switch, verifying zero-energy state with a multimeter.' }
    ],
    quiz: [
      { q: 'Which type of fire extinguisher is strictly prohibited on live electrical circuits?', options: ['Water / Foam type', 'Carbon Dioxide (CO₂)', 'ABC Dry Chemical Powder', 'Clean Agent Halon'], correct: 0, explanation: 'Water conducts electricity and creates an immediate electrocution hazard on live electrical equipment.' },
      { q: 'What does the PASS acronym stand for when operating a fire extinguisher?', options: ['Push, Aim, Squeeze, Sweep', 'Pull, Aim, Squeeze, Sweep', 'Press, Activate, Spray, Stop', 'Point, Alert, Spray, Sweep'], correct: 1, explanation: 'PASS stands for Pull the pin, Aim at the base of the fire, Squeeze the lever, and Sweep side to side.' },
      { q: 'What is the primary objective of a Lockout/Tagout (LOTO) procedure?', options: ['Prevent equipment theft', 'Ensure machinery is clean before maintenance', 'Prevent accidental re-energization during maintenance', 'Speed up machine startup time'], correct: 2, explanation: 'LOTO isolates hazardous energy sources to prevent accidental startup while technicians work on equipment.' }
    ]
  },
  {
    num: 2,
    icon: '🔬',
    color: '#00D4FF',
    duration: '20 Hours · Electronics Lab',
    overview: 'Hands-on electronic component testing, schematic interpretation, signal tracing, digital multimeter measurements, and oscilloscope diagnostics on live and dead circuits.',
    tags: ['Multimeter', 'Oscilloscope', 'Schematic Reading', 'Signal Tracing'],
    tools: ['True-RMS Digital Multimeter', '100 MHz 2-Channel Digital Storage Oscilloscope (DSO)', '0-30V 5A DC Regulated Bench Power Supply', 'DDS Function / Signal Generator', 'Transistor & Component Tester'],
    safety: ['Discharge all high-voltage electrolytic capacitors with a power resistor before probing.', 'Observe DSO ground clip polarity — connecting ground to a non-isolated live rail can short the scope.'],
    projects: [
      { title: 'DC Linear & Switch-Mode Power Supply Testing', desc: 'Measure voltage regulation, ripple voltage with an AC-coupled oscilloscope probe, and load transient response across varying load currents.' },
      { title: 'Systematic Audio Amplifier / Board Signal Tracing', desc: 'Trace a 1 kHz test sine wave from input through pre-amp, filter, and power stage to identify clipped or distorted nodes.' }
    ],
    quiz: [
      { q: 'What mode should a digital multimeter be in to detect an open trace on a PCB?', options: ['Continuity / Resistance mode', 'AC Voltage mode', 'Diode Voltage drop mode', 'Frequency counter mode'], correct: 0, explanation: 'Continuity mode beeps when resistance is near zero; silence indicates an open circuit or broken trace.' },
      { q: 'Why is AC coupling useful when measuring power supply rails on an oscilloscope?', options: ['It doubles the input signal voltage', 'It blocks the DC offset to view small mV ripple noise', 'It protects the scope from AC signals', 'It measures DC polarity'], correct: 1, explanation: 'AC coupling inserts a series capacitor that strips away the DC bias, allowing you to zoom in on mV ripple.' },
      { q: 'What happens if a diode is installed backwards in a reverse polarity protection circuit?', options: ['The diode allows infinite current', 'The circuit will not receive power', 'The voltage doubles', 'The resistor burns out'], correct: 1, explanation: 'A reverse-biased series diode blocks current flow, protecting sensitive downstream ICs from incorrect polarity.' }
    ]
  },
  {
    num: 3,
    icon: '🔌',
    color: '#00FF88',
    duration: '24 Hours · Soldering Lab',
    overview: 'KiCad schematic-to-Gerber workflow, lead-free SMD soldering, stereo microscope rework, hot-air reflow, and pad repair according to IPC-A-610 standards.',
    tags: ['KiCad PCB', 'SMD Soldering', 'Hot Air Rework', 'IPC-A-610'],
    tools: ['Temperature-Controlled Soldering Station', 'Digital Hot Air Rework Station', 'Stereo Inspection Microscope with Boom Stand', 'SMD Tweezers & Solder Wick', 'Kapton Tape & UV Solder Mask'],
    safety: ['Always use an active fume extractor or carbon filter when soldering with leaded or lead-free flux.', 'Avoid touching the hot air nozzle or iron tip — temperatures exceed 350°C.'],
    projects: [
      { title: 'Custom Arduino Shield Design in KiCad', desc: 'Design a schematic, lay out a 2-layer PCB with ground planes and DRC checks, and generate production-ready Gerber and drill files.' },
      { title: 'Fine-Pitch SMD IC Solder & Pad Repair', desc: 'Solder an 0.5mm pitch QFP/SOIC IC under a microscope, clean solder bridges with flux and wick, and bridge a lifted pad with 0.05mm enamel wire.' }
    ],
    quiz: [
      { q: 'What is the role of flux in electrical soldering?', options: ['To cool down the soldering iron tip', 'To remove surface oxidation and promote solder wetting', 'To glue components mechanically before heating', 'To insulate copper traces'], correct: 1, explanation: 'Flux dissolves oxides on metal surfaces, reduces surface tension, and allows molten solder to flow smoothly.' },
      { q: 'Under IPC-A-610 standards, what visual feature characterizes an acceptable solder joint?', options: ['A dull, crumbly, balled-up surface', 'A smooth, shiny or satin concave wetting fillet', 'Excess solder bridging two adjacent pins', 'Dark brown burnt residue covering the pad'], correct: 1, explanation: 'A concave fillet where solder cleanly wets both the component lead and the board pad is the hallmark of a good joint.' },
      { q: 'Why is preheating recommended before hot air SMD rework on multi-layer ground planes?', options: ['To melt the plastic IC packages', 'To prevent board warping and reduce thermal shock', 'To dry out the solder wick', 'To burn off the conformal coating'], correct: 1, explanation: 'Preheating brings the entire substrate to ~100-150°C, preventing localized thermal stress, warping, and pad lifting.' }
    ]
  },
  {
    num: 4,
    icon: '⚙️',
    color: '#FF9E00',
    duration: '16 Hours · Hardware Diagnostics',
    overview: 'Non-destructive product disassembly, exploded mapping, reverse engineering BOMs, failure analysis, and systematic half-split troubleshooting.',
    tags: ['Reverse Engineering', 'BOM Extraction', '5 Whys RCA', 'Teardown'],
    tools: ['Precision Electronic Screwdriver Kit', 'Non-Marring Plastic Spudgers & Picks', 'FLIR / Seek Thermal Imaging Camera', 'Ultrasonic Cleaner', 'Exploded-View Disassembly Mat'],
    safety: ['Disconnect all power sources and discharge high-capacity capacitors before touching internal components.', 'Wear safety glasses when opening spring-loaded or snap-fit enclosures.'],
    projects: [
      { title: 'Commercial Switched-Mode Power Supply Teardown', desc: 'Disassemble a dead SMPS unit, map the component stages (EMI filter, rectifier, PWM controller, MOSFET, optocoupler), and identify the failure point.' },
      { title: 'Thermal Profiling & Short-Circuit Identification', desc: 'Inject 1V into a shorted VCC rail using a current-limited bench supply and locate the overheating component with a thermal imager.' }
    ],
    quiz: [
      { q: 'What is the "Half-Split" method in electronic troubleshooting?', options: ['Cutting a wire harness in half to find a fault', 'Testing at the midpoint of a signal path to isolate the faulty section', 'Replacing half the components on the board', 'Halving the input voltage during testing'], correct: 1, explanation: 'Testing at the midpoint quickly isolates whether the problem lies in the first half or the second half of the circuit.' },
      { q: 'When an IC has a dead short between VCC and GND, what tool quickest reveals the exact shorted component?', options: ['A standard continuity beeper', 'A thermal camera while injecting low voltage with a current-limited supply', 'An oscilloscope measuring ripple', 'A frequency counter'], correct: 1, explanation: 'The shorted component dissipates the injected current as heat, glowing brightly on a thermal camera.' },
      { q: 'What does "Root Cause Analysis (RCA)" aim to discover?', options: ['Who caused the mistake', 'The underlying fundamental reason why a failure occurred', 'How to hide the defect from customers', 'The retail cost of the broken part'], correct: 1, explanation: 'RCA uncovers the fundamental systemic or physical cause to prevent similar failures from ever recurring.' }
    ]
  },
  // Phase 2
  {
    num: 5,
    icon: '📐',
    color: '#9B6BFF',
    duration: '20 Hours · CAD Lab',
    overview: 'Parametric 3D sketching, geometric dimensioning and tolerancing (GD&T), multi-body assemblies, and standard orthographic production drawings.',
    tags: ['Parametric CAD', 'GD&T', 'Solid Modeling', 'STEP/STL'],
    tools: ['CAD Workstation (Autodesk Fusion 360 / FreeCAD)', 'Digital Vernier Caliper (0.01mm)', 'Thread Pitch Gauges (Metric & Imperial)', 'Radius Gauge Set'],
    safety: ['Maintain proper ergonomic posture and eye-rest intervals during extended computer modeling sessions.'],
    projects: [
      { title: 'Reverse Engineering an Injection-Molded Enclosure', desc: 'Measure a physical handheld device with calipers and model a complete parametric snap-fit enclosure with screw bosses.' },
      { title: 'Assembly Modeling of a Geneva Mechanism', desc: 'Create a kinematic multi-body assembly with gears and pins, testing motion limits and interference clearance.' }
    ],
    quiz: [
      { q: 'What is the advantage of fully constraining a 2D sketch in parametric CAD?', options: ['It reduces the file size on disk', 'It prevents unexpected geometric changes when other dimensions are edited', 'It renders the sketch in full color', 'It automatically exports to G-code'], correct: 1, explanation: 'Fully constrained sketches ensure design intent is preserved when parameters or dimensions are updated.' },
      { q: 'In GD&T, what does the true position tolerance symbol control?', options: ['Surface roughness of a face', 'The allowable deviation of a feature’s center from its exact theoretical location', 'The hardness of the material', 'The draft angle for molding'], correct: 1, explanation: 'Position tolerance defines a cylindrical or rectangular zone within which a feature center, axis, or plane can lie.' },
      { q: 'What neutral file format is preferred when exporting 3D CAD models for precision CNC machining?', options: ['STL (mesh format)', 'STEP (ISO 10303 boundary representation)', 'JPEG image', 'DXF 2D drawing'], correct: 1, explanation: 'STEP files preserve true mathematical curves and solid geometry, unlike faceted STL meshes.' }
    ]
  },
  {
    num: 6,
    icon: '🖨️',
    color: '#00D4FF',
    duration: '16 Hours · Additive Lab',
    overview: 'Comprehensive study of FDM, SLA, and SLS printing physics, polymer selection (PLA, PETG, ABS, TPU, Resin), and slicing parameters.',
    tags: ['FDM vs SLA', 'Polymer Science', 'Slicing Profiles', 'Support Algorithms'],
    tools: ['FDM 3D Printer (Direct Drive / Bowden)', 'MSLA Liquid Resin 3D Printer', 'Filament Moisture Meter & Dryer Box', 'Digital Precision Gram Scale'],
    safety: ['Always handle UV resin with nitrile gloves and safety glasses; work inside a well-ventilated enclosure.'],
    projects: [
      { title: 'Filament Tensile & Heat Deflection Comparison', desc: 'Print identical standard dog-bone specimens in PLA, PETG, and ABS, then test strength and temperature limits.' },
      { title: 'SLA High-Precision Jewelry / Gear Printing', desc: 'Orient, support, and print a 0.05mm layer height planetary gear set on an MSLA printer, followed by ultrasonic IPA cleaning and UV curing.' }
    ],
    quiz: [
      { q: 'Which filament material is best suited for flexible gaskets and dampening feet?', options: ['PLA', 'TPU (Thermoplastic Polyurethane)', 'ABS', 'PETG'], correct: 1, explanation: 'TPU is an elastomeric polymer that flexes, stretches, and absorbs vibration without fracturing.' },
      { q: 'Why must ABS filament be printed inside an enclosed heated chamber?', options: ['To prevent toxic UV light from escaping', 'To prevent warping, shrinkage, and layer delamination caused by cool air currents', 'To make the printer run faster', 'To change the color of the plastic'], correct: 1, explanation: 'ABS has a high thermal contraction coefficient; ambient drafts cause severe corner warping and layer splits.' },
      { q: 'What is the primary difference between FDM and SLA 3D printing technologies?', options: ['FDM uses liquid powder while SLA uses hot wire', 'FDM extrudes molten filament layer-by-layer; SLA photopolymerizes liquid resin with light', 'SLA can only print metal objects', 'FDM cannot produce 3-dimensional shapes'], correct: 1, explanation: 'FDM melts and deposits thermoplastic wire; SLA uses a UV laser or LCD mask to cure photosensitive resin.' }
    ]
  },
  {
    num: 7,
    icon: '🖨️',
    color: '#FF6B35',
    duration: '20 Hours · Machine Calibration',
    overview: 'Bed leveling, nozzle calibration, PID temperature tuning, multi-material printing, post-processing, and printer maintenance.',
    tags: ['Bed Tramming', 'PID Tuning', 'Nozzle Maintenance', 'Post-Processing'],
    tools: ['Brass Feeler Gauge Set (0.05 - 0.20mm)', 'Metric Hex Wrenches & Nozzle Sockets', 'Heat Gun & Sanding Sticks', 'Acetone & Ethyl Acetate Vapor Chambers'],
    safety: ['Never stick hands into a moving printer gantry or touch a hot nozzle at 220°C+.'],
    projects: [
      { title: 'Full 3D Printer Tune-Up & First-Layer Calibration', desc: 'Perform manual mechanical tramming, set accurate Z-probe offset, and run automated PID autotune on both bed and hotend.' },
      { title: 'Acetone Vapor Smoothing of ABS Prints', desc: 'Suspend an ABS enclosure prototype in a controlled vapor smoothing chamber to achieve a glossy injection-molded look.' }
    ],
    quiz: [
      { q: 'What does PID tuning on a 3D printer hotend optimize?', options: ['The speed of stepper motor movement', 'Stable and overshoot-free temperature control of the heater block', 'The thickness of the print bed glass', 'The brightness of the status LED'], correct: 1, explanation: 'PID (Proportional, Integral, Derivative) control ensures the hotend reaches and holds set temperatures without oscillation.' },
      { q: 'What is the consequence of having the Z-offset set too close to the print bed?', options: ['The print will fail to stick entirely', 'The nozzle scrapes the bed, causing clicking in the extruder and a clogged hotend', 'The print finishes twice as fast', 'The printer turns off automatically'], correct: 1, explanation: 'Too low Z-offset chokes filament flow, causing backpressure, extruder gear grinding, and bed scratches.' },
      { q: 'Which nozzle material should be chosen when printing abrasive filaments like carbon-fiber or glow-in-the-dark PLA?', options: ['Standard Brass', 'Hardened Steel or Ruby tipped', 'Pure Aluminum', 'Copper alloy'], correct: 1, explanation: 'Hardened steel or synthetic ruby withstands the extreme abrasive wear caused by carbon fibers and ceramic powders.' }
    ]
  },
  {
    num: 8,
    icon: '⚡',
    color: '#FFD600',
    duration: '18 Hours · Laser & Sheet Lab',
    overview: 'CO₂/Diode laser cutter calibration, focal height setup, kerf compensation, vector cutting vs raster engraving, and sheet metal folding.',
    tags: ['CO₂ Laser', 'Kerf Compensation', 'Vector DXF', 'Fume Exhaust'],
    tools: ['80W Industrial CO₂ Laser Cutter', 'Rotary Attachment for Cylindrical Engraving', 'Heavy-Duty Fume Extraction & Charcoal Filter', 'Sheet Metal Pan & Box Brake', 'Hand Riveter'],
    safety: ['NEVER cut PVC, vinyl, or chlorinated plastics in a laser cutter — it releases deadly chlorine gas and hydrochloric acid which ruins lungs and machines.'],
    projects: [
      { title: 'Precision Acrylic Laser Cut Enclosure with T-Slots', desc: 'Design a laser-cut acrylic instrument case in LightBurn/Inkscape with kerf-compensated finger joints and captive nut slots.' },
      { title: 'Sheet Aluminum Bending & Riveted Chassis', desc: 'Mark out bend allowances, notch corners on a 1.2mm aluminum sheet, bend on a hand brake, and rivet into a sturdy chassis.' }
    ],
    quiz: [
      { q: 'Why is cutting PVC (Polyvinyl Chloride) strictly banned on laser cutters?', options: ['It does not melt at all', 'It produces deadly chlorine gas and corrosive hydrochloric acid', 'It causes the laser mirror to reflect backwards', 'It creates too much light'], correct: 1, explanation: 'Chlorine gas causes fatal respiratory damage to operators and destroys the metallic and optical components of the cutter.' },
      { q: 'What is "Kerf" in laser cutting and CNC machining?', options: ['The color of the cut edge', 'The width of the material removed by the cutting tool/beam', 'The speed at which the laser pulses', 'The power rating of the high voltage tube'], correct: 1, explanation: 'Kerf is the thickness of material vaporized or carved away; parts must be compensated by half the kerf to fit tightly.' },
      { q: 'When bending sheet metal, what does the "K-Factor" represent?', options: ['The thickness of the paint coat', 'The ratio of the neutral axis location to the material thickness', 'The maximum force of the hydraulic ram', 'The melting point of the alloy'], correct: 1, explanation: 'K-factor determines how much the metal stretches in the bend zone, allowing accurate flat pattern layout.' }
    ]
  },
  {
    num: 9,
    icon: '🗜️',
    color: '#00FF88',
    duration: '20 Hours · Tooling & QC Lab',
    overview: 'Designing repeatable production jigs, pogo-pin test fixtures, toggle clamp assemblies, and Go/No-Go inspection gauges.',
    tags: ['Pogo Pin Fixtures', 'Toggle Clamps', 'Go/No-Go Gauges', 'Quality Testing'],
    tools: ['Benchtop Drill Press with Coordinate Table', 'Precision Surface Granite Plate', 'Dial Test Indicator & Magnetic Base', 'Industrial Pogo Pins & Bed-of-Nails PCB', 'Toggle Clamps'],
    safety: ['Always clamp workpieces securely before drilling; never hold metal by hand while drilling.'],
    projects: [
      { title: 'Automated Bed-of-Nails PCB Production Tester', desc: 'Fabricate an acrylic test jig with spring-loaded pogo pins matching test points of an assembled PCB for instant flashing and functional verification.' },
      { title: 'Go/No-Go Plug & Snap Gauge Fabrication', desc: 'Machine and calibrate a custom dual-ended limit gauge to inspect bushing diameters on a high-speed production line.' }
    ],
    quiz: [
      { q: 'What is the primary function of a "Go / No-Go" inspection gauge?', options: ['To measure the exact micrometer dimension of a part', 'To quickly verify if a dimension falls within acceptable upper and lower tolerance limits', 'To sharpen cutting drill bits', 'To count the total number of parts made'], correct: 1, explanation: 'Go/No-Go gauges allow shop floor operators to verify compliance instantly without taking numerical readings.' },
      { q: 'Why are spring-loaded "Pogo Pins" used in electronic manufacturing fixtures?', options: ['To heat up cold solder joints', 'To make temporary, reliable electrical contact with board test pads without soldering', 'To fasten the board permanently to its plastic case', 'To discharge high voltage spikes'], correct: 1, explanation: 'Pogo pins allow fast insertion and testing of boards in seconds on a mass production line.' },
      { q: 'What is the main difference between a "Jig" and a "Fixture"?', options: ['A jig holds the work and guides the tool; a fixture holds the work in position without guiding the tool', 'A jig is made of plastic; a fixture is always metal', 'A fixture moves while a jig is stationary', 'There is no difference'], correct: 0, explanation: 'Jigs guide the cutting tool (e.g. drill bushing); fixtures hold and locate the workpiece in a fixed coordinate reference.' }
    ]
  },
  {
    num: 10,
    icon: '📏',
    color: '#00D4FF',
    duration: '16 Hours · DFM Studio',
    overview: 'Minimizing part count via DFA, draft angles for injection molding, snap-fit mechanics, and anthropometric workplace ergonomics.',
    tags: ['DFM & DFA', 'Draft Angles', 'Snap Fits', 'Ergonomic Design'],
    tools: ['Draft Angle Electronic Gauge', 'Torque Testing Screwdriver', 'Digital Force Gauge (Push/Pull)', 'Ergonomic Assembly Workstation'],
    safety: ['Ensure proper lifting posture and workstation height to prevent repetitive strain injuries (RSI).'],
    projects: [
      { title: 'Product DFA Part-Count Reduction Exercise', desc: 'Analyze a 15-piece mechanical assembly and redesign it into a 4-piece snap-fit unit utilizing living hinges and compliant mechanisms.' },
      { title: 'Cantilever Snap-Fit Stress & Strain Calculation', desc: 'Calculate the maximum allowable deflection for an ABS snap hook to prevent plastic deformation during repeated assembly cycles.' }
    ],
    quiz: [
      { q: 'Why must injection-molded plastic parts incorporate draft angles on vertical walls?', options: ['To make the plastic look shinier', 'To allow the molded part to eject smoothly from the steel mold core without dragging or scuffing', 'To reduce the weight of the part', 'To increase the melting point'], correct: 1, explanation: 'Without draft angles (typically 1° to 2°), friction prevents parts from releasing cleanly from mold cavities.' },
      { q: 'What is the primary principle of Design for Assembly (DFA)?', options: ['Using as many different screw sizes as possible', 'Minimizing the total number of discrete parts and standardizing fasteners', 'Making parts impossible to disassemble', 'Designing solely with metal components'], correct: 1, explanation: 'Fewer parts and self-aligning features drastically cut labor costs, assembly errors, and inventory overhead.' },
      { q: 'What causes sink marks on the cosmetic surface of an injection molded part?', options: ['Excessive draft angle', 'Overly thick internal ribs or bosses that shrink as they cool slower than outer walls', 'Cold mold temperatures', 'Using virgin resin'], correct: 1, explanation: 'Thick sections cool slowly, pulling the outer skin inward due to volumetric shrinkage during curing.' }
    ]
  },
  // Phase 3
  {
    num: 11,
    icon: '🤖',
    color: '#00FF88',
    duration: '24 Hours · Industrial Automation Lab',
    overview: 'Wiring industrial sensors (NPN/PNP, 4-20mA), ladder logic programming, relay logic, and Variable Frequency Drive (VFD) speed control.',
    tags: ['PLC Ladder Logic', 'VFD Motor Control', '4-20mA Sensors', 'Relay Interlocks'],
    tools: ['Siemens / Delta Industrial PLC Trainer Kit', '3-Phase AC Induction Motor with VFD', 'Inductive & Capacitive Proximity Sensors', 'Optical Photoelectric Sensors', '24V DC Industrial Power Supply'],
    safety: ['Verify that 3-phase 415V power is de-energized and locked out before opening motor terminal boxes.'],
    projects: [
      { title: 'Conveyor Bottle Sorting System with PLC Ladder Logic', desc: 'Program a PLC sequence to detect metal and plastic containers using inductive/capacitive sensors and divert them via pneumatic pushers.' },
      { title: 'VFD Multi-Speed Motor Control via Modbus & Digital Inputs', desc: 'Wire and configure a VFD for forward/reverse, ramp-up acceleration rates, and jog speed settings using an external control panel.' }
    ],
    quiz: [
      { q: 'What is the key difference between an NPN and a PNP industrial proximity sensor?', options: ['NPN outputs a positive voltage (sourcing); PNP switches to ground (sinking)', 'NPN switches the load to ground (current sinking); PNP switches the load to +24V (current sourcing)', 'NPN only senses plastic while PNP senses metal', 'NPN operates only on AC voltage'], correct: 1, explanation: 'PNP sensors source positive 24V current to the PLC input; NPN sensors sink current to the 0V reference.' },
      { q: 'Why is 4-20 mA current loop favored over 0-10V analog voltage in factory environments?', options: ['It uses cheaper wires', 'Current loops are immune to voltage drop over long distances and detect broken wire faults at 0mA', 'Voltage loops cannot work with sensors', 'Current loops consume zero power'], correct: 1, explanation: 'Line resistance does not alter current, and 4mA serves as a "live zero" — if reading drops to 0mA, a wire break is confirmed.' },
      { q: 'What does a VFD (Variable Frequency Drive) modulate to change AC motor rotational speed?', options: ['The physical number of motor poles', 'The frequency and voltage of the supplied AC power', 'The diameter of the drive shaft', 'The phase angle of the earthing wire'], correct: 1, explanation: 'Synchronous speed is directly proportional to frequency (N = 120f / P); varying frequency smoothly changes speed.' }
    ]
  },
  {
    num: 12,
    icon: '💻',
    color: '#00D4FF',
    duration: '20 Hours · Embedded IoT Lab',
    overview: 'Microcontroller hardware architecture, GPIO interfacing, Modbus RS485 communication, MQTT telemetry, and cloud dashboard integration.',
    tags: ['ESP32 & Arduino', 'Modbus RS485', 'MQTT Telemetry', 'Sensor Interfacing'],
    tools: ['ESP32 Dual-Core Dev Kits', 'MAX485 / SP3485 RS485 Transceiver Modules', 'DHT22, BMP280, Current Transformers (CT)', 'Logic Analyzer with Protocol Decoding', 'USB-UART Converters'],
    safety: ['Never connect 5V signals directly to 3.3V ESP32 GPIO pins without level-shifting.'],
    projects: [
      { title: 'Industrial Energy Monitoring Node with Modbus RS485', desc: 'Interface an ESP32 with an industrial energy meter over RS485 Modbus-RTU, parsing voltage, current, and kWh registers.' },
      { title: 'Edge IoT Factory Temperature & Vibration Telemetry', desc: 'Collect vibration sensor data and transmit JSON telemetry over Wi-Fi using MQTT with QoS 1 to a Node-RED and Grafana dashboard.' }
    ],
    quiz: [
      { q: 'Why is RS485 differential signaling preferred over RS232 in noisy industrial plants?', options: ['RS485 uses 200V signals', 'Differential signaling cancels common-mode electromagnetic noise and supports long distances over 1 km', 'RS232 cannot transmit digital data', 'RS485 requires no cables'], correct: 1, explanation: 'Differential voltage between lines A and B cancels out coupled noise affecting both wires equally.' },
      { q: 'What is the role of MQTT broker in an IoT system?', options: ['To generate power for sensors', 'To receive messages from publishers and route them to interested subscribers', 'To compile C++ code into binary', 'To convert AC to DC'], correct: 1, explanation: 'The broker acts as a central post office, decoupling senders and receivers via lightweight publish/subscribe topics.' },
      { q: 'What happens when a digital input pin is left floating without a pull-up or pull-down resistor?', options: ['The pin outputs high voltage', 'The pin fluctuates unpredictably between 0 and 1 due to ambient electromagnetic noise', 'The microcontroller burns out', 'The MCU enters sleep mode'], correct: 1, explanation: 'High impedance inputs act as small antennas; pull resistors establish a defined default logic level.' }
    ]
  },
  {
    num: 13,
    icon: '🌐',
    color: '#9B6BFF',
    duration: '16 Hours · Industrial IT Lab',
    overview: 'Industrial Ethernet, IP subnetting, RS232/RS485 serial buses, CAN bus automotive wiring, and network security for OT environments.',
    tags: ['Industrial Ethernet', 'CAN Bus', 'IP Subnetting', 'Serial Communication'],
    tools: ['Managed Industrial Ethernet Switch (DIN-Rail)', 'RJ45 Crimping Tool & Cable Tester', 'CAN Bus Analyzer / USB-CAN Interface', 'Cat6 Shielded Twisted Pair (STP) Cables'],
    safety: ['Ground STP cable shields at one end only to prevent ground loop currents from flowing through the data cable.'],
    projects: [
      { title: 'Industrial Subnet Configuration & VLAN Isolation', desc: 'Configure IP addresses, subnet masks, and default gateways on a dual-homed machine network separating SCADA from IT office networks.' },
      { title: 'CAN Bus Vehicle Diagnostic Message Logging', desc: 'Connect a CAN transceiver to an OBD-II test rig, terminate the bus with 120Ω resistors, and decode engine RPM frames.' }
    ],
    quiz: [
      { q: 'What termination resistance must be placed at both ends of a standard high-speed CAN bus?', options: ['50 Ohms', '120 Ohms', '10,000 Ohms', 'Zero Ohms'], correct: 1, explanation: 'Two 120-ohm resistors at the extreme ends match the cable characteristic impedance, yielding 60 ohms total bus resistance.' },
      { q: 'In an IP address with subnet mask 255.255.255.0, what does the last octet designate?', options: ['The country code', 'The individual host address within the local network', 'The speed of the network router', 'The MAC hardware address'], correct: 1, explanation: 'The first 24 bits define the network ID; the final 8 bits allow up to 254 unique host addresses.' },
      { q: 'Why is OT (Operational Technology) network security treated differently than traditional corporate IT security?', options: ['OT networks do not use computers', 'OT prioritizes physical safety and uninterrupted 24/7 availability over data confidentiality', 'OT systems have no passwords', 'OT equipment is immune to malware'], correct: 1, explanation: 'In industrial control, a system freeze or delayed packet can cause equipment destruction or human injury.' }
    ]
  },
  {
    num: 14,
    icon: '🤖',
    color: '#00D4FF',
    duration: '16 Hours · Software Lab',
    overview: 'Utilizing modern AI code assistants, Python automation scripts for data logging, test automation, and rapid prototyping workflows.',
    tags: ['Python Automation', 'AI Code Assistants', 'Serial Logging', 'CLI Scripting'],
    tools: ['Development PC with Python 3, PySerial & Pandas', 'VS Code with AI Extension', 'USB-to-Serial Adapters', 'Automated Test Harness'],
    safety: ['Always inspect and validate AI-generated code before running scripts that control high-power hardware.'],
    projects: [
      { title: 'Automated CSV Serial Data Logger in Python', desc: 'Write a Python script with AI assistance to auto-detect COM ports, read continuous telemetry packets, and log them into timestamped CSV and Excel sheets.' },
      { title: 'Automated Functional Test Suite for IoT Device', desc: 'Develop an automated Python script sending AT commands over serial, verifying responses, and outputting a PASS/FAIL quality report.' }
    ],
    quiz: [
      { q: 'In Python, which library is the industry standard for communicating with microcontrollers over USB virtual COM ports?', options: ['pySerial', 'NumPy', 'Django', 'Pygame'], correct: 0, explanation: 'pySerial provides easy-to-use cross-platform access to serial ports in Python.' },
      { q: 'When prompting an AI assistant to write hardware test scripts, what is a crucial safety best practice?', options: ['Run the code immediately on maximum voltage', 'Review boundary conditions, timeout loops, and verify safety shutdowns before execution', 'Disable all error logging', 'Never read the code'], correct: 1, explanation: 'AI code can omit timeouts or safety cutoffs; engineers must verify hardware bounds and error handling.' },
      { q: 'What is the purpose of using Python virtual environments (venv)?', options: ['To speed up the CPU clock', 'To isolate project dependencies and prevent library version conflicts across projects', 'To simulate a physical microprocessor', 'To encrypt source code'], correct: 1, explanation: 'Virtual environments keep required package versions local to each project, preventing system-wide breakage.' }
    ]
  },
  // Phase 4
  {
    num: 15,
    icon: '🚗',
    color: '#FF6B35',
    duration: '24 Hours · EV Drivetrain Lab',
    overview: 'Electric vehicle powertrain components, BLDC & PMSM motors, Field Oriented Control (FOC), electronic speed controllers, and regenerative braking.',
    tags: ['EV Powertrain', 'BLDC Motors', 'FOC Inverters', 'Regenerative Braking'],
    tools: ['BLDC Hub & Mid-Drive Motor Test Stand', 'Programmable Smart Motor Controller', 'Digital DC Clamp Meter (0-200A)', 'Hall Sensor Angle Tester', 'Inrunner/Outrunner Motors'],
    safety: ['High DC currents (>50A) produce violent arc flashes if shorted; remove all metal jewelry and use insulated wrenches.'],
    projects: [
      { title: 'BLDC Motor Hall Effect Sensor Angle Diagnostic & Timing', desc: 'Connect an oscilloscope to the 3 Hall sensor lines of a brushless motor, spin by hand, and verify clean 120° phase offset waveforms.' },
      { title: 'EV Motor Controller Programming & Throttle Tuning', desc: 'Connect a laptop to an EV controller, tune throttle response curves, configure regenerative braking strength, and set battery low-voltage cutoff.' }
    ],
    quiz: [
      { q: 'How does a Brushless DC (BLDC) motor achieve mechanical rotation without carbon brushes?', options: ['By burning fuel inside the rotor', 'By electronically switching the stator electromagnetic fields based on rotor position', 'Through permanent friction gears', 'By gravity pull'], correct: 1, explanation: 'An electronic controller energizes stator coils in sequence synchronized with rotor magnetic position.' },
      { q: 'What do the three Hall effect sensors inside a BLDC motor report to the motor controller?', options: ['The internal motor temperature only', 'The instantaneous angular position of the rotor permanent magnets', 'The remaining battery percentage', 'The speed of the vehicle tires'], correct: 1, explanation: 'Hall sensors detect magnetic pole transitions, telling the controller exactly which phase to fire next.' },
      { q: 'What happens during regenerative braking in an electric vehicle?', options: ['Friction pads rub against the tire to create heat', 'The motor acts as a generator, converting vehicle kinetic energy back into electrical energy to charge the battery', 'The battery discharges rapidly to halt the car', 'The controller disconnects completely'], correct: 1, explanation: 'Reversing electromagnetic torque slows the vehicle while recovering kinetic energy back into the traction pack.' }
    ]
  },
  {
    num: 16,
    icon: '🔋',
    color: '#00FF88',
    duration: '24 Hours · Battery Lab',
    overview: 'Lithium-ion & LiFePO4 cell grading, spot welding nickel strips, Battery Management System (BMS) wiring, CC/CV charging, and thermal runaway prevention.',
    tags: ['18650 / 21700 Cells', 'Battery BMS', 'Spot Welding', 'CC/CV Charging'],
    tools: ['Pneumatic / Dual-Pulse Battery Spot Welder', 'Internal Resistance (AC mΩ) Tester (YR1035+)', '4-Channel Battery Cell Capacity Analyzer / Cycler', 'Pure Nickel Strips & Kapton Insulation', 'Smart BMS with Bluetooth'],
    safety: ['Store lithium cells in explosion-resistant LiPo safe bags or steel ammo boxes. Keep Class D or sand fire containment nearby.'],
    projects: [
      { title: 'Cell Matching & Grading for a 48V E-Bike Pack', desc: 'Measure the internal resistance and discharge capacity of 50 cells, sorting them into matched capacity groups within 1% tolerance.' },
      { title: '13S LiFePO4 Battery Pack Assembly & Smart BMS Wiring', desc: 'Assemble cells into spacers, spot weld pure nickel strips with consistent weld nuggets, wire balance leads, and configure Bluetooth BMS protection limits.' }
    ],
    quiz: [
      { q: 'Why is spot welding preferred over soldering directly to the terminals of 18650 lithium cells?', options: ['Soldering is too expensive', 'Soldering irons transfer intense heat into the cell, melting internal separators and risking thermal runaway', 'Nickel cannot be soldered', 'Spot welding uses no electricity'], correct: 1, explanation: 'Spot welding applies instantaneous millisecond pulse heat without heating up the internal jellyroll.' },
      { q: 'What is the primary function of a Battery Management System (BMS)?', options: ['To make the battery heavier', 'To prevent overcharging, overdischarging, overcurrent, and keep individual cell voltages balanced', 'To convert DC voltage into AC', 'To increase the physical size of the battery'], correct: 1, explanation: 'The BMS continuously monitors cell voltages, current, and temperature, cutting off power if safe operating limits are breached.' },
      { q: 'What is the nominal cell voltage of a LiFePO4 (Lithium Iron Phosphate) chemistry cell?', options: ['1.2 Volts', '3.2 Volts', '3.7 Volts', '12.0 Volts'], correct: 1, explanation: 'LiFePO4 has a stable 3.2V nominal voltage (charging to 3.65V), celebrated for thermal stability and high cycle life.' }
    ]
  },
  {
    num: 17,
    icon: '🏭',
    color: '#FFD600',
    duration: '20 Hours · Electrical Infrastructure Lab',
    overview: 'Indian power grid structure (415V/11kV/33kV), distribution transformer maintenance, capacitor banks for power factor correction, and HT/LT switchgear.',
    tags: ['HT/LT Panels', 'Transformer Maintenance', 'Power Factor APFC', 'Earthing Pits'],
    tools: ['1000V/2500V Digital Insulation Resistance Tester (Megger)', 'Earth Pit Resistance Clamp Meter', 'Phase Sequence & Rotation Indicator', 'High-Voltage Discharge Grounding Rod', 'Current Clamp Meter'],
    safety: ['Always de-energize and verify zero voltage with an approved detector, then apply earth grounds before touching HT conductors.'],
    projects: [
      { title: 'Industrial Earth Pit Testing & Maintenance', desc: 'Perform 3-point fall-of-potential testing on factory earth pits, verifying ground resistance is below 1 Ohm per IS 3043 standards.' },
      { title: 'Automatic Power Factor Correction (APFC) Panel Wiring', desc: 'Connect power capacitors, contactors, and an APFC relay to compensate lagging reactive inductive loads from industrial induction motors.' }
    ],
    quiz: [
      { q: 'According to Indian standard IS 3043, what is the maximum permissible earth resistance for an industrial substation earth pit?', options: ['Less than 1.0 Ohm', '50 Ohms', '100 Ohms', 'Zero resistance is forbidden'], correct: 0, explanation: 'Substation and industrial earthing should ideally be under 1 ohm to ensure rapid fault clearing and human safety.' },
      { q: 'Why do utility companies impose severe penalties on industrial consumers with a low Power Factor (< 0.9)?', options: ['Low power factor draws excess reactive current, causing line losses and overloading grid transformers', 'It causes the electricity meter to run backward', 'It breaks the utility generators', 'It changes the grid frequency'], correct: 0, explanation: 'Low power factor requires utility generators and cables to deliver higher current without delivering real billing work.' },
      { q: 'What test does an Insulation Resistance Tester (Megger) perform on a transformer or motor winding?', options: ['Measures battery water level', 'Applies high DC voltage (500V-2500V) to verify insulation integrity against leakage to ground', 'Measures rotational shaft speed', 'Checks oil color only'], correct: 1, explanation: 'A Megger stresses insulation with high test voltage to detect moisture, dirt, or insulation breakdown.' }
    ]
  },
  {
    num: 18,
    icon: '♻️',
    color: '#00D4FF',
    duration: '16 Hours · Sustainability & E-Waste Lab',
    overview: 'Energy auditing with power quality analyzers, LED retrofitting, harmonic mitigation, hazardous e-waste segregation, and EPR recycling compliance.',
    tags: ['Energy Auditing', 'Harmonics Analysis', 'E-Waste Rules 2022', 'EPR Compliance'],
    tools: ['3-Phase Power Quality & Energy Analyzer', 'Digital Lux Meter for Illumination Audits', 'Infrared Non-Contact Pyrometer', 'E-Waste Hazardous Material Dismantling Station'],
    safety: ['Wear particulate masks and safety goggles when handling broken fluorescent tubes or CRT/PCB shredding dust.'],
    projects: [
      { title: 'Facility Lighting & Motor Energy Audit', desc: 'Audit workshop lighting levels and power consumption, calculating ROI and energy savings for switching to sensor-controlled LEDs.' },
      { title: 'Safe E-Waste Depopulation & Fraction Sorting', desc: 'Dismantle obsolete industrial boards, segregating copper heat sinks, hazardous lithium batteries, lead capacitors, and high-value gold-plated connectors.' }
    ],
    quiz: [
      { q: 'Under the Indian E-Waste Management Rules 2022, what does "EPR" stand for?', options: ['Electrical Power Restoration', 'Extended Producer Responsibility', 'Emergency Protection Ratio', 'Electronic Performance Rating'], correct: 1, explanation: 'EPR mandates that manufacturers and importers finance and execute the responsible end-of-life collection and recycling of their goods.' },
      { q: 'What is the primary cause of Total Harmonic Distortion (THD) on industrial electrical systems?', options: ['Pure incandescent light bulbs', 'Non-linear loads like VFDs, SMPS power supplies, rectifiers, and arc welders', 'Long copper wires', 'Lightning strikes'], correct: 1, explanation: 'Non-linear switching electronics draw current in sharp pulses rather than smooth sine waves, polluting the waveform with harmonics.' },
      { q: 'Which heavy metals commonly found in electronic waste are classified as major hazardous environmental toxins?', options: ['Lead, Cadmium, and Mercury', 'Pure Gold and Silver', 'Aluminum and Copper', 'Iron and Silicon'], correct: 0, explanation: 'Lead in solder, cadmium in batteries, and mercury in switches leach into groundwater if dumped in unlined landfills.' }
    ]
  },
  // Phase 5
  {
    num: 19,
    icon: '🎯',
    color: '#FF6B35',
    duration: '16 Hours · Interview Studio',
    overview: 'Technical mock interviews, trade test practical execution, tool identification drills, schematic reading under pressure, and shop-floor communication.',
    tags: ['Trade Test Prep', 'Schematic Reading', 'Viva Questions', 'Shop Floor Protocol'],
    tools: ['Trade Test Component Trays', 'Industrial Blueprints & Schematics Binder', 'Live Fault Board Mock Rig', 'Video Interview Recording Setup'],
    safety: ['Always verbalize your safety thought process before starting any physical trade test in front of examiners.'],
    projects: [
      { title: 'Timed 30-Minute Component Identification & Fault Drill', desc: 'Identify 20 unknown industrial parts, read their specifications from marking codes, and detect an induced fault on a test board within 30 minutes.' },
      { title: 'Mock Technical Viva & Behavioral Interview Session', desc: 'Simulate a formal industrial interview panel, answering questions on safety procedures, troubleshooting methodology, and past project challenges.' }
    ],
    quiz: [
      { q: 'During a practical trade test, what is the very first step an examiner expects to see you perform?', options: ['Immediately press start buttons on machinery', 'Inspect the work area, put on required PPE, and verify power isolation before touching tools', 'Ask for the answers', 'Clean the floor'], correct: 1, explanation: 'Safety consciousness and hazard identification is the number one evaluation criterion on industrial shop floors.' },
      { q: 'When asked in an interview how you troubleshoot an unfamiliar electronic board that fails to turn on, what is the best structured answer?', options: ['"I replace random parts until it works"', '"I use a systematic approach: visual inspection, verify power supply rails, check for shorts, trace signals, and consult schematics"', '"I tell the manager the board is junk"', '"I shake the board"'], correct: 1, explanation: 'Demonstrating structured, logical methodology (Power -> Clock -> Reset -> Signal) shows high engineering maturity.' },
      { q: 'What should you do if an interviewer asks you a technical question you genuinely do not know the answer to?', options: ['Make up a false technical answer with confidence', 'Acknowledge you don’t know the exact answer, but explain how you would find out using datasheets, schematics, and testing', 'Refuse to answer', 'Walk out of the room'], correct: 1, explanation: 'Honesty combined with clear problem-solving logic and resourcefulness builds trust and confidence with hiring managers.' }
    ]
  },
  {
    num: 20,
    icon: '📁',
    color: '#00D4FF',
    duration: '16 Hours · Portfolio Lab',
    overview: 'Building a professional engineering portfolio, documenting CAD models, wiring diagrams, project bill of materials, and GitHub/web showcases.',
    tags: ['Technical Portfolio', 'Documentation', 'CAD & BOM Showcase', 'LinkedIn & GitHub'],
    tools: ['Portfolio Hosting Platforms (GitHub Pages / Canva)', 'DSLR / Smartphone Camera Rig for Macro Shots', 'Markdown & PDF Generators'],
    safety: ['Ensure no confidential company IP, proprietary schematics, or customer secrets are displayed in public portfolios.'],
    projects: [
      { title: 'Comprehensive Hardware Capstone Project Case Study', desc: 'Write a comprehensive 5-page case study with problem statement, circuit schematics, 3D exploded CAD renders, test results, and bill of materials.' },
      { title: 'Interactive Online Portfolio Website Setup', desc: 'Deploy a clean web-based portfolio showcasing 3 hardware prototypes, high-resolution soldering photographs, and downloadable documentation.' }
    ],
    quiz: [
      { q: 'What is the most effective way to prove hands-on technical competence in a hardware portfolio?', options: ['Listing buzzwords without proof', 'Showing high-resolution photographs, clear schematics, demo video links, and measurable performance results', 'Writing only personal opinions', 'Copying images from Google'], correct: 1, explanation: 'Tangible evidence (clear photos of solder joints, wiring harnesses, CAD files, test graphs) proves genuine execution.' },
      { q: 'What essential document in an engineering project lists every single component, part number, manufacturer, and unit cost?', options: ['The Resume', 'The Bill of Materials (BOM)', 'The User Manual', 'The Purchase Receipt'], correct: 1, explanation: 'The BOM is the master engineering and procurement manifest needed to build, cost, and service a product.' },
      { q: 'Why is it important to include "failures and debugging challenges" in your project write-up?', options: ['It makes you look inexperienced', 'It showcases your real-world troubleshooting persistence, analytical reasoning, and ability to overcome roadblocks', 'It fills up empty pages', 'Employers only hire people who fail'], correct: 1, explanation: 'Engineering is 80% debugging; employers seek candidates who can methodically diagnose and resolve tough setbacks.' }
    ]
  },
  // Phase 6
  {
    num: 21,
    icon: '🏢',
    color: '#9B6BFF',
    duration: '20 Hours · Workshop Management',
    overview: 'Shop-floor floorplan layout, machinery capital expenditure (CapEx) planning, inventory control, job work quotation, and worker safety management.',
    tags: ['Workshop Layout', 'CapEx & OpEx', 'Inventory Management', 'Job Quotations'],
    tools: ['2D Workshop Layout Planner (Sweet Home 3D / AutoCAD)', 'Inventory Barcode Scanner & Spreadsheet Tracker', 'Job Costing Estimator Sheets'],
    safety: ['Maintain clear 1.5-meter marked gangways around all heavy machinery; never block fire exit routes with raw material.'],
    projects: [
      { title: '1000 Sq. Ft. Prototyping Workshop Layout Blueprint', desc: 'Design an efficient workshop floor plan incorporating raw material storage, machining bay, clean soldering lab, assembly tables, and quarantine zone.' },
      { title: 'Machinery CapEx vs OpEx Financial Model', desc: 'Calculate the return on investment (ROI), electrical operating costs, tooling wear, and hourly machine rate for a 3-axis CNC router.' }
    ],
    quiz: [
      { q: 'In manufacturing financial management, what is the difference between CapEx and OpEx?', options: ['CapEx is money spent on food; OpEx is for rent', 'CapEx is capital expenditure on permanent machinery/assets; OpEx is daily operational costs (salaries, electricity, consumables)', 'They mean the exact same thing', 'CapEx is tax while OpEx is revenue'], correct: 1, explanation: 'CapEx purchases long-term capital assets; OpEx covers the ongoing day-to-day costs of running the business.' },
      { q: 'What is the goal of the "Kanban" inventory management system in a fabrication workshop?', options: ['To buy as much material as possible', 'To maintain lean inventory by restocking parts only as they are consumed, avoiding tied-up cash and waste', 'To eliminate all tools from the floor', 'To fire workers'], correct: 1, explanation: 'Kanban visually signals when material levels hit reorder thresholds, preventing stockouts and over-inventory.' },
      { q: 'Why must gangways and walkways on a workshop floor be marked with yellow/white boundary lines?', options: ['For aesthetic interior design', 'To keep transit paths completely free of tripping hazards, raw stock, and ensure rapid evacuation during emergencies', 'To tell workers where to sit', 'To designate parking for cars'], correct: 1, explanation: 'BIS and OSHA safety codes require unobstructed escape routes and clear segregation of pedestrian and machinery traffic.' }
    ]
  },
  {
    num: 22,
    icon: '💰',
    color: '#00FF88',
    duration: '16 Hours · Supply Chain & Sourcing',
    overview: 'Sourcing electronics and hardware in Indian markets (Lamington Road, SP Road, Chandni Chowk), bulk distributor ordering, and manufacturing unit economics.',
    tags: ['Component Sourcing', 'Indian Hardware Hubs', 'BOM Costing', 'Vendor Negotiation'],
    tools: ['BOM Sourcing Aggregators (Mouser, DigiKey, Element14, Robu, Lamington directories)', 'Procurement Spreadsheet Templates'],
    safety: ['Beware of counterfeit, salvaged, or remarketed semiconductor ICs from unauthorized open-market brokers.'],
    projects: [
      { title: 'Electronic BOM Cost Optimization (100 vs 10,000 Units)', desc: 'Research price tier discounts for a production board BOM across authorized distributors, calculating savings of volume manufacturing.' },
      { title: 'Vendor Directory & Sourcing Matrix for Metal & Plastics', desc: 'Build a verified contact matrix of laser cutting, CNC machining, PCB fabrication, and 3D printing vendors across Indian industrial hubs.' }
    ],
    quiz: [
      { q: 'What is the primary danger of purchasing critical semiconductors from unauthorized gray-market brokers?', options: ['The components are too cheap', 'Receiving counterfeit, remarketed, recycled, or factory-rejected parts that fail in the field', 'The packaging is too heavy', 'The parts arrive too fast'], correct: 1, explanation: 'Gray-market brokers frequently relabel cheap or discarded chips with fake part numbers that fail under load.' },
      { q: 'What does "MOQ" stand for in procurement and manufacturing?', options: ['Maximum Operating Quality', 'Minimum Order Quantity', 'Mechanical Output Quotient', 'Modular Open Question'], correct: 1, explanation: 'MOQ is the smallest batch size a manufacturer or distributor is willing to sell at a specified unit price.' },
      { q: 'What is "Lead Time" in industrial supply chain management?', options: ['The time it takes to solder a lead to a pad', 'The total elapsed time from placing a purchase order until the goods arrive at the factory dock', 'The warranty period of the machine', 'The shelf life of solder paste'], correct: 1, explanation: 'Lead time accounts for factory production, customs clearance, and freight shipping delays.' }
    ]
  },
  {
    num: 23,
    icon: '🏛️',
    color: '#FFD600',
    duration: '12 Hours · Govt Schemes & Grants',
    overview: 'Navigating Mudra loans, PMEGP subsidies, Stand-Up India, SIDBI schemes, Atal Tinkering Labs (ATL) guidelines, and incubator support for technical entrepreneurs.',
    tags: ['PMEGP Subsidy', 'Mudra Loans', 'SIDBI Funding', 'Startup India'],
    tools: ['JanSamarth & Udyam Government Portals', 'Bank Detailed Project Report (DPR) Formats', 'Financial Projection Spreadsheets'],
    safety: ['Never pay unauthorized middlemen for government loan applications; apply directly through official portals (jansamarth.in).'],
    projects: [
      { title: 'PMEGP Detailed Project Report (DPR) for a Micro-Workshop', desc: 'Draft a bank-ready project report with machinery costs, working capital, break-even analysis, and debt-service coverage ratio (DSCR).' },
      { title: 'Startup India DPIIT Recognition & Tax Exemption Application', desc: 'Prepare incorporation details, pitch deck, and eligibility criteria for Startup India recognition and Section 80-IAC tax benefits.' }
    ],
    quiz: [
      { q: 'Under the PMEGP (Prime Minister’s Employment Generation Programme) scheme, what is the maximum project cost eligible for manufacturing units?', options: ['Rs. 5 Lakhs', 'Rs. 25 Lakhs (Up to Rs. 50 Lakhs in revised guidelines)', 'Rs. 500 Crores', 'Rs. 10,000'], correct: 1, explanation: 'PMEGP supports micro-manufacturing projects up to Rs. 50 Lakhs with 15% to 35% government capital subsidy.' },
      { q: 'What are the three categories of Mudra loans under the PMMY scheme in India?', options: ['Bronze, Silver, Gold', 'Shishu (up to ₹50k), Kishore (₹50k to ₹5 Lakh), and Tarun (₹5 Lakh to ₹10 Lakh)', 'Small, Medium, Large', 'Direct, Indirect, Equity'], correct: 1, explanation: 'Mudra categorizes micro-business financing stages into Shishu, Kishore, and Tarun according to capital needs.' },
      { q: 'What is the primary benefit of getting DPIIT recognition under Startup India?', options: ['Free electricity for life', 'Access to self-certification under labor laws, patent fee rebates (80%), and income tax exemption under Section 80-IAC', 'Free government land', 'Guaranteed government contracts without bidding'], correct: 1, explanation: 'DPIIT recognized startups receive substantial patent subsidies, self-certification, and tax exemptions.' }
    ]
  },
  {
    num: 24,
    icon: '📜',
    color: '#00D4FF',
    duration: '14 Hours · Legal & Compliance',
    overview: 'Registering MSME Udyam, GST filing fundamentals, shop & establishment licenses, ISO 9001 quality management, and BIS product certification.',
    tags: ['Udyam MSME', 'GST Compliance', 'ISO 9001 QMS', 'BIS Certification'],
    tools: ['Udyam Registration Portal', 'GST Portal Simulator & Invoice Generation Tools', 'ISO 9001 Audit Checklists'],
    safety: ['Maintain strict compliance with local shop establishment rules and environmental consent to operate (CTO).'],
    projects: [
      { title: 'Step-by-Step MSME Udyam Registration & Classification', desc: 'Navigate the national portal, input Aadhaar and PAN details, identify proper NIC 5-digit manufacturing codes, and obtain a valid Udyam certificate.' },
      { title: 'B2B GST Tax Invoice Drafting with HSN Codes', desc: 'Draft a fully compliant GST tax invoice calculating CGST, SGST, and IGST for hardware manufactured and shipped across state borders.' }
    ],
    quiz: [
      { q: 'What is the government portal in India used for instant, free registration as an MSME?', options: ['Udyam Registration Portal (udyamregistration.gov.in)', 'Facebook Marketplace', 'Income Tax E-filing', 'SEBI Portal'], correct: 0, explanation: 'Udyam Registration is the sole official, paperless, free portal for obtaining an official MSME certificate in India.' },
      { q: 'In GST invoicing, when is IGST (Integrated GST) charged instead of CGST + SGST?', options: ['When goods are sold within the same state (Intra-state)', 'When goods or services are supplied across state borders (Inter-state)', 'Only on imports from America', 'Only for cash sales'], correct: 1, explanation: 'Inter-state supplies attract IGST, which is shared between the Central government and destination State.' },
      { q: 'What does the ISO 9001 standard certify about a company?', options: ['That their products are guaranteed to never break', 'That the organization operates a documented Quality Management System (QMS) ensuring consistent processes and customer satisfaction', 'That the company is owned by the government', 'That workers work 24 hours a day'], correct: 1, explanation: 'ISO 9001 certifies process repeatability, continual improvement, and rigorous quality management.' }
    ]
  },
  {
    num: 25,
    icon: '💡',
    color: '#FF6B35',
    duration: '14 Hours · IP & Patents',
    overview: 'Distinguishing patents, design registrations, trademarks, and trade secrets in India, conducting prior-art searches on InPASS/Google Patents, and filing provisional applications.',
    tags: ['Patents & Designs', 'Prior Art Search', 'InPASS Database', 'Provisional Application'],
    tools: ['Indian Patent Advanced Search System (InPASS)', 'Google Patents & Espacenet Global Databases', 'WIPO Global Brand Database'],
    safety: ['Never publicly disclose or exhibit your invention at a trade show before filing at least a provisional patent application.'],
    projects: [
      { title: 'Prior-Art Patent Landscape Search on InPASS', desc: 'Conduct keyword and IPC class searches for a novel mechanical actuator, evaluating competing granted patents and patentability criteria.' },
      { title: 'Drafting a Provisional Patent Specification (Form 1 & 2)', desc: 'Draft the title, field of invention, background problem, detailed mechanical description, and clear reference drawings for an Indian patent filing.' }
    ],
    quiz: [
      { q: 'What are the three mandatory legal criteria for an invention to be patentable?', options: ['Cheap, Beautiful, and Small', 'Novelty (new), Inventive Step (non-obvious), and Industrial Applicability (useful)', 'Made in India, Sold in India, and Heavy', 'Patented abroad first'], correct: 1, explanation: 'To receive a patent, the invention must be new worldwide, non-obvious to someone skilled in the art, and physically useful.' },
      { q: 'What is the term of protection for a granted patent in India from the date of filing?', options: ['5 Years', '20 Years', '50 Years', 'Lifetime of the inventor'], correct: 1, explanation: 'Under the Indian Patents Act, 1970, standard patent protection lasts 20 years, subject to annual renewal fees.' },
      { q: 'What is the primary advantage of filing a "Provisional Patent Application"?', options: ['It grants an immediate patent without examination', 'It secures an early official priority date while giving the inventor 12 months to complete the final invention and complete specification', 'It costs zero rupees', 'It prevents others from ever copying software'], correct: 1, explanation: 'A provisional secures an immediate priority date, giving 12 months of legal protection to refine the product before filing the complete specification.' }
    ]
  }
];

// Enrich the existing curriculum data
let totalModules = 0;
rawData.phases.forEach(phase => {
  phase.modules.forEach(mod => {
    totalModules++;
    const meta = modulesMeta.find(m => m.num === totalModules);
    if (meta) {
      mod.id = `iti-mod-${meta.num}`;
      mod.moduleNumber = meta.num;
      mod.phaseNumber = phase.phaseNumber;
      mod.phaseTitle = phase.title;
      mod.icon = meta.icon;
      mod.color = meta.color;
      mod.duration = meta.duration;
      mod.overview = meta.overview;
      mod.tags = meta.tags;
      mod.tools = meta.tools;
      mod.safety = meta.safety;
      mod.projects = meta.projects;
      mod.quiz = meta.quiz;
    }
  });
});

fs.writeFileSync(curriculumPath, JSON.stringify(rawData, null, 2), 'utf8');
console.log(`Successfully enriched all ${totalModules} modules in ${curriculumPath}!`);
