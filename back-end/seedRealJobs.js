const mongoose = require('mongoose');
const Job = require('./models/Job');
const User = require('./models/User');
require('dotenv').config();

const realJobs = [
  // Real IT Jobs from companies
  {
    title: "Frontend React Developer",
    company: "Google India",
    description: "We are looking for a skilled Frontend Developer with strong React experience to join our development team. You will be responsible for building user-facing features, optimizing web applications, and collaborating with cross-functional teams.",
    requirements: [
      "Bachelor's degree in Computer Science or related field",
      "3+ years of professional experience in frontend development",
      "Strong proficiency in React.js and its ecosystem",
      "Experience with state management libraries like Redux",
      "Knowledge of modern JavaScript (ES6+) and TypeScript",
      "Experience with responsive web design and CSS frameworks",
      "Familiarity with RESTful APIs and GraphQL",
      "Understanding of web performance optimization"
    ],
    skills: ["React", "JavaScript", "TypeScript", "HTML5", "CSS3", "Redux", "REST API", "Git", "Webpack"],
    location: "Hyderabad, Telangana",
    salary: { min: 1200000, max: 2000000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "2-5 years",
    category: "IT & Software",
    education: "B.Tech/B.E."
  },
  {
    title: "Full Stack Developer (MERN)",
    company: "Amazon Development Centre",
    description: "Join Amazon's development team as a Full Stack Developer. Work on scalable web applications using the MERN stack. You'll be involved in all phases of development from concept to deployment.",
    requirements: [
      "2+ years of experience in full stack development",
      "Proficiency in MongoDB, Express.js, React.js, and Node.js",
      "Experience with cloud platforms (AWS preferred)",
      "Knowledge of database design and optimization",
      "Understanding of microservices architecture",
      "Strong problem-solving and debugging skills"
    ],
    skills: ["Node.js", "React", "MongoDB", "Express.js", "AWS", "JavaScript", "REST API", "Docker"],
    location: "Bangalore, Karnataka",
    salary: { min: 1000000, max: 1800000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "2-5 years",
    category: "IT & Software",
    education: "B.Tech/B.E."
  },
  {
    title: "Data Scientist",
    company: "Microsoft India",
    description: "Microsoft is hiring Data Scientists to work on cutting-edge AI and ML projects. You will analyze complex datasets, build predictive models, and provide data-driven insights.",
    requirements: [
      "Master's or PhD in Computer Science, Statistics, or related field",
      "3+ years of experience in data science or machine learning",
      "Proficiency in Python and data science libraries (pandas, numpy, scikit-learn)",
      "Experience with machine learning frameworks (TensorFlow, PyTorch)",
      "Strong statistical analysis and modeling skills",
      "Experience with SQL and database management",
      "Knowledge of cloud platforms (Azure preferred)"
    ],
    skills: ["Python", "Machine Learning", "TensorFlow", "SQL", "Data Analysis", "Statistics", "Azure", "PyTorch"],
    location: "Hyderabad, Telangana",
    salary: { min: 1500000, max: 2500000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "2-5 years",
    category: "Data Science",
    education: "M.Tech"
  },
  {
    title: "Java Backend Developer",
    company: "Netflix India",
    description: "Build scalable backend services for Netflix's streaming platform. Work on high-performance systems serving millions of users worldwide.",
    requirements: [
      "4+ years of Java development experience",
      "Strong knowledge of Spring Boot, Microservices",
      "Experience with distributed systems and cloud platforms",
      "Knowledge of database optimization and caching strategies",
      "Understanding of system design and architecture"
    ],
    skills: ["Java", "Spring Boot", "Microservices", "AWS", "SQL", "NoSQL", "Docker", "Kubernetes"],
    location: "Mumbai, Maharashtra",
    salary: { min: 1800000, max: 3000000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "2-5 years",
    category: "IT & Software",
    education: "B.Tech/B.E."
  },

  // Marketing Jobs
  {
    title: "Digital Marketing Manager",
    company: "Flipkart",
    description: "Lead digital marketing initiatives for Flipkart's e-commerce platform. Develop and execute SEO, SEM, and social media strategies to drive customer acquisition and engagement.",
    requirements: [
      "MBA in Marketing or related field",
      "4+ years of digital marketing experience",
      "Proven track record in SEO/SEM and social media marketing",
      "Experience with Google Analytics and marketing automation tools",
      "Strong analytical and data interpretation skills",
      "Excellent communication and leadership abilities"
    ],
    skills: ["Digital Marketing", "SEO", "SEM", "Google Analytics", "Social Media", "Content Strategy", "Marketing Automation"],
    location: "Bangalore, Karnataka",
    salary: { min: 800000, max: 1500000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "2-5 years",
    category: "Marketing",
    education: "MBA/PGDM"
  },
  {
    title: "Social Media Marketing Specialist",
    company: "Myntra",
    description: "Create and execute social media strategies to enhance brand presence and engage with customers across various platforms.",
    requirements: [
      "Bachelor's degree in Marketing or related field",
      "2+ years of social media marketing experience",
      "Experience with social media analytics and reporting",
      "Creative content creation skills",
      "Knowledge of current social media trends"
    ],
    skills: ["Social Media Marketing", "Content Creation", "Instagram", "Facebook", "Twitter", "Analytics", "Brand Management"],
    location: "Bangalore, Karnataka",
    salary: { min: 500000, max: 800000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "0-2 years",
    category: "Marketing",
    education: "Any Graduate"
  },

  // HR Jobs
  {
    title: "HR Business Partner",
    company: "Infosys",
    description: "Partner with business leaders to develop and implement HR strategies. Handle employee relations, talent management, and organizational development.",
    requirements: [
      "MBA in HR or related field",
      "5+ years of HR business partner experience",
      "Strong knowledge of HR practices and labor laws",
      "Excellent interpersonal and communication skills",
      "Experience in talent management and employee engagement",
      "Ability to handle confidential information"
    ],
    skills: ["HR Management", "Talent Acquisition", "Employee Relations", "Performance Management", "HR Policies", "Communication"],
    location: "Mysore, Karnataka",
    salary: { min: 700000, max: 1200000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "5-10 years",
    category: "HR",
    education: "MBA/PGDM"
  },
  {
    title: "Talent Acquisition Specialist",
    company: "Wipro",
    description: "Manage end-to-end recruitment process for technical and non-technical roles. Source, screen, and hire top talent for the organization.",
    requirements: [
      "Bachelor's degree in any field",
      "3+ years of recruitment experience",
      "Experience with applicant tracking systems",
      "Strong sourcing and interviewing skills",
      "Excellent communication abilities"
    ],
    skills: ["Recruitment", "Talent Acquisition", "Sourcing", "Interviewing", "ATS", "Employer Branding"],
    location: "Chennai, Tamil Nadu",
    salary: { min: 600000, max: 900000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "2-5 years",
    category: "HR",
    education: "Any Graduate"
  },

  // Finance Jobs
  {
    title: "Financial Analyst",
    company: "Goldman Sachs",
    description: "Analyze financial data, prepare reports, and provide insights for investment decisions. Work with cross-functional teams on financial planning and analysis.",
    requirements: [
      "CA/MBA Finance or related qualification",
      "3+ years of financial analysis experience",
      "Strong Excel and financial modeling skills",
      "Knowledge of accounting principles and financial reporting",
      "Attention to detail and analytical mindset",
      "Excellent communication skills"
    ],
    skills: ["Financial Analysis", "Excel", "Financial Modeling", "Accounting", "Data Analysis", "Reporting"],
    location: "Bengaluru, Karnataka",
    salary: { min: 1200000, max: 1800000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "2-5 years",
    category: "Finance",
    education: "MBA/PGDM"
  },
  {
    title: "Investment Banking Analyst",
    company: "Morgan Stanley",
    description: "Work on financial modeling, valuation analysis, and transaction execution for mergers and acquisitions.",
    requirements: [
      "MBA Finance from top institute",
      "2+ years of investment banking experience",
      "Strong financial modeling and valuation skills",
      "Excellent analytical and presentation skills",
      "Ability to work under pressure"
    ],
    skills: ["Financial Modeling", "Valuation", "M&A", "Investment Banking", "Excel", "Presentation"],
    location: "Mumbai, Maharashtra",
    salary: { min: 1500000, max: 2500000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "2-5 years",
    category: "Finance",
    education: "MBA/PGDM"
  },

  // Management Jobs
  {
    title: "Project Manager",
    company: "Accenture",
    description: "Manage IT projects and ensure timely delivery within budget. Coordinate with cross-functional teams and stakeholders.",
    requirements: [
      "PMP certification preferred",
      "5+ years of project management experience",
      "Excellent leadership and communication skills",
      "Knowledge of Agile methodologies",
      "Risk management experience"
    ],
    skills: ["Project Management", "Agile", "Scrum", "Risk Management", "Leadership", "JIRA"],
    location: "Gurgaon, Haryana",
    salary: { min: 1200000, max: 2000000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "5-10 years",
    category: "Management",
    education: "MBA/PGDM"
  },

  // Engineering Jobs
  {
    title: "Mechanical Design Engineer",
    company: "Tata Motors",
    description: "Design and develop mechanical components for automotive applications. Work on CAD designs and prototyping.",
    requirements: [
      "B.Tech/B.E. in Mechanical Engineering",
      "2+ years of experience in mechanical design",
      "Proficient in CAD software (SolidWorks, CATIA)",
      "Knowledge of GD&T and manufacturing processes",
      "Strong analytical and problem-solving skills"
    ],
    skills: ["CAD", "SolidWorks", "CATIA", "Mechanical Design", "GD&T", "AutoCAD"],
    location: "Pune, Maharashtra",
    salary: { min: 500000, max: 900000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "0-2 years",
    category: "Engineering",
    education: "B.Tech/B.E."
  },

  // Fresher Jobs
  {
    title: "Software Developer Trainee",
    company: "TCS",
    description: "Trainee position for fresh graduates to learn software development. Comprehensive training program with hands-on project experience.",
    requirements: [
      "B.Tech/B.E. in Computer Science or related field",
      "2023 or 2024 batch graduates",
      "Good academic record (60% and above)",
      "Basic knowledge of programming concepts",
      "Good communication skills",
      "Willingness to learn and adapt"
    ],
    skills: ["Java", "SQL", "HTML", "CSS", "JavaScript", "Software Development", "Problem Solving"],
    location: "Across India",
    salary: { min: 300000, max: 400000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "Fresher",
    category: "IT & Software",
    education: "B.Tech/B.E."
  },
  {
    title: "Business Analyst Trainee",
    company: "Deloitte",
    description: "Entry-level position for business analysis. Training in requirements gathering, documentation, and stakeholder management.",
    requirements: [
      "Bachelor's degree in any field",
      "2023 or 2024 batch graduates",
      "Good analytical and communication skills",
      "Basic knowledge of business processes",
      "Willingness to learn"
    ],
    skills: ["Business Analysis", "Requirements Gathering", "Documentation", "Communication", "Analytical Skills"],
    location: "Hyderabad, Telangana",
    salary: { min: 400000, max: 600000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "Fresher",
    category: "Management",
    education: "Any Graduate"
  },

  // Internships
  {
    title: "Machine Learning Intern",
    company: "IBM India",
    description: "6-month internship for students interested in machine learning and AI. Work on real-world projects under expert guidance.",
    requirements: [
      "Currently pursuing B.Tech/M.Tech in Computer Science",
      "Basic knowledge of Python and machine learning concepts",
      "Familiarity with data analysis and statistics",
      "Good problem-solving skills",
      "Available for 6 months full-time"
    ],
    skills: ["Python", "Machine Learning", "Data Analysis", "Statistics", "Deep Learning"],
    location: "Delhi",
    salary: { min: 25000, max: 35000, currency: "INR" },
    employmentType: "Internship",
    experienceLevel: "Fresher",
    category: "Data Science",
    education: "B.Tech/B.E."
  },
  {
    title: "Marketing Intern",
    company: "Amazon",
    description: "Internship opportunity for marketing students to learn digital marketing strategies and campaign management.",
    requirements: [
      "Currently pursuing MBA in Marketing",
      "Basic knowledge of digital marketing",
      "Good communication skills",
      "Willingness to learn",
      "Available for 3-6 months"
    ],
    skills: ["Digital Marketing", "Social Media", "Content Writing", "Market Research", "Communication"],
    location: "Remote",
    salary: { min: 15000, max: 25000, currency: "INR" },
    employmentType: "Internship",
    experienceLevel: "Fresher",
    category: "Marketing",
    education: "MBA/PGDM"
  },

  // Content Writing Jobs
  {
    title: "Content Writer",
    company: "Byju's",
    description: "Create engaging educational content for various platforms. Develop content strategies and ensure quality standards.",
    requirements: [
      "Excellent English writing skills",
      "1+ years of content writing experience",
      "Ability to research and create original content",
      "Knowledge of SEO principles",
      "Creative thinking"
    ],
    skills: ["Content Writing", "SEO", "Creative Writing", "Research", "English", "Blogging"],
    location: "Bangalore, Karnataka",
    salary: { min: 300000, max: 600000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "0-2 years",
    category: "Content Writing",
    education: "Any Graduate"
  },

  // Customer Service Jobs
  {
    title: "Customer Support Executive",
    company: "Amazon",
    description: "Provide excellent customer service and resolve queries. Handle customer interactions via phone, email, and chat.",
    requirements: [
      "Any graduate",
      "Excellent communication skills in English and Hindi",
      "Customer-focused attitude",
      "Basic computer knowledge",
      "Willingness to work in shifts"
    ],
    skills: ["Customer Service", "Communication", "Problem Solving", "CRM", "Email Support"],
    location: "Pune, Maharashtra",
    salary: { min: 250000, max: 400000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "Fresher",
    category: "Customer Service",
    education: "Any Graduate"
  }
];

const seedRealJobs = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ats-system');
    console.log('Connected to MongoDB');

    // Find any user to be the job poster
    const user = await User.findOne();
    if (!user) {
      console.log('No users found. Please create a user first.');
      console.log('Please register a user account first, then run this script again.');
      return;
    }

    // Clear existing jobs
    await Job.deleteMany({});
    console.log('Cleared existing jobs');

    // Add real jobs with future deadlines
    const jobsWithUser = realJobs.map(job => ({
      ...job,
      postedBy: user._id,
      deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      isActive: true
    }));

    await Job.insertMany(jobsWithUser);
    console.log(`✅ Successfully added ${jobsWithUser.length} real job postings!`);
    
    // Show job count by category
    const jobCounts = await Job.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);
    
    console.log('\n📊 Jobs added by category:');
    jobCounts.forEach(cat => {
      console.log(`   ${cat._id}: ${cat.count} jobs`);
    });

    console.log('\n🏢 Companies included:');
    const companies = [...new Set(realJobs.map(job => job.company))];
    companies.forEach(company => console.log(`   ${company}`));

    console.log('\n🎯 Job Types:');
    const jobTypes = [...new Set(realJobs.map(job => job.employmentType))];
    jobTypes.forEach(type => console.log(`   ${type}`));

    console.log('\n🚀 Ready to test ATS analysis with real job postings!');
    console.log('   Start your frontend and upload resumes to see detailed ATS scores.');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding real jobs:', error);
    process.exit(1);
  }
};

seedRealJobs();