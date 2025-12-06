import 'reflect-metadata';
import '../src/di/container';
import { databaseConnection } from '../src/config/database.config';
import { JobPostingRepository } from '../src/infrastructure/database/repositories/JobPostingRepository';
import { logger } from '../src/shared/logger/Logger';
import { JobPostingData } from '../src/shared/types';

/**
 * Seed data for job postings (Swedish companies with comprehensive schema)
 */
const seedData: JobPostingData[] = [
  {
    title: 'Software Engineer',
    description: 'ABC Company Inc. seeks a full-time mid-level software engineer to develop in-house tools.',
    url: 'https://abc.com/jobs/software-engineer',
    baseSalary: '100000',
    jobBenefits: 'Medical, Life, Dental',
    datePosted: new Date('2024-01-15'),
    educationRequirements: "Bachelor's Degree in Computer Science, Information Systems or related fields of study.",
    employmentType: 'Full-time',
    experienceRequirements: 'Minimum 3 years experience as a software engineer',
    incentiveCompensation: 'Performance-based annual bonus plan, project-completion bonuses',
    industry: 'Computer Software',
    jobLocation: {
      addressLocality: 'Stockholm',
      addressRegion: 'Stockholm',
    },
    occupationalCategory: '15-1132.00 Software Developers, Application',
    qualifications: 'Ability to work in a team environment with members of varying skill levels. Highly motivated. Learns quickly.',
    responsibilities: 'Design and write specifications for tools for in-house customers. Build tools according to specifications.',
    salaryCurrency: 'SEK',
    skills: 'Web application development using Java/J2EE. Web application development using Python or familiarity with dynamic programming languages.',
    specialCommitments: 'VeteranCommit',
    workHours: '40 hours per week',
  },
  {
    title: 'Senior Fullstack Developer',
    description: 'We are looking for an experienced fullstack developer to join our team. You will work with Next.js, Node.js, AWS, and MongoDB.',
    url: 'https://abc.com/jobs/senior-fullstack-developer',
    baseSalary: '850000',
    jobBenefits: 'Health insurance, Pension, Wellness allowance',
    datePosted: new Date('2024-01-20'),
    educationRequirements: "Bachelor's or Master's Degree in Computer Science",
    employmentType: 'Full-time',
    experienceRequirements: 'Minimum 5 years of fullstack development experience',
    incentiveCompensation: 'Stock options, Annual bonus',
    industry: 'Music Streaming',
    jobLocation: {
      addressLocality: 'Stockholm',
      addressRegion: 'Stockholm',
    },
    occupationalCategory: '15-1132.00 Software Developers, Application',
    qualifications: 'Strong problem-solving skills, experience with cloud platforms',
    responsibilities: 'Develop and maintain web applications, collaborate with cross-functional teams',
    salaryCurrency: 'SEK',
    skills: 'React, Node.js, TypeScript, AWS, MongoDB',
    workHours: '40 hours per week',
  },
  {
    title: 'Frontend Developer - React',
    description: 'Join our frontend team working on cutting-edge web applications using React, TypeScript, and modern CSS frameworks.',
    url: 'https://abc.com/careers/frontend-react',
    baseSalary: '650000',
    jobBenefits: 'Health insurance, Pension, Gym membership',
    datePosted: new Date('2024-01-25'),
    educationRequirements: 'Bachelor\'s Degree in Computer Science or equivalent experience',
    employmentType: 'Full-time',
    experienceRequirements: 'Minimum 3 years of React development experience',
    incentiveCompensation: 'Performance bonuses, Stock options',
    industry: 'Financial Technology',
    jobLocation: {
      addressLocality: 'Stockholm',
      addressRegion: 'Stockholm',
    },
    occupationalCategory: '15-1134.00 Web Developers',
    qualifications: 'Strong understanding of React and modern frontend development',
    responsibilities: 'Build responsive web applications, optimize performance',
    salaryCurrency: 'SEK',
    skills: 'React, TypeScript, CSS, Redux, Webpack',
    workHours: '40 hours per week',
  },
  {
    title: 'Backend Developer - Java',
    description: 'We need a skilled Java developer to work on our microservices architecture. Experience with Spring Boot and Kubernetes required.',
    url: 'https://abc.com/careers/backend-java',
    baseSalary: '700000',
    jobBenefits: 'Comprehensive health benefits, Pension plan',
    datePosted: new Date('2024-02-01'),
    educationRequirements: 'Bachelor\'s or Master\'s in Computer Science',
    employmentType: 'Full-time',
    experienceRequirements: 'Minimum 4 years of Java development',
    incentiveCompensation: 'Annual bonus program',
    industry: 'Telecommunications',
    jobLocation: {
      addressLocality: 'Stockholm',
      addressRegion: 'Stockholm',
    },
    occupationalCategory: '15-1132.00 Software Developers, Application',
    qualifications: 'Expert in Java, Spring Boot, and microservices',
    responsibilities: 'Design and implement backend services, maintain APIs',
    salaryCurrency: 'SEK',
    skills: 'Java, Spring Boot, Kubernetes, Docker, PostgreSQL',
    workHours: '40 hours per week',
  },
  {
    title: 'DevOps Engineer',
    description: 'Looking for a DevOps engineer to manage our CI/CD pipelines, Docker containers, and Kubernetes clusters.',
    url: 'https://abc.com/careers/devops-engineer',
    baseSalary: '750000',
    jobBenefits: 'Health insurance, Car benefits, Pension',
    datePosted: new Date('2024-02-05'),
    educationRequirements: 'Bachelor\'s Degree in Computer Science or related field',
    employmentType: 'Full-time',
    experienceRequirements: 'Minimum 4 years in DevOps or related role',
    incentiveCompensation: 'Performance bonuses',
    industry: 'Automotive',
    jobLocation: {
      addressLocality: 'Gothenburg',
      addressRegion: 'Västra Götaland',
    },
    occupationalCategory: '15-1199.09 Information Technology Project Managers',
    qualifications: 'Strong knowledge of CI/CD, cloud platforms, and containerization',
    responsibilities: 'Maintain infrastructure, automate deployments, monitor systems',
    salaryCurrency: 'SEK',
    skills: 'Docker, Kubernetes, Jenkins, AWS, Terraform',
    workHours: '40 hours per week',
  },
  {
    title: 'Data Scientist',
    description: 'Join our data science team to build machine learning models and analyze large datasets using Python and TensorFlow.',
    url: 'https://abc.com/careers/data-scientist',
    baseSalary: '800000',
    jobBenefits: 'Health insurance, Pension, Professional development',
    datePosted: new Date('2024-02-10'),
    educationRequirements: 'Master\'s or PhD in Data Science, Statistics, or related field',
    employmentType: 'Full-time',
    experienceRequirements: 'Minimum 3 years in data science or machine learning',
    incentiveCompensation: 'Annual bonus, Conference attendance',
    industry: 'Automotive Manufacturing',
    jobLocation: {
      addressLocality: 'Södertälje',
      addressRegion: 'Stockholm',
    },
    occupationalCategory: '15-2041.00 Statisticians',
    qualifications: 'Strong statistical background, experience with ML frameworks',
    responsibilities: 'Build predictive models, analyze data, present insights',
    salaryCurrency: 'SEK',
    skills: 'Python, TensorFlow, PyTorch, SQL, R',
    workHours: '40 hours per week',
  },
  {
    title: 'Mobile Developer - iOS',
    description: 'We are seeking an iOS developer to build beautiful native applications using Swift and SwiftUI.',
    url: 'https://abc.com/jobs/mobile-ios',
    baseSalary: '680000',
    jobBenefits: 'Health insurance, Game credits, Team events',
    datePosted: new Date('2024-02-15'),
    educationRequirements: 'Bachelor\'s Degree in Computer Science or equivalent',
    employmentType: 'Full-time',
    experienceRequirements: 'Minimum 3 years of iOS development',
    incentiveCompensation: 'Performance bonuses, Stock options',
    industry: 'Gaming',
    jobLocation: {
      addressLocality: 'Stockholm',
      addressRegion: 'Stockholm',
    },
    occupationalCategory: '15-1132.00 Software Developers, Application',
    qualifications: 'Expert in Swift, iOS SDK, and mobile UI/UX',
    responsibilities: 'Develop iOS applications, optimize performance',
    salaryCurrency: 'SEK',
    skills: 'Swift, SwiftUI, Xcode, REST APIs',
    workHours: '40 hours per week',
  },
  {
    title: 'Mobile Developer - Android',
    description: 'Join our Android team to develop high-quality mobile applications using Kotlin and Jetpack Compose.',
    url: 'https://abc.com/careers/android-developer',
    baseSalary: '670000',
    jobBenefits: 'Health insurance, Pension, Learning budget',
    datePosted: new Date('2024-02-20'),
    educationRequirements: 'Bachelor\'s Degree in Computer Science or equivalent',
    employmentType: 'Full-time',
    experienceRequirements: 'Minimum 3 years of Android development',
    incentiveCompensation: 'Annual bonus, Equity',
    industry: 'Mobile Applications',
    jobLocation: {
      addressLocality: 'Stockholm',
      addressRegion: 'Stockholm',
    },
    occupationalCategory: '15-1132.00 Software Developers, Application',
    qualifications: 'Strong knowledge of Kotlin and Android ecosystem',
    responsibilities: 'Build Android apps, collaborate with designers',
    salaryCurrency: 'SEK',
    skills: 'Kotlin, Jetpack Compose, Android SDK, MVVM',
    workHours: '40 hours per week',
  },
  {
    title: 'UI/UX Designer',
    description: 'We need a creative UI/UX designer to create beautiful and intuitive user interfaces for our products.',
    url: 'https://abc.com/careers/ui-ux-designer',
    baseSalary: '600000',
    jobBenefits: 'Health insurance, Creative environment, Game access',
    datePosted: new Date('2024-02-25'),
    educationRequirements: 'Bachelor\'s Degree in Design or related field',
    employmentType: 'Full-time',
    experienceRequirements: 'Minimum 4 years of UI/UX design experience',
    incentiveCompensation: 'Performance bonuses',
    industry: 'Gaming',
    jobLocation: {
      addressLocality: 'Stockholm',
      addressRegion: 'Stockholm',
    },
    occupationalCategory: '27-1021.00 Commercial and Industrial Designers',
    qualifications: 'Expert in Figma, strong portfolio, user research experience',
    responsibilities: 'Design user interfaces, conduct user research, create prototypes',
    salaryCurrency: 'SEK',
    skills: 'Figma, Sketch, Adobe Creative Suite, Prototyping',
    workHours: '40 hours per week',
  },
  {
    title: 'Product Manager',
    description: 'Looking for an experienced product manager to lead our product development and work closely with engineering teams.',
    url: 'https://abc.com/careers/product-manager',
    baseSalary: '850000',
    jobBenefits: 'Health insurance, Pension, Professional growth',
    datePosted: new Date('2024-03-01'),
    educationRequirements: 'Bachelor\'s or Master\'s in Business, Computer Science, or related',
    employmentType: 'Full-time',
    experienceRequirements: 'Minimum 5 years in product management',
    incentiveCompensation: 'Stock options, Performance bonuses',
    industry: 'Financial Technology',
    jobLocation: {
      addressLocality: 'Stockholm',
      addressRegion: 'Stockholm',
    },
    occupationalCategory: '11-2021.00 Marketing Managers',
    qualifications: 'Strong leadership, technical background, strategic thinking',
    responsibilities: 'Define product roadmap, work with stakeholders, drive product vision',
    salaryCurrency: 'SEK',
    skills: 'Product strategy, Agile methodologies, Data analysis',
    workHours: '40 hours per week',
  },
];

/**
 * Seed database with job postings
 */
async function seed() {
  try {
    logger.info('Starting database seeding...');

    // Connect to database
    await databaseConnection.connect();

    // Create repository instance
    const repository = new JobPostingRepository();

    // Clear existing data
    logger.info('Clearing existing job postings...');
    const count = await repository.count();
    logger.info(`Found ${count} existing job postings`);

    // Insert seed data
    logger.info(`Inserting ${seedData.length} job postings...`);
    for (const data of seedData) {
      await repository.create(data);
    }

    const newCount = await repository.count();
    logger.info(`Successfully seeded ${newCount} job postings`);

    // Disconnect
    await databaseConnection.disconnect();
    logger.info('Database seeding completed');
    process.exit(0);
  } catch (error) {
    logger.error('Error seeding database:', error);
    process.exit(1);
  }
}

// Run seed
seed();
