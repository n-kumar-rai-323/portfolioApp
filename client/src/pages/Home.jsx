import { useEffect, useState } from 'react';
import NavBar from '../components/NavBar';
import Hero from '../components/Hero';
import SkillCard from '../components/SkillCard';
import ProjectCard from '../components/ProjectCard';
import ExperienceCard from '../components/ExperienceCard';
import EducationCard from '../components/EducationCard';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';
import Loading from '../components/Loading';
import { fetchProjects, fetchSkills, fetchExperience, fetchEducation } from '../services/portfolioService';

const Home = () => {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [experience, setExperience] = useState([]);
  const [education, setEducation] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  const categories = [
    'All',
    'Frontend',
    'Backend',
    'Database',
    'DevOps & Cloud',
    'Generative AI & Data Science',
    'Familiar With',
    'Tools',
  ];

  const defaultSkills = [
    { _id: 'skill-1', name: 'React.js', category: 'Frontend', level: 90 },
    { _id: 'skill-2', name: 'JavaScript (ES6+)', category: 'Frontend', level: 90 },
    { _id: 'skill-3', name: 'Node.js & Express', category: 'Backend', level: 88 },
    { _id: 'skill-4', name: 'MongoDB / Mongoose', category: 'Database', level: 85 },
    { _id: 'skill-5', name: 'Docker & CI/CD', category: 'DevOps', level: 82 },
    { _id: 'skill-6', name: 'AWS (EC2, S3)', category: 'Cloud', level: 80 },
  ];

  const skillGroups = [
    {
      label: 'Frontend',
      items: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Responsive Design'],
    },
    {
      label: 'Backend',
      items: ['Node.js', 'Express.js', 'REST API Development', 'JWT Authentication'],
    },
    {
      label: 'Database',
      items: ['MongoDB', 'Mongoose', 'Database Design'],
    },
    {
      label: 'DevOps & Cloud',
      items: ['Docker', 'GitHub Actions', 'AWS (EC2, S3)', 'Nginx', 'Linux'],
    },
    {
      label: 'Generative AI & Data Science',
      items: [
        'Python',
        'Pandas',
        'NumPy',
        'Matplotlib',
        'Data Cleaning & Data Visualization',
        'Statistics & Probability Fundamentals',
        'Machine Learning Basics',
        'LangChain, OpenAI API, Prompt Engineering',
        'AI Chatbot Development',
        'Vector Databases & RAG Concepts (Basic Understanding)',
      ],
    },
    {
      label: 'Familiar With',
      items: ['Kubernetes', 'Jenkins', 'Terraform', 'Ansible', 'Python (Django)', 'PostgreSQL', 'Java', 'Data Structures & Algorithms'],
    },
    {
      label: 'Tools',
      items: ['Git', 'GitHub', 'Bash Scripting'],
    },
  ];

  const defaultProjects = [
    {
      _id: 'project-1',
      title: 'RAG AI Document Assistant',
      description: 'Built an AI-powered document Q&A system using LangChain and OpenAI APIs with document embedding and vector search.',
      technologies: ['Python', 'LangChain', 'OpenAI', 'RAG'],
      liveLink: '',
      repoLink: 'https://github.com/n-kumar-rai-323/RAG-AI-Document-Assistant',
    },
    {
      _id: 'project-2',
      title: 'Blood Donation Platform',
      description: 'Developed a MERN app connecting donors and recipients with JWT auth, location search, and optimized MongoDB queries.',
      technologies: ['React', 'Node', 'MongoDB', 'JWT'],
      liveLink: '',
      repoLink: 'https://github.com/n-kumar-rai-323/blood-full-stack-app',
    },
    {
      _id: 'project-3',
      title: 'EasyMart Backend System',
      description: 'Designed a scalable e-commerce backend with Docker Compose, Jenkins CI/CD, and Linux/Nginx deployment.',
      technologies: ['Node', 'Express', 'Docker', 'Jenkins'],
      liveLink: '',
      repoLink: 'https://github.com/n-kumar-rai-323/EasyMart-backend',
    },
    {
      _id: 'project-4',
      title: 'Job Board Web Application',
      description: 'Built a Django job portal with PostgreSQL, CRUD flows, authentication, and MVC-aligned backend models.',
      technologies: ['Django', 'PostgreSQL', 'Python'],
      liveLink: '',
      repoLink: 'https://github.com/n-kumar-rai-323/Python-django-project',
    },
  ];

  const defaultExperience = [
    {
      _id: 'exp-1',
      company: 'Saran Sanchar',
      position: 'DevOps Intern',
      duration: 'Jan 2026 – Feb 2026',
      responsibilities: [
        'Deployed and managed cloud infrastructure on AWS EC2 and S3.',
        'Automated deployment workflows using GitHub Actions CI/CD.',
        'Supported production environment maintenance and deployment efficiency.',
      ],
    },
    {
      _id: 'exp-2',
      company: 'Orchid Science College',
      position: 'IT Intern',
      duration: 'May 2023 – Aug 2023',
      responsibilities: [
        'Managed IT infrastructure and supported hardware/software troubleshooting.',
        'Maintained institutional data systems and administrative records.',
      ],
    },
    {
      _id: 'exp-3',
      company: 'HiTech Solutions and Services Pvt. Ltd.',
      position: 'IT Operations Intern',
      duration: 'Oct 2023 – Nov 2023',
      responsibilities: [
        'Managed inventory and operational data systems.',
        'Supported integration of IT tools for business process efficiency.',
      ],
    },
  ];

  const defaultEducation = [
    {
      _id: 'edu-1',
      degree: 'B.Sc. in Information and Communication Technology',
      institute: 'Balkumari College, Chitwan',
      year: '2018 – 2023',
      summary: 'CGPA: 3.07 / 4.0',
    },
    {
      _id: 'edu-2',
      degree: '+2 (Management Faculty)',
      institute: 'Chaturbhujeshwar Janata Secondary School',
      year: '2016 – 2018',
    },
  ];

  useEffect(() => {
    const loadData = async () => {
      try {
        const [projectsRes, skillsRes, experienceRes, educationRes] = await Promise.all([
          fetchProjects({ limit: 6 }),
          fetchSkills({ limit: 12 }),
          fetchExperience({ limit: 6 }),
          fetchEducation({ limit: 6 }),
        ]);
        const fetchedProjects = projectsRes.data.data.projects || [];
        const fetchedSkills = skillsRes.data.data.skills || [];
        const fetchedExperience = experienceRes.data.data.experiences || [];
        const fetchedEducation = educationRes.data.data.educations || [];

        setProjects(fetchedProjects.length ? fetchedProjects : defaultProjects);
        setSkills(fetchedSkills.length ? fetchedSkills : defaultSkills);
        setExperience(fetchedExperience.length ? fetchedExperience : defaultExperience);
        setEducation(fetchedEducation.length ? fetchedEducation : defaultEducation);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    const revealElements = () => {
      const elements = document.querySelectorAll('[data-scroll-reveal]');
      elements.forEach((element) => {
        const rect = element.getBoundingClientRect();
        if (rect.top <= window.innerHeight - 80) {
          element.classList.remove('opacity-0', 'translate-y-10');
          element.classList.add('opacity-100', 'translate-y-0');
          element.removeAttribute('data-scroll-reveal');
        }
      });
    };

    revealElements();
    window.addEventListener('scroll', revealElements, { passive: true });
    window.addEventListener('resize', revealElements);

    return () => {
      window.removeEventListener('scroll', revealElements);
      window.removeEventListener('resize', revealElements);
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <NavBar />
      <main>
        <div data-scroll-reveal className="opacity-0 translate-y-10 transition-all duration-700 ease-out">
          <Hero />
        </div>
        <section id="about" data-scroll-reveal className="bg-white dark:bg-slate-900 opacity-0 translate-y-10 transition-all duration-700 ease-out">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <div className="grid gap-10 lg:grid-cols-3 lg:items-start">
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">About Me</p>
                <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">Full-Stack Developer (MERN) | DevOps Engineer</h2>
                <p className="max-w-xl leading-8 text-slate-600 dark:text-slate-300">
                  Full-stack developer with strong expertise in the MERN stack and hands-on experience in DevOps practices including Docker, CI/CD, and AWS. I build and deploy production-ready applications and scalable backend systems.
                </p>
              </div>
              <div className="lg:col-span-2 space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-soft dark:border-slate-700 dark:bg-slate-950">
                    <h3 className="text-lg font-semibold">Core competencies</h3>
                    <p className="mt-3 text-slate-600 dark:text-slate-300">MERN application development, REST API design, JWT authentication, MongoDB data modeling, Docker containerization, GitHub Actions CI/CD, and AWS deployment automation.</p>
                  </div>
                  <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-soft dark:border-slate-700 dark:bg-slate-950">
                    <h3 className="text-lg font-semibold">Professional experience</h3>
                    <p className="mt-3 text-slate-600 dark:text-slate-300">Proven track record in cloud deployments and infrastructure automation, including AWS EC2/S3 management, CI/CD pipelines, IT operations support, and backend application delivery.</p>
                  </div>
                </div>
                <div className="grid gap-6 sm:grid-cols-1">
                  <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-soft dark:border-slate-700 dark:bg-slate-950">
                    <h3 className="text-lg font-semibold">Education</h3>
                    <p className="mt-3 text-slate-600 dark:text-slate-300">B.Sc. in Information and Communication Technology, Balkumari College (2018–2023) — CGPA: 3.07 / 4.0. +2 Management Faculty, Chaturbhujeshwar Janata Secondary School (2016–2018).</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="skills" data-scroll-reveal className="bg-slate-50 dark:bg-slate-950 opacity-0 translate-y-10 transition-all duration-700 ease-out">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between" data-scroll-reveal>
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Skills</p>
                <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">Technical skills</h2>
                <p className="mt-3 max-w-xl text-slate-600 dark:text-slate-300">Organized by topic to align with your CV: Core Skills, AI and data science, familiarity, and essential tooling.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] transition ${
                        selectedCategory === category
                          ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-500/20'
                          : 'border border-slate-200 bg-white text-slate-700 hover:border-cyan-300 hover:bg-cyan-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-cyan-500/30'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              <p className="max-w-2xl text-slate-600 dark:text-slate-300">Quickly view the skills that matter most to your role and project focus.</p>
            </div>
            {loading ? (
              <Loading />
            ) : (
              <div className="grid gap-6 lg:grid-cols-2">
                {(selectedCategory === 'All'
                  ? skillGroups
                  : skillGroups.filter((group) => group.label === selectedCategory)
                ).map((group) => (
                  <div key={group.label} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-900">
                    <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{group.label}</h3>
                    <ul className="mt-4 space-y-2 text-slate-600 dark:text-slate-300 list-disc pl-5">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
        <section id="projects" data-scroll-reveal className="bg-white dark:bg-slate-900 opacity-0 translate-y-10 transition-all duration-700 ease-out">
          <div className="mx-auto max-w-7xl px-6 py-20" data-scroll-reveal>
            <div className="mb-12">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Projects</p>
              <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">Selected projects</h2>
              <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-300">Portfolio projects highlighting backend systems, containerized deployments, and user-facing applications built for production.</p>
            </div>
            {loading ? (
              <Loading />
            ) : (
              <div className="grid gap-6 lg:grid-cols-3">
                {projects.map((project) => (
                  <ProjectCard key={project._id} project={project} />
                ))}
              </div>
            )}
          </div>
        </section>
        <section id="experience" data-scroll-reveal className="bg-slate-50 dark:bg-slate-950 opacity-0 translate-y-10 transition-all duration-700 ease-out">
          <div className="mx-auto max-w-7xl px-6 py-20" data-scroll-reveal>
            <div className="mb-12">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Experience</p>
              <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">Relevant industry experience</h2>
              <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-300">Internship and operations roles focused on cloud deployment, CI/CD automation, and IT systems management.</p>
            </div>
            {loading ? (
              <Loading />
            ) : (
              <div className="grid gap-6 xl:grid-cols-2">
                {experience.map((item) => (
                  <ExperienceCard key={item._id} experience={item} />
                ))}
              </div>
            )}
          </div>
        </section>
        <section id="education" data-scroll-reveal className="bg-white dark:bg-slate-900 opacity-0 translate-y-10 transition-all duration-700 ease-out">
          <div className="mx-auto max-w-7xl px-6 py-20" data-scroll-reveal>
            <div className="mb-12">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Education</p>
              <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">Academic qualifications</h2>
            </div>
            {loading ? (
              <Loading />
            ) : (
              <div className="grid gap-6 lg:grid-cols-3">
                {education.map((item) => (
                  <EducationCard key={item._id} education={item} />
                ))}
              </div>
            )}
          </div>
        </section>
        <section id="contact" data-scroll-reveal className="bg-slate-50 dark:bg-slate-950 opacity-0 translate-y-10 transition-all duration-700 ease-out">
          <div className="mx-auto max-w-7xl px-6 py-20" data-scroll-reveal>
            <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Contact</p>
                <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">Let’s build something great together</h2>
                <p className="text-slate-600 dark:text-slate-300">Reach out for project collaboration, mentorship, or consulting work. I respond quickly and appreciate thoughtful briefs.</p>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
