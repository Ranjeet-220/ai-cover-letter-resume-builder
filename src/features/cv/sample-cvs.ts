import type { CvData } from './types';

export const SAMPLE_CV_PRESETS: Record<string, CvData> = {
  executive: {
    fullName: 'Dr. Marcus Vance, Ph.D.',
    executiveTitle: 'Chief Technology Officer | Executive Board Advisor',
    email: 'marcus.vance@executive.org',
    phone: '(555) 987-6543',
    location: 'Boston, MA & Zurich, Switzerland',
    website: 'linkedin.com/in/drmarcusvance',
    biography:
      'Transformational Executive Leader with 15+ years overseeing global R&D, enterprise digital transformation, and P&L scale ($100M+). Proven track record leading 300+ engineer organizations, securing $45M in strategic venture backing, and driving 4 successful M&A exits across North America and Europe.',
    researchFocus: 'Enterprise AI Governance, Scalable Distributed Systems, Quantum-Resistant Encryption',
    experiences: [
      {
        id: 'cv-exp-1',
        organization: 'Nexus Global Tech AG',
        role: 'Chief Technology Officer (CTO)',
        dates: '2020 – Present',
        bullets: [
          'Direct global R&D operations ($120M annual budget) across 4 engineering hubs in Zurich, Boston, London, and Singapore.',
          'Spearheaded enterprise cloud transformation resulting in a 40% operating cost reduction and $35M in net-new ARR.',
          'Appointed to the Executive Investment Committee, evaluating early-stage AI acquisition targets.',
        ],
      },
      {
        id: 'cv-exp-2',
        organization: 'Helix AI Research Labs',
        role: 'VP of Engineering & Applied Science',
        dates: '2016 – 2020',
        bullets: [
          'Scaled core engineering team from 25 to 140 Ph.D. researchers and software architects.',
          'Secured 12 patents in high-throughput neural inference and distributed graph computing.',
        ],
      },
    ],
    publications: [
      {
        id: 'pub-1',
        title: 'Scalable Neural Architectures for Real-Time Financial Risk Assessment',
        publisher: 'IEEE Transactions on Artificial Intelligence',
        year: '2023',
      },
      {
        id: 'pub-2',
        title: 'Zero-Trust Encryption Frameworks in Distributed Cloud Systems',
        publisher: 'ACM Journal of Cybersecurity',
        year: '2021',
      },
    ],
    grantsAndHonors: [
      'European Research Council (ERC) Advanced Grant ($2.5M) — 2022',
      'MIT Technology Review 35 Innovators Under 35 — 2018',
    ],
    languages: ['English (Native)', 'German (Fluent / C2)', 'French (Conversational / B2)'],
    education: 'Ph.D. in Computer Science — MIT (2015) | B.S. in Electrical Engineering — Stanford University',
  },
  academic: {
    fullName: 'Prof. Elena Rostova',
    executiveTitle: 'Professor of Computational Biology',
    email: 'elena.rostova@university.edu',
    phone: '(555) 345-6789',
    location: 'Cambridge, MA',
    website: 'rostova-lab.org',
    biography:
      'Distinguished Researcher and Academic Chair specializing in computational genomics, protein folding simulation, and bio-AI models. Principal Investigator on 5 NIH-funded grants totaling $8M+.',
    researchFocus: 'Genomic Vector Modeling, Deep Learning for Protein Folding, Bio-Informatics Pipelines',
    experiences: [
      {
        id: 'acad-exp-1',
        organization: 'Harvard Department of Stem Cell & Regenerative Biology',
        role: 'Tenured Professor & Principal Investigator',
        dates: '2018 – Present',
        bullets: [
          'Direct the Rostova Bio-AI Computational Laboratory, supervising 14 Ph.D. candidates and post-doctoral researchers.',
          'Authored 45+ peer-reviewed papers in Nature, Science, and Cell with over 8,500 citations.',
        ],
      },
    ],
    publications: [
      {
        id: 'pub-acad-1',
        title: 'Predictive Folding Dynamics of Synthetic Proteins Using Transformer Models',
        publisher: 'Nature Biotechnology',
        year: '2024',
      },
    ],
    grantsAndHonors: ['NIH R01 Research Project Grant ($3.2M) — 2023', 'National Science Foundation CAREER Award — 2019'],
    languages: ['English (Native)', 'Spanish (Fluent)', 'Russian (Native)'],
    education: 'Ph.D. in Biophysics — Harvard University | B.S. in Biochemistry — Oxford University',
  },
};
