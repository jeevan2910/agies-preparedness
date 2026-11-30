export const seed = {
  users: [
    { id: 'u-official', name: 'Alex Morgan', email: 'official@aegis.demo', password: 'AegisDemo1!', role: 'OFFICIAL', team: 'Operations Command' },
    { id: 'u-responder', name: 'Jordan Lee', email: 'responder@aegis.demo', password: 'AegisDemo1!', role: 'RESPONDER', team: 'Alpha Rescue' }
  ],
  incidents: [
    { id: 'INC-2048', location: 'Riverside District, Sector 4', description: 'Flash flooding reported near residential blocks. Several residents require evacuation.', severity: 'Critical', status: 'Active', created: '2026-11-29 01:42' },
    { id: 'INC-2047', location: 'North Bridge, Route 6', description: 'Multi-vehicle collision blocking the eastbound lane.', severity: 'High', status: 'Active', created: '2026-11-29 01:18' },
    { id: 'INC-2046', location: 'Central Market', description: 'Electrical fire reported in a commercial building.', severity: 'Medium', status: 'Monitoring', created: '2026-11-28 23:55' }
  ],
  resources: [
    { id: 'RES-101', type: 'Rescue boat', name: 'River Unit 01', location: 'Riverside Depot', availability: 'Available' },
    { id: 'RES-102', type: 'Ambulance', name: 'Medical Unit 12', location: 'Central Station', availability: 'Available' },
    { id: 'RES-103', type: 'Rescue team', name: 'Alpha Rescue', location: 'North Base', availability: 'Allocated' },
    { id: 'RES-104', type: 'Emergency equipment', name: 'Supply Kit 08', location: 'West Depot', availability: 'Available' }
  ],
  responses: [
    { id: 'RSP-3301', incidentId: 'INC-2047', resourceId: 'RES-103', team: 'Alpha Rescue', status: 'On Site', notes: 'Traffic perimeter established. Assessing casualties.', updated: '2 min ago', responderId: 'u-responder' }
  ],
  activity: [
    { id: 1, title: 'Alpha Rescue arrived on site', detail: 'INC-2047 · North Bridge', time: '2 min ago', kind: 'response' },
    { id: 2, title: 'Flooding incident reported', detail: 'INC-2048 · Riverside District', time: '20 min ago', kind: 'incident' },
    { id: 3, title: 'Medical Unit 12 marked available', detail: 'Central Station', time: '36 min ago', kind: 'resource' }
  ]
};
export function readStore() {
  try { return JSON.parse(localStorage.getItem('aegis-demo-data')) || structuredClone(seed); }
  catch { return structuredClone(seed); }
}
export function writeStore(data) { localStorage.setItem('aegis-demo-data', JSON.stringify(data)); }
