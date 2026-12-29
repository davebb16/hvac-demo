/**
 * ⚠️ PLACEHOLDER TEAM — replace with real names, roles and photos
 * (put photos in src/assets/images/team/ and import them).
 */
export interface TeamMember {
  name: string
  role: string
  years: number
  bio: string
}

export const team: TeamMember[] = [
  { name: 'Mike Aldana', role: 'Owner & Master Technician', years: 22, bio: 'Started Aether with one van and a promise: show up when we say, price it before we fix it.' },
  { name: 'Renee Aldana', role: 'Co-Owner & Operations', years: 18, bio: 'Runs dispatch and makes sure every caller talks to a person, not a phone tree.' },
  { name: 'Tyler Brooks', role: 'Lead Install Technician', years: 12, bio: 'NATE-certified installer who has never left a basement dirtier than he found it.' },
  { name: 'Jasmine Ortiz', role: 'Service Technician', years: 7, bio: 'Heat pump specialist and our go-to for tricky diagnostics.' },
]
