export const profile = {
  name: 'Rady Mony',
  shortName: 'RM',
  greeting: 'Hi, I’m',
  role: 'IT Student | Web & Mobile App Development',
  introduction:
    'I’m an IT student at the University of South-East Asia, interested in building web and mobile applications. I’m looking for an internship where I can contribute to real projects and grow as a developer.',
  availability: 'Open to internships',
  about:
    'I study Information Technology at the University of South-East Asia (USEA). I learn through project work, from mapping out how someone will use an app to building and refining individual screens.',
  university: 'University of South-East Asia',
  universityShort: 'USEA',
  program: 'Information Technology',
  location: '', // Optional, e.g. 'Siem Reap, Cambodia'
  studyYear: '',
  graduationDate: '',
  photo: '/DSC_0197.jpg', // Local path under public, e.g. /profile.jpg
  workHistory: [] as string[],
  cvFile: '', // Local path under public, e.g. /rady-mony-cv.pdf
  invitation:
    'Have a web or mobile app development internship in mind? I’d love to hear about your team and the projects I could contribute to.',
  contact: {
    email: 'monyrady7717@gmail.com',
    github: 'https://github.com/radymony',
    linkedin: '',
    telegram: 'https://t.me/marady_21',
    phone: '+855967110197',
  },
};

export type Project = {
  id: string;
  title: string;
  category: string;
  visual: 'calendar' | 'shield' | 'notes';
  summary: string;
  description: string;
  workflow: { name: string; description: string }[];
  technologies: string[];
  contribution: string;
  results: string;
  status: string;
  screenshots: { file: string; alt: string }[];
  repository: string;
  demo: string;
};

export const projects: Project[] = [
  {
    id: 'uems',
    title: 'University Event Management System',
    category: 'University project',
    visual: 'calendar',
    summary:
      'UEMS is a university event management project focused on how campus events are organized and shared.',
    description:
      'This project explores two sides of a campus event: the information organizers need to manage it and the details students need to take part.',
    workflow: [],
    technologies: [],
    contribution: '',
    results: '',
    status: '',
    screenshots: [],
    repository: '',
    demo: '',
  },
  {
    id: 'women-safety',
    title: 'Women Safety App',
    category: 'Flutter concept',
    visual: 'shield',
    summary:
      'A mobile design case study connecting a home screen, an SOS flow, and trusted contacts.',
    description:
      'The planned Home screen brings the two main paths together. One leads to an SOS request, and the other lets the user manage who should receive it.',
    workflow: [
      {
        name: 'Home',
        description: 'Find the SOS action and a shortcut to Trusted Contacts.',
      },
      {
        name: 'SOS',
        description:
          'Review the intended recipients and confirm or cancel the planned alert.',
      },
      {
        name: 'Trusted Contacts',
        description:
          'Choose the people who should receive a future SOS request, then return to Home.',
      },
    ],
    technologies: ['Flutter'],
    contribution: '',
    results: '',
    status: 'Design concept',
    screenshots: [],
    repository: '',
    demo: '',
  },
  {
    id: 'my-notes',
    title: 'My Notes App',
    category: 'Application project',
    visual: 'notes',
    summary:
      'A notes project centered on capturing a thought, saving it, and returning to edit it later.',
    description:
      'The workflow starts with a new note. After entering a title and text, the user saves it to a list and can reopen it to make changes.',
    workflow: [],
    technologies: [],
    contribution: '',
    results: '',
    status: '',
    screenshots: [],
    repository: '',
    demo: '',
  },
];

// Add verified API details for My Notes App, or another project, by its id.
export const apiIntegration: Record<string, string> = { 'my-notes': '' };

export const skills = [
  {
    name: 'Web Development',
    context: 'Used for this portfolio',
    items: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    name: 'Mobile Development',
    context: 'Explored in design work',
    items: ['Flutter'],
  },
  {
    name: 'Tools',
    context: 'Project version control',
    items: ['Git', 'GitHub'],
  },
];
