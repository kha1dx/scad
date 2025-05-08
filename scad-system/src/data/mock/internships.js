/**
 * Mock data for internships in the SCAD system
 * Centralized data source to be used across all components
 */

export const internshipsData = [
  {
    id: 101,
    title: 'Software Engineering Intern',
    company: 'TechNova',
    companyId: 1,
    logo: 'https://img.freepik.com/free-vector/gradient-technology-logo-template_23-2149008602.jpg',
    location: 'Cairo, Egypt (Hybrid)',
    duration: '3 months',
    paid: true,
    salary: '5000-7000 EGP/month',
    deadline: '2025-06-30',
    postedDate: '2025-05-01',
    description: 'Join our engineering team to develop cutting-edge software solutions using modern technologies. You will work on real projects under the guidance of experienced mentors.',
    requirements: 'Computer Science or related field, Knowledge of JavaScript/TypeScript, Experience with React is a plus',
    responsibilities: 'Develop and maintain web applications, Write clean and efficient code, Collaborate with the development team, Participate in code reviews',
    status: 'Open',
    applicationsCount: 12
  },
  {
    id: 102,
    title: 'Data Science Intern',
    company: 'GlobalFinance',
    companyId: 2,
    logo: 'https://img.freepik.com/free-vector/gradient-finance-logo-template_23-2149284672.jpg',
    location: 'Cairo, Egypt (On-site)',
    duration: '6 months',
    paid: true,
    salary: '6000-8000 EGP/month',
    deadline: '2025-06-15',
    postedDate: '2025-04-25',
    description: 'Work with our data science team to analyze financial data and develop predictive models. This internship offers hands-on experience with real-world financial datasets.',
    requirements: 'Statistics, Mathematics, or Computer Science background, Knowledge of Python, Experience with data analysis libraries (Pandas, NumPy), Basic understanding of machine learning concepts',
    responsibilities: 'Clean and preprocess financial data, Develop and implement statistical models, Create visualizations to communicate findings, Collaborate with the analytics team',
    status: 'Open',
    applicationsCount: 18
  },
  {
    id: 103,
    title: 'Environmental Engineer Intern',
    company: 'EcoSolutions',
    companyId: 3,
    logo: 'https://img.freepik.com/free-vector/gradient-eco-logo-template_23-2149587971.jpg',
    location: 'Alexandria, Egypt (On-site)',
    duration: '3 months',
    paid: true,
    salary: '4500-6000 EGP/month',
    deadline: '2025-07-10',
    postedDate: '2025-05-05',
    description: 'Join our team working on sustainable technology solutions for environmental challenges. You will assist in designing and implementing eco-friendly systems.',
    requirements: 'Environmental Engineering or related field, Basic knowledge of sustainability principles, Interest in clean technology',
    responsibilities: 'Assist in designing sustainable systems, Collect and analyze environmental data, Participate in field tests, Contribute to research on new eco-friendly technologies',
    status: 'Open',
    applicationsCount: 7
  },
  {
    id: 104,
    title: 'Healthcare Software Developer Intern',
    company: 'HealthTech',
    companyId: 4,
    logo: 'https://img.freepik.com/free-vector/gradient-medical-logo-template_23-2149600982.jpg',
    location: 'Cairo, Egypt (Remote)',
    duration: '4 months',
    paid: true,
    salary: '5500-7500 EGP/month',
    deadline: '2025-06-25',
    postedDate: '2025-04-30',
    description: 'Develop software solutions for healthcare applications. You will work on projects that directly impact patient care and medical research.',
    requirements: 'Computer Science or related field, Experience with at least one programming language, Interest in healthcare technology',
    responsibilities: 'Develop and test healthcare software applications, Implement features according to specifications, Debug and fix issues, Collaborate with the development and medical teams',
    status: 'Open',
    applicationsCount: 15
  },
  {
    id: 105,
    title: 'UI/UX Design Intern',
    company: 'MediaWorks',
    companyId: 5,
    logo: 'https://img.freepik.com/free-vector/gradient-creative-agency-logo-template_23-2149609049.jpg',
    location: 'Giza, Egypt (Hybrid)',
    duration: '3 months',
    paid: true,
    salary: '4000-6000 EGP/month',
    deadline: '2025-07-05',
    postedDate: '2025-05-10',
    description: 'Join our creative team to design user interfaces for digital media applications. You will work on creating engaging and intuitive user experiences.',
    requirements: 'Design, HCI, or related field, Familiarity with design tools (Figma, Adobe XD), Basic understanding of UI/UX principles',
    responsibilities: 'Create wireframes and prototypes, Conduct user research, Design user interfaces, Collaborate with developers to implement designs',
    status: 'Open',
    applicationsCount: 20
  },
  {
    id: 106,
    title: 'Cloud Engineering Intern',
    company: 'InnovateTech',
    companyId: 6,
    logo: 'https://img.freepik.com/free-vector/gradient-cloud-software-logo-template_23-2149277777.jpg',
    location: 'Cairo, Egypt (Hybrid)',
    duration: '4 months',
    paid: true,
    salary: '6000-8000 EGP/month',
    deadline: '2025-06-20',
    postedDate: '2025-05-03',
    description: 'Join our cloud engineering team to work on infrastructure and deployment solutions. You will gain experience with modern cloud platforms and DevOps practices.',
    requirements: 'Computer Science or related field, Basic understanding of cloud concepts, Familiarity with Linux systems',
    responsibilities: 'Assist in managing cloud infrastructure, Implement automation scripts, Help with deployment processes, Learn about scalable architecture',
    status: 'Open',
    applicationsCount: 10
  }
];

// Export as a named variable to fix ESLint warning
const internships = internshipsData;
export default internships;
