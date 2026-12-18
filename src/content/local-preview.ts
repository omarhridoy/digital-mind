import type { ProjectContent } from './schema'

export const localPreviewRole = 'Software Engineer · Product Builder'

export const localPreviewProjects: ProjectContent[] = [
  {
    id: 'alongside',
    slug: 'alongside',
    title: 'Alongside',
    theme: 'Empathy',
    summary: 'A calm care companion concept centered on a person and their chosen circle.',
    concept: 'Care circle',
    visibility: 'local-preview',
  },
  {
    id: 'rupo',
    slug: 'rupo',
    title: 'Rupo',
    theme: 'Understanding',
    summary: 'A personal record concept that gives information a clear timeline.',
    concept: 'Personal timeline',
    visibility: 'local-preview',
  },
  {
    id: 'territory',
    slug: 'territory',
    title: 'Territory',
    theme: 'Connection',
    summary: 'A fictional neighborhood discovery concept centered on group activity.',
    concept: 'Neighborhood map',
    visibility: 'local-preview',
  },
]

// Draft Explore My Mind population from Omar's supplied résumé (2025 file,
// supplied 2026-12-18). Local preview only: every node is pending Omar's
// publication approval, dates may be stale, and no contact details are
// included. Production content paths never import this manifest.
import type { MindManifest } from './mind-data'

const draft = 'Draft from résumé · pending publication approval'
type Spec = MindManifest['nodes'][number]
const concept = (
  id: string,
  region: Spec['region'],
  offset: Spec['offset'],
  label: string,
  description: string,
): Spec => ({ id, region, offset, source: { kind: 'concept', label, description, context: draft } })
const link = (from: string, to: string, explanation: string, type: MindManifest['edges'][number]['type'] = 'related_to') => ({
  id: `${from}-${to}`,
  from,
  to,
  type,
  explanation,
})

export const localPreviewMindManifest: MindManifest = {
  nodes: [
    // Experience — roles and education as supplied.
    concept('role-aptus', 'experience', [-0.9, 0.75, 0.3], 'Aptus Business Solutions', 'Software Developer, South Australia, Nov 2022–present as supplied on the résumé.'),
    concept('role-dxc', 'experience', [0.15, 1.05, -0.2], 'DXC · SA Health', 'System Engineer on a DXC contract for SA Health, Apr–Oct 2022.'),
    concept('role-apcd', 'experience', [1.0, 0.45, 0.25], 'APCD · CBA', 'Technical Business Analyst at APCD for CBA Digital Payment Dashboards, Feb 2021–Apr 2022.'),
    concept('role-hpe', 'experience', [-1.05, -0.55, -0.3], 'Hewlett-Packard Enterprise', 'Desktop Support Engineer, Sydney, Nov 2019–Feb 2021.'),
    concept('edu-degree', 'experience', [0.35, -0.95, 0.35], 'Bachelor of IT', 'Bachelor of IT (Software Technology), La Trobe University, 2018–2020.'),
    concept('edu-diploma', 'experience', [1.15, -0.7, -0.35], 'Diploma of IT', 'Diploma of IT, La Trobe University Sydney, 2017–2018.'),
    // Knowledge — grouped toolkit, not loose keywords.
    concept('know-dotnet', 'knowledge', [-1.15, 0.55, 0.3], 'C# & .NET', 'C# with .NET and .NET Core, the core of the current engineering toolkit.'),
    concept('know-aspnet', 'knowledge', [-0.35, 1.1, -0.25], 'ASP.NET Core', 'ASP.NET Core with Entity Framework for web applications and data access.'),
    concept('know-java', 'knowledge', [0.55, 0.95, 0.2], 'Java & Spring Boot', 'Java and Spring Boot, including a distinction-level university system.'),
    concept('know-javascript', 'knowledge', [1.2, 0.35, -0.3], 'JavaScript', 'JavaScript across front-end and full-stack work.'),
    concept('know-frontend', 'knowledge', [-1.25, -0.45, -0.2], 'React & Vue', 'React and Vue.js interfaces with HTML and CSS.'),
    concept('know-node', 'knowledge', [-0.45, -1.0, 0.3], 'Node.js', 'Node.js services and tooling.'),
    concept('know-scripting', 'knowledge', [0.45, -0.9, -0.35], 'Python & PHP', 'Python and PHP among the working languages.'),
    concept('know-data', 'knowledge', [1.15, -0.55, 0.25], 'SQL & Databases', 'SQL and T-SQL across MSSQL, MySQL, Oracle and SQLite.'),
    concept('know-cloud', 'knowledge', [-0.05, 0.15, 0.55], 'Azure & Delivery', 'Azure with GitHub and Jenkins in the delivery workflow.'),
    concept('know-bi', 'knowledge', [0.95, 1.15, -0.5], 'Power BI & SharePoint', 'Power BI reporting and SharePoint in business settings.'),
    concept('know-crm', 'knowledge', [-1.2, 1.15, -0.45], 'CRM Platforms', 'Familiarity with Salesforce and Sage CRM.'),
    concept('know-android', 'knowledge', [0.15, -1.35, 0.1], 'Android', 'Android development, including a minimax game built at university.'),
    // Creations — university projects join the preview concepts.
    concept('project-datacenter', 'creations', [-1.0, 0.8, 0.25], 'Data Center Monitoring', 'University project built with Spring Boot; awarded a distinction.'),
    concept('project-tictactoe', 'creations', [1.05, -0.75, -0.25], 'Tic-Tac-Toe AI', 'Android game with a minimax opponent; awarded a distinction.'),
    // Memories — milestones only, nothing personal beyond the résumé.
    concept('memory-graduation', 'memories', [-1.05, 0.35, 0.2], 'Graduation, 2020', 'Completing the Bachelor of IT at La Trobe University.'),
    concept('memory-sydney', 'memories', [0.75, 0.55, -0.3], 'Sydney Years', 'Study and early career in Sydney, from the diploma through HPE.'),
    concept('memory-first-role', 'memories', [-0.55, -0.75, -0.2], 'First Engineering Role', 'Desktop support at HPE from 2019, the start of the professional path.'),
    concept('memory-outdoors', 'memories', [0.95, -0.65, 0.3], 'Hiking, Climbing & Music', 'Hiking, rock climbing and music production with FL Studio.'),
    // Values.
    concept('value-resilience', 'values', [-0.95, 0.8, 0.2], 'Resilience', 'Rebuilding after interruption, and carrying the lesson into the work.'),
    concept('value-purpose', 'values', [0.9, 0.75, -0.25], 'Purpose', 'Building things that genuinely help the people who use them.'),
    concept('value-empathy', 'values', [-0.85, -0.85, -0.3], 'Empathy', 'Understanding a person before designing for them.'),
    concept('value-connection', 'values', [0.35, -1.1, 0.3], 'Connection', 'People and ideas finding their way to each other.'),
    // Future.
    concept('future-applied-ai', 'future', [-0.95, 0.45, 0.25], 'Applied AI Engineering', 'The next chapter: building applied AI products as an engineer.'),
    concept('future-products', 'future', [0.95, 0.5, -0.2], 'Purposeful Products', 'Shipping calm, human products that carry the values outward.'),
  ],
  edges: [
    link('experience', 'role-aptus', 'The current chapter of the professional journey.', 'part_of'),
    link('experience', 'role-dxc', 'A stage of the professional journey.', 'part_of'),
    link('experience', 'role-apcd', 'A stage of the professional journey.', 'part_of'),
    link('experience', 'role-hpe', 'Where the professional journey began.', 'part_of'),
    link('experience', 'edu-degree', 'The degree behind the engineering practice.', 'part_of'),
    link('experience', 'edu-diploma', 'The first formal step into IT.', 'part_of'),
    link('edu-diploma', 'edu-degree', 'Diploma first, then the bachelor degree.'),
    link('edu-degree', 'know-java', 'University work grounded the Java and Spring Boot practice.'),
    link('edu-degree', 'know-android', 'Android development began at university.'),
    link('role-aptus', 'know-dotnet', 'The .NET toolkit at the centre of current work.'),
    link('role-aptus', 'know-aspnet', 'Web applications built on ASP.NET Core.'),
    link('role-aptus', 'know-data', 'Data work across SQL databases.'),
    link('role-dxc', 'know-cloud', 'Systems work in a health setting.'),
    link('role-apcd', 'know-bi', 'Payment dashboards and business reporting.'),
    link('role-hpe', 'memory-first-role', 'The first engineering role.'),
    ...['know-dotnet','know-aspnet','know-java','know-javascript','know-frontend','know-node','know-scripting','know-data','know-cloud','know-bi','know-crm','know-android'].map((id) =>
      link('architect', id, 'Part of the engineering toolkit.', 'part_of'),
    ),
    link('know-dotnet', 'know-aspnet', 'C# and .NET power the ASP.NET Core work.'),
    link('know-javascript', 'know-frontend', 'JavaScript underpins the React and Vue interfaces.'),
    link('know-javascript', 'know-node', 'One language, browser to server.'),
    link('creations', 'project-datacenter', 'An early creation that earned a distinction.', 'part_of'),
    link('creations', 'project-tictactoe', 'An early creation that earned a distinction.', 'part_of'),
    link('project-datacenter', 'know-java', 'Built with Spring Boot.'),
    link('project-tictactoe', 'know-android', 'An Android game with a minimax opponent.'),
    link('edu-degree', 'memory-graduation', 'Graduating in 2020.'),
    link('edu-diploma', 'memory-sydney', 'Study began in Sydney.'),
    link('role-hpe', 'memory-sydney', 'Early career in Sydney.'),
    link('memory-outdoors', 'value-resilience', 'The outdoors and music keep the system balanced.'),
    link('interruption', 'value-resilience', 'Resilience is what the pause taught.'),
    link('value-resilience', 'reconnection', 'Resilience carries into reconnection.', 'motivates'),
    link('value-purpose', 'reconnection', 'Purpose is the warm path back.', 'motivates'),
    link('value-empathy', 'project-alongside', 'Empathy shapes the care companion concept.', 'motivates'),
    link('value-connection', 'project-territory', 'Connection shapes the neighborhood concept.', 'motivates'),
    link('curiosity', 'value-empathy', 'Curiosity about people becomes empathy.', 'motivates'),
    link('becoming', 'future-applied-ai', 'The next chapter taking shape.', 'part_of'),
    link('becoming', 'future-products', 'Where the work is heading.', 'part_of'),
    link('know-scripting', 'future-applied-ai', 'Python is a bridge into applied AI work.'),
    link('value-purpose', 'future-products', 'Purpose carried into future products.', 'motivates'),
  ],
}
