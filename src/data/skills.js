// =====================================================================
// EDIT THIS FILE to add, remove or hide skills.
//  - enabled: false  -> skill is hidden (use for optional skills you have not learned yet)
//  - level: 'Beginner' | 'Intermediate' | 'Advanced' (optional, shown as a small label)
//  - Remove "level" to show no level at all. No fake percentages are used.
//  - badge: short text shown in the icon tile, color: brand-style tile color
// =====================================================================
export const skillCategories = [
  {
    id: 'languages',
    name: 'Programming Languages',
    skills: [
      { name: 'C', badge: 'C', color: '#5C6BC0', enabled: true },
      { name: 'C++', badge: 'C++', color: '#00599C', enabled: true },
      { name: 'Python', badge: 'Py', color: '#3776AB', enabled: true },
      { name: 'JavaScript', badge: 'JS', color: '#F7DF1E', dark: true, enabled: true },
      { name: 'SQL', badge: 'SQL', color: '#4479A1', enabled: true },
    ],
  },
  {
    id: 'web',
    name: 'Web Technologies',
    skills: [
      { name: 'HTML', badge: 'H5', color: '#E34F26', enabled: true },
      { name: 'CSS', badge: 'C3', color: '#1572B6', enabled: true },
      { name: 'React', badge: 'Re', color: '#61DAFB', dark: true, enabled: true },
      { name: 'Node.js', badge: 'No', color: '#5FA04E', enabled: true },
      { name: 'PHP', badge: 'PHP', color: '#777BB4', enabled: true },
    ],
  },
  {
    id: 'frameworks',
    name: 'Frameworks & Libraries',
    skills: [
      { name: 'React', badge: 'Re', color: '#61DAFB', dark: true, enabled: true },
      { name: 'Bootstrap', badge: 'B', color: '#7952B3', enabled: true },
      { name: 'Tailwind CSS', badge: 'Tw', color: '#06B6D4', dark: true, enabled: true },
      { name: 'Pandas', badge: 'Pd', color: '#150458', enabled: true },
      { name: 'NumPy', badge: 'Np', color: '#4DABCF', dark: true, enabled: true },
      { name: 'OpenCV', badge: 'CV', color: '#5C3EE8', enabled: false }, // set true once you have used it
    ],
  },
  {
    id: 'tools',
    name: 'Tools',
    skills: [
      { name: 'Git', badge: 'Git', color: '#F05032', enabled: true },
      { name: 'GitHub', badge: 'GH', color: '#334155', enabled: true },
      { name: 'VS Code', badge: 'VS', color: '#007ACC', enabled: true },
      { name: 'Postman', badge: 'Pm', color: '#FF6C37', enabled: true },
    ],
  },
  {
    id: 'database',
    name: 'Database',
    skills: [
      { name: 'MySQL', badge: 'My', color: '#4479A1', enabled: true },
      { name: 'SQLite', badge: 'SQ', color: '#0F80CC', enabled: true },
      { name: 'PostgreSQL', badge: 'Pg', color: '#336791', enabled: false }, // set true if you use it
    ],
  },
  {
    id: 'other',
    name: 'Other',
    skills: [
      { name: 'Power BI', badge: 'BI', color: '#F2C811', dark: true, enabled: true },
      { name: 'Excel', badge: 'Xl', color: '#217346', enabled: true },
    ],
  },
];
