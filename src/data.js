// Everything the site says lives in this file. Client work is described in general terms, without client names or places.
export const SITE = { name: 'Dewa Bagus Odie Ocxivian', short: 'Odie', email: 'dewabagusodie@gmail.com', github: 'https://github.com/demonfirx', linkedin: 'https://www.linkedin.com/in/dewabagusodieocxivian/', domain: 'natyournatsu.xyz' }

const k = n => `karya/${n}.jpg`
// img: a real file, or { i: kind } for an illustration drawn by code
export const BOOKS = [
  { id: 'it', title: 'IT & SYSTEMS', color: '#1f6468', ink: '#e6e2cb', spreads: [
    { title: 'LUWES website', sub: 'A technology catalog, an installation portfolio and product pages in one site.', meta: '2026', steps: ['Arranged the catalog so devices are easy to find.', 'Built product pages with 3D models.', 'Checked every page on computers and phones.'], quote: 'People come looking for a device, not for a menu.', box: 'Made with the LUWES team. Address: luwesinovasimandiri.com', img: [k('web-1'), k('web-2'), k('web-3')] },
    { title: 'Office apps', sub: 'Internal apps for sales, stock and work style tests.', meta: '2025–2026', steps: ['Put customers, agendas and history in one place.', 'Tracked items coming in, going out and on loan.', 'Set up servers, device data transfer and routers.'], quote: 'If you have to ask first, the button is not clear yet.', box: 'The pictures on this page are illustrations with sample data.', img: [{ i: 'crm' }, { i: 'stok' }, { i: 'server' }] } ] },
  { id: 'proyek', title: 'PROJECTS', color: '#1e4a35', ink: '#e4dcc0', spreads: [
    { title: 'Watching buildings and bridges', sub: 'Reports, meeting notes and server care for monitoring systems.', meta: '2024–2026', steps: ['Wrote weekly reports on the state of the system.', 'Checked servers, networks and device data.', 'Made a sensor guide in two languages.'], quote: 'A good report makes sense to people who were not on site.', box: 'Made with the team. Client names are hidden. The pictures are illustrations.', img: [{ i: 'jembatan' }, { i: 'grafik' }, { i: 'cek' }] },
    { title: 'Watching water and weather', sub: 'Checks on water level devices, rainfall data and weather forecasts.', meta: '2024–2026', steps: ['Checked hundreds of water level stations.', 'Put together the repair list.', 'Compared weather forecasts with field records.'], quote: 'A wrong number is more dangerous than a missing one.', box: 'Made with the team. Client names are hidden. The pictures are illustrations.', img: [{ i: 'air' }, { i: 'hujan' }, { i: 'peta' }] } ] },
  { id: 'desain', title: 'DESIGN', color: '#6f8f78', ink: '#1d241c', spreads: [
    { title: 'GoAgri brochures and booklets', sub: 'Four versions: for farmers, oil palm estates, general farming and government offices.', meta: '2026', steps: ['Picked one question that readers really ask.', 'Put the answer on the front page.', 'Prepared the files for print.'], quote: 'Can I fertilize today?', box: 'The brochures, booklets, leaflets and manuals share one style.', img: [k('goagri-4'), k('goagri-1'), k('goagri-2')] },
    { title: 'Office pieces people hold', sub: 'Company profile, calendar, greeting cards, mascot and gifts.', meta: '2024–2026', steps: ['Put together the company profile with the team.', 'Designed the 2027 calendar and greeting cards.', 'Prepared lanyards, notebooks and tumblers.'], quote: 'Good design is still in use after the event is over.', box: 'The company profile and ID cards were made with the team. The top and lower left pictures are illustrations.', img: [{ i: 'kalender' }, { i: 'merch' }, k('goagri-3')] } ] },
  { id: 'hr', title: 'HR & OFFICE', color: '#7a3632', ink: '#ecd9bd', spreads: [
    { title: 'Finding the right people', sub: 'Job ads, interviews and test design for more than ten roles.', meta: '2024–2026', steps: ['Wrote job ads with clear duties.', 'Prepared interview questions and work tests.', 'Kept the recruitment records tidy.'], quote: 'A clear job ad saves time for both sides.', box: 'Applicant data and test results are never shown. The pictures are illustrations.', img: [{ i: 'lowongan' }, { i: 'wawancara' }, { i: 'cek' }] },
    { title: 'An office that runs smoothly', sub: 'Inventory, network, printers and meeting notes.', meta: '2024–2026', steps: ['Listed the office inventory.', 'Set up the network and printers.', 'Wrote meeting notes so decisions are not lost.'], quote: 'Work you do not notice is usually going well.', box: 'The pictures are illustrations, not a real floor plan or inventory.', img: [{ i: 'stok' }, { i: 'server' }, { i: 'notulen' }] } ] },
  { id: 'video', title: 'VIDEO & CONTENT', color: '#b08a34', ink: '#241a0c', spreads: [
    { title: 'Company videos', sub: 'Introducing Luwes, the profile video and tutorial reels.', meta: '2026', steps: ['Wrote the order of the story.', 'Animated it with code in Remotion.', 'Exported for the web, big screens and phones.'], quote: 'The first three seconds decide the rest.', box: 'Watch the videos on the oscilloscope on the desk.', img: [k('video-1'), k('video-2'), k('video-3')] },
    { title: 'Event coverage', sub: 'Exhibitions, an innovation festival and office events.', meta: '2025–2026', steps: ['Recorded what matters, not everything.', 'Chose photos that tell a story.', 'Prepared material for social media.'], quote: 'One right photo is worth more than a hundred alike.', box: 'Photos of other people are not shown here.', img: [k('acara-3'), k('acara-2'), k('video-4')] } ] },
]

export const CARTS = [
  { slot: 'emas', art: 'star', title: 'Odie', text: 'Dewa Bagus Odie Ocxivian. An Informatics graduate who works on IT, projects, design, HR and video. One day can hold a server report, a brochure for farmers and a job ad. This cartridge is about a curiosity that never runs out.' },
  { slot: 'abu', art: 'pixel', title: 'Retro Museum', text: 'A tribute site for old consoles, with tube screen lines, 8-bit sounds and a secret code.', url: 'https://nintendo-retro-odie.vercel.app' },
  { slot: 'kotak', art: 'hole', title: 'Interstellar', text: 'A 3D gallery and a voyage to a black hole, made with Three.js.' },
  { slot: 'k1', art: 'sakura', title: 'Sakura Drift', text: 'A collection of image and text effects in a Japanese style.', url: 'https://sakura-drift.vercel.app' },
  { slot: 'k2', art: 'quest', title: 'QuestLife', text: 'An app that turns daily tasks into quests, with levels and rewards.', url: 'https://questlife-odie.vercel.app' },
  { slot: 'k3', art: 'sketch', title: 'RoughSketch', text: 'A tool for drawing page layouts with lines that look hand drawn.', url: 'https://roughsketch-ui.vercel.app' },
  { slot: 'k4', art: 'arena', title: 'Battle Arena', text: 'A turn-based battle game against the computer, with attack effects and sound.', url: 'https://pokemon-battle-beta.vercel.app' },
]

export const PROJECTS = [
  { id: 'pemantauan', title: 'MONITORING', sub: 'Building monitoring system', body: 'Reports, meeting notes, dashboards and server care. Made with the team. Client names are hidden.', art: 'wave' },
  { id: 'goagri', title: 'GOAGRI', sub: 'Brochures, booklets and manuals', body: 'Four versions: for farmers, oil palm estates, general farming and government offices.', art: 'leaf' },
  { id: 'luwes', title: 'LUWES WEB', sub: 'Catalog and portfolio', body: 'Technology catalog, product pages and 3D models. Made with the team.', art: 'globe', url: 'https://luwesinovasimandiri.com' },
  { id: 'kantor', title: 'OFFICE APPS', sub: 'Sales and stock', body: 'Internal apps. Only sample data is shown here.', art: 'grid' },
  { id: 'compro', title: 'COMPANY PROFILE', sub: 'LUWES 2026 profile book', body: 'Content, layout and the print version. Made with the team.', art: 'book' },
  { id: 'jembatan', title: 'BRIDGE', sub: 'Bridge monitoring', body: 'A sensor guide in two languages, data transfer tests and device handover. The client name is hidden.', art: 'bridge' },
]

export const VIDEOS = [
  { id: 'introducing-luwes', title: 'INTRODUCING LUWES', len: '00:30' }, { id: 'profil-luwes', title: 'PROFILE VIDEO', len: '01:00' }, { id: 'reels-goagri', title: 'GOAGRI REELS', len: '00:46' },
  { id: 'expo-ice', title: 'EXPO ICE BSD', len: '00:15' }, { id: 'ui-innovation', title: 'UI INNOVATION', len: '00:05' }, { id: 'interstellar', title: 'INTERSTELLAR', len: '00:12' },
]

export const CV = { intro: 'I am Odie. At PT Luwes Inovasi Mandiri I handle IT, monitoring projects, design, HR and content.', job: ['PT Luwes Inovasi Mandiri', 'December 2023 – present'], certs: [['Advanced React Patterns', 'Frontend Masters', '2024'], ['UI/UX Design Specialization', 'Coursera', '2023'], ['Fullstack Web Development', 'Dicoding Indonesia', '2023']] }

// pairs of characters for the password, in order
export const CLUES = [['OC', 'Window, behind the blind'], ['XI', 'Right cabinet'], ['VI', 'Second drawer'], ['AN', 'Fridge door'], ['07', 'Left cabinet']]
