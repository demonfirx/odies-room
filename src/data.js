// Everything the site says lives in this file. Client work is described in general terms, without client names or places.
export const SITE = { line: 'One Odie. Five departments.', pitch: 'IT, projects, design, hiring and video, from one person who likes all of it.',  name: 'Dewa Bagus Odie Ocxivian', short: 'Odie', email: 'dewabagusodie@gmail.com', github: 'https://github.com/demonfirx', linkedin: 'https://www.linkedin.com/in/dewabagusodieocxivian/', domain: 'natyournatsu.xyz' }

const k = n => `karya/${n}.jpg`
// img: a real file, or { i: kind } for an illustration drawn by code
export const BOOKS = [
  { id: 'it', title: 'IT & SYSTEMS', color: '#1f6468', ink: '#e6e2cb', spreads: [
    { title: 'A catalog you can spin around', sub: 'The LUWES website: devices, finished installations and 3D product pages in one place.', meta: '2026', steps: ['Sorted the catalog so buyers find a device fast.', 'Put products on screen in 3D, ready to turn.', 'Tested every page on computers and phones.'], quote: 'People come looking for a device, not for a menu.', box: 'Made with the LUWES team. See it live at luwesinovasimandiri.com', img: [k('web-1'), k('web-2'), k('web-3')] },
    { title: 'Ask the app, not the office', sub: 'Internal apps for sales, stock and work style tests.', meta: '2025–2026', steps: ['Brought customers, agendas and history together.', 'Made every item traceable: in, out or on loan.', 'Set up the servers, device data and routers behind it.'], quote: 'If you have to ask first, the button is not clear yet.', box: 'The pictures on this page are illustrations with sample data.', img: [{ i: 'crm' }, { i: 'stok' }, { i: 'server' }] } ] },
  { id: 'proyek', title: 'PROJECTS', color: '#1e4a35', ink: '#e4dcc0', spreads: [
    { title: 'Buildings that report back', sub: 'Reports, meeting notes and server care for systems that watch buildings and bridges.', meta: '2024–2026', steps: ['Turned system data into a clear weekly report.', 'Kept an eye on servers, networks and devices.', 'Explained every sensor in two languages.'], quote: 'A good report makes sense to people who were not on site.', box: 'Made with the team. Client names are hidden. The pictures are illustrations.', img: [{ i: 'jembatan' }, { i: 'grafik' }, { i: 'cek' }] },
    { title: 'Hundreds of rivers, one list', sub: 'Water level devices, rainfall data and weather forecasts, checked and sorted.', meta: '2024–2026', steps: ['Checked hundreds of water level stations.', 'Boiled the faults down to one repair list.', 'Held the forecasts up against field records.'], quote: 'A wrong number is more dangerous than a missing one.', box: 'Made with the team. Client names are hidden. The pictures are illustrations.', img: [{ i: 'air' }, { i: 'hujan' }, { i: 'peta' }] } ] },
  { id: 'desain', title: 'DESIGN', color: '#6f8f78', ink: '#1d241c', spreads: [
    { title: 'One app, told four ways', sub: 'GoAgri brochures and booklets for farmers, oil palm estates, general farming and government offices.', meta: '2026', steps: ['Found the one question each reader really asks.', 'Put the answer on the front page.', 'Took it all the way to print.'], quote: 'Can I fertilize today?', box: 'The brochures, booklets, leaflets and manuals share one style.', img: [k('goagri-4'), k('goagri-1'), k('goagri-2')] },
    { title: 'A brand you can hold', sub: 'Company profile, calendar, greeting cards, mascot and gifts.', meta: '2024–2026', steps: ['Shaped the company profile with the team.', 'Designed the 2027 calendar and greeting cards.', 'Put the brand on lanyards, notebooks and tumblers.'], quote: 'Good design is still in use after the event is over.', box: 'The company profile and ID cards were made with the team. The top and lower left pictures are illustrations.', img: [{ i: 'kalender' }, { i: 'merch' }, k('goagri-3')] } ] },
  { id: 'hr', title: 'HR & OFFICE', color: '#7a3632', ink: '#ecd9bd', spreads: [
    { title: 'More than ten roles to fill', sub: 'Job ads, interviews and work tests that help find the right person.', meta: '2024–2026', steps: ['Wrote job ads that say what the job really is.', 'Built interview questions and work tests.', 'Kept every application in order.'], quote: 'A clear job ad saves time for both sides.', box: 'Applicant data and test results are never shown. The pictures are illustrations.', img: [{ i: 'lowongan' }, { i: 'wawancara' }, { i: 'cek' }] },
    { title: 'The quiet work', sub: 'Inventory, network, printers and meeting notes. Boring when done right.', meta: '2024–2026', steps: ['Gave every item in the office a place on the list.', 'Got the network and printers working together.', 'Wrote the notes that keep decisions alive.'], quote: 'Work you do not notice is usually going well.', box: 'The pictures are illustrations, not a real floor plan or inventory.', img: [{ i: 'stok' }, { i: 'server' }, { i: 'notulen' }] } ] },
  { id: 'video', title: 'VIDEO & CONTENT', color: '#b08a34', ink: '#241a0c', spreads: [
    { title: 'Three seconds to win you over', sub: 'Introducing Luwes, the profile video and tutorial reels.', meta: '2026', steps: ['Wrote the story before touching a timeline.', 'Animated it with code, in Remotion.', 'Cut it for the web, big screens and phones.'], quote: 'The first three seconds decide the rest.', box: 'Go on, watch them. They play on the oscilloscope on the desk.', img: [k('video-1'), k('video-2'), k('video-3')] },
    { title: 'As if you were there', sub: 'Exhibitions, an innovation festival and office events.', meta: '2025–2026', steps: ['Filmed the moments that matter, not everything.', 'Picked the photos that tell the story.', 'Got it ready for social media.'], quote: 'One right photo is worth more than a hundred alike.', box: 'Photos of other people are not shown here.', img: [k('acara-3'), k('acara-2'), k('video-4')] } ] },
]

export const CARTS = [
  { slot: 'emas', art: 'star', title: 'Odie', text: 'One Odie, five departments. An Informatics graduate who fixes the server in the morning, designs a brochure for farmers at noon and writes a job ad before going home. Runs on curiosity and coffee.' },
  { slot: 'abu', art: 'pixel', title: 'Retro Museum', text: '137 years of Nintendo in ten rooms you can play with. 96 exhibits, 181 games, and a stamp for every room you finish.', url: 'https://nintendo-retro.vercel.app' },
  { slot: 'kotak', art: 'hole', title: 'Interstellar', text: 'Fly through a 3D gallery and straight at a black hole. Made with Three.js.' },
  { slot: 'k1', art: 'sakura', title: 'Sakura Drift', text: 'Pictures that fall like petals and words that drift. A Japanese-style playground of web effects.', url: 'https://sakura-drift.vercel.app' },
  { slot: 'k2', art: 'quest', title: 'QuestLife', text: 'Do the dishes, gain a level. An app that turns your to-do list into quests with rewards.', url: 'https://questlife-odie.vercel.app' },
  { slot: 'k3', art: 'sketch', title: 'RoughSketch', text: 'Sketch a page layout in minutes, with lines that look like you drew them on a napkin.', url: 'https://roughsketch-ui.vercel.app' },
  { slot: 'k4', art: 'arena', title: 'Battle Arena', text: 'Pick your fighter and beat the computer, turn by turn, with effects and sound to match.', url: 'https://pokemon-battle-beta.vercel.app' },
]

export const PROJECTS = [
  { id: 'pemantauan', title: 'MONITORING', sub: 'Building monitoring system', body: 'Data in, clear reports out. Dashboards and server care too. Made with the team. Client names are hidden.', art: 'wave' },
  { id: 'goagri', title: 'GOAGRI', sub: 'Brochures, booklets and manuals', body: 'One farming app, told four ways. Each reader gets their own answer on page one.', art: 'leaf' },
  { id: 'luwes', title: 'LUWES WEB', sub: 'Catalog and portfolio', body: 'A device catalog you can spin around in 3D. Live now. Made with the team.', art: 'globe', url: 'https://luwesinovasimandiri.com' },
  { id: 'kantor', title: 'OFFICE APPS', sub: 'Sales and stock', body: 'Every customer and every item, one search away. Only sample data is shown here.', art: 'grid' },
  { id: 'compro', title: 'COMPANY PROFILE', sub: 'LUWES 2026 profile book', body: 'The whole company in one book, from the words to the print file. Made with the team.', art: 'book' },
  { id: 'jembatan', title: 'BRIDGE', sub: 'Bridge monitoring', body: 'A bridge that can tell you how it feels, and a guide in two languages. The client name is hidden.', art: 'bridge' },
]

export const VIDEOS = [
  { id: 'introducing-luwes', title: 'INTRODUCING LUWES', len: '00:30' }, { id: 'profil-luwes', title: 'PROFILE VIDEO', len: '01:00' }, { id: 'reels-goagri', title: 'GOAGRI REELS', len: '00:46' },
  { id: 'expo-ice', title: 'EXPO ICE BSD', len: '00:15' }, { id: 'ui-innovation', title: 'UI INNOVATION', len: '00:05' }, { id: 'interstellar', title: 'INTERSTELLAR', len: '00:12' },
]

export const CV = { intro: 'One Odie. Five departments. At PT Luwes Inovasi Mandiri I work on IT, monitoring projects, design, HR and video. Yes, all five.', job: ['PT Luwes Inovasi Mandiri', 'December 2023 – present'], certs: [['Advanced React Patterns', 'Frontend Masters', '2024'], ['UI/UX Design Specialization', 'Coursera', '2023'], ['Fullstack Web Development', 'Dicoding Indonesia', '2023']] }

// pairs of characters for the password, in order
export const CLUES = [['OC', 'Window, behind the blind'], ['XI', 'Right cabinet'], ['VI', 'Second drawer'], ['AN', 'Fridge door'], ['07', 'Left cabinet']]
