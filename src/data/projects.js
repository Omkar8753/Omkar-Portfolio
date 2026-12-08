// =====================================================================
// EDIT THIS FILE to add / change projects. These three are EXAMPLE data
// taken from your reference design, not verified achievements.
//
//  status:   'Completed' | 'In Progress' | 'Planned'
//  category: must be one of projectCategories below (except "All")
//  github / demo / video: '' hides the matching button
//  image: file inside /public (e.g. 'images/my-shot.png')
// =====================================================================
export const projectCategories = ['All', 'Web Development', 'Python', 'AI/ML', 'Full Stack', 'Other'];

export const projects = [
  {
    id: 'tookri-finance',
    name: 'Tookri Finance LTD',
    status: 'Completed',
    category: 'Python',
    image: 'images/project-tookri.svg',
    description:
      'ATM / finance desktop software built with Python (Tkinter) and SQLite3. Features login, dashboard, balance, deposit, withdrawal, history and logout.',
    problem: 'Managing basic account actions such as deposits and withdrawals needs a simple, reliable interface.',
    solution: 'A desktop app with a login flow, a dashboard and a SQLite3 database that stores accounts and transaction history.',
    tech: ['Python', 'Tkinter', 'SQLite3'],
    github: '',
    demo: '',
    video: '',
  },
  {
    id: 'ecommerce-website',
    name: 'E-Commerce Website',
    status: 'In Progress',
    category: 'Full Stack',
    image: 'images/project-ecommerce.svg',
    description:
      'Full-stack shopping website with user authentication, product management, cart and order tracking.',
    problem: 'Small shops need an online storefront where customers can browse, order and track purchases.',
    solution: 'A React front end with a Node.js back end and MongoDB for users, products, carts and orders.',
    tech: ['React', 'Node.js', 'MongoDB'],
    github: '',
    demo: '',
    video: '',
  },
  {
    id: 'face-recognition-attendance',
    name: 'Face Recognition Attendance',
    status: 'Planned',
    category: 'AI/ML',
    image: 'images/project-face.svg',
    description: 'Real-time face detection using OpenCV and Python for an attendance system.',
    problem: 'Manual attendance is slow and easy to get wrong.',
    solution: 'Detect and recognise faces from a camera feed with OpenCV and record attendance in SQLite3.',
    tech: ['Python', 'OpenCV', 'SQLite3'],
    github: '',
    demo: '',
    video: '',
  },
];
