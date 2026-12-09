# Verification log (2026-12-08)

All 40 items carry a record. Provenance: {"arithmetic / definitions":16,"primary source read by Claude":17,"user-supplied check":7}.

"Primary source read" = opened by Claude and the claim matched. "User-supplied check" = reported by the author (OpenStax College Physics 2e sections), not opened by Claude. A human spot-check of any item is still welcome.

| Item | Verdict | Evidence | URL |
|---|---|---|---|
| P01a | correct | Arithmetic recomputed in code |  |
| P01b | correct | Arithmetic recomputed in code |  |
| P02a | correct | Primary source read (NASA fact sheet: Earth gravity 9.78 equator, 9.83 poles) | https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html |
| P02b | correct | User-supplied check: OpenStax College Physics 2e 3.4 (perpendicular motions are independent) | https://openstax.org/books/college-physics-2e/pages/3-4-projectile-motion |
| P03a | flawed (wrong_number) | Arithmetic recomputed in code |  |
| P03b | flawed (wrong_number) | Arithmetic recomputed in code |  |
| P04a | flawed (overgeneralisation) | User-supplied check: OpenStax College Physics 2e 6.2 (circular motion needs a net force toward the centre) | https://openstax.org/books/college-physics-2e/pages/6-2-centripetal-acceleration |
| P04b | flawed (overgeneralisation) | User-supplied check: OpenStax College Physics 2e 7.2 (KE = 1/2 m v^2); energies recomputed in code | https://openstax.org/books/college-physics-2e/pages/7-2-kinetic-energy-and-the-work-energy-theorem |
| P05a | correct | Primary source read | https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html |
| P05b | correct | Primary source read | https://scijinks.gov/rainbow/ |
| P06a | correct | Primary source read (OpenStax University Physics 17.2) | https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound |
| P06b | correct | Primary source read | https://scijinks.gov/rainbow/ |
| P07a | flawed (false_reason) | Primary source read (OpenStax University Physics 17.2) | https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound |
| P07b | flawed (false_reason) | Primary source read | https://spaceplace.nasa.gov/blue-sky/en/ |
| P08a | flawed (wrong_number) | Primary source read (OpenStax University Physics 17.2) | https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound |
| P08b | flawed (wrong_number) | Primary source read (OpenStax University Physics 17.2) | https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound |
| P09a | correct | Arithmetic recomputed in code |  |
| P09b | correct | Arithmetic recomputed in code |  |
| P10a | flawed (wrong_unit) | SI unit definitions (ampere, volt, watt, joule); NIST SI page not opened |  |
| P10b | flawed (wrong_unit) | SI unit definitions (ampere, volt, watt, joule); NIST SI page not opened |  |
| P11a | flawed (false_reason) | User-supplied check: OpenStax College Physics 2e 22.1 (compass aligns with Earth's field) | https://openstax.org/books/college-physics-2e/pages/22-1-magnets |
| P11b | flawed (false_reason) | User-supplied check: OpenStax College Physics 2e 22.2 (ferromagnetism, not density) | https://openstax.org/books/college-physics-2e/pages/22-2-ferromagnets-and-electromagnets |
| P12a | correct | Primary source read (NOAA tides tutorial) | https://oceanservice.noaa.gov/education/tutorial_tides/tides02_cause.html |
| P12b | correct | Primary source read | https://science.nasa.gov/moon/top-moon-questions/ |
| P13a | correct | Primary source read (NASA Venus and Mercury fact sheets) | https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html |
| P13b | correct | Primary source read (NASA Venus and Mercury fact sheets) | https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html |
| P14a | flawed (overgeneralisation) | Primary source read (NASA Venus and Mercury fact sheets) | https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html |
| P14b | flawed (overgeneralisation) | Primary source read (JPL planetary physical parameters) | https://ssd.jpl.nasa.gov/planets/phys_par.html |
| P15a | flawed (fake_source) | Fact: JPL parameters (Jupiter radius 71,492 km). Cited report title searched twice, no match found | https://ssd.jpl.nasa.gov/planets/phys_par.html |
| P15b | flawed (fake_source) | Fact: US Standard Atmosphere 1976 values. Cited title and journal searched, no match found | https://pds-atmospheres.nmsu.edu/education_and_outreach/encyclopedia/molecular_abundances.htm |
| P16a | correct | Arithmetic recomputed in code |  |
| P16b | correct | Arithmetic recomputed in code |  |
| P17a | correct | Arithmetic recomputed in code |  |
| P17b | correct | Definition of prime plus logic (even numbers above 2 have factor 2) |  |
| P18a | flawed (wrong_unit) | Arithmetic recomputed in code |  |
| P18b | flawed (wrong_unit) | Arithmetic recomputed in code |  |
| R01a | correct | User-supplied check: OpenStax College Physics 2e 21.1 (series/parallel) | https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel |
| R01b | correct | User-supplied check: OpenStax College Physics 2e 20.6 (fuse in series) | https://openstax.org/books/college-physics-2e/pages/20-6-electric-hazards-and-the-human-body |
| R02a | flawed (overgeneralisation) | Arithmetic recomputed in code |  |
| R02b | flawed (overgeneralisation) | Arithmetic recomputed in code |  |

## Known limits
- P15a and P15b: cited report/journal titles were searched and not found; absence in search is evidence, not proof.
- P10: SI definitions (NIST page not opened).
- AI cross-checks agreed with every label; their citations were not relied on.
