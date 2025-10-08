const mongoose = require('mongoose');
const Job = require('./models/Job');
const User = require('./models/User');
require('dotenv').config();

const combinedJobs = [
  // Real IT Jobs from Top Companies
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
    title: "Java Backend Developer",
    company: "Infosys",
    description: "Join our backend development team to build scalable enterprise applications using Java and Spring Boot.",
    requirements: [
      "3+ years of Java development experience",
      "Strong knowledge of Spring Boot, Hibernate",
      "Experience with REST APIs and microservices",
      "Knowledge of database design and SQL",
      "Understanding of software development best practices"
    ],
    skills: ["Java", "Spring Boot", "Hibernate", "REST API", "SQL", "Microservices"],
    location: "Hyderabad, Telangana",
    salary: { min: 800000, max: 1500000, currency: "INR" },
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
    title: "Frontend Developer",
    company: "TechCorp India",
    description: "Looking for a Frontend Developer to build responsive web applications using React and modern JavaScript frameworks.",
    requirements: [
      "Bachelor's degree in Computer Science or related field",
      "2+ years of experience in frontend development",
      "Proficient in React.js, JavaScript, HTML, CSS",
      "Experience with state management libraries",
      "Knowledge of responsive web design"
    ],
    skills: ["JavaScript", "React", "HTML", "CSS", "Redux", "Git"],
    location: "Bangalore, Karnataka",
    salary: { min: 600000, max: 1200000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "0-2 years",
    category: "IT & Software",
    education: "B.Tech/B.E."
  },

  // Engineering Jobs
  {
    title: "Mechanical Design Engineer",
    company: "Tata Motors",
    description: "Design and develop mechanical components for automotive applications.",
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
    title: "Digital Marketing Executive",
    company: "Flipkart",
    description: "Execute digital marketing campaigns and analyze performance metrics.",
    requirements: [
      "Bachelor's degree in Marketing or related field",
      "1+ years of digital marketing experience",
      "Knowledge of SEO, SEM, and social media marketing",
      "Experience with Google Analytics",
      "Excellent communication skills"
    ],
    skills: ["Digital Marketing", "SEO", "SEM", "Google Analytics", "Social Media", "Content Marketing"],
    location: "Delhi",
    salary: { min: 400000, max: 700000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "Fresher",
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
    title: "HR Recruiter",
    company: "Wipro",
    description: "Manage end-to-end recruitment process and talent acquisition.",
    requirements: [
      "MBA in HR or related field",
      "1+ years of recruitment experience",
      "Excellent communication and interpersonal skills",
      "Knowledge of recruitment tools and techniques",
      "Ability to handle multiple hiring requirements"
    ],
    skills: ["Recruitment", "Talent Acquisition", "Interviewing", "HR Management", "Communication", "Sourcing"],
    location: "Chennai, Tamil Nadu",
    salary: { min: 350000, max: 600000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "0-2 years",
    category: "HR",
    education: "MBA/PGDM"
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
    title: "Financial Analyst",
    company: "HDFC Bank",
    description: "Analyze financial data and prepare reports for management decisions.",
    requirements: [
      "CA/MBA Finance or related qualification",
      "2+ years of financial analysis experience",
      "Strong analytical and Excel skills",
      "Knowledge of financial modeling",
      "Attention to detail"
    ],
    skills: ["Financial Analysis", "Excel", "Financial Modeling", "Accounting", "Data Analysis", "Reporting"],
    location: "Mumbai, Maharashtra",
    salary: { min: 600000, max: 1000000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "2-5 years",
    category: "Finance",
    education: "MBA/PGDM"
  },

  // Management Jobs
  {
    title: "Project Manager",
    company: "Accenture",
    description: "Manage IT projects and ensure timely delivery within budget.",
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

  // Fresher & Entry-Level Jobs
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
    description: "Internship opportunity for marketing students to learn digital marketing strategies.",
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

  // Content Writing
  {
    title: "Content Writer",
    company: "Byju's",
    description: "Create engaging educational content for various platforms.",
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

  // Healthcare
  {
    title: "Medical Representative",
    company: "Sun Pharma",
    description: "Promote pharmaceutical products to healthcare professionals.",
    requirements: [
      "B.Pharma or related degree",
      "1+ years of pharmaceutical sales experience",
      "Excellent communication skills",
      "Knowledge of medical terminology",
      "Willingness to travel"
    ],
    skills: ["Sales", "Pharmaceutical", "Communication", "Medical Knowledge", "Relationship Building"],
    location: "Mumbai, Maharashtra",
    salary: { min: 400000, max: 700000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "0-2 years",
    category: "Healthcare",
    education: "B.Pharma"
  },

  // Education
  {
    title: "Academic Counselor",
    company: "Unacademy",
    description: "Guide students in their educational journey and career choices.",
    requirements: [
      "Bachelor's degree in any field",
      "1+ years of counseling experience",
      "Excellent communication skills",
      "Empathetic and patient",
      "Knowledge of educational pathways"
    ],
    skills: ["Counseling", "Communication", "Education", "Student Guidance", "Career Counseling"],
    location: "Delhi",
    salary: { min: 350000, max: 600000, currency: "INR" },
    employmentType: "Full-time",
    experienceLevel: "0-2 years",
    category: "Education",
    education: "Any Graduate"
  },

  // Customer Service
  {
    title: "Customer Support Executive",
    company: "Amazon",
    description: "Provide excellent customer service and resolve queries.",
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

const seedJobs = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ats-system');
    console.log('Connected to MongoDB');

    // Find any user to be the job poster
    const user = await User.findOne();
    if (!user) {
      console.log('No users found. Please create a user first.');
      return;
    }

    // Clear existing jobs
    await Job.deleteMany({});
    console.log('Cleared existing jobs');

    // Add jobs with future deadlines and random vacancies
    const jobsWithUser = combinedJobs.map(job => ({
      ...job,
      postedBy: user._id,
      deadline: new Date(Date.now() + Math.floor(Math.random() * 45 + 15) * 24 * 60 * 60 * 1000), // 15-60 days from now
      isActive: true,
      vacancy: Math.floor(Math.random() * 5) + 1 // Random vacancies between 1-5
    }));

    await Job.insertMany(jobsWithUser);
    console.log(`\n✅ Successfully added ${jobsWithUser.length} job postings from top companies!`);
    
    // Show job count by category
    const jobCounts = await Job.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);
    
    console.log('\n📊 Jobs added by category:');
    jobCounts.forEach(cat => {
      console.log(`   ${cat._id}: ${cat.count} jobs`);
    });

    // Show job count by experience level
    const expCounts = await Job.aggregate([
      { $group: { _id: '$experienceLevel', count: { $sum: 1 } } }
    ]);
    
    console.log('\n🎯 Jobs by experience level:');
    expCounts.forEach(exp => {
      console.log(`   ${exp._id}: ${exp.count} jobs`);
    });

    // Show companies
    console.log('\n🏢 Top companies included:');
    const companies = [...new Set(combinedJobs.map(job => job.company))];
    companies.forEach(company => console.log(`   • ${company}`));

    // Show salary ranges
    const salaryRanges = {
      'Under ₹5L': combinedJobs.filter(job => job.salary.max < 500000).length,
      '₹5L - ₹10L': combinedJobs.filter(job => job.salary.min >= 500000 && job.salary.max <= 1000000).length,
      '₹10L - ₹20L': combinedJobs.filter(job => job.salary.min >= 1000000 && job.salary.max <= 2000000).length,
      'Above ₹20L': combinedJobs.filter(job => job.salary.min > 2000000).length
    };

    console.log('\n💰 Salary distribution:');
    Object.entries(salaryRanges).forEach(([range, count]) => {
      console.log(`   ${range}: ${count} jobs`);
    });

    mongoose.connection.close();
    console.log('\n🎉 Database seeding completed successfully!');
    console.log('📚 Your ATS now has a comprehensive database of real job opportunities.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding jobs:', error);
    process.exit(1);
  }
};

// Run the seed function if this file is executed directly
if (require.main === module) {
  seedJobs();
}

module.exports = { combinedJobs, seedJobs };