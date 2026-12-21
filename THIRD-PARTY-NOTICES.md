# Third-party material

## three.js 0.187.0 (bundled in salt/app.js, acids/acids.js, redox/redox.js and light/light.js)
MIT license; the full text is in licenses/three.js-LICENSE.txt. https://threejs.org/

## KaTeX 0.19.0 (formulas made at build time; style sheet and fonts in katex/)
MIT license; the full text is in licenses/KaTeX-LICENSE.txt. https://katex.org/

## Barlow Semi Condensed and IBM Plex Mono (assets/fonts)
SIL Open Font License 1.1; the full texts are in licenses/Barlow-Semi-Condensed-OFL.txt and
licenses/IBM-Plex-Mono-OFL.txt.

## Images (in maps/, built by tools/maps.py)
NASA and USGS images are generally not subject to copyright in the United States; NASA's media guidelines allow
educational use with credit. The maps are resized; what else is changed is listed in tools/maps.py.

- Enceladus: "Color Maps of Enceladus – 2014", PIA18435. NASA/JPL-Caltech/Space Science Institute/Lunar and
  Planetary Institute. Enhanced color. https://science.nasa.gov/photojournal/ (PIA18435)
- Europa: Europa Voyager - Galileo SSI Global Mosaic 500m. USGS Astrogeology Science Center; NASA/JPL.
  Black and white; color added for this tool.
  https://planetarymaps.usgs.gov/mosaic/Europa_Voyager_GalileoSSI_global_mosaic_500m.tif
- Jupiter: "Cassini's Best Maps of Jupiter (Cylindrical Map)", PIA07782. NASA/JPL/Space Science Institute.
  https://science.nasa.gov/photojournal/cassinis-best-maps-of-jupiter-cylindrical-map/
- Saturn's rings: "A Full Sweep of Saturn's Rings", PIA11142. NASA/JPL/Space Science Institute.
  https://science.nasa.gov/photojournal/a-full-sweep-of-saturns-rings/
- Saturn's band colors: "The Greatest Saturn Portrait ...Yet", PIA06193. NASA/JPL/Space Science Institute.
  https://www.jpl.nasa.gov/images/pia06193-the-greatest-saturn-portrait-yet/

The star field and the faces of the cutaway are drawn by the code.

## Images for lesson 2, Acid Clouds and Alkaline Oceans (in maps/acids-*.js, built by tools/maps_acids.py)
Resized; what else is changed is listed in tools/maps_acids.py. The Enceladus map is the one credited above.

- Venus surface: Venus Magellan Global C3-MDIR Mosaic 2025m. USGS Astrogeology Science Center; NASA/JPL.
  Radar brightness, shown in gray; public domain.
  https://astrogeology.usgs.gov/search/map/venus_magellan_global_c3_mdir_mosaic_2025m
- Mars: Mars Viking Colorized Global Mosaic (MDIM 2.1), the 1 km reduction "Mars_Viking_MDIM21_ClrMosaic_1km.jpg"
  on Wikimedia Commons. NASA/JPL/USGS; colorized by NASA Ames. Public domain.
  https://astrogeology.usgs.gov/search/map/mars_viking_colorized_global_mosaic_232m
- Earth: Blue Marble Next Generation with Topography and Bathymetry, April 2004. NASA Earth Observatory
  (Reto Stöckli). https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography-bathymetry
- Venus cloud tops: Akatsuki UVI longitude-latitude map data v1.1, 365 nm, nine maps from 29 August to
  2 September 2023 (orbit 257). Murakami, S. et al., JAXA Data Archives and Transmission System,
  doi:10.17597/isas.darts/vco-00016; CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Changes: the
  maps are shifted to follow the clouds' 4.2-day turn and pieced together, each map's brightness trend across
  the disk is divided out, the contrast of the cloud features is raised 2.5 times, the latitudes beyond about
  55 degrees (not seen well) are filled with an even tone, and the ultraviolet brightness is tinted pale
  yellow. See tools/maps_acids.py.

## Images for lesson 3, Rust, Peroxide and Hydrogen (in maps/redox-*.js, built by tools/maps_redox.py)
Resized; what else is changed is listed in tools/maps_redox.py. Mars is the lesson 2 map and Europa the lesson 1
map, both credited above.

- Io: Io Galileo SSI / Voyager Global Mosaic, color merge, 1 km ("Io_GalileoSSI-Voyager_Global_Mosaic_ClrMerge_1km.tif").
  USGS Astrogeology Science Center; NASA/JPL. False color, kept as published; public domain.
  https://planetarymaps.usgs.gov/mosaic/Io_GalileoSSI-Voyager_Global_Mosaic_ClrMerge_1km.tif
- Titan: Titan Cassini ISS Global Mosaic, 938 nm, 4 km ("Titan_ISS_P19658_Mosaic_Global_4km.tif"). Cassini ISS
  Team; NASA/JPL-Caltech/Space Science Institute; USGS Astrogeology Science Center. Near-infrared brightness seen
  through the haze, shown in gray; rows with no data near the poles filled with the gray of the nearest rows.
  Public domain. https://planetarymaps.usgs.gov/mosaic/Titan_ISS_P19658_Mosaic_Global_4km.tif

## Sounds (in sounds/, built by tools/sounds.py)
Space is silent. The background sound (drone, spray hiss, field hum) is made by the code with the Web Audio
API and is not a recording. The Listen cards play these real recordings of radio and plasma waves, made
audible by the mission teams. Both are evened out in level and stored as MP3, and both are cleaned; nothing is
added or re-pitched (details in tools/sounds.py):
- the Enceladus recording has its clicks taken out, its rumble below 200 Hz cut and 2 dB added around 2.4 kHz;
- the Europa recording has the buzz at the edges of its 19 ms blocks smoothed (each frequency averaged over about
  23 ms), its steady background noise lowered with the noisereduce package, its rumble below 60 Hz cut, and
  2.5 dB added around 1.8 kHz and 1.5 dB above 3 kHz.

The recordings:

- Enceladus: "Sounds of Enceladus", PIA07869, Cassini magnetometer, flybys of 17 February and 9 March 2005.
  NASA/JPL. https://science.nasa.gov/photojournal/sounds-of-enceladus/
- Europa: Juno Waves audio from the Europa flyby of 29 September 2022. NASA/JPL-Caltech/SwRI/University of
  Iowa; audio by the University of Iowa Radio and Plasma Wave Group, licensed CC BY 3.0
  (https://creativecommons.org/licenses/by/3.0/).
  https://space.physics.uiowa.edu/plasma-wave/juno/audio/202209/jno-E45-LFRH-Europa-fuh-22-272-0836-1006-blk.html

## Pictures in the README

The pictures in `images/` are screenshots of this tool. The surface maps of Enceladus, Europa, Jupiter and
Saturn seen in them are the NASA, JPL and USGS images credited above, which are in the public domain; the
rest of each picture is this project's own work, under the licenses in this repository.
