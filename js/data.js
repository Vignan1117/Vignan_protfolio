
// =========================================
// VIGNAN'S PORTFOLIO DATA
// File: js/data.js
// =========================================

window.portfolioData = {

    // =========================================
    // PROFILE INFORMATION
    // =========================================

    profile: {
        name: "Puchakayala Vignan",
        role: "Software Engineer",
        location: "Hyderabad, India",
        email: "puchakayalavignan17@gmail.com",
        phone: "+91 9440853409",
        education: "B.Tech Information Technology",
        college: "CMR Engineering College",
        graduation: "2027",
        cgpa: "8.6/10",
        careerGoal: "Software Engineer / Developer"
    },

    // =========================================
    // INTERNSHIP EXPERIENCE
    // =========================================

    experience: {
        role: "Software Development Engineer Intern",
        company: "Bluestock Fintech",
        duration: "January 2026 – February 2026",

        achievements: [
            "Built 5+ backend modules and REST APIs in Java.",
            "Collaborated with 4+ developers using Git-based workflows.",
            "Identified and fixed 20+ issues through testing and debugging.",
            "Helped deliver 2+ features on schedule."
        ],

        certificateId: "BFSD208149"
    },

    // =========================================
    // PROJECTS - ALL SIX PROJECTS
    // =========================================

    projects: [

        // PROJECT 1
        {
            id: 1,
            name: "LegalDraftAI",
            subtitle: "AI-Powered Legal Document Assistant",
            category: "AI / Machine Learning",

            description:
                "An AI-powered legal drafting assistant designed to simplify legal document creation. It supports NDA, employment agreements, rental agreements and legal notices. Users can upload reference documents, analyze clauses, identify potential risks and generate structured legal drafts.",

            technologies: [
                "React",
                "Python",
                "PyTorch",
                "Scikit-learn",
                "Machine Learning"
            ],

            github: "https://github.com/Vignan1117/LegalDraftAI",
            featured: true
        },

        // PROJECT 2
        {
            id: 2,
            name: "Real-Time Chat Application",
            subtitle: "Full-Stack Messaging Platform",
            category: "Full-Stack Development",

            description:
                "A real-time messaging application developed to enable users to communicate through a web-based platform. The backend uses Spring Boot and MongoDB, with WebSocket support for real-time communication.",

            technologies: [
                "Java",
                "Spring Boot",
                "MongoDB",
                "WebSocket",
                "REST API"
            ],

            github: "https://github.com/Vignan1117/Chat",
            featured: true
        },

        // PROJECT 3
        {
            id: 3,
            name: "Enterprise ETL Pipeline",
            subtitle: "Data Extraction and Warehouse Synchronization",
            category: "Backend Development",

            description:
                "An enterprise data engineering project that extracts customer and transaction information from APIs, processes structured data and prepares it for storage in a PostgreSQL database. Includes API integration and automated extraction testing.",

            technologies: [
                "Python",
                "REST API",
                "PostgreSQL",
                "ETL",
                "Pytest"
            ],

            github: "https://github.com/yasaswinisai-annapurna/enterprise-etl-pipeline",
            featured: true
        },

        // PROJECT 4
        {
            id: 4,
            name: "AI-Based Crop Yield Predictor",
            subtitle: "Agricultural Yield Prediction Platform",
            category: "AI / Machine Learning",

            description:
                "An agricultural prediction platform designed to help users understand crop yield trends using data-driven predictions. It integrates a Flask backend, weather information, product recommendations and interactive visualizations.",

            technologies: [
                "Python",
                "Flask",
                "Machine Learning",
                "Firebase",
                "Gemini API",
                "Chart.js"
            ],

            github: "https://github.com/Vignan1117/Yield-Predictor",
            featured: false
        },

        // PROJECT 5
        {
            id: 5,
            name: "Software Requirement Classifier",
            subtitle: "Functional and Non-Functional Requirement Classification",
            category: "AI / Machine Learning",

            description:
                "A machine learning-based system that classifies software requirements into Functional Requirements (FR) and Non-Functional Requirements (NFR). It explores NLP-based feature extraction and ensemble learning techniques to support requirement analysis.",

            technologies: [
                "Python",
                "NLP",
                "BERT",
                "XGBoost",
                "Extra Trees",
                "Scikit-learn",
                "Flask"
            ],

            github: "ADD_YOUR_REPOSITORY_LINK",
            featured: false
        },

        // PROJECT 6
        {
            id: 6,
            name: "Cognitive Labyrinth",
            subtitle: "Interactive Logic and Coding Visualization Game",
            category: "Frontend Development",

            description:
                "An interactive logic-based learning game featuring multiple modes, coding challenges, progress tracking and a sandbox environment. It helps users develop problem-solving and logical thinking skills through engaging challenges.",

            technologies: [
                "React",
                "TypeScript",
                "JavaScript",
                "Vite",
                "Monaco Editor"
            ],

            github: "https://github.com/Vignan1117/Cognitive",
            featured: false
        }

    ],

    // =========================================
    // TECHNICAL SKILLS
    // =========================================

    skills: {

        programmingLanguages: [
            "Java",
            "Python",
            "JavaScript",
            "TypeScript",
            "C"
        ],

        frontend: [
            "React.js",
            "HTML",
            "CSS",
            "REST APIs"
        ],

        backendAndDatabases: [
            "Java Backend",
            "MySQL",
            "SQL",
            "Firebase"
        ],

        aiAndMachineLearning: [
            "Machine Learning",
            "NLP",
            "Generative AI",
            "PyTorch",
            "Scikit-learn",
            "Prompt Engineering",
            "MCP"
        ],

        coreConcepts: [
            "Data Structures",
            "Algorithms",
            "Debugging",
            "Testing",
            "AWS Basics"
        ],

        tools: [
            "Git",
            "GitHub",
            "VS Code",
            "Eclipse",
            "Power BI"
        ]
    },

    // =========================================
    // ACHIEVEMENTS
    // =========================================

    achievements: [
        "Winner – Codestrome 2024 Hackathon.",
        "Participant – Hack With Hyderabad.",
        "Active participant in Google Developer Group events.",
        "Led academic mini-project teams."
    ],

    // =========================================
    // EDUCATION
    // =========================================

    education: [

        {
            institution: "CMR Engineering College",
            qualification: "B.Tech – Information Technology",
            duration: "2023 – 2027",
            result: "CGPA 8.6/10"
        },

        {
            institution: "Sri Vijaya Sai Junior College",
            qualification: "Intermediate – MPC",
            duration: "2021 – 2023",
            result: "834/1000"
        },

        {
            institution: "Vijaya Vidyanikethan High School",
            qualification: "Secondary School Certificate",
            duration: "2021",
            result: "CGPA 10.0"
        }

    ],

    // =========================================
    // CERTIFICATIONS
    // =========================================

    certifications: [

        "Software Engineer Intern – HackerRank",
        "Software Engineering Job Simulation – JPMorgan Chase",
        "Technology Job Simulation – Deloitte",
        "Data Visualisation – TCS",
        "Model Context Protocol Project Completion – NxtWave",
        "Data Science Essentials with Python – Cisco",
        "Foundations of Prompt Engineering – AWS",
        "Software Development Engineer Internship – Bluestock Fintech"

    ],

    // =========================================
    // SOCIAL LINKS
    // =========================================

    socialLinks: {
        linkedin: "https://www.linkedin.com/in/vignan-puchakayala-998b62367/",
        github: "https://github.com/Vignan1117",
        leetcode: "https://leetcode.com/u/vignan17/"
    }

};


// =========================================
// DATA LOADING CONFIRMATION
// =========================================

console.log("Portfolio data loaded successfully!");

console.log(
    "Total projects:",
    window.portfolioData.projects.length
);
