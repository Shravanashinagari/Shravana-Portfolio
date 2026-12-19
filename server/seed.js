export const profile = {
  name: 'Shravana Shinagari', shortName: 'SHRAVANA', role: 'Graduate Software Developer',
  location: 'Bengaluru, Karnataka', email: 'shravanashinagari10@gmail.com',
  github: 'https://github.com/Shravanashinagari',
  linkedin: 'https://linkedin.com/in/shravana-shinagari',
  description: 'I build thoughtful full-stack applications with Java, Python and a curiosity for solving real-world problems.',
  about: 'I’m a Computer Science graduate with a foundation in object-oriented programming, databases and web development. Through internships and hands-on projects, I’ve worked on full-stack applications using Spring Boot, Flask and MySQL. I enjoy writing readable code and turning ideas into useful software.',
  education: [
    { title: 'B.E. in Computer Science and Engineering', place: 'KLS Gogte Institute of Technology, Belagavi', period: '2023 – 2026', grade: 'CGPA 8.51' },
    { title: 'Diploma in Computer Science', place: 'Motichand Lengade Bharatesh Polytechnic, Belagavi', period: '2020 – 2023', grade: 'CGPA 8.68' }
  ],
  skills: [
    { title: 'Languages', items: ['Java', 'Python'] },
    { title: 'Backend', items: ['Spring Boot', 'Spring Data JPA', 'REST APIs', 'Flask'] },
    { title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript'] },
    { title: 'Data & tools', items: ['MySQL', 'SQL', 'Git', 'GitHub', 'VS Code', 'JUnit'] },
    { title: 'Core concepts', items: ['OOP', 'Data Structures', 'Algorithms', 'SDLC', 'Agile', 'Operating Systems', 'Computer Networks'] }
  ],
  certifications: [
    { title: 'SQL (Basic)', issuer: 'HackerRank', url: 'https://www.hackerrank.com/certificates/47a96d7f11a9' },
    { title: 'Python Web Developer', issuer: 'Infosys Foundation (ICT Academy)', url: 'https://verify.ictacademy.in/Certificate.aspx?c=eYjaq1x1dr7DZzSu/0AYMcR19WtNbZPpfZZ0aQAeVtmRhGKFNMN22iNIkIVwU/1J' },
    { title: 'Artificial Intelligence and Machine Learning', issuer: 'Infosys Springboard' },
    { title: 'Linux Unhatched', issuer: 'Cisco Networking Academy' }
  ],
  achievements: [
    { title: 'International hackathon winning team', issuer: '24-hour hackathon, TCE Gadag', description: 'Member of the winning team.' }
  ],
  experience: [
    { title: 'Java Full Stack Trainee', issuer: 'KodNest', period: 'Jun 2026 – Present', description: 'Training in Java, Spring Boot, HTML, CSS, JavaScript and MySQL, applying them to full-stack development.' },
    { title: 'Full Stack Development Intern', issuer: 'VisionAstraa EV Academy', period: 'Feb 2026 – May 2026', description: 'Worked on web solutions for electric vehicle use cases, covering frontend design, backend logic and database fundamentals.' }
  ]
};
export const projects = [
  { slug: 'recall', title: 'Recall', subtitle: 'Spaced-Repetition Flashcard App', category: 'Full-Stack', art: 'recall',
    description: 'An interview-preparation flashcard app that schedules reviews and tracks learning progress.',
    stack: ['Java', 'Spring Boot', 'Spring Data JPA', 'MySQL', 'JavaScript', 'JUnit'],
    details: 'Implemented SM-2 scheduling with JUnit tests, REST APIs for decks, cards, notes, search and JSON backup, and a responsive study interface with streaks, recall accuracy and an activity heatmap.',
    url: 'https://github.com/Shravanashinagari/recall-flashcards' },
  { slug: 'evision', title: 'EVision Route', subtitle: 'Intelligent EV Route Planning System', category: 'Web App', art: 'route',
    description: 'An EV route planner that combines map, weather and charging-station data.',
    stack: ['Python', 'Flask', 'Map APIs', 'Weather APIs'],
    details: 'Built a Flask application that processes trip inputs and displays route and charging-stop results through a web interface.' },
  { slug: 'smart-tensile', title: 'Smart Tensile Testing Machine', subtitle: 'IoT-enabled Material Testing Dashboard', category: 'IoT', art: 'tensile',
    description: 'An IoT-enabled tensile testing system with real-time material strength monitoring and a live dashboard.',
    stack: ['Python', 'Flask', 'ESP32', 'MySQL', 'Flask-SocketIO'],
    details: 'The system brings together ESP32 sensor data, a Flask dashboard and MySQL storage for live material testing visualization and automated PDF report generation.',
    url: 'https://github.com/Shravanashinagari/Smart-Tensile-Testing-Machine' },
  { slug: 'network', title: 'Network Monitoring System', subtitle: 'Web Application', category: 'Web App', art: 'network',
    description: 'A web application listed in my résumé.',
    stack: [], details: 'Project listed in my résumé.' }
];

