import {summit} from '../features/summit/event.js';
import {sandbox} from '../data/registrations.js';

export const origin = 'https://eclub.apiit.lk';
export const organisation = {
  '@type': 'Organization', '@id': `${origin}/#organisation`,
  name: 'Entrepreneurship Club of APIIT', alternateName: 'APIIT E-Club',
  url: `${origin}/`, logo: `${origin}/eclub-logo-trimmed.png`,
};
export const summitDescription = 'The Convergence Summit 2026 by APIIT E-Club: 26 November in Colombo. Panel discussion, Q&A, networking, Innovator’s Digest Volume 4 and The Boardroom.';
export const pageDefinitions = {
  '/': {title: 'APIIT Entrepreneurship Club | Sandbox, Convergence & Student Innovation', heading: 'APIIT Entrepreneurship Club', description: 'Official website of the Entrepreneurship Club of APIIT (E-Club). Explore Sandbox 3.0, The Convergence Summit 2026, Innovator’s Digest, and our student entrepreneurship community.', image: '/social/eclub.jpg'},
  '/convergence-summit-2026/': {title: 'The Convergence Summit 2026 | APIIT E-Club', heading: summit.name, description: summitDescription, image: '/summit/social-card.jpg'},
  '/sandbox/': {title: 'Sandbox 3.0 | Inter-School Business Pitching | APIIT E-Club', heading: sandbox.name, description: 'Sandbox 3.0 is APIIT E-Club’s national inter-school business pitching competition for school students across Sri Lanka.', image: '/social/sandbox.jpg'},
  '/about/': {title: 'About Us | APIIT Entrepreneurship Club', heading: 'About APIIT Entrepreneurship Club', description: 'Meet the APIIT Entrepreneurship Club community and committee. Learn about our mission, student opportunities and entrepreneurship initiatives.'},
  '/events/': {title: 'Events | APIIT Entrepreneurship Club', heading: 'APIIT E-Club Events', description: 'Explore APIIT Entrepreneurship Club events from 2023 to 2026: pitching competitions, workshops, founder panels, The Boardroom and creative community sessions.'},
  '/newsletter/': {title: 'Innovator’s Digest | APIIT Entrepreneurship Club', heading: 'Innovator’s Digest', description: 'Explore Innovator’s Digest, the APIIT Entrepreneurship Club magazine, sharing entrepreneurial stories, ideas and perspectives.'},
  '/contact/': {title: 'Contact Us | APIIT Entrepreneurship Club', heading: 'Contact APIIT E-Club', description: 'Get in touch with the APIIT Entrepreneurship Club about student entrepreneurship, events, partnerships and collaboration.'},
  '/sandbox/about/': {title: 'About Sandbox | APIIT E-Club’s Inter-School Competition', heading: 'About Sandbox', description: sandbox.description},
  '/sandbox/about/editions/': {title: 'Past Sandbox Editions | APIIT E-Club', heading: 'Past Sandbox Editions', description: 'Explore past editions of Sandbox, the APIIT Entrepreneurship Club inter-school business pitching competition.'},
  '/sandbox/about/team/': {title: 'The Sandbox Team | APIIT E-Club', heading: 'The Sandbox Team', description: 'Meet the team behind Sandbox, the APIIT Entrepreneurship Club inter-school business pitching competition.'},
  '/sandbox/contact/': {title: 'Contact Sandbox | APIIT E-Club', heading: 'Contact Sandbox', description: 'Contact the Sandbox team about the inter-school business pitching competition, applications and partnerships.'},
  '/sandbox/faqs/': {title: 'Sandbox FAQs | Inter-School Competition | APIIT E-Club', heading: 'Sandbox FAQs', description: 'Find answers about Sandbox, APIIT E-Club’s inter-school business pitching competition for school students.'},
  '/sandbox/sponsors/': {title: 'Sandbox Sponsors & Partners | APIIT E-Club', heading: 'Sandbox Sponsors & Partners', description: 'Explore the partners supporting Sandbox and school-student entrepreneurship through the APIIT Entrepreneurship Club.'},
  '/sandbox/what-we-offer/': {title: 'What Sandbox Offers | School Entrepreneurship | APIIT E-Club', heading: 'What Sandbox Offers', description: 'Discover the learning, mentoring and pitching opportunities offered by Sandbox, APIIT E-Club’s inter-school competition.'},
};
// Interactive room URLs and private host controls are intentionally not indexed.
export const privatePageDefinitions=Object.fromEntries(['','host/','screen/'].map(role=>[
  `/convergence-summit-2026/play/${role}`,
  {title:`Convergence Play${role==='host/'?' — Host Desk':role==='screen/'?' — Room Screen':''} | APIIT E-Club`,heading:'Convergence Play',description:'Join an interactive Convergence Summit game room. Founder Shuffle, Brand Detective and Founder’s Call.'},
]));
export const normalisePath = path => path === '/' ? '/' : `/${path.split('/').filter(Boolean).join('/')}/`;
export function getPageSeo(pathname, options = {}) {
  const path = normalisePath(pathname);
  const definition = pageDefinitions[path] || privatePageDefinitions[path];
  let page = definition || {title: 'Page not found | APIIT E-Club', heading: 'Page not found', description: 'Explore the official APIIT Entrepreneurship Club website.'};
  const url = origin + path;
  const image = origin + (page.image || (path.startsWith('/sandbox/') ? '/social/sandbox.jpg' : '/social/eclub.jpg'));
  const siteNav = [
    { name: 'Home', url: `${origin}/` },
    { name: 'Sandbox 3.0', url: `${origin}/sandbox/` },
    { name: 'Convergence Summit 2026', url: `${origin}/convergence-summit-2026/` },
    { name: 'About Us', url: `${origin}/about/` },
    { name: 'Contact Us', url: `${origin}/contact/` },
  ].map((item, idx) => ({ '@type': 'SiteNavigationElement', position: idx + 1, name: item.name, url: item.url }));
  const graph = [organisation, {'@type': 'WebSite', '@id': `${origin}/#website`, name: 'APIIT Entrepreneurship Club', alternateName: 'APIIT E-Club', url: `${origin}/`, publisher: {'@id': organisation['@id']}}, ...siteNav];
  const webPage = {'@type':'WebPage', '@id': `${url}#webpage`, url, name:page.title, description:page.description, isPartOf:{'@id':`${origin}/#website`}, publisher:{'@id':organisation['@id']}};
  if(path === summit.route) {
    const event = {
      '@type':'Event', '@id':`${url}#event`, name:summit.name, url,
      description: 'An entrepreneurship summit organised by the Entrepreneurship Club of APIIT for Global Entrepreneurship Week. Includes an industry panel and Q&A, Innovator’s Digest Volume 4 launch, networking and The Boardroom business simulation.',
      startDate:summit.startsAt, endDate:summit.endsAt,
      eventStatus:'https://schema.org/EventScheduled', eventAttendanceMode:'https://schema.org/OfflineEventAttendanceMode',
      image:[image], organizer:{'@id':organisation['@id']},
      location:{'@type':'Place', name:summit.venue, address:{'@type':'PostalAddress', streetAddress:'85 Braybrooke Place', addressLocality:'Colombo', postalCode:'00200', addressCountry:'LK'}},
    };
    webPage.mainEntity = {'@id':event['@id']}; graph.push(event);
  } else if(path.startsWith('/sandbox/')) {
    webPage.about = {'@type':'Thing', '@id':`${origin}/sandbox/#competition`, name:sandbox.name, description:sandbox.description};
  } else if(path === '/') {
    webPage.about = [ {'@type':'Thing', name:sandbox.name, url:origin+sandbox.route}, {'@type':'Thing', name:summit.name, url:origin+summit.route} ];
  }
  graph.push(webPage);
  return {...page, path, url, image, indexable:Boolean(pageDefinitions[path]), structuredData:{'@context':'https://schema.org','@graph':graph}};
}
