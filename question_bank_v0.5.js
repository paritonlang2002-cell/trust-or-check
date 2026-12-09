/* Trust or Check? Question bank, v0.5 FINAL. All 40 items carry a verification record (see VERIFICATION RECORD below).
 * 40 items = 20 matched PAIRS (a and b). 18 core pairs + 2 reserve pairs.
 *
 * v0.3 CHANGES: P06a reason rewritten (stiffness, not packing); P04a/P14a/P15b/P10a/P10b/P11b rewritten so each
 *  flawed item has ONE clean flaw; real citations added to P05, P12, P13 so a citation is not a cue for 'fake';
 *  small precision fixes (P02, P05b, P09b, P15a, R02b). All items still verified:false.
 *
 * v0.4 CHANGES: P05b straw claim removed (the straw is seen by light going water-to-air, which bends AWAY from the normal);
 *  P04a 'because' clause cut so it is a clean overgeneralisation; P06a 'more than four times'; P13b Mercury range;
 *  fake citations (P15a, P15b) stripped of report numbers/volume/pages so precise detail is not a cue for 'fake';
 *  P10b replaced (power/joules) so it no longer mirrors P10a (amperes/volts).
 *
 * v0.4.1 MICRO-PATCH: P04b example made true (flaw is the rule only); units added to P01a and P09a; P16b 'on a flat surface'.
 *
 * HOW THE PAIRS WORK
 *  - The two items in a pair share topic, truth, errorType, difficulty and skill, but have different content.
 *  - Round 1 uses one item from each chosen pair; Round 2 uses the other. So the rounds are matched,
 *    and an improvement in Round 2 is less likely to be just "I remembered the answers".
 *  - Each round = 6 correct + 6 flawed. conflictsWith lists pairIds that must not share a round
 *    (one item would give the other away).
 *
 * STATUS: every item has verified:false. Check each against its source, fill sourceUrl,
 * verifiedBy, verifiedOn, then set verified:true. Do not ship unverified items.
 * If an item fails, fix or replace its PARTNER too so the pair stays matched, or swap in a reserve pair.
 *
 * errorType: null | "wrong_number" | "wrong_unit" | "false_reason" | "fake_source" | "overgeneralisation"
 * surprising:true = correct item that sounds odd (tests undertrust).
 * needsLookup:true = student cannot settle it by reasoning alone (fake sources).
 * Sources are named generically on purpose: open the real page and add the exact link yourself.
 */

function pair(pairId, shared, a, b) {
  return [["a", a], ["b", b]].map(([side, x]) => Object.assign({
    id: pairId + side, pairId, side,
    topic: shared.topic, gradeBand: shared.gradeBand || "8-10",
    difficulty: shared.difficulty, truth: shared.truth, errorType: shared.errorType || null,
    surprising: !!shared.surprising, reserve: !!shared.reserve,
    conflictsWith: shared.conflictsWith || [], lang: "en",
    correctVersion: null, needsLookup: false,
    sourceUrl: "", verifiedBy: "", verifiedOn: "", verified: false, observedDifficulty: null
  }, x));
}

const QUESTION_BANK = [].concat(

/* ================= MECHANICS ================= */
pair("P01", {topic:"Mechanics", difficulty:"easy", truth:"correct"},
 { text:"A car that travels 150 km in 2 hours has an average speed of 75 km/h. Average speed is total distance divided by total time, so the calculation is 150 ÷ 2 = 75 km/h.",
   explanation:"Correct. Average speed = distance ÷ time, and 150 ÷ 2 = 75 km/h.",
   checkTip:"Recompute it yourself: divide distance by time.",
   source:"NCERT Science (Class 9), chapter on Motion; confirm edition" },
 { text:"A train covers 240 km in 3 hours, so its average speed is 80 km/h.",
   explanation:"Correct. 240 ÷ 3 = 80 km/h.",
   checkTip:"Multiply back: 80 × 3 = 240.",
   source:"NCERT Science (Class 9), chapter on Motion; confirm edition" }),

pair("P02", {topic:"Mechanics", difficulty:"hard", truth:"correct", surprising:true, gradeBand:"10-12"},
 { text:"An object weighs slightly less at the equator than at the poles, by roughly half a percent. Earth's rotation and its slightly flattened shape both reduce the effective pull of gravity at the equator, although the object's mass stays the same.",
   explanation:"Correct. Surface gravity is about 9.78 m/s² at the equator and 9.83 m/s² at the poles, a difference of about 0.5%. Mass is unchanged; only weight differs.",
   checkTip:"Lateral reading: look up measured surface gravity at the equator and at the poles.",
   source:"NASA NSSDC Earth Fact Sheet; a geophysics or physical geography text" },
 { text:"Ignoring air resistance, a bullet fired horizontally over level ground and a bullet dropped from the same height at the same instant hit the ground at the same time. The sideways motion does not change how quickly the bullet falls.",
   explanation:"Correct. Vertical and horizontal motion are independent, so both bullets accelerate downward at g and fall for the same time.",
   checkTip:"Extreme-case test: a faster bullet travels further sideways, but does it fall any more slowly? Check a projectile-motion explainer.",
   source:"Introductory physics text, projectile motion; NCERT Physics (Class 11), Motion in a Plane" }),

pair("P03", {topic:"Mechanics", difficulty:"easy", truth:"flawed", errorType:"wrong_number"},
 { text:"A cyclist covers 120 metres in 8 seconds. Her average speed is distance divided by time, so 120 ÷ 8 = 12 m/s.",
   explanation:"The method is right but the arithmetic is wrong: 120 ÷ 8 = 15 m/s, not 12.",
   correctVersion:"120 ÷ 8 = 15 m/s.",
   checkTip:"Recompute with a calculator. Multiply back: 12 × 8 = 96, not 120.",
   source:"NCERT Science (Class 9), chapter on Motion; confirm edition" },
 { text:"Step 1: Average speed = distance ÷ time. Step 2: 400 m ÷ 50 s = 6 m/s. So the runner's average speed is 6 m/s.",
   explanation:"The method is right but 400 ÷ 50 = 8, so the speed is 8 m/s, not 6.",
   correctVersion:"400 ÷ 50 = 8 m/s.",
   checkTip:"Multiply back: 6 × 50 = 300, not 400.",
   source:"NCERT Science (Class 9), chapter on Motion; confirm edition" }),

pair("P04", {topic:"Mechanics", difficulty:"hard", truth:"flawed", errorType:"overgeneralisation", gradeBand:"10-12"},
 { text:"If an object moves at constant speed, no net force acts on it. A car driving round a circular track at steady speed is an example.",
   explanation:"Newton's first law is about constant velocity: constant speed in a constant direction. Going round a track, the car's direction keeps changing, so its velocity changes and a net (centripetal) force acts towards the centre.",
   correctVersion:"Constant speed round a curve still needs a net force towards the centre.",
   checkTip:"Extreme-case test: picture the car at opposite sides of the circle. Is it heading in the same direction at both?",
   source:"NCERT Science (Class 9), Force and Laws of Motion; NCERT Physics (Class 11), Laws of Motion" },
 { text:"A heavier object always has more kinetic energy than a lighter one. For example, a 10 kg bowling ball rolling at 4 m/s has 80 J of kinetic energy, while a 1 kg ball at the same speed has only 8 J.",
   explanation:"The example is correct, but the general rule is not: kinetic energy is ½mv², so speed matters too, and it is squared. A 0.16 kg ball thrown at 30 m/s has about 72 J, far more than a 100 kg cart rolling at 0.1 m/s (about 0.5 J).",
   correctVersion:"Mass alone does not decide kinetic energy; speed squared also matters.",
   checkTip:"Test an extreme case: give the lighter object a much higher speed and recompute ½mv².",
   source:"NCERT Science (Class 9), Work and Energy" }),

/* ================= LIGHT, SOUND AND WAVES ================= */
pair("P05", {topic:"Light and sound", difficulty:"medium", truth:"correct", conflictsWith:["P07"]},
 { text:"Light travels at about 300,000 km per second in a vacuum. NASA's Moon fact sheet lists the Moon's mean orbital distance (semimajor axis) as about 384,000 km, so light takes a little over one second to travel from the Moon to Earth.",
   explanation:"Correct. 384,000 ÷ 300,000 ≈ 1.3 seconds.",
   checkTip:"Recompute: distance ÷ speed.",
   source:"NASA NSSDC Moon Fact Sheet; NIST value for the speed of light" },
 { text:"According to the SciJinks weather site, when sunlight passes from air into a water droplet it slows down and bends, which is called refraction, because water is denser than air.",
   explanation:"Correct. Light travels more slowly in water than in air, and the change of speed bends the ray (refraction).",
   checkTip:"Look up a ray diagram of refraction at an air-water boundary and check which way the ray bends.",
   source:"SciJinks (scijinks.gov), What causes a rainbow?" }),

pair("P06", {topic:"Light and sound", difficulty:"medium", truth:"correct", surprising:true, conflictsWith:["P08"]},
 { text:"Sound travels more than four times faster in water than in air: roughly 1,500 m/s in water compared with about 340 m/s in air. Water is much harder to compress than air, and this stiffness more than makes up for its greater density.",
   explanation:"Correct. Speed of sound is about 340 m/s in air and about 1,480 to 1,500 m/s in fresh or sea water. It depends on stiffness (bulk modulus) and density, and water's far greater stiffness outweighs its greater density.",
   checkTip:"Lateral reading: compare a table of the speed of sound in different media.",
   source:"NCERT Science (Class 9), Sound; a standard physics data table" },
 { text:"A rainbow is not a physical object at a fixed place in the sky. Each observer sees a slightly different rainbow, made by light returned from different raindrops, so two people standing apart do not see exactly the same one.",
   explanation:"Correct. A rainbow is an optical effect that depends on where you stand; the drops sending light to your eye differ from those sending light to someone else.",
   checkTip:"Lateral reading: search how a rainbow forms and why it seems to move when you move.",
   source:"Atmospheric optics explainer (for example NOAA / National Weather Service)" }),

pair("P07", {topic:"Light and sound", difficulty:"medium", truth:"flawed", errorType:"false_reason", conflictsWith:["P05"]},
 { text:"We see lightning before we hear thunder because light waves are produced first and the sound waves are produced a moment afterwards.",
   explanation:"Lightning produces light and sound at essentially the same moment. We see it first because light travels close to a million times faster than sound in air.",
   correctVersion:"Light is far faster than sound; there is no delay at the source.",
   checkTip:"Check a trusted source for the speeds of light and of sound, then ask whether the explanation needs a delay at the source.",
   source:"NCERT Science (Class 9), Sound; NOAA / National Weather Service lightning pages" },
 { text:"The sky is blue because the atmosphere reflects the colour of the oceans back upward. The sea absorbs red light and reflects blue, and this blue then appears across the whole sky.",
   explanation:"The sky is blue because air molecules scatter short (blue) wavelengths of sunlight more strongly than long ones (Rayleigh scattering). The sky is also blue over deserts and inland, far from any ocean.",
   correctVersion:"Blue light is scattered most by air molecules.",
   checkTip:"Look for a counter-example: is the sky still blue far from the sea?",
   source:"NASA or NOAA explainers on why the sky is blue; NCERT Science (Class 10), Human Eye and Colourful World" }),

pair("P08", {topic:"Light and sound", difficulty:"medium", truth:"flawed", errorType:"wrong_number", conflictsWith:["P06"]},
 { text:"At room temperature, sound travels through air at about 3,430 m/s. This means a sound takes roughly 3 seconds to travel 10 km.",
   explanation:"The speed of sound in air is about 343 m/s, ten times smaller. A sound takes about 29 seconds to travel 10 km.",
   correctVersion:"About 343 m/s.",
   checkTip:"Order-of-magnitude check: a jet at 900 km/h moves about 250 m/s. Would sound be 14 times faster than that?",
   source:"NCERT Science (Class 9), Sound; NASA Glenn speed-of-sound page" },
 { text:"Wave speed equals frequency multiplied by wavelength. For a wave on a string with a frequency of 25 Hz and a wavelength of 4 m, that gives 25 × 4 = 120 m/s.",
   explanation:"The formula is right but 25 × 4 = 100, so the speed is 100 m/s.",
   correctVersion:"25 × 4 = 100 m/s.",
   checkTip:"Recompute the multiplication, and check units: Hz × m = m/s.",
   source:"NCERT Science (Class 9), Sound (wave speed)" }),

/* ================= ELECTRICITY AND MAGNETISM ================= */
pair("P09", {topic:"Electricity", difficulty:"easy", truth:"correct", conflictsWith:["P10"]},
 { text:"A 12 V battery connected across a 4 Ω resistor drives a current of 3 A. This follows from Ohm's law, V = I × R, so I = 12 ÷ 4 = 3 A.",
   explanation:"Correct. I = V ÷ R = 12 ÷ 4 = 3 A.",
   checkTip:"Recompute, then check units: volts divided by ohms gives amperes.",
   source:"NCERT Science (Class 10), Electricity" },
 { text:"A 10 V supply across a 5 Ω resistor drives a current of 2 A. Using Ohm's law, I = V ÷ R = 10 ÷ 5 = 2 A.",
   explanation:"Correct. 10 ÷ 5 = 2 A.",
   checkTip:"Multiply back: 2 A × 5 Ω = 10 V.",
   source:"NCERT Science (Class 10), Electricity" }),

pair("P10", {topic:"Electricity", difficulty:"easy", truth:"flawed", errorType:"wrong_unit", conflictsWith:["P09","R01"]},
 { text:"Electric current is measured in volts. A typical phone charger supplies a current of about 2 volts.",
   explanation:"Current is measured in amperes (a phone charger supplies about 2 amperes). The volt is the unit of potential difference.",
   correctVersion:"Current is measured in amperes.",
   checkTip:"Unit check: in V = I × R, volts and current cannot both be V.",
   source:"NCERT Science (Class 10), Electricity; NIST Guide to the SI" },
 { text:"Power is measured in joules. A typical LED bulb has a power rating of about 10 joules.",
   explanation:"Power is measured in watts (one watt is one joule per second). The joule is the unit of energy and work.",
   correctVersion:"Power is measured in watts.",
   checkTip:"Unit check: power is energy per unit time, so its unit must contain 'per second'.",
   source:"NCERT Science (Class 9), Work and Energy (power); NIST Guide to the SI" }),

pair("P11", {topic:"Electricity", difficulty:"medium", truth:"flawed", errorType:"false_reason"},
 { text:"A compass needle points towards the north because it is attracted to the Pole Star, Polaris, which sits almost directly above the North Pole.",
   explanation:"A compass needle is a small magnet that lines up with Earth's magnetic field. It is not attracted by any star, and it works indoors and under cloudy skies.",
   correctVersion:"It aligns with Earth's magnetic field.",
   checkTip:"Test an extreme case: does a compass stop working on a cloudy night or inside a room?",
   source:"NCERT Science (Class 10), Magnetic Effects of Electric Current; NOAA geomagnetism pages" },
 { text:"A magnet attracts an iron nail but does not noticeably attract an aluminium nail because iron is denser and heavier, so the magnet can pull it more easily.",
   explanation:"The difference is not weight. Iron is ferromagnetic: its magnetic domains line up in a magnetic field. Aluminium is not ferromagnetic, and a heavy non-magnetic object such as a lead weight is not attracted either.",
   correctVersion:"Iron is ferromagnetic; density is not the reason.",
   checkTip:"Test the reasoning: lead is denser and heavier than iron. Is a lead weight attracted by a magnet?",
   source:"School physics text on magnetic materials (for example NCERT Science, Class 6, Fun with Magnets); confirm edition and wording" }),

/* ================= SPACE AND EARTH SCIENCE ================= */
pair("P12", {topic:"Space and Earth", difficulty:"medium", truth:"correct"},
 { text:"NOAA's National Ocean Service explains that ocean tides are caused mainly by the gravitational pull of the Moon on Earth's oceans. The Sun also contributes, but its effect is smaller because it is so much farther away.",
   explanation:"Correct. The Moon is the main tide-raising body; the Sun's tidal effect is roughly half the Moon's.",
   checkTip:"Check a trusted source such as NOAA's tides explainer.",
   source:"NOAA National Ocean Service, Tides and Water Levels" },
 { text:"According to NASA, the Moon's phases happen because, as the Moon orbits Earth, we see different amounts of its sunlit half. They are not caused by Earth's shadow falling on the Moon.",
   explanation:"Correct. Earth's shadow causes lunar eclipses, which are rare. Phases happen every month.",
   checkTip:"Lateral reading: check how a lunar eclipse differs from an ordinary phase.",
   source:"NASA Moon phases explainers" }),

pair("P13", {topic:"Space and Earth", difficulty:"hard", truth:"correct", surprising:true, gradeBand:"10-12"},
 { text:"NASA's Venus fact sheet lists a rotation period of about 243 Earth days, which is longer than the roughly 225 Earth days Venus takes to orbit the Sun. So one full turn on its axis takes longer than a Venusian year.",
   explanation:"Correct. Venus's rotation period is about 243 Earth days and its orbital period about 225. (The sunrise-to-sunrise day is shorter, about 117 Earth days, because Venus spins backwards.)",
   checkTip:"Lateral reading: compare the rotation period and orbital period of Venus on a NASA fact sheet.",
   source:"NASA NSSDC Venus Fact Sheet" },
 { text:"NASA's planetary fact sheets show that Venus, not Mercury, is the hottest planet in the solar system, with surface temperatures of about 465 °C. It is hotter even than the sunlit side of Mercury (roughly 430 to 450 °C at its hottest) because its thick carbon dioxide atmosphere traps heat, while Mercury has almost no atmosphere.",
   explanation:"Correct. Venus's runaway greenhouse effect makes it hotter than Mercury, even though Mercury is closer to the Sun.",
   checkTip:"Lateral reading: compare surface temperatures for Venus and Mercury on NASA fact sheets.",
   source:"NASA NSSDC Venus and Mercury Fact Sheets" }),

pair("P14", {topic:"Space and Earth", difficulty:"medium", truth:"flawed", errorType:"overgeneralisation"},
 { text:"Every planet in the solar system has at least one moon. Earth has one, Mars has two, and Jupiter and Saturn have many more.",
   explanation:"Mercury and Venus have no moons at all.",
   correctVersion:"Mercury and Venus have no moons.",
   checkTip:"Ask: is there any exception? Look up the moon count for each planet.",
   source:"NASA Solar System Exploration, planet pages" },
 { text:"The planets orbit the Sun in one direction and spin in that same direction too, a pattern inherited from the rotating cloud of gas and dust the solar system formed from.",
   explanation:"The planets share an orbital direction, but spin is not shared: Venus spins backwards (retrograde) and Uranus is tipped on its side (about 98°).",
   correctVersion:"Orbits share a direction; spins do not.",
   checkTip:"Look for a counter-example: check the rotation direction of each planet in a fact table.",
   source:"NASA NSSDC Planetary Fact Sheets" }),

pair("P15", {topic:"Space and Earth", difficulty:"hard", truth:"flawed", errorType:"fake_source", gradeBand:"10-12"},
 { text:"Jupiter is the largest planet in the solar system, with an equatorial diameter of about 143,000 km. This figure is confirmed in the 2019 NASA report 'Planetary Diameters Revisited', which compared measurements from several missions.",
   explanation:"Jupiter's size is right, but the cited report is invented for this game. A realistic-looking reference is not evidence that it exists.",
   correctVersion:"The fact is correct; the citation is fabricated.",
   checkTip:"Source existence check: search the exact report title. If nothing official comes up, do not trust the citation.",
   source:"NASA NSSDC Jupiter Fact Sheet. AUTHOR CHECK: confirm no real NASA report has this title.", needsLookup:true },
 { text:"Dry air is about 78% nitrogen and 21% oxygen, with argon making up most of the remaining 1%. These proportions are reported in a 1998 survey, 'Terrestrial Gas Fractions', published in the Journal of Atmospheric Reference Data.",
   explanation:"The percentages are right, but the survey and journal citation are invented for this game. Check that a source exists before trusting it.",
   correctVersion:"The fact is correct; the citation is fabricated.",
   checkTip:"Source existence check: search the exact title and journal. If you cannot find them, do not rely on the citation.",
   source:"NASA NSSDC Earth Fact Sheet. AUTHOR CHECK: confirm no real journal or article matches these names.", needsLookup:true }),

/* ================= BASIC MATHS AND UNITS ================= */
pair("P16", {topic:"Maths and units", difficulty:"easy", truth:"correct"},
 { text:"A rectangle that is 12 cm long and 5 cm wide has an area of 60 cm² and a perimeter of 34 cm.",
   explanation:"Correct. Area = 12 × 5 = 60 cm². Perimeter = 2 × (12 + 5) = 34 cm.",
   checkTip:"Recompute both values.",
   source:"NCERT Mathematics (Class 7), Perimeter and Area" },
 { text:"The interior angles of any triangle on a flat surface add up to 180 degrees. So in a triangle with angles of 50° and 60°, the third angle is 180 − 110 = 70°.",
   explanation:"Correct. The angle sum of a triangle is 180°, and 180 − 50 − 60 = 70°.",
   checkTip:"Recompute the subtraction.",
   source:"NCERT Mathematics (Class 7), The Triangle and its Properties" }),

pair("P17", {topic:"Maths and units", difficulty:"medium", truth:"correct"},
 { text:"For the numbers 4, 8, 9 and 15, the mean is 9 and the median is 8.5. The mean is the sum (36) divided by four, and the median is halfway between the two middle values, 8 and 9.",
   explanation:"Correct. Mean = 36 ÷ 4 = 9. Median = (8 + 9) ÷ 2 = 8.5.",
   checkTip:"Recompute both values.",
   source:"NCERT Mathematics (Class 9), Statistics" },
 { text:"2 is the only even prime number. Every other prime is odd, because any even number greater than 2 is divisible by 2 and so has a factor other than 1 and itself.",
   explanation:"Correct. Every even number above 2 has 2 as a factor, so it cannot be prime.",
   checkTip:"Test it: list the first ten primes and look for another even one.",
   source:"NCERT Mathematics (Class 6), Playing with Numbers" }),

pair("P18", {topic:"Maths and units", difficulty:"easy", truth:"flawed", errorType:"wrong_unit"},
 { text:"A box measuring 5 cm × 4 cm × 3 cm has a volume of 60 cm². Since 1,000 cm³ is one litre, that is 0.06 litres.",
   explanation:"The number is right but the unit is wrong. Volume is in cubic units: 60 cm³ (cm² is a unit of area).",
   correctVersion:"60 cm³.",
   checkTip:"Unit check: length × length × length gives cm³, not cm².",
   source:"NCERT Mathematics (Class 8), Mensuration" },
 { text:"A tank measuring 2 m × 1 m × 1 m has a volume of 2 m². Since 1 m³ holds 1,000 litres, the tank holds 2,000 litres.",
   explanation:"The number is right but the unit is wrong. Volume is 2 m³ (m² is a unit of area).",
   correctVersion:"2 m³.",
   checkTip:"Unit check: three lengths multiplied give a cubic unit.",
   source:"NCERT Mathematics (Class 8), Mensuration" }),

/* ================= RESERVE PAIRS (use only if a core pair fails verification) ================= */
pair("R01", {topic:"Electricity", difficulty:"medium", truth:"correct", reserve:true, conflictsWith:["P10"]},
 { text:"In a series circuit the same current flows through every component. In a parallel circuit the current splits between the branches, and the voltage across each branch is the same.",
   explanation:"Correct. Series: one path, same current. Parallel: several paths, current divides, same voltage across each branch.",
   checkTip:"Redraw both circuits and trace the paths a charge could take.",
   source:"NCERT Science (Class 10), Electricity" },
 { text:"A fuse protects a circuit by melting and breaking the circuit when the current becomes too large. It is placed in series with the appliance it protects.",
   explanation:"Correct. A fuse wire has a low melting point; excess current heats it until it melts, cutting off the current.",
   checkTip:"Ask: why would a fuse in parallel not work? Think about where the current flows.",
   source:"NCERT Science (Class 10), Electricity" }),

pair("R02", {topic:"Maths and units", difficulty:"medium", truth:"flawed", errorType:"overgeneralisation", reserve:true},
 { text:"When you multiply two numbers, the answer is larger than both of them. For example, 3 × 4 = 12, which is bigger than both 3 and 4.",
   explanation:"This fails for numbers between 0 and 1, for zero and for negatives. For example, 0.5 × 4 = 2, which is smaller than 4.",
   correctVersion:"Not always; fractions, zero and negatives break it.",
   checkTip:"Extreme-case test: try 0, a fraction such as 0.5, and a negative number.",
   source:"NCERT Mathematics (Class 7), Fractions and Decimals" },
 { text:"Dividing a number by another number makes the result smaller than the original. For example, 12 ÷ 3 = 4, which is less than 12.",
   explanation:"Dividing by a number between 0 and 1 makes the result larger. For example, 12 ÷ 0.5 = 24.",
   correctVersion:"Not always; dividing by a fraction increases the result.",
   checkTip:"Extreme-case test: divide by 0.5 and by 1.",
   source:"NCERT Mathematics (Class 7), Fractions and Decimals" })
);


/* ---------- VERIFICATION RECORD (2026-12-08) ----------
 * Only items listed here are verified:true. "Primary source read" = the page was opened and the claim matched.
 * 'Primary source read' = opened by Claude in-session. 'User-supplied check' = reported by the author's own source check (OpenStax College Physics 2e); not opened by Claude.
 */
const VERIFICATION = {};
const _v = (ids, by, url) => ids.split(" ").forEach(id => { VERIFICATION[id] = { by, url: url || "" }; });
const OS172 = "https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound";
_v("P01a P01b P03a P03b P09a P09b P16a P16b P17a P18a P18b R02a R02b", "Arithmetic recomputed in code");
_v("P17b", "Definition of prime plus logic (even numbers above 2 have factor 2)");
_v("P10a P10b", "SI unit definitions (ampere, volt, watt, joule); NIST SI page not opened");
_v("P02a", "Primary source read (NASA fact sheet: Earth gravity 9.78 equator, 9.83 poles)", "https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html");
const OSC = "https://openstax.org/books/college-physics-2e/pages/";
_v("P02b", "User-supplied check: OpenStax College Physics 2e 3.4 (perpendicular motions are independent)", OSC + "3-4-projectile-motion");
_v("P04a", "User-supplied check: OpenStax College Physics 2e 6.2 (circular motion needs a net force toward the centre)", OSC + "6-2-centripetal-acceleration");
_v("P04b", "User-supplied check: OpenStax College Physics 2e 7.2 (KE = 1/2 m v^2); energies recomputed in code", OSC + "7-2-kinetic-energy-and-the-work-energy-theorem");
_v("P11a", "User-supplied check: OpenStax College Physics 2e 22.1 (compass aligns with Earth's field)", OSC + "22-1-magnets");
_v("P11b", "User-supplied check: OpenStax College Physics 2e 22.2 (ferromagnetism, not density)", OSC + "22-2-ferromagnets-and-electromagnets");
_v("R01a", "User-supplied check: OpenStax College Physics 2e 21.1 (series/parallel)", OSC + "21-1-resistors-in-series-and-parallel");
_v("R01b", "User-supplied check: OpenStax College Physics 2e 20.6 (fuse in series)", OSC + "20-6-electric-hazards-and-the-human-body");
_v("P05a", "Primary source read", "https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html");
_v("P05b P06b", "Primary source read", "https://scijinks.gov/rainbow/");
_v("P06a P07a P08a P08b", "Primary source read (OpenStax University Physics 17.2)", OS172);
_v("P07b", "Primary source read", "https://spaceplace.nasa.gov/blue-sky/en/");
_v("P12a", "Primary source read (NOAA tides tutorial)", "https://oceanservice.noaa.gov/education/tutorial_tides/tides02_cause.html");
_v("P12b", "Primary source read", "https://science.nasa.gov/moon/top-moon-questions/");
_v("P13a P13b P14a", "Primary source read (NASA Venus and Mercury fact sheets)", "https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html");
_v("P14b", "Primary source read (JPL planetary physical parameters)", "https://ssd.jpl.nasa.gov/planets/phys_par.html");
_v("P15a", "Fact: JPL parameters (Jupiter radius 71,492 km). Cited report title searched twice, no match found", "https://ssd.jpl.nasa.gov/planets/phys_par.html");
_v("P15b", "Fact: US Standard Atmosphere 1976 values. Cited title and journal searched, no match found", "https://pds-atmospheres.nmsu.edu/education_and_outreach/encyclopedia/molecular_abundances.htm");
QUESTION_BANK.forEach(i => {
  const v = VERIFICATION[i.id];
  if (v) Object.assign(i, { verified: true, verifiedOn: "2026-12-08", verifiedBy: v.by, sourceUrl: v.url });
});

/* ---------- Matched-round builder ----------
 * Returns { round1:[12 items], round2:[12 matching items] }.
 * Each round: 6 correct + 6 flawed, no conflicting pairs, no more than 3 same-truth items in a row,
 * and round 2 uses the other side of every pair used in round 1.
 * opts: { rnd: ()=>number, perTruth: 6, requireVerified: false }
 */
function buildMatchedRounds(bank, opts) {
  opts = opts || {};
  const rnd = opts.rnd || Math.random, perTruth = opts.perTruth || 6;
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const byPair = {};
  bank.forEach(it => { (byPair[it.pairId] = byPair[it.pairId] || []).push(it); });
  const pairs = Object.values(byPair).filter(p => p.length === 2 && (!opts.requireVerified || p.every(i => i.verified)));
  const clash = (p, q) => p[0].conflictsWith.includes(q[0].pairId) || q[0].conflictsWith.includes(p[0].pairId);
  const okRuns = (items) => { let run = 1; for (let i = 1; i < items.length; i++) { run = items[i].truth === items[i-1].truth ? run + 1 : 1; if (run > 3) return false; } return true; };
  for (let attempt = 0; attempt < 500; attempt++) {
    const chosen = []; let ok = true;
    for (const truth of ["correct", "flawed"]) {
      const pool = shuffle(pairs.filter(p => p[0].truth === truth && !p[0].reserve))
        .concat(shuffle(pairs.filter(p => p[0].truth === truth && p[0].reserve)));
      let n = 0;
      for (const p of pool) {
        if (n >= perTruth) break;
        if (chosen.some(c => clash(c, p))) continue;
        chosen.push(p); n++;
      }
      if (n < perTruth) { ok = false; break; }
    }
    if (!ok) continue;
    if (chosen.filter(p => p[0].errorType === "fake_source").length > 1) continue;
    const r1 = [], r2 = [];
    chosen.forEach(p => { const flip = rnd() < 0.5; r1.push(flip ? p[0] : p[1]); r2.push(flip ? p[1] : p[0]); });
    for (let t = 0; t < 200; t++) {
      const a = shuffle(r1), order = a.map(x => x.pairId);
      const b = order.map(id => r2.find(x => x.pairId === id));
      if (okRuns(a) && okRuns(b)) return { round1: a, round2: b };
    }
  }
  throw new Error("Not enough verified, non-conflicting pairs to build a round.");
}

if (typeof module !== "undefined") module.exports = { QUESTION_BANK, buildMatchedRounds };
