export const site = {
  name: "Cory Tillman",
  role: "Mechanical Design Engineer",
  location: "Denver, CO · Relocating to Greater Nashville, TN",
  email: "coryjtillman@gmail.com",
  phone: "931-252-9384",
  phoneHref: "tel:+19312529384",
  linkedin: "https://www.linkedin.com/in/cory-tillman-78937b101",
  resume: "/docs/Cory_Tillman_Resume_2026.pdf",
  intro:
    "Mechanical designer with about 7 years of professional design and engineering experience, including technician years, built around part drafting and geometric dimensioning and tolerancing. I create detailed part and assembly drawings, release drawing packages to outside machine shops and fabricators, and work hands-on with prototyping and testing.",
};

export const filters = [
  { id: "all", label: "All projects" },
  { id: "academic", label: "Academic" },
  { id: "independent", label: "Independent design" },
  { id: "professional", label: "Professional" },
];

export const projects = [
  {
    slug: "pedal-generator",
    number: "01",
    shortTitle: "Pedal Electric Generator",
    title: "Portable Pedal-Powered Generator (P3G)",
    dek: "A 46-pound folding backpack pedal generator that fully charges a 12-volt battery in 20 minutes of pedaling and then runs a 3-watt LED for 2 hours 35 minutes.",
    org: "Tennessee Technological University",
    meta: "ME 4420 Senior Design · Fall 2018",
    category: "academic",
    categoryLabel: "Academic",
    cover: "/images/peg/01-backpack.webp",
    coverAlt: "Cory Tillman carrying the portable pedal-powered generator in backpack mode",
    pdf: "/docs/01-pedal-powered-generator.pdf",
    pdfLabel: "Download case study PDF",
    skills: [
      "Concept selection (Pugh chart)",
      "Electromechanical integration",
      "CAD and detail drawings",
      "Finite element load analysis",
      "Design for manufacturability",
      "Prototyping and machining",
      "Instrumented testing",
    ],
    sections: [
      {
        heading: "Problem",
        paragraphs: [
          "After vehicles could no longer get through the jungle, teammate Kurt Denton hiked about 20 miles into a community near Tena, Ecuador, that had no electricity. Existing human-powered generators were mostly tiring hand cranks, compact units that needed a separate pedestal, or seated bicycle-style machines that were not very portable, so our team designed a seated pedal generator that could still be carried in as a backpack.",
        ],
      },
      {
        heading: "Constraints and requirements",
        paragraphs: [
          "Targets were a 50 lb weight cap, collapsed and extended sizes of 50 × 18 × 18 in and 60 × 18 × 40 in, a 12-volt battery charge (14-volt maximum in the constraints table), parts cost of $500 or less, 15 parts, a five-year life, 110°F and 100% humidity, and a 300 lb rider — plus comfort, maintainability, and little or no training.",
        ],
      },
      {
        heading: "My role",
        paragraphs: [
          "Seven-person team: Joshua Ignace, Kurt Denton, Ben Suggs, Téa Phillips, Matt Tinker, Olivia Bookout, and me. I led project and concept selection and owned the electronics and power-generation side, while contributing across the build. The responsibility table lists me as primary on deciding the project and design alternatives, secondary on selecting the final design (primary: Ben Suggs), and primary on creating the generator in the second semester (secondary: Kurt Denton). Design analysis was assigned to Matt Tinker and Joshua Ignace; testing to Matt Tinker and Kurt Denton.",
        ],
      },
      {
        heading: "Design and engineering work",
        paragraphs: [
          "A weighted Pugh chart (weight, manufacturability, cost, maintenance, compactness) scored Design 3 — a purchased alternator, backpack-frame mount, and lighter, stiffer chassis — at 3.75, ahead of Design 1 (3.6) and Design 2 (3.15). Designs 1 and 2 used a handmade alternator (magnets in a resin disc, surrounded by coils); Design 2 turned the drivetrain horizontal.",
          "The frame is 80/20 aluminum extrusion with folding legs, an adjustable seat, and an external backpack frame, using pedals, sprockets, chain, and a tensioner from a salvaged bicycle. After a first alternator needed impractically high revolutions per minute, the team switched to a geared-up unit and welded a bicycle sprocket to its shaft. A buck-boost converter feeds a removable 7 amp-hour lithium battery at 12 volts, under a lid modeled in SolidWorks and 3-D printed. Handles (plasti-dip and paracord) and rubber feet were added after the build came in under weight.",
          "Inspire analysis for a 300 lb rider showed the front crossbar was marginal without reinforcement (factor of safety 2.5; shear stress 7,792 psi). Steel cables raised the factor of safety to 9.8, cut shear stress to 2,021 psi, and increased capacity from about 150 lb to 300 lb. The pedal-support shaft governed at a factor of safety of 4.1 (4,924 psi); the legs with cables were at 9.5. Shop issues included chain alignment, the sprocket weld, front-crossbar torsion, and battery charging.",
        ],
      },
      {
        heading: "Results",
        paragraphs: [
          "The built machine weighs 46 lb, measures 72 × 18 × 32 in extended and 46 × 18 × 20 in collapsed (a little longer and taller than targeted), and has 38 parts versus the 15-part estimate. Out-of-pocket parts cost was $204.54 because many items were donated or salvaged; estimated purchased-parts cost was $662.56, above the $500 target. A fully burdened total with student labor and overhead was $8,762.56. Twenty minutes of pedaling at 65 rpm fully charged the battery, then a 3-watt LED ran for 2 hours 35 minutes, with the charge controller cutting off at 10.05 volts.",
        ],
      },
      {
        heading: "Takeaways",
        paragraphs: [
          "The finished machine is more function than form — we ran out of time. With what I know now, I would make energy generation more efficient. The team also noted that overall size, a backpack center of gravity that sits off-center and makes the wearer lean forward, and a chassis that still relies on the cables for stability would be the first things to improve if we continued.",
        ],
      },
    ],
    gallery: [
      { src: "/images/peg/01-backpack.webp", alt: "Cory Tillman carrying the P3G in backpack mode", caption: "Carrying the P3G in backpack mode." },
      { src: "/images/peg/02-extended.webp", alt: "Finished P3G in the extended operating position", caption: "Finished P3G in the operating (extended) position, with the backpack frame behind the seat." },
      { src: "/images/peg/03-cad-iso.webp", alt: "CAD isometric of the final P3G assembly", caption: "Computer-aided design isometric of the final assembly." },
      { src: "/images/peg/04-cad-side.webp", alt: "CAD side view of the P3G", caption: "CAD side view of the chain drive, seat, and backpack frame." },
      { src: "/images/peg/05-chain-drive.webp", alt: "CAD close-up of the P3G chain drive and gearing", caption: "CAD view of the chain drive and gearing." },
      { src: "/images/peg/06-fos-without-cables.webp", alt: "Inspire factor-of-safety plot of the front crossbar without cables", caption: "Front crossbar without cables: factor of safety 2.5. The plot minimum is 2.515." },
      { src: "/images/peg/07-fos-with-cables.webp", alt: "Inspire factor-of-safety plot of the front crossbar with stabilizing cables", caption: "Front crossbar with stabilizing cables: factor of safety 9.8. The plot minimum is 9.793." },
      { src: "/images/peg/08-fos-pedal-shaft.webp", alt: "Inspire factor-of-safety plot of the pedal-support shaft", caption: "Pedal-support shaft, the governing case, at a factor of safety of 4.1. The plot minimum is 4.102." },
      { src: "/images/peg/09-charge-discharge.webp", alt: "Charge and discharge test plot for the 3-watt LED", caption: "Combined charge and discharge test: 20 minutes of pedaling and roughly 2 hours 35 minutes of 3-watt LED runtime." },
      { src: "/images/peg/10-frame-build.webp", alt: "Marking aluminum extrusion during the P3G frame build", caption: "Frame build: marking 80/20 aluminum extrusion." },
      { src: "/images/peg/11-shop-assembly.webp", alt: "Shop assembly of the P3G drivetrain", caption: "Shop assembly of the drivetrain." },
    ],
  },
  {
    slug: "rc-catapult",
    number: "02",
    shortTitle: "Remote-Control Catapult",
    title: "RC Catapult",
    dek: "A servo-driven catapult toy, controlled with a wired joystick and designed under a 15-cubic-inch 3-D-print limit, with printed arms and a printed hinge pin later replaced by aluminum after they failed in service.",
    org: "Tennessee Technological University",
    meta: "ME 4450 Design for Manufacturability · Spring 2018",
    category: "academic",
    categoryLabel: "Academic",
    cover: "/images/catapult/01-finished.webp",
    coverAlt: "Finished catapult prototype with aluminum pillars, acrylic base, and wired joystick",
    pdf: "/docs/02-rc-catapult.pdf",
    pdfLabel: "Download case study PDF",
    skills: [
      "Arduino servo control",
      "Design for manufacturability",
      "Concept selection",
      "Assembly",
      "Material substitution after failure",
      "Machining",
    ],
    sections: [
      {
        heading: "Problem",
        paragraphs: [
          "The course challenge was to design and build a working prototype of a new toy, as a team, using advanced computer-aided design and rapid prototyping. We aimed at children age 5 and up, against competing toys priced at $20–$35, and wanted a catapult that was unique in how the projectile is loaded. An early concept added a rotating base so the toy could fire at different angles; we later dropped that idea.",
        ],
      },
      {
        heading: "Constraints and requirements",
        paragraphs: [
          "Printed parts were limited to 15 cubic inches, all parts had to pack into a 10 × 10 × 3 in volume, and non-purchased parts had to play a significant role in the motion. Powered motion was preferred, though human-generated motion was allowed. The team also had to deliver a SolidWorks model of every part, assembled, with a realistic appearance, and to simulate the motion with a SolidWorks animation.",
        ],
      },
      {
        heading: "My role",
        paragraphs: [
          "Three-person team: Brian Ochoa, Jacob Jurkiewicz, and me. I owned the Arduino and servo controls — the electronics and programming — and collaborated on assembly. Brian did the computer-aided design and also collaborated on assembly. Jacob mainly collaborated on assembly.",
        ],
      },
      {
        heading: "Design and engineering work",
        paragraphs: [
          "The early proposal, titled Bluetooth Controlled Catapult, used four motors: a trigger servo to hold and release the throwing arm, two servos to rotate the pillars and tension elastic bands, and a fourth motor under the base to yaw the assembly. We dropped the rotating-base concept, along with Bluetooth control. The built unit is stationary, with a wired joystick. A later concept kept the trigger and pillar servos, added two buttons to change the trigger direction by about 90 degrees, and used the joystick to rotate the pin axle so the arms could swing 45 degrees. The finished hardware is a fixed ¼-inch acrylic base from the Mechanical Engineering Brown Shop on four 2-inch aluminum T-frame extrusion legs.",
          "To stay inside the print-volume limit, we 3-D printed the throwing arm, two catapult arms, and a mid-link in polylactic acid (PLA) on a Raise N2, using fused deposition modeling at 15% infill, three shells, a base raft, and ceiling support. The acrylic base was obtained free from the shop rather than printed. Body hardware also included five ¼-inch by ½-inch socket-head screws, four ¼-inch by ¾-inch socket-head screws and washers, four cotter pins, and a ¼-inch aluminum rod or pin.",
          "Design-for-manufacturability changes followed shop and print issues. A printed revolute joint stopped at 45 degrees and had to be filed to 0 degrees — rotating features need a rounded radius. The printed hinge pin failed in torsional shear by brittle fracture and was replaced with an Aluminum 6061 pin. The printed catapult arms also lacked the required strength, so the team made the arms from aluminum. Other lessons: expect to print the same part more than once, order parts early, and that press fits can need adhesive under heavy torque. The Raise N2 was more reliable than a MakerBot for this work.",
        ],
      },
      {
        heading: "Results",
        paragraphs: [
          "The prototype launches a projectile with a servo-held throwing arm and elastic bands. The user tensions the pillars with the wired joystick, then releases the trigger servo to fire. Shots were consistent in testing. We did take measurements, but we did not record the results, so no range or accuracy numbers are included. Purchased parts were estimated at $37, down from the early proposal’s $50–$60, helped by the free acrylic base. The final bill of materials lists two Qunqi MG996R arm servos at $11, a matching trigger servo at $11, and a $10 kit for a Proshield board, breadboard, and jumper wires, plus the 3-D-printed throwing arm, arms, and mid-link from the Maker Space.",
        ],
      },
      {
        heading: "Takeaways",
        paragraphs: [
          "The finished toy is more function than form — we ran out of time. I would also improve the rubber-band launch and retraction method. We improvised that system, and I would want more time to test other options. The printed hinge pin and catapult arms already pointed the same way: they failed in service and we replaced them with aluminum, and a printed revolute joint had to be filed from 45 degrees down to 0 degrees.",
        ],
      },
    ],
    gallery: [
      { src: "/images/catapult/01-finished.webp", alt: "Finished catapult prototype", caption: "Finished prototype with aluminum pillars, acrylic base, and wired joystick." },
      { src: "/images/catapult/02-rotating-concept.webp", alt: "CAD of the early rotating-base catapult concept", caption: "Early rotating-base concept in CAD, dropped for the final build." },
      { src: "/images/catapult/03-stationary-cad.webp", alt: "SolidWorks model of the stationary-base catapult", caption: "SolidWorks model of the later, stationary-base design." },
      { src: "/images/catapult/04-printed-arms.webp", alt: "Shop prototype with 3-D-printed catapult arms", caption: "Shop prototype with 3-D-printed arms, before the switch to aluminum." },
    ],
  },
  {
    slug: "scara-robot",
    number: "03",
    shortTitle: "SCARA Robot",
    title: "SCARA Robot Kinematics",
    dek: "A four-degree-of-freedom SCARA modeled in MATLAB: forward kinematics for a scripted pick-and-place-style motion, then inverse kinematics that drove the same model through an upward tool-space sweep.",
    org: "Tennessee Technological University",
    meta: "ME 4140 Intro to Robotics · Fall 2018",
    category: "academic",
    categoryLabel: "Academic",
    cover: "/images/scara/01-home.webp",
    coverAlt: "Home pose of the four-degree-of-freedom SCARA model",
    pdf: "/docs/03-scara-robot.pdf",
    pdfLabel: "Download case study PDF",
    skills: [
      "SCARA kinematic modeling",
      "Denavit–Hartenberg frames",
      "Forward and inverse kinematics",
      "MATLAB",
      "Tool-space path generation",
      "Workspace-limit handling",
      "STL animation",
    ],
    sections: [
      {
        heading: "Problem",
        paragraphs: [
          "The course project was to model a robot manipulator in MATLAB and animate its motion, first with forward kinematics and then with inverse kinematics. I chose a SCARA because I could visualize how the parts move, and because I liked the shape — the contour lines reminded me of a classic car. The version I used has a base with an extending shaft, a swinging arm attached to that shaft, and a rotating head with an extending tool. Those four joints give the machine four degrees of freedom.",
        ],
      },
      {
        heading: "Constraints and requirements",
        paragraphs: [
          "Neither report includes a formal requirements list. The forward-kinematics stage called for a Denavit–Hartenberg (D-H) table, a static pose, and a task animation. The inverse-kinematics stage called for solving the joint variables, reusing that code, finding the usable tool-space limits, and demonstrating a sweep along a tool-space path.",
        ],
      },
      {
        heading: "My role",
        paragraphs: [
          "This was a solo MATLAB project. I chose the SCARA, found a model I preferred on GrabCAD, converted the parts to STL files, wrote the forward- and inverse-kinematics programs, and prepared both reports. The geometry itself came from the GrabCAD model; the kinematic model, MATLAB animation, and write-ups are mine. I figured the kinematics out myself, then spent the rest of the project helping several classmates with their MATLAB.",
        ],
      },
      {
        heading: "Design and engineering work",
        paragraphs: [
          "I converted the GrabCAD files to STL and loaded Base, Shaft, Arm, Head, and Tool into MATLAB with stlread. After patching the raw files, dimensioning the parts, and completing a D-H table, I rotated and offset each link so the assembly sat at the origin in the right orientation. I then programmed the forward kinematics for a static pose, using link lengths a2 = 30 and a3 = 28 in the model’s units, with joint variables d1 (shaft extension), θ2 (arm rotation), θ3 (head rotation), and d4 (tool extension). The scripted task first rotates the arm and the head 90 degrees. Next, the tool extends down and picks up an object. Then the tool retracts while the shaft extends up. The head then swings 180 degrees while the arm swings 90 degrees. Finally, the tool extends down and releases the object.",
          "Inverse kinematics was the harder part: I wanted the arm to follow a tool-space path I specified, not just a scripted sequence of joint moves. I solved generically for those joint variables, then reused and tightened the forward-kinematics code so a desired tool pose could drive the same visualization. I found the tool-space limits by trial and error and used a few if statements so the shaft and tool would work together, including out-of-bounds stops if the tool went past px > 57 or pz < −5. I built a 121-point tool-space matrix (the script steps x from 20 to 50 and y from −40 to 20, with a z sweep starting at −5) and looped through it to get the upward sweep working the way I wanted.",
        ],
      },
      {
        heading: "Results",
        paragraphs: [
          "The MATLAB model animates all four degrees of freedom. Forward kinematics produces the pick-up, relocate, and release sequence described above. Inverse kinematics, the harder of the two stages, takes a tool-space path and computes the joint motion that carries the tool along an upward sweep, using the same STL visualization. After my own model was working, I spent the rest of the project helping several classmates with their MATLAB.",
          "The figures on this page are the 2018 MATLAB routines re-run in GNU Octave in 2026, with the geometry and math unchanged. The forward-kinematics report is dated November 9, 2018; the inverse-kinematics report is dated December 7, 2018.",
        ],
      },
    ],
    gallery: [
      { src: "/images/scara/01-home.webp", alt: "SCARA home pose", caption: "Home pose. 2018 MATLAB forward-kinematics routine, re-run in GNU Octave in 2026." },
      { src: "/images/scara/02-folded.webp", alt: "SCARA after the arm and head rotate 90 degrees", caption: "Arm and head rotated 90 degrees. Same 2026 Octave recreation." },
      { src: "/images/scara/03-end.webp", alt: "SCARA at the end of the pick-and-place task", caption: "End of the pick-and-place task, with the shaft raised." },
      { src: "/images/scara/04-ik-start.webp", alt: "Start of the inverse-kinematics tool-space sweep", caption: "Start of the 121-point tool-space sweep." },
      { src: "/images/scara/05-ik-end.webp", alt: "End of the inverse-kinematics tool-space sweep", caption: "End of the 121-point tool-space sweep." },
    ],
  },
  {
    slug: "thermal-shade-study",
    number: "04",
    shortTitle: "Thermal Shade Study",
    title: "Table Lamp Shade Study",
    dek: "A six-person CFD study of table-lamp shade shapes in ANSYS Fluent, compared against a 474 K baseline on temperature, material, and cost. My two balsa-wood shades were a taper (Design 7) and a taller waisted form (Design 8).",
    org: "Tennessee Technological University",
    meta: "ME 4720 Thermal Design · Fall 2018",
    category: "academic",
    categoryLabel: "Academic",
    cover: "/images/thermal/03-design8-cad.webp",
    coverAlt: "CAD model of Design 8, the waisted balsa lamp shade",
    pdf: "/docs/04-thermal-shade-study.pdf",
    pdfLabel: "Download case study PDF",
    skills: [
      "ANSYS Fluent CFD",
      "Conjugate heat transfer",
      "Meshing",
      "Residual monitoring",
      "3D CAD shade concepts",
      "Material and cost comparison",
    ],
    sections: [
      {
        heading: "Problem",
        paragraphs: [
          "The final project, titled “Table Lamp Shade Design” on the team’s slides, was to design a shade for a table lamp and evaluate it in ANSYS Fluent. We compared shade designs for lower temperature, material, and cost against a 474 K baseline.",
        ],
      },
      {
        heading: "Constraints and requirements",
        paragraphs: [
          "The slides do not include a formal requirements list or a scoring rubric. For each design, the team reported material, an estimated material cost, and a temperature, with temperature drop measured from a 474 K baseline (stated on Jason Stewart’s Design 9 and Design 10 slides and implied by the conclusion’s 30 K drop to 444 K). The conclusion also reports a velocity for the winning design. Radiation was turned off in the baseline Fluent model; heat transfer was on.",
        ],
      },
      {
        heading: "My role",
        paragraphs: [
          "Six-person Team 9: Jason Stewart, Jordan Summers, Wesley Thomas, Andy Tatum, Joshua Ignace, and me. Each of us modeled and ran two shade designs. Designs 7 and 8 are under my name: I modeled those geometries, meshed them, and ran the Fluent cases shown on those slides. Andy Tatum is listed on Designs 1 and 2, Wesley Thomas on Designs 5 and 6, and Jason Stewart on Designs 9 and 10. Designs 3 and 4 are not labeled with a name; the conclusion names Jordan Summers as the person with the best design, and the figures on the conclusion slide are the Design 3 model, so those two designs are presented here as his.",
        ],
      },
      {
        heading: "Design and engineering work",
        paragraphs: [
          "The team started from a shared three-dimensional lamp-and-shade model in a surrounding air box and solved it in ANSYS Fluent 19.1.0. The baseline Fluent case is three-dimensional, pressure-based, laminar, and steady, using the SIMPLE scheme with second-order upwind discretization. Heat transfer was enabled; radiation was none. The bulb cell zone is copper with a constant volumetric energy source of 360,000 W/m³. The shade cell zone uses Fluent’s built-in wood solid (density 700 kg/m³, specific heat 2,310 J/kg·K, thermal conductivity 0.173 W/m·K). Air in the box is treated as an ideal gas. The team reported a baseline temperature of 474 K.",
          "My Design 7 is a tapered, open shade around the bulb, specified as balsa wood, 1 cm thick, with a surface area of 378 cm² (about 0.41 ft²) and a material cost of $2.88 from www.specializedbalsa.com. My Design 8 is a taller waisted, or hourglass, shade, also balsa wood and 1 cm thick, with a surface area of 701 cm² (about 0.76 ft²) and a material cost of $5.31 from the same source. For each design I generated a mesh, monitored residuals, and plotted static-temperature contours and velocity-magnitude vectors.",
        ],
      },
      {
        heading: "Results",
        paragraphs: [
          "The team’s conclusion names Jordan Summers as having the best design: a balsa-wood shade costing $10, with a reported temperature of 444 K (a 30 K drop from the 474 K baseline) and a velocity of 0.603 m/s. The model shown there is a tall open cylinder around the bulb; those figures also appear on the Design 3 slides. That design was the coolest the team reported.",
          "The static-temperature contour legends on my result slides top out at 465 K for Design 7 and 451 K for Design 8, 9 K and 23 K below the 474 K baseline. The velocity-magnitude legends on those same slides reach 0.731 m/s (Design 7) and 0.816 m/s (Design 8). Both of my contour maxima are above the 444 K reported for the winning design.",
        ],
      },
      {
        heading: "Takeaways",
        paragraphs: [
          "Jordan’s tall open cylinder reached the lowest temperature, but I do not think the design is practical. It uses too much material, so the cost is high, and it does not look good. Next time I would weigh thermal performance against material cost and aesthetics, not temperature drop alone.",
        ],
      },
    ],
    gallery: [
      { src: "/images/thermal/01-design8-temp.webp", alt: "Design 8 static-temperature contour", caption: "Design 8 static-temperature contour. The legend maximum is 4.51×10² K (451 K)." },
      { src: "/images/thermal/02-design7-cad.webp", alt: "CAD model of Design 7, the tapered balsa shade", caption: "Design 7, the tapered balsa shade: 378 cm², 1 cm thick, material cost $2.88." },
      { src: "/images/thermal/03-design8-cad.webp", alt: "CAD model of Design 8, the waisted balsa shade", caption: "Design 8, the waisted balsa shade: 701 cm², 1 cm thick, material cost $5.31." },
      { src: "/images/thermal/04-design8-mesh.webp", alt: "Design 8 mesh refined around the shade and bulb", caption: "Design 8 mesh, refined around the shade and the bulb." },
      { src: "/images/thermal/05-design8-velocity.webp", alt: "Design 8 velocity-magnitude vectors", caption: "Design 8 velocity-magnitude vectors. The legend maximum is 0.816 m/s." },
      { src: "/images/thermal/06-design7-temp.webp", alt: "Design 7 static-temperature contour", caption: "Design 7 static-temperature contour. The legend maximum is 4.65×10² K (465 K)." },
      { src: "/images/thermal/07-design7-mesh.webp", alt: "Design 7 mesh", caption: "Design 7 mesh." },
      { src: "/images/thermal/08-design7-velocity.webp", alt: "Design 7 velocity-magnitude vectors", caption: "Design 7 velocity-magnitude vectors. The legend maximum is 0.731 m/s." },
      { src: "/images/thermal/09-baseline-temp.webp", alt: "Baseline temperature contour", caption: "Baseline temperature contour for the shared lamp-and-shade model." },
      { src: "/images/thermal/10-baseline-mesh.webp", alt: "Baseline mesh", caption: "Baseline mesh." },
    ],
  },
  {
    slug: "door-jam",
    number: "05",
    shortTitle: "Door Jam",
    title: "Door Jam",
    dek: "A single orange PLA part, designed in Onshape and 3-D printed, that lets a door physically close but keeps the latch bolt from going into the strike plate, so the room stays unlocked and the security system is not triggered.",
    org: "TripJay / Tetra Industries",
    meta: "2023",
    category: "independent",
    categoryLabel: "Independent design",
    cover: "/images/doorjam/01-mark-v-rear-lug.webp",
    coverAlt: "Final Mark V Door Jam in Onshape, showing the rear lug",
    pdf: "/docs/05-door-jam.pdf",
    pdfLabel: "Download case study PDF",
    skills: [
      "Onshape CAD",
      "3-D printed iteration",
      "Manufacturing drawing",
      "Strike-plate fit reference",
    ],
    sections: [
      {
        heading: "Problem",
        paragraphs: [
          "AJ owned and ran a professional building-cleaning company. Instead of constantly opening rooms with keys, he wanted a way to hold rooms unlocked without triggering the security system. I designed the Door Jam for that use: the door physically closes, but Door Jam keeps the latch bolt from going into the strike plate, so the room stays unlocked and the security system is not triggered.",
        ],
      },
      {
        heading: "Constraints and requirements",
        paragraphs: [
          "There is no separate requirements list in the files. The part had to work with a conventional door strike plate; a reference image used as design input shows a strike plate 3-5/8 in high and 1-1/4 in wide, with a 1-1/16 in by 3/4 in opening. The manufacturing drawing specifies a single orange PLA part.",
        ],
      },
      {
        heading: "My role",
        paragraphs: [
          "I fully designed the part in Onshape, rapid-prototyped it by 3-D printing, and tested it. This was a solo design, done for AJ. The Onshape history shows five marks, from Mark I on July 20, 2023, to the final Mark V on September 8.",
        ],
      },
      {
        heading: "Design and engineering work",
        paragraphs: [
          "I started the Onshape model on June 19, 2023. Mark I, on July 20, is a sharp-edged bent plate with a plain-hole triangular lug (14 features). Mark II, on July 23, adds fillets and a rounded inner bend. Mark III followed on July 25. Mark IV, on September 8, is a set of small refinements. Mark V, also on September 8, adds a fifth fillet that rounds the hole and the edges; that is the final model, with 19 features. The main change from Mark I to Mark V was adding those fillets, which made the part easier to hold.",
          "The finished part is a single orange PLA piece, 0.111 lb, documented on a size-B manufacturing drawing, P000 revision A. Key dimensions include an overall height of 6.00 in, a plate height of 4.00 in, lug widths of 2.00 in and 0.75 in, a Ø0.75 in hole, a 60° angle, R.50, R.125, and R.10 fillets, 0.25 in thickness, a 0.0625 in flange, and a Section A-A view. I 3-D printed the part and tested it in a door. No photographs of the printed part were found.",
        ],
      },
      {
        heading: "Results",
        paragraphs: [
          "The final design is Mark V: a single orange PLA part, 0.111 lb, released as manufacturing drawing P000 revision A. I designed, 3-D printed, and tested it in a door. AJ used it in his cleaning business.",
        ],
      },
    ],
    gallery: [
      { src: "/images/doorjam/01-mark-v-rear-lug.webp", alt: "Final Mark V Door Jam showing the rear lug", caption: "Final Mark V part in Onshape, showing the rear lug. Single orange PLA piece, 0.111 lb." },
      { src: "/images/doorjam/02-how-it-works.webp", alt: "Top-view diagram of Door Jam holding a latch bolt out of the strike plate", caption: "Top view of a closed door: Door Jam sits over the strike plate so the latch bolt cannot enter." },
      { src: "/images/doorjam/03-mark-i.webp", alt: "Mark I Door Jam, July 20, 2023", caption: "Mark I, July 20, 2023: sharp-edged bent plate with a plain-hole triangular lug." },
      { src: "/images/doorjam/04-mark-v.webp", alt: "Mark V Door Jam, September 8, 2023", caption: "Mark V, September 8, 2023, final. Fillets, including one rounding the hole and edges, made it easier to hold." },
      { src: "/images/doorjam/05-manufacturing-drawing.webp", alt: "Door Jam manufacturing drawing P000 revision A", caption: "Manufacturing drawing, size B, P000 revision A, with the note “PLA should be Orange.”" },
      { src: "/images/doorjam/06-strike-plate.webp", alt: "Strike-plate reference drawing used as design input", caption: "Strike-plate reference used as design input: 3-5/8 in by 1-1/4 in, with a 1-1/16 in by 3/4 in opening." },
      { src: "/images/doorjam/07-lug-hole.webp", alt: "Detail of the final filleted hole and inner bend", caption: "Detail of the final filleted hole and inner bend." },
      { src: "/images/doorjam/08-mark-ii.webp", alt: "Mark II Door Jam", caption: "Mark II, July 23, 2023: fillets and a rounded inner bend." },
      { src: "/images/doorjam/09-mark-iii.webp", alt: "Mark III Door Jam", caption: "Mark III, July 25, 2023." },
      { src: "/images/doorjam/10-mark-iv.webp", alt: "Mark IV Door Jam", caption: "Mark IV, September 8, 2023: small refinements before the final fillet." },
    ],
  },
  {
    slug: "screw-tap",
    number: "06",
    shortTitle: "Screw Tap",
    title: "ZeroWater Screw Tap",
    dek: "A two-part clip-on device, designed in Onshape and 3-D printed in white PLA, that holds down the hard-to-press button on a large ZeroWater filter dispenser so the water can drain while you walk away.",
    org: "Tetra Industries",
    meta: "2023",
    category: "independent",
    categoryLabel: "Independent design",
    cover: "/images/screwtap/04-printed-on-dispenser.webp",
    coverAlt: "White PLA Screw Tap clipped onto a ZeroWater dispenser",
    pdf: "/docs/06-screw-tap.pdf",
    pdfLabel: "Download case study PDF",
    skills: [
      "Onshape CAD",
      "Threaded two-part assembly",
      "Revolute mate",
      "3-D printed fit iteration",
      "PLA printing",
      "Imported fit reference",
    ],
    sections: [
      {
        heading: "Problem",
        paragraphs: [
          "The button on the large ZeroWater filter dispenser is hard to press. I designed the Screw Tap for my own use: it clips onto the dispenser, and turning a threaded knob holds the button down so the water drains and I can walk away, which is especially useful with a large container.",
        ],
      },
      {
        heading: "Constraints and requirements",
        paragraphs: [
          "There is no separate requirements list in the files. The Bracket had to clip onto the large ZeroWater filter dispenser, and the Threaded Knob had to hold the dispenser button down so the water would keep draining. An early version included an imported model of the ZeroWater button-press area for fit reference.",
        ],
      },
      {
        heading: "My role",
        paragraphs: [
          "I fully designed the two-part assembly in Onshape and 3-D printed it. This was a solo project, built for my own use and not sold, under Tetra Industries. The Onshape history shows four marks, from Mark I on October 3, 2023, to the final Mark IV on October 18, along with a short test branch.",
        ],
      },
      {
        heading: "Design and engineering work",
        paragraphs: [
          "I started the Onshape model on August 30, 2023. Mark I and Mark II are dated October 3. A test branch, labeled Mark Null on branch B1, was merged back, and Mark III followed later the same day. Mark IV, on October 18, is the final model. The changes across those four marks were mainly sizing the Bracket to fit the filter and changing the thread sizes.",
          "The assembly has two parts, joined with a revolute mate. The Bracket clips onto the dispenser and has a large threaded round boss; the thread feature is labeled 1-8. The Threaded Knob has a seven-lobe grip and a threaded stem. I 3-D printed the design in white PLA for my own use.",
        ],
      },
      {
        heading: "Results",
        paragraphs: [
          "The final design is Mark IV: a two-part assembly, 3-D printed in white PLA, of a clip-on Bracket and a seven-lobe Threaded Knob, joined with a revolute mate. I designed it in Onshape for my own use under Tetra Industries; it was not sold. I iterated the fit of the Bracket and the thread sizes across four marks. The printed part clipped on securely and held the button down long enough to fill a large container.",
        ],
      },
    ],
    gallery: [
      { src: "/images/screwtap/01-assembly-iso.webp", alt: "Screw Tap assembly in Onshape", caption: "Assembly in Onshape: the seven-lobe Threaded Knob and the clip-on Bracket." },
      { src: "/images/screwtap/02-side.webp", alt: "Side view of the Screw Tap assembly", caption: "Side view, with the threaded stem engaging the Bracket’s boss." },
      { src: "/images/screwtap/03-bracket.webp", alt: "Screw Tap Bracket part", caption: "Bracket: the dispenser clip and the large threaded boss. The thread feature is labeled 1-8." },
      { src: "/images/screwtap/04-printed-on-dispenser.webp", alt: "Printed Screw Tap clipped onto the ZeroWater dispenser", caption: "The final printed Screw Tap, in white PLA, clipped onto the ZeroWater dispenser." },
    ],
  },
  {
    slug: "makeup-kit",
    number: "07",
    shortTitle: "Makeup Kit",
    title: "Makeup Kit",
    dek: "A single-part tray, designed in Onshape and 3-D printed in PLA, that holds a Maybelline eyeshadow palette and three makeup brushes.",
    org: "Tetra Industries",
    meta: "2023",
    category: "independent",
    categoryLabel: "Independent design",
    cover: "/images/makeup/01-iso.webp",
    coverAlt: "Makeup Kit tray in Onshape with a palette recess and three brush pockets",
    pdf: "/docs/07-makeup-kit.pdf",
    pdfLabel: "Download case study PDF",
    skills: [
      "Onshape CAD",
      "3-D printed tray iteration",
      "Feature patterning",
      "PLA printing",
    ],
    sections: [
      {
        heading: "Problem",
        paragraphs: [
          "Liz needed a better way to hold her makeup palette and brushes. I designed the Makeup Kit for her: a single-part tray with a large shallow rectangular recess for her Maybelline eyeshadow palette and three identical cross-shaped pockets for her makeup brushes.",
        ],
      },
      {
        heading: "Constraints and requirements",
        paragraphs: [
          "There is no separate requirements list in the files. The tray had to hold Liz’s Maybelline eyeshadow palette in a large recess and hold three makeup brushes in matching pockets. It was designed as a single part to be 3-D printed in PLA.",
        ],
      },
      {
        heading: "My role",
        paragraphs: [
          "I fully designed the single-part tray in Onshape and 3-D printed it. This was a solo project, made for my wife Liz and not sold, under Tetra Industries, my own company name. The Onshape history shows three marks, from Mark I on July 23, 2023, to the final Mark III on July 25.",
        ],
      },
      {
        heading: "Design and engineering work",
        paragraphs: [
          "I started the Onshape model on July 21, 2023. Mark I and Mark II are dated July 23. An unnamed change followed on July 24. Mark III, on July 25, is the final model.",
          "Mark I had deep walls around the palette recess. Mark II made that recess shallower and added two half-circle notches at its edges. Mark III dropped the notches and kept a plain, shallow recess with a thin lip. I made the recess shallower so the palette stood up enough to be used correctly. The three brush pockets stayed the same throughout.",
          "The finished part is a single-part tray: a flat tray with a raised rim, a large shallow rectangular recess for the Maybelline palette, and three identical cross-shaped pockets for the brushes. The Onshape part studio, named Kit, contains one part. I built it with three sketch-extrude-fillet sets and a linear pattern for the three brush pockets. I 3-D printed it in PLA, in orange or grey, whichever filament I had at the time.",
        ],
      },
      {
        heading: "Results",
        paragraphs: [
          "The final design is Mark III: a single-part tray, 3-D printed in PLA in orange or grey, with a shallow palette recess and three brush pockets. I designed it in Onshape for my wife Liz under Tetra Industries; it was not sold. It worked great. Liz no longer uses that makeup, and there is no photograph of the printed tray.",
        ],
      },
    ],
    gallery: [
      { src: "/images/makeup/01-iso.webp", alt: "Final Mark III Makeup Kit, isometric view", caption: "Final Mark III tray in Onshape: shallow palette recess and three cross-shaped brush pockets." },
      { src: "/images/makeup/02-high-angle.webp", alt: "High-angle view of the final Makeup Kit", caption: "High-angle view of the final tray, showing the thin-lipped palette recess and the three brush pockets." },
      { src: "/images/makeup/03-marks.webp", alt: "Mark I, Mark II, and Mark III of the Makeup Kit", caption: "From left: Mark I (July 23, 2023, top view), Mark II (July 23), and Mark III (July 25, final)." },
    ],
  },
  {
    slug: "kato-soft-start",
    number: "08",
    shortTitle: "Kato Soft Start",
    title: "Resistive Soft Start",
    dek: "A resistive soft-start enclosure I designed, on the electrical and manufacturing side, at Kato Engineering for motor starting on a specific application. The work is recorded under order serial number 51465, as panel 665-51465-21 with enclosure 612-10021-01.",
    org: "Kato Engineering",
    meta: "2020–2021",
    category: "professional",
    categoryLabel: "Professional",
    cover: "/images/kato/01-enclosure.webp",
    coverAlt: "Three-dimensional model of the Kato soft-start enclosure assembly",
    pdf: "/docs/08-kato-soft-start.pdf",
    pdfLabel: "Download case study PDF",
    skills: [
      "Electrical design",
      "Design for manufacturing",
      "Sheet-metal enclosure",
      "Drawing package",
      "Shop support",
    ],
    sections: [
      {
        heading: "Problem",
        paragraphs: [
          "The application needed a way to start a motor. I designed a resistive soft start, on the electrical and manufacturing side, for that specific application at Kato Engineering.",
        ],
      },
      {
        heading: "Constraints and requirements",
        paragraphs: [
          "There is no separate requirements list in the files. The design is recorded as a resistive soft start for order serial number 51465, using panel 665-51465-21 and enclosure 612-10021-01. Listed components include 800-ampere and 400-ampere 12-kilovolt contactors and a disk resistor. The order page records an out-of-engineering date of December 16, 2020.",
        ],
      },
      {
        heading: "My role",
        paragraphs: [
          "At Kato Engineering I did the electrical and manufacturing design for the soft-start order, working from September 9 through October 12, 2021. I worked with Jon on the soft-start plans, put together the drawing package, completed an engineering change notice to add a handle to the recessed enclosure, located an insulator bracket, added wire and insulator plates to the assembly, and provided shop support and drawing updates.",
        ],
      },
      {
        heading: "Design and engineering work",
        paragraphs: [
          "On September 9, 2021, I worked with Jon on the soft-start plans and put together a drawing package of the associated drawings for the soft-start order. On September 14 I completed an engineering change notice to add a handle to the recessed enclosure on the soft starts.",
          "Later in September I located an insulator bracket for the soft starts, worked on the soft-start assembly to add wire and insulator plates, and provided shop support. Through October 11 and 12 I continued shop support and drawing updates, gave instructions to the panel group for the necessary design changes, and completed an engineering change notice.",
        ],
      },
      {
        heading: "Results",
        paragraphs: [
          "The soft start passed testing and shipped. The work I logged on this order ran from September 9 through October 12, 2021, and included completed engineering change notices, drawing updates, and shop support.",
        ],
      },
    ],
    gallery: [
      { src: "/images/kato/01-enclosure.webp", alt: "Soft-start enclosure assembly model, panel 665-51465-21", caption: "Three-dimensional model of the soft-start enclosure assembly, panel 665-51465-21." },
    ],
  },
  {
    slug: "wanco-custom-hose",
    number: "09",
    shortTitle: "Wanco Custom Hose",
    title: "Custom Radiator Hose",
    dek: "A lower radiator hose I designed at Wanco to connect a Kubota two-cylinder engine to a custom radiator on a Wanco trailer product. No off-the-shelf hose existed for the routing.",
    org: "Wanco",
    meta: "2024–2025",
    category: "professional",
    categoryLabel: "Professional",
    cover: "/images/hose/01-iso.webp",
    coverAlt: "Three-dimensional model of the molded lower radiator hose",
    pdf: "/docs/09-wanco-custom-hose.pdf",
    pdfLabel: "Download case study PDF",
    skills: [
      "Molded rubber part design",
      "3D modeling for tooling",
      "Overseas manufacturing",
      "Purchasing and drafting",
      "Engine-package clearance",
    ],
    sections: [
      {
        heading: "Problem",
        paragraphs: [
          "No off-the-shelf hose existed for the routing between a Kubota two-cylinder engine and a custom radiator on a Wanco trailer product. I designed a new lower radiator hose for that path.",
        ],
      },
      {
        heading: "Constraints and requirements",
        paragraphs: [
          "There is no separate requirements list in the files. The hose had to follow a routing that no off-the-shelf part could meet, connecting a Kubota two-cylinder engine to a custom radiator. The specification I released was reinforced nitrile rubber (NBR), with a 25-millimeter inside diameter, a 5-millimeter wall, and a 30-millimeter outside diameter.",
        ],
      },
      {
        heading: "My role",
        paragraphs: [
          "I designed the molded lower radiator hose at Wanco. I modeled it and, on December 2, 2024, released the three-dimensional model as a STEP file, with the specification, to purchasing. The drawing was redesigned and redrawn as revision B in December 2024, with the model fully defined at the drafter's request.",
        ],
      },
      {
        heading: "Design and engineering work",
        paragraphs: [
          "In November and December 2024, a temporary off-the-shelf elbow was bought while the molded hose was designed. I modeled the hose and released the three-dimensional STEP model and the specification to purchasing on December 2, 2024. The design went out for quote and was tooled and molded by a manufacturer in China. In December 2024 the drawing was redesigned and redrawn to match, as revision B.",
          "In early 2025 the design was later adapted for newer Kubota engines that came with a smaller 22-millimeter outlet port. Two variants were created: one with an end necked down to 22 millimeters, and a 22-millimeter hose with one end swelled to 25 millimeters. One option gave about 1.5 millimeters more clearance to the crank pulley.",
        ],
      },
      {
        heading: "Results",
        paragraphs: [
          "About 150 revision B parts existed by March 2025, and production parts were received in April 2025. The renders on this page are of the three-dimensional model. The manufacturing drawing is an internal Wanco drawing and is not shown. No photograph of a production part is included.",
        ],
      },
    ],
    gallery: [
      { src: "/images/hose/01-iso.webp", alt: "Isometric model of the molded lower radiator hose", caption: "Three-dimensional model of the molded lower radiator hose." },
      { src: "/images/hose/02-side.webp", alt: "Side view of the molded lower radiator hose", caption: "Side view of the molded lower radiator hose." },
    ],
  },
];

export const experience = [
  {
    title: "Power Generation Engineer",
    org: "Wanco, Arvada, CO",
    dates: "Jul 2024 – Present",
    bullets: [
      "Create 3D models and detailed part and assembly drawings with GD&T and BOMs for 25 to 500 kW industrial diesel generator sets, and release manufacturing drawings to outside machine shops and fabricators, applying DFM feedback.",
      "Designed a custom molded nitrile rubber lower radiator hose for a Kubota engine and a custom radiator and released the 3D model and specification to purchasing; a manufacturer tooled and molded it.",
      "Prototyped an automatic engine air shut-off valve with 3D-printed fit checks; completed the ECR, BOM, and custom controller file, then installed and tested the valve, bracket, relays, and wiring.",
      "Control design changes through ECRs and drawing, BOM, and spec updates in Plex, EPDM, ARAS, and Oracle (ISO 9001).",
      "Reviewed partner enclosure designs for the India generator project and caught design gaps early; ran hi-pot (high-potential insulation), temperature-rise, and vibration tests, catching a broken motor operator and several bad breakers.",
    ],
  },
  {
    title: "Design Engineer (Contract)",
    org: "Medtronic, Boulder, CO",
    dates: "Feb 2024 – Jun 2024",
    bullets: [
      "Designed and released custom assembly fixtures in PTC Creo and SolidWorks, with detailed part drawings and GD&T for machining, working with manufacturing engineering to improve line efficiency.",
      "Validated designs with 3D-printed prototypes before machining; led in-house 3D printing to cut turnaround and spend.",
    ],
  },
  {
    title: "Mechanical Engineer",
    org: "Graystone Industries, Craig, CO",
    dates: "Feb 2022 – Jul 2023",
    bullets: [
      "Sole engineer at a startup; designed and prototyped medical and recreational products in SolidWorks, including hyperbaric chamber products (pressure vessels) and some pneumatic and hydraulic components.",
      "Drafted detailed part drawings with GD&T to ASME Y14.5 so parts were manufacturable by outside vendors, who were strict about how every part was designed and drafted.",
      "Created and ran a lightweight product data management (PDM) system for part numbers, changes, revisions, and BOMs.",
    ],
  },
  {
    title: "Mechanical Engineering Technician",
    org: "Kato Engineering, Mankato, MN",
    dates: "May 2019 – Feb 2022",
    bullets: [
      "Designed UL 508A control panel enclosures and sheet-metal components in PTC Creo, with detailed part drawings and GD&T that met outside vendors' strict design and drafting requirements for manufacturability.",
      "Produced layout drawings for purchasing and assembly; kept BOMs in ARAS and Oracle and tracked drawing revisions.",
    ],
  },
];

export const capabilities = [
  {
    title: "Drafting and tolerancing",
    body: "Detailed part and assembly drawings; GD&T per ASME Y14.5 (formal training); tolerance stack-up analysis; machining- and fabrication-ready drawings; BOMs; design for manufacturability.",
  },
  {
    title: "CAD",
    body: "SolidWorks, PTC Creo, AutoCAD and Inventor (about 5 years each); assemblies, weldments, sheet metal; 3D-printed prototypes.",
  },
  {
    title: "Documentation and revision control",
    body: "Engineering change requests, drawing and BOM revisions; Plex, SolidWorks EPDM, ARAS, Oracle.",
  },
  {
    title: "Hands-on and systems",
    body: "Prototype build, installation, and lab testing; hi-pot, temperature-rise, and vibration testing; relays, wiring, controller setup; some pneumatic and hydraulic parts.",
  },
];

export const education = {
  degree: "B.S., Mechanical Engineering",
  school: "Tennessee Tech University",
  dates: "Aug 2013 – Dec 2018",
  notes: "GD&T Fundamentals (2019) · Kato/Leroy-Somer GenSchool (2019) · Order of the Engineer (2018) · Eagle Scout (2013)",
};
