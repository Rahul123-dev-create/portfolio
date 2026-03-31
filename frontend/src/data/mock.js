// Mock data for Rahul's Portfolio

export const portfolioData = {
  personal: {
    name: "Rahul R",
    title: "Information Science Engineering Student",
    tagline: "Full Stack Developer | AI Enthusiast | Problem Solver",
    bio: "Hardworking and adaptable Information Science Engineering student skilled in Java, Python, web development, and AI prompting. Experienced in building web applications and participating in hackathons, with strong abilities in leadership, planning, and problem-solving. A passionate team player and quick learner, aiming to grow as a software developer while exploring opportunities in AI product management and modern web technologies.",
    email: "rn2214463@gmail.com",
    phone: "+91 8618897750",
    linkedin: "https://linkedin.com/in/rahul-r-918070318",
    github: "https://github.com/Rahul123-dev-create",
    location: "Davangere, Karnataka",
    profileImage: "https://ui-avatars.com/api/?name=Rahul+R&size=400&background=06B6D4&color=000000&bold=true"
  },

  stats: [
    { label: "CGPA", value: "8.42" },
    { label: "Projects", value: "10+" },
    { label: "Hackathons", value: "5+" },
    { label: "Certifications", value: "8+" }
  ],

  skills: {
    languages: [
      { name: "Java", level: 85, icon: "code" },
      { name: "Python", level: 90, icon: "code" },
      { name: "JavaScript", level: 85, icon: "code" },
      { name: "C", level: 75, icon: "code" },
      { name: "HTML/CSS", level: 90, icon: "layout" }
    ],
    frameworks: [
      { name: "React.js", level: 85, icon: "component" },
      { name: "Node.js", level: 80, icon: "server" },
      { name: "Express.js", level: 80, icon: "package" },
      { name: "FastAPI", level: 85, icon: "zap" },
      { name: "Streamlit", level: 90, icon: "layout" }
    ],
    databases: [
      { name: "MongoDB", level: 85, icon: "database" },
      { name: "MySQL", level: 75, icon: "database" }
    ],
    tools: [
      { name: "Git & GitHub", level: 85, icon: "git-branch" },
      { name: "AWS", level: 70, icon: "cloud" },
      { name: "REST APIs", level: 85, icon: "api" },
      { name: "Agile/Scrum", level: 75, icon: "users" }
    ],
    ai: [
      { name: "Large Language Models", level: 80, icon: "brain" },
      { name: "NLP", level: 75, icon: "message-square" },
      { name: "Diffusion Models", level: 75, icon: "image" },
      { name: "Hugging Face", level: 80, icon: "smile" }
    ]
  },

  projects: [
    {
      id: 1,
      title: "Quality Checklist Management System",
      description: "Streamlined manufacturing production by developing a Python-driven application to manage quality control checklists.",
      duration: "March 2025 - May 2025",
      features: [
        "Built a responsive UI using Streamlit for real-time data tracking",
        "Implemented image processing with OpenCV and Pillow for visual inspection",
        "Used pandas and numpy for analysis and MongoDB for data storage"
      ],
      techStack: ["Python", "Streamlit", "pandas", "pymongo", "MongoDB", "numpy", "Pillow", "OpenCV"],
      link: "#",
      github: "https://github.com/Rahul123-dev-create",
      category: "Full Stack"
    },
    {
      id: 2,
      title: "AI Medical Prescription Verification System",
      description: "Developed an AI-powered system to verify medical prescriptions and enhance patient safety.",
      duration: "July 2025 - August 2025",
      features: [
        "Built a high-performance backend using FastAPI",
        "Created a user-friendly frontend with Streamlit",
        "Integrated Hugging Face models and Pydantic for intelligent drug analysis and validation"
      ],
      techStack: ["FastAPI", "Python", "Streamlit", "Hugging Face", "Pydantic", "AI/ML"],
      link: "#",
      github: "https://github.com/Rahul123-dev-create",
      category: "AI/ML"
    },
    {
      id: 3,
      title: "AI Image Generation using Diffusion Models",
      description: "AI-powered image generation and editing platform using diffusion-based models.",
      duration: "Sep 2025 - Oct 2025",
      features: [
        "Built an interactive web dashboard enabling text-to-image generation",
        "AI-based editing, shadow enhancement, and generative fill",
        "Integrated Bria API for advanced diffusion capabilities"
      ],
      techStack: ["Python", "Streamlit", "Bria API", "Diffusion Models", "Pillow", "NumPy"],
      link: "#",
      github: "https://github.com/Rahul123-dev-create",
      category: "AI/ML"
    }
  ],

  experience: [
    {
      id: 1,
      role: "Web Developer Intern",
      company: "Innovative Staffing Solutions",
      location: "Pune, Maharashtra",
      duration: "November 2025 - Present",
      responsibilities: [
        "Designed and developed responsive web pages",
        "Tested, debugged, and improved application functionality",
        "Assisted in developing AI automation and agent workflows",
        "Supported backend integrations, APIs, and database operations"
      ],
      current: true
    }
  ],

  education: [
    {
      id: 1,
      degree: "Bachelor of Engineering",
      field: "Information Science and Engineering",
      institution: "Bapuji Institute of Engineering and Technology",
      location: "Davangere",
      cgpa: "8.42",
      year: "2023 - 2027",
      current: true
    },
    {
      id: 2,
      degree: "Class 12",
      institution: "MES Chaithanya PU College",
      location: "Sirsi",
      percentage: "93.33%",
      year: "2023"
    },
    {
      id: 3,
      degree: "Class 10",
      institution: "Mariam Nilaya High School",
      location: "Bangalore",
      percentage: "95.04%",
      year: "2021"
    }
  ],

  certifications: [
    { id: 1, name: "Introduction to Generative AI", provider: "IBM SkillsBuild", year: "2024" },
    { id: 2, name: "MongoDB Basics", provider: "MongoDB University", year: "2024" },
    { id: 3, name: "Advanced Data Modeling", provider: "MongoDB University", year: "2024" },
    { id: 4, name: "Aggregation Framework", provider: "MongoDB University", year: "2024" },
    { id: 5, name: "Performance Optimization", provider: "MongoDB University", year: "2024" },
    { id: 6, name: "Cyber Job Simulation", provider: "Deloitte Australia", year: "2024" },
    { id: 7, name: "Software Engineering Job Simulation", provider: "JPMorgan Chase", year: "2024" },
    { id: 8, name: "Introduction to Generative AI Studio", provider: "Google Cloud", year: "2024" }
  ],

  achievements: [
    {
      id: 1,
      title: "Finalist in HackTechFusion 3.0",
      description: "24-Hour Hackathon",
      year: "2025"
    },
    {
      id: 2,
      title: "CognitiveX-GenAI Hackathon",
      description: "Participated in AI-focused hackathon",
      year: "2025"
    },
    {
      id: 3,
      title: "Kaushalya - Computer Awareness Program",
      description: "Volunteered under SS Care Trust, Davangere",
      year: "2025"
    }
  ],

  languages: [
    { name: "English", level: "Fluent" },
    { name: "Kannada", level: "Native" },
    { name: "Hindi", level: "Fluent" },
    { name: "Telugu", level: "Fluent" },
    { name: "Tamil", level: "Conversational" }
  ]
};