export interface ServiceDetail {
    id: string
    title: string
    subtitle: string
    description: string
    image: string
    keyFeatures: {
        title: string
        description: string
    }[]
    process: {
        title: string
        steps: {
            number: number
            title: string
            description: string
        }[]
    }
    technologies: {
        title: string
        categories: {
            name: string
            items: string[]
        }[]
    }
    specializedServices: {
        icon: string
        title: string
        description: string
        slug: string
    }[]
    whyChooseUs: string[]
}

export const serviceDetailsData: Record<string, ServiceDetail> = {
    "mobile-app-development": {
        id: "mobile-app-development",
        title: "Mobile App Development",
        subtitle: "Leading Mobile Application Development Services Provider",
        description:
            "Our mobile app development services deliver cutting-edge solutions for iOS and Android platforms. We create intuitive, high-performance applications that engage users and drive business growth.",
        image: "/services/mobile-app.webp",
        keyFeatures: [
            {
                title: "Native iOS and Android development",
                description: "Platform-specific apps with optimal performance",
            },
            {
                title: "Cross-platform solutions with React Native and Flutter",
                description: "Cost-effective development for multiple platforms",
            },
            {
                title: "UI/UX design focused on user engagement",
                description: "Intuitive interfaces that delight users",
            },
            {
                title: "Backend integration and API development",
                description: "Seamless connectivity with your existing systems",
            },
            {
                title: "Ongoing maintenance and support",
                description: "Continuous updates and improvements",
            },
            {
                title: "Scalable architecture",
                description: "Built to grow with your business needs",
            },
        ],
        process: {
            title: "Our Development Process",
            steps: [
                {
                    number: 1,
                    title: "Discovery & Planning",
                    description: "We analyze your requirements and create a detailed project roadmap.",
                },
                {
                    number: 2,
                    title: "UI/UX Design",
                    description: "Our designers create intuitive and engaging user interfaces.",
                },
                {
                    number: 3,
                    title: "Development",
                    description: "We build your app using the latest technologies and best practices.",
                },
                {
                    number: 4,
                    title: "Testing & QA",
                    description: "Rigorous testing to ensure your app is bug-free and performs well.",
                },
                {
                    number: 5,
                    title: "Deployment & Support",
                    description: "We help launch your app and provide ongoing maintenance.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Native Development",
                    items: ["Swift & Objective-C (iOS)", "Kotlin & Java (Android)", "SwiftUI & Jetpack Compose"],
                },
                {
                    name: "Cross-Platform",
                    items: ["React Native", "Flutter", "Xamarin"],
                },
                {
                    name: "Backend",
                    items: ["Node.js", "Firebase", "AWS & Azure"],
                },
                {
                    name: "Tools & Services",
                    items: ["CI/CD Pipelines", "Analytics Integration", "Payment Gateways"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Smartphone",
                title: "iOS Development",
                description: "Native iOS applications built with Swift and Objective-C",
                slug: "ios-development",
            },
            {
                icon: "Code",
                title: "Android Development",
                description: "Native Android applications built with Kotlin and Java",
                slug: "android-development",
            },
            {
                icon: "Layers",
                title: "Cross-Platform Apps",
                description: "Efficient multi-platform development with React Native and Flutter",
                slug: "cross-platform-apps",
            },
        ],
        whyChooseUs: [
            "Experienced team of mobile developers",
            "Proven track record of successful app launches",
            "User-centered design approach",
            "Transparent development process",
            "Ongoing support and maintenance",
        ],
    },
    "cross-platform-apps": {
        id: "cross-platform-apps",
        title: "Cross-Platform Apps",
        subtitle: "Efficient Multi-Platform Development",
        description:
            "Our cross-platform app development services leverage React Native and Flutter to create high-quality applications for both iOS and Android. Save time and cost with a single codebase.",
        image: "/services/cross-platform.webp",
        keyFeatures: [
            {
                title: "Single codebase for multiple platforms",
                description: "Efficient development and maintenance",
            },
            {
                title: "Consistent user experience",
                description: "Uniform look and feel across devices",
            },
            {
                title: "Faster time to market",
                description: "Accelerated development process",
            },
            {
                title: "Cost-effective solutions",
                description: "Reduced development and maintenance costs",
            },
            {
                title: "Access to native features",
                description: "Utilize device capabilities with plugins",
            },
        ],
        process: {
            title: "Our Development Process",
            steps: [
                {
                    number: 1,
                    title: "Requirement Analysis",
                    description: "Understanding your needs and project scope.",
                },
                {
                    number: 2,
                    title: "Design & Prototyping",
                    description: "Creating wireframes and prototypes.",
                },
                {
                    number: 3,
                    title: "Development",
                    description: "Building the app with React Native or Flutter.",
                },
                {
                    number: 4,
                    title: "Testing",
                    description: "Ensuring the app works flawlessly on all platforms.",
                },
                {
                    number: 5,
                    title: "Deployment",
                    description: "Publishing the app to app stores.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Cross-Platform Frameworks",
                    items: ["React Native", "Flutter"],
                },
                {
                    name: "Backend",
                    items: ["Node.js", "Firebase", "AWS & Azure"],
                },
                {
                    name: "Tools & Services",
                    items: ["CI/CD Pipelines", "Analytics Integration", "Payment Gateways"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Layers",
                title: "Cross-Platform Apps",
                description: "Efficient multi-platform development with React Native and Flutter",
                slug: "cross-platform",
            },
        ],
        whyChooseUs: [
            "Expertise in cross-platform development",
            "Cost-effective and time-saving solutions",
            "Consistent user experience across devices",
            "Access to native features",
            "Ongoing support and maintenance",
        ],
    },
    "android-development": {
        id: "android-development",
        title: "Android Development",
        subtitle: "Native Android Applications",
        description:
            "Our Android development services provide robust and scalable applications built with Kotlin and Java. We deliver high-performance apps tailored to your business needs.",
        image: "/services/android.webp",
        keyFeatures: [
            {
                title: "Native Android development",
                description: "High-performance apps with Kotlin and Java",
            },
            {
                title: "Custom UI/UX design",
                description: "Engaging and intuitive user interfaces",
            },
            {
                title: "Seamless integration",
                description: "Integration with existing systems and APIs",
            },
            {
                title: "Security and compliance",
                description: "Secure apps adhering to industry standards",
            },
            {
                title: "Ongoing support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our Development Process",
            steps: [
                {
                    number: 1,
                    title: "Requirement Gathering",
                    description: "Understanding your business needs and goals.",
                },
                {
                    number: 2,
                    title: "Design",
                    description: "Creating custom UI/UX designs.",
                },
                {
                    number: 3,
                    title: "Development",
                    description: "Building the app with Kotlin and Java.",
                },
                {
                    number: 4,
                    title: "Testing",
                    description: "Ensuring the app is bug-free and performs well.",
                },
                {
                    number: 5,
                    title: "Deployment",
                    description: "Publishing the app to the Google Play Store.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Native Development",
                    items: ["Kotlin", "Java"],
                },
                {
                    name: "Backend",
                    items: ["Node.js", "Firebase", "AWS & Azure"],
                },
                {
                    name: "Tools & Services",
                    items: ["CI/CD Pipelines", "Analytics Integration", "Payment Gateways"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Smartphone",
                title: "iOS Development",
                description: "Native iOS applications built with Swift and Objective-C",
                slug: "ios-development",
            },
        ],
        whyChooseUs: [
            "Expert Android developers",
            "Custom solutions tailored to your needs",
            "Secure and compliant applications",
            "Engaging user experiences",
            "Ongoing support and maintenance",
        ],
    },
    "ios-development": {
        id: "ios-development",
        title: "iOS Development",
        subtitle: "Native iOS Applications",
        description:
            "Our iOS development services deliver high-quality applications built with Swift and Objective-C. We create engaging and high-performance apps tailored to your business needs.",
        image: "/services/ios.webp",
        keyFeatures: [
            {
                title: "Native iOS development",
                description: "High-performance apps with Swift and Objective-C",
            },
            {
                title: "Custom UI/UX design",
                description: "Engaging and intuitive user interfaces",
            },
            {
                title: "Seamless integration",
                description: "Integration with existing systems and APIs",
            },
            {
                title: "Security and compliance",
                description: "Secure apps adhering to industry standards",
            },
            {
                title: "Ongoing support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our Development Process",
            steps: [
                {
                    number: 1,
                    title: "Requirement Gathering",
                    description: "Understanding your business needs and goals.",
                },
                {
                    number: 2,
                    title: "Design",
                    description: "Creating custom UI/UX designs.",
                },
                {
                    number: 3,
                    title: "Development",
                    description: "Building the app with Swift and Objective-C.",
                },
                {
                    number: 4,
                    title: "Testing",
                    description: "Ensuring the app is bug-free and performs well.",
                },
                {
                    number: 5,
                    title: "Deployment",
                    description: "Publishing the app to the Apple App Store.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Native Development",
                    items: ["Swift", "Objective-C"],
                },
                {
                    name: "Backend",
                    items: ["Node.js", "Firebase", "AWS & Azure"],
                },
                {
                    name: "Tools & Services",
                    items: ["CI/CD Pipelines", "Analytics Integration", "Payment Gateways"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Code",
                title: "Android Development",
                description: "Native Android applications built with Kotlin and Java",
                slug: "android-development",
            },
        ],

        whyChooseUs: [
            "Expert iOS developers",
            "Custom solutions tailored to your needs",
            "Secure and compliant applications",
            "Engaging user experiences",
            "Ongoing support and maintenance",
        ],
    },
    // custom software section
    "custom-software": {
        id: "custom-software",
        title: "Custom Software Development",
        subtitle: "Tailored Software Solutions",
        description:
            "Our custom software development services provide bespoke solutions tailored to your unique business needs. We deliver high-quality, scalable, and secure software applications.",
        image: "/services/custom-soft.webp",
        keyFeatures: [
            {
                title: "Bespoke solutions",
                description: "Custom-built software tailored to your requirements",
            },
            {
                title: "Scalable architecture",
                description: "Solutions that grow with your business",
            },
            {
                title: "Integration with existing systems",
                description: "Seamless connectivity with your current infrastructure",
            },
            {
                title: "Security and compliance",
                description: "Adherence to industry standards and regulations",
            },
            {
                title: "Ongoing support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our Development Process",
            steps: [
                {
                    number: 1,
                    title: "Requirement Analysis",
                    description: "Understanding your business needs and goals.",
                },
                {
                    number: 2,
                    title: "Design & Prototyping",
                    description: "Creating wireframes and prototypes.",
                },
                {
                    number: 3,
                    title: "Development",
                    description: "Building the software with the latest technologies.",
                },
                {
                    number: 4,
                    title: "Testing",
                    description: "Ensuring the software is bug-free and performs well.",
                },
                {
                    number: 5,
                    title: "Deployment",
                    description: "Deploying the software to your environment.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Frontend",
                    items: ["React", "Angular", "Vue.js"],
                },
                {
                    name: "Backend",
                    items: ["Node.js", "Python", "Java"],
                },
                {
                    name: "Database",
                    items: ["MySQL", "PostgreSQL", "MongoDB"],
                },
                {
                    name: "Tools & Services",
                    items: ["CI/CD Pipelines", "Analytics Integration", "Payment Gateways"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Code",
                title: "Web Applications",
                description: "High-performance web applications built with modern frameworks",
                slug: "web-applications",
            },
            {
                icon: "Code",
                title: "Desktop Software",
                description: "Robust Desktop Applications built with latest tech",
                slug: "desktop-software",
            },
            {
                icon: "Code",
                title: "SaaS Solutions",
                description: "Scalable and Secure SaaS Solutions",
                slug: "saas-solutions",
            },
        ],
        whyChooseUs: [
            "Tailored solutions for your business",
            "Expert developers",
            "Secure and compliant applications",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    "web-applications": {
        id: "web-applications",
        title: "Web Application Development",
        subtitle: "High-Performance Web Applications",
        description:
            "Our web application development services deliver high-performance, scalable, and secure web applications using the latest technologies and best practices.",
        image: "/services/web-dev.webp",
        keyFeatures: [
            {
                title: "Responsive design",
                description: "Applications that work seamlessly across devices",
            },
            {
                title: "Scalable solutions",
                description: "Built to handle growing user bases",
            },
            {
                title: "Custom functionality",
                description: "Tailored features to meet your business needs",
            },
            {
                title: "Security and compliance",
                description: "Adherence to industry standards and regulations",
            },
            {
                title: "Ongoing support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our Development Process",
            steps: [
                {
                    number: 1,
                    title: "Requirement Analysis",
                    description: "Understanding your business needs and goals.",
                },
                {
                    number: 2,
                    title: "Design & Prototyping",
                    description: "Creating wireframes and prototypes.",
                },
                {
                    number: 3,
                    title: "Development",
                    description: "Building the web application with the latest technologies.",
                },
                {
                    number: 4,
                    title: "Testing",
                    description: "Ensuring the application is bug-free and performs well.",
                },
                {
                    number: 5,
                    title: "Deployment",
                    description: "Deploying the application to your environment.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Frontend",
                    items: ["React", "Angular", "Vue.js"],
                },
                {
                    name: "Backend",
                    items: ["Node.js", "Python", "Java"],
                },
                {
                    name: "Database",
                    items: ["MySQL", "PostgreSQL", "MongoDB"],
                },
                {
                    name: "Tools & Services",
                    items: ["CI/CD Pipelines", "Analytics Integration", "Payment Gateways"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Desktop",
                title: "Desktop Software",
                description: "Robust desktop applications for Windows, macOS, and Linux",
                slug: "desktop-software",
            },
        ],
        whyChooseUs: [
            "Expert web developers",
            "Custom solutions tailored to your needs",
            "Secure and compliant applications",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    "desktop-software": {
        id: "desktop-software",
        title: "Desktop Software Development",
        subtitle: "Robust Desktop Applications",
        description:
            "Our desktop software development services deliver robust and high-performance applications for Windows, macOS, and Linux. We create custom solutions tailored to your business needs.",
        image: "/services/desktop-soft.webp",
        keyFeatures: [
            {
                title: "Cross-platform development",
                description: "Applications for Windows, macOS, and Linux",
            },
            {
                title: "Custom functionality",
                description: "Tailored features to meet your business needs",
            },
            {
                title: "High performance",
                description: "Optimized for speed and efficiency",
            },
            {
                title: "Security and compliance",
                description: "Adherence to industry standards and regulations",
            },
            {
                title: "Ongoing support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our Development Process",
            steps: [
                {
                    number: 1,
                    title: "Requirement Analysis",
                    description: "Understanding your business needs and goals.",
                },
                {
                    number: 2,
                    title: "Design & Prototyping",
                    description: "Creating wireframes and prototypes.",
                },
                {
                    number: 3,
                    title: "Development",
                    description: "Building the desktop application with the latest technologies.",
                },
                {
                    number: 4,
                    title: "Testing",
                    description: "Ensuring the application is bug-free and performs well.",
                },
                {
                    number: 5,
                    title: "Deployment",
                    description: "Deploying the application to your environment.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Frontend",
                    items: ["Electron", "WPF", "Qt"],
                },
                {
                    name: "Backend",
                    items: ["Node.js", "C#", "C++"],
                },
                {
                    name: "Database",
                    items: ["MySQL", "PostgreSQL", "SQLite"],
                },
                {
                    name: "Tools & Services",
                    items: ["CI/CD Pipelines", "Analytics Integration", "Payment Gateways"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Cloud",
                title: "SaaS Solutions",
                description: "Scalable and secure Software as a Service solutions",
                slug: "saas-solutions",
            },
        ],
        whyChooseUs: [
            "Expert desktop developers",
            "Custom solutions tailored to your needs",
            "Secure and compliant applications",
            "High-performance applications",
            "Ongoing support and maintenance",
        ],
    },
    "saas-solutions": {
        id: "saas-solutions",
        title: "SaaS Solutions",
        subtitle: "Scalable and Secure SaaS Solutions",
        description:
            "Our SaaS solutions provide scalable and secure software as a service applications. We deliver high-quality, multi-tenant applications that meet your business needs.",
        image: "/services/saas-soft.webp",
        keyFeatures: [
            {
                title: "Multi-tenant architecture",
                description: "Scalable solutions for multiple users",
            },
            {
                title: "Custom functionality",
                description: "Tailored features to meet your business needs",
            },
            {
                title: "High performance",
                description: "Optimized for speed and efficiency",
            },
            {
                title: "Security and compliance",
                description: "Adherence to industry standards and regulations",
            },
            {
                title: "Ongoing support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our Development Process",
            steps: [
                {
                    number: 1,
                    title: "Requirement Analysis",
                    description: "Understanding your business needs and goals.",
                },
                {
                    number: 2,
                    title: "Design & Prototyping",
                    description: "Creating wireframes and prototypes.",
                },
                {
                    number: 3,
                    title: "Development",
                    description: "Building the SaaS application with the latest technologies.",
                },
                {
                    number: 4,
                    title: "Testing",
                    description: "Ensuring the application is bug-free and performs well.",
                },
                {
                    number: 5,
                    title: "Deployment",
                    description: "Deploying the application to your environment.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Frontend",
                    items: ["React", "Angular", "Vue.js"],
                },
                {
                    name: "Backend",
                    items: ["Node.js", "Python", "Java"],
                },
                {
                    name: "Database",
                    items: ["MySQL", "PostgreSQL", "MongoDB"],
                },
                {
                    name: "Tools & Services",
                    items: ["CI/CD Pipelines", "Analytics Integration", "Payment Gateways"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Desktop",
                title: "Desktop Software",
                description: "Robust desktop applications for Windows, macOS, and Linux",
                slug: "desktop-software",
            },
        ],
        whyChooseUs: [
            "Expert SaaS developers",
            "Custom solutions tailored to your needs",
            "Secure and compliant applications",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    //Web Development Service Section

    "web-development": {
        id: "web-development",
        title: "Web Development",
        subtitle: "Comprehensive Web Development Services",
        description:
            "Our web development services provide robust and scalable websites tailored to your business needs.",
        image: "/services/web-dev.webp",
        keyFeatures: [
            {
                title: "Responsive Design",
                description: "Websites that work on any device",
            },
            {
                title: "SEO Optimized",
                description: "Built with search engines in mind",
            },
            {
                title: "Custom Development",
                description: "Tailored solutions for unique requirements",
            },
            {
                title: "Performance Optimization",
                description: "Fast loading and efficient websites",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our Development Process",
            steps: [
                {
                    number: 1,
                    title: "Requirement Analysis",
                    description: "Understanding your business needs and goals.",
                },
                {
                    number: 2,
                    title: "Design & Prototyping",
                    description: "Creating wireframes and prototypes.",
                },
                {
                    number: 3,
                    title: "Development",
                    description: "Building the website with the latest technologies.",
                },
                {
                    number: 4,
                    title: "Testing",
                    description: "Ensuring the website is bug-free and performs well.",
                },
                {
                    number: 5,
                    title: "Deployment",
                    description: "Deploying the website to your environment.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Frontend",
                    items: ["React", "Angular", "Vue.js"],
                },
                {
                    name: "Backend",
                    items: ["Node.js", "Python", "Java"],
                },
                {
                    name: "Database",
                    items: ["MySQL", "PostgreSQL", "MongoDB"],
                },
                {
                    name: "Tools & Services",
                    items: ["CI/CD Pipelines", "Analytics Integration", "Payment Gateways"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Web",
                title: "Frontend Development",
                description: "Interactive and Engaging Frontend Solutions",
                slug: "frontend-development",
            },
            {
                icon: "Web",
                title: "Backend Development",
                description: "Robust and Scalable Backend Solutions",
                slug: "backend-development",
            },
            {
                icon: "Web",
                title: "E-Commerce",
                description: "Comprehensive Ecommerce Development",
                slug: "ecommerce",
            },
            {
                icon: "Web",
                title: "CMS Development",
                description: "Flexible and Scalable CMS Solutions",
                slug: "cms-development",
            },
        ],
        whyChooseUs: [
            "Expert web developers",
            "Custom solutions tailored to your needs",
            "Secure and compliant applications",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    "frontend-development": {
        id: "frontend-development",
        title: "Frontend Development",
        subtitle: "Interactive and Engaging Frontend Solutions",
        description:
            "Our frontend development services focus on creating interactive and engaging user interfaces.",
        image: "/services/frontend-dev.webp",
        keyFeatures: [
            {
                title: "Modern Frameworks",
                description: "Utilizing the latest frontend technologies",
            },
            {
                title: "Responsive Design",
                description: "Interfaces that adapt to any screen size",
            },
            {
                title: "User-Centric Design",
                description: "Focusing on user experience and usability",
            },
            {
                title: "Performance Optimization",
                description: "Fast and efficient frontend solutions",
            },
            {
                title: "Cross-Browser Compatibility",
                description: "Ensuring functionality across all browsers",
            },
        ],
        process: {
            title: "Our Development Process",
            steps: [
                {
                    number: 1,
                    title: "Requirement Analysis",
                    description: "Understanding your business needs and goals.",
                },
                {
                    number: 2,
                    title: "Design & Prototyping",
                    description: "Creating wireframes and prototypes.",
                },
                {
                    number: 3,
                    title: "Development",
                    description: "Building the frontend with the latest technologies.",
                },
                {
                    number: 4,
                    title: "Testing",
                    description: "Ensuring the frontend is bug-free and performs well.",
                },
                {
                    number: 5,
                    title: "Deployment",
                    description: "Deploying the frontend to your environment.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Frontend",
                    items: ["React", "Angular", "Vue.js"],
                },
                {
                    name: "Tools & Services",
                    items: ["Webpack", "Babel", "Sass"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Web",
                title: "Backend Development",
                description: "Robust and Scalable Backend Solutions",
                slug: "backend-development",
            },
            {
                icon: "Web",
                title: "E-Commerce",
                description: "Comprehensive Ecommerce Development",
                slug: "ecommerce",
            },
            {
                icon: "Web",
                title: "CMS Development",
                description: "Flexible and Scalable CMS Solutions",
                slug: "cms-development",
            },
        ],
        whyChooseUs: [
            "Expert frontend developers",
            "Custom solutions tailored to your needs",
            "Secure and compliant applications",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    "backend-development": {
        id: "backend-development",
        title: "Backend Development",
        subtitle: "Robust and Scalable Backend Solutions",
        description:
            "Our backend development services ensure robust and scalable server-side solutions.",
        image: "/services/backend-dev.webp",
        keyFeatures: [
            {
                title: "API Development",
                description: "Creating secure and efficient APIs",
            },
            {
                title: "Database Management",
                description: "Efficient data storage and retrieval",
            },
            {
                title: "Scalable Architecture",
                description: "Solutions that grow with your business",
            },
            {
                title: "Security and Compliance",
                description: "Adherence to industry standards and regulations",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our Development Process",
            steps: [
                {
                    number: 1,
                    title: "Requirement Analysis",
                    description: "Understanding your business needs and goals.",
                },
                {
                    number: 2,
                    title: "Design & Prototyping",
                    description: "Creating wireframes and prototypes.",
                },
                {
                    number: 3,
                    title: "Development",
                    description: "Building the backend with the latest technologies.",
                },
                {
                    number: 4,
                    title: "Testing",
                    description: "Ensuring the backend is bug-free and performs well.",
                },
                {
                    number: 5,
                    title: "Deployment",
                    description: "Deploying the backend to your environment.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Backend",
                    items: ["Node.js", "Python", "Java"],
                },
                {
                    name: "Database",
                    items: ["MySQL", "PostgreSQL", "MongoDB"],
                },
                {
                    name: "Tools & Services",
                    items: ["Docker", "Kubernetes", "AWS"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Web",
                title: "Frontend Development",
                description: "Interactive and Engaging Frontend Solutions",
                slug: "frontend-development",
            },
            {
                icon: "Web",
                title: "E-Commerce",
                description: "Comprehensive Ecommerce Development",
                slug: "ecommerce",
            },
            {
                icon: "Web",
                title: "CMS Development",
                description: "Flexible and Scalable CMS Solutions",
                slug: "cms-development",
            },
        ],
        whyChooseUs: [
            "Expert backend developers",
            "Custom solutions tailored to your needs",
            "Secure and compliant applications",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    "ecommerce": {
        id: "ecommerce",
        title: "Ecommerce Solutions",
        subtitle: "Comprehensive Ecommerce Development",
        description:
            "Our ecommerce solutions provide robust and scalable online stores tailored to your business needs.",
        image: "/services/ecommerce-dev.webp",
        keyFeatures: [
            {
                title: "Custom Storefronts",
                description: "Unique designs for your online store",
            },
            {
                title: "Payment Integration",
                description: "Secure and efficient payment gateways",
            },
            {
                title: "Inventory Management",
                description: "Efficient product and stock management",
            },
            {
                title: "SEO Optimized",
                description: "Built with search engines in mind",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our Development Process",
            steps: [
                {
                    number: 1,
                    title: "Requirement Analysis",
                    description: "Understanding your business needs and goals.",
                },
                {
                    number: 2,
                    title: "Design & Prototyping",
                    description: "Creating wireframes and prototypes.",
                },
                {
                    number: 3,
                    title: "Development",
                    description: "Building the ecommerce platform with the latest technologies.",
                },
                {
                    number: 4,
                    title: "Testing",
                    description: "Ensuring the platform is bug-free and performs well.",
                },
                {
                    number: 5,
                    title: "Deployment",
                    description: "Deploying the platform to your environment.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Frontend",
                    items: ["React", "Angular", "Vue.js"],
                },
                {
                    name: "Backend",
                    items: ["Node.js", "Python", "Java"],
                },
                {
                    name: "Database",
                    items: ["MySQL", "PostgreSQL", "MongoDB"],
                },
                {
                    name: "Tools & Services",
                    items: ["Shopify", "WooCommerce", "Magento"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Web",
                title: "Frontend Development",
                description: "Interactive and Engaging Frontend Solutions",
                slug: "frontend-development",
            },
            {
                icon: "Web",
                title: "Backend Development",
                description: "Robust and Scalable Backend Solutions",
                slug: "backend-development",
            },
            {
                icon: "Web",
                title: "CMS Development",
                description: "Flexible and Scalable CMS Solutions",
                slug: "cms-development",
            },
        ],
        whyChooseUs: [
            "Expert ecommerce developers",
            "Custom solutions tailored to your needs",
            "Secure and compliant applications",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    "cms-development": {
        id: "cms-development",
        title: "CMS Development",
        subtitle: "Flexible and Scalable CMS Solutions",
        description:
            "Our CMS development services provide flexible and scalable content management systems tailored to your business needs.",
        image: "/services/cms-dev.webp",
        keyFeatures: [
            {
                title: "Custom Themes",
                description: "Unique designs for your CMS",
            },
            {
                title: "Plugin Development",
                description: "Custom plugins for additional functionality",
            },
            {
                title: "SEO Optimized",
                description: "Built with search engines in mind",
            },
            {
                title: "User-Friendly Interface",
                description: "Easy to use and manage",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our Development Process",
            steps: [
                {
                    number: 1,
                    title: "Requirement Analysis",
                    description: "Understanding your business needs and goals.",
                },
                {
                    number: 2,
                    title: "Design & Prototyping",
                    description: "Creating wireframes and prototypes.",
                },
                {
                    number: 3,
                    title: "Development",
                    description: "Building the CMS with the latest technologies.",
                },
                {
                    number: 4,
                    title: "Testing",
                    description: "Ensuring the CMS is bug-free and performs well.",
                },
                {
                    number: 5,
                    title: "Deployment",
                    description: "Deploying the CMS to your environment.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Frontend",
                    items: ["React", "Angular", "Vue.js"],
                },
                {
                    name: "Backend",
                    items: ["Node.js", "Python", "Java"],
                },
                {
                    name: "Database",
                    items: ["MySQL", "PostgreSQL", "MongoDB"],
                },
                {
                    name: "Tools & Services",
                    items: ["WordPress", "Drupal", "Joomla"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Web",
                title: "Frontend Development",
                description: "Interactive and Engaging Frontend Solutions",
                slug: "frontend-development",
            },
            {
                icon: "Web",
                title: "Backend Development",
                description: "Robust and Scalable Backend Solutions",
                slug: "backend-development",
            },
            {
                icon: "Web",
                title: "E-Commerce",
                description: "Comprehensive Ecommerce Development",
                slug: "ecommerce",
            },
        ],
        whyChooseUs: [
            "Expert CMS developers",
            "Custom solutions tailored to your needs",
            "Secure and compliant applications",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },

    // UI / UX Design Section

    "ui-ux-design": {
        id: "ui-ux-design",
        title: "UI/UX Design",
        subtitle: "Creative and User-Centric Design Solutions",
        description:
            "Our UI/UX design services focus on creating creative and user-centric designs that enhance user experience.",
        image: "/services/uiux.webp",
        keyFeatures: [
            {
                title: "User Research",
                description: "Understanding user needs and behaviors",
            },
            {
                title: "Wireframing",
                description: "Creating wireframes for design planning",
            },
            {
                title: "Prototyping",
                description: "Building interactive prototypes",
            },
            {
                title: "Usability Testing",
                description: "Testing designs with real users",
            },
            {
                title: "Visual Design",
                description: "Creating visually appealing designs",
            },
        ],
        process: {
            title: "Our Design Process",
            steps: [
                {
                    number: 1,
                    title: "Research",
                    description: "Understanding user needs and behaviors.",
                },
                {
                    number: 2,
                    title: "Wireframing",
                    description: "Creating wireframes for design planning.",
                },
                {
                    number: 3,
                    title: "Prototyping",
                    description: "Building interactive prototypes.",
                },
                {
                    number: 4,
                    title: "Testing",
                    description: "Testing designs with real users.",
                },
                {
                    number: 5,
                    title: "Implementation",
                    description: "Implementing the final design.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Design Tools",
                    items: ["Adobe XD", "Sketch", "Figma"],
                },
                {
                    name: "Prototyping Tools",
                    items: ["InVision", "Marvel", "Axure"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Design",
                title: "User Research",
                description: "In-Depth User Research Services",
                slug: "user-research",
            },
            {
                icon: "Design",
                title: "Wireframing",
                description: "Detailed Wireframing Services",
                slug: "wireframing",
            },
            {
                icon: "Design",
                title: "Prototyping",
                description: "Interactive Prototyping Services",
                slug: "prototyping",
            },
            {
                icon: "Design",
                title: "Usability Testing",
                description: "Comprehensive Usability Testing Services",
                slug: "usability-testing",
            },
        ],
        whyChooseUs: [
            "Expert UI/UX designers",
            "Custom solutions tailored to your needs",
            "User-centric designs",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    "user-research": {
        id: "user-research",
        title: "User Research",
        subtitle: "In-Depth User Research Services",
        description:
            "Our user research services provide in-depth insights into user needs and behaviors to inform design decisions.",
        image: "/services/user-research.webp",
        keyFeatures: [
            {
                title: "Qualitative Research",
                description: "In-depth interviews and observations",
            },
            {
                title: "Quantitative Research",
                description: "Surveys and data analysis",
            },
            {
                title: "User Personas",
                description: "Creating detailed user personas",
            },
            {
                title: "Journey Mapping",
                description: "Mapping user journeys and experiences",
            },
            {
                title: "Usability Testing",
                description: "Testing designs with real users",
            },
        ],
        process: {
            title: "Our Research Process",
            steps: [
                {
                    number: 1,
                    title: "Planning",
                    description: "Defining research goals and methods.",
                },
                {
                    number: 2,
                    title: "Data Collection",
                    description: "Collecting data through various methods.",
                },
                {
                    number: 3,
                    title: "Analysis",
                    description: "Analyzing data to extract insights.",
                },
                {
                    number: 4,
                    title: "Reporting",
                    description: "Creating detailed research reports.",
                },
                {
                    number: 5,
                    title: "Implementation",
                    description: "Using insights to inform design decisions.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Research Tools",
                    items: ["SurveyMonkey", "Google Forms", "Typeform"],
                },
                {
                    name: "Analysis Tools",
                    items: ["SPSS", "R", "Excel"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Design",
                title: "UI/UX Design",
                description: "Creative and User-Centric Design Solutions",
                slug: "ui-ux-design",
            },
            {
                icon: "Design",
                title: "Wireframing",
                description: "Detailed Wireframing Services",
                slug: "wireframing",
            },
            {
                icon: "Design",
                title: "Prototyping",
                description: "Interactive Prototyping Services",
                slug: "prototyping",
            },
            {
                icon: "Design",
                title: "Usability Testing",
                description: "Comprehensive Usability Testing Services",
                slug: "usability-testing",
            },
        ],
        whyChooseUs: [
            "Expert researchers",
            "Custom solutions tailored to your needs",
            "In-depth insights",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    "wireframing": {
        id: "wireframing",
        title: "Wireframing",
        subtitle: "Detailed Wireframing Services",
        description:
            "Our wireframing services provide detailed wireframes to plan and visualize design layouts.",
        image: "/services/wireframing.webp",
        keyFeatures: [
            {
                title: "Low-Fidelity Wireframes",
                description: "Basic wireframes for initial planning",
            },
            {
                title: "High-Fidelity Wireframes",
                description: "Detailed wireframes for design visualization",
            },
            {
                title: "Interactive Wireframes",
                description: "Clickable wireframes for user testing",
            },
            {
                title: "Collaborative Tools",
                description: "Tools for team collaboration and feedback",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our Wireframing Process",
            steps: [
                {
                    number: 1,
                    title: "Requirement Analysis",
                    description: "Understanding your business needs and goals.",
                },
                {
                    number: 2,
                    title: "Sketching",
                    description: "Creating initial sketches and concepts.",
                },
                {
                    number: 3,
                    title: "Wireframing",
                    description: "Building detailed wireframes.",
                },
                {
                    number: 4,
                    title: "Review",
                    description: "Reviewing wireframes with stakeholders.",
                },
                {
                    number: 5,
                    title: "Finalization",
                    description: "Finalizing wireframes for design implementation.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Wireframing Tools",
                    items: ["Balsamiq", "Axure", "Figma"],
                },
                {
                    name: "Collaboration Tools",
                    items: ["Miro", "Mural", "Slack"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Design",
                title: "UI/UX Design",
                description: "Creative and User-Centric Design Solutions",
                slug: "ui-ux-design",
            },
            {
                icon: "Design",
                title: "User Research",
                description: "In-Depth User Research Services",
                slug: "user-research",
            },
            {
                icon: "Design",
                title: "Prototyping",
                description: "Interactive Prototyping Services",
                slug: "prototyping",
            },
            {
                icon: "Design",
                title: "Usability Testing",
                description: "Comprehensive Usability Testing Services",
                slug: "usability-testing",
            },
        ],
        whyChooseUs: [
            "Expert wireframe designers",
            "Custom solutions tailored to your needs",
            "Detailed planning",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    "prototyping": {
        id: "prototyping",
        title: "Prototyping",
        subtitle: "Interactive Prototyping Services",
        description:
            "Our prototyping services provide interactive prototypes to test and validate design concepts.",
        image: "/services/prototyping.webp",
        keyFeatures: [
            {
                title: "Low-Fidelity Prototypes",
                description: "Basic prototypes for initial testing",
            },
            {
                title: "High-Fidelity Prototypes",
                description: "Detailed prototypes for design validation",
            },
            {
                title: "Interactive Prototypes",
                description: "Clickable prototypes for user testing",
            },
            {
                title: "Collaborative Tools",
                description: "Tools for team collaboration and feedback",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our Prototyping Process",
            steps: [
                {
                    number: 1,
                    title: "Requirement Analysis",
                    description: "Understanding your business needs and goals.",
                },
                {
                    number: 2,
                    title: "Sketching",
                    description: "Creating initial sketches and concepts.",
                },
                {
                    number: 3,
                    title: "Prototyping",
                    description: "Building interactive prototypes.",
                },
                {
                    number: 4,
                    title: "Testing",
                    description: "Testing prototypes with real users.",
                },
                {
                    number: 5,
                    title: "Finalization",
                    description: "Finalizing prototypes for design implementation.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Prototyping Tools",
                    items: ["InVision", "Marvel", "Axure"],
                },
                {
                    name: "Collaboration Tools",
                    items: ["Miro", "Mural", "Slack"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Design",
                title: "UI/UX Design",
                description: "Creative and User-Centric Design Solutions",
                slug: "ui-ux-design",
            },
            {
                icon: "Design",
                title: "User Research",
                description: "In-Depth User Research Services",
                slug: "user-research",
            },
            {
                icon: "Design",
                title: "Wireframing",
                description: "Detailed Wireframing Services",
                slug: "wireframing",
            },
            {
                icon: "Design",
                title: "Usability Testing",
                description: "Comprehensive Usability Testing Services",
                slug: "usability-testing",
            },
        ],
        whyChooseUs: [
            "Expert prototype designers",
            "Custom solutions tailored to your needs",
            "Interactive testing",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    "usability-testing": {
        id: "usability-testing",
        title: "Usability Testing",
        subtitle: "Comprehensive Usability Testing Services",
        description:
            "Our usability testing services provide comprehensive testing to ensure designs are user-friendly and effective.",
        image: "/services/usability-testing.webp",
        keyFeatures: [
            {
                title: "User Testing",
                description: "Testing designs with real users",
            },
            {
                title: "Feedback Analysis",
                description: "Analyzing user feedback for improvements",
            },
            {
                title: "Iterative Testing",
                description: "Continuous testing and refinement",
            },
            {
                title: "Collaborative Tools",
                description: "Tools for team collaboration and feedback",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our Testing Process",
            steps: [
                {
                    number: 1,
                    title: "Planning",
                    description: "Defining testing goals and methods.",
                },
                {
                    number: 2,
                    title: "Recruitment",
                    description: "Recruiting participants for testing.",
                },
                {
                    number: 3,
                    title: "Testing",
                    description: "Conducting usability tests.",
                },
                {
                    number: 4,
                    title: "Analysis",
                    description: "Analyzing test results and feedback.",
                },
                {
                    number: 5,
                    title: "Reporting",
                    description: "Creating detailed testing reports.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Testing Tools",
                    items: ["UserTesting", "Lookback", "Optimal Workshop"],
                },
                {
                    name: "Analysis Tools",
                    items: ["SPSS", "R", "Excel"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Design",
                title: "UI/UX Design",
                description: "Creative and User-Centric Design Solutions",
                slug: "ui-ux-design",
            },
            {
                icon: "Design",
                title: "User Research",
                description: "In-Depth User Research Services",
                slug: "user-research",
            },
            {
                icon: "Design",
                title: "Wireframing",
                description: "Detailed Wireframing Services",
                slug: "wireframing",
            },
            {
                icon: "Design",
                title: "Prototyping",
                description: "Interactive Prototyping Services",
                slug: "prototyping",
            },
        ],
        whyChooseUs: [
            "Expert usability testers",
            "Custom solutions tailored to your needs",
            "Comprehensive testing",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },

    // Digital Marketing Services

    "digital-marketing": {
        id: "digital-marketing",
        title: "Digital Marketing",
        subtitle: "Comprehensive Digital Marketing Services",
        description:
            "Our digital marketing services provide comprehensive strategies to enhance your online presence and reach your target audience.",
        image: "/services/digital-marketing.webp",
        keyFeatures: [
            {
                title: "SEO",
                description: "Optimizing your website for search engines",
            },
            {
                title: "Social Media",
                description: "Engaging with your audience on social platforms",
            },
            {
                title: "PPC",
                description: "Pay-per-click advertising for targeted reach",
            },
            {
                title: "Content Marketing",
                description: "Creating valuable content to attract and retain customers",
            },
            {
                title: "Email Marketing",
                description: "Building relationships through targeted email campaigns",
            },
        ],
        process: {
            title: "Our Marketing Process",
            steps: [
                {
                    number: 1,
                    title: "Research",
                    description: "Understanding your business and target audience.",
                },
                {
                    number: 2,
                    title: "Strategy",
                    description: "Developing a comprehensive marketing strategy.",
                },
                {
                    number: 3,
                    title: "Execution",
                    description: "Implementing marketing campaigns.",
                },
                {
                    number: 4,
                    title: "Monitoring",
                    description: "Tracking and analyzing campaign performance.",
                },
                {
                    number: 5,
                    title: "Optimization",
                    description: "Refining strategies for better results.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "SEO Tools",
                    items: ["Google Analytics", "SEMrush", "Ahrefs"],
                },
                {
                    name: "Social Media Tools",
                    items: ["Hootsuite", "Buffer", "Sprout Social"],
                },
                {
                    name: "Email Marketing Tools",
                    items: ["Mailchimp", "Constant Contact", "Sendinblue"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Marketing",
                title: "SEO",
                description: "Search Engine Optimization Services",
                slug: "seo",
            },
            {
                icon: "Marketing",
                title: "Social Media",
                description: "Social Media Management Services",
                slug: "social-media",
            },
            {
                icon: "Marketing",
                title: "PPC",
                description: "Pay-Per-Click Advertising Services",
                slug: "ppc",
            },
            {
                icon: "Marketing",
                title: "Content Marketing",
                description: "Content Marketing Services",
                slug: "content-marketing",
            },
            {
                icon: "Marketing",
                title: "Email Marketing",
                description: "Email Marketing Services",
                slug: "email-marketing",
            },
        ],
        whyChooseUs: [
            "Expert marketers",
            "Custom solutions tailored to your needs",
            "Comprehensive strategies",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    "seo": {
        id: "seo",
        title: "SEO",
        subtitle: "Search Engine Optimization Services",
        description:
            "Our SEO services enhance your website's visibility and ranking on search engines.",
        image: "/services/seo.webp",
        keyFeatures: [
            {
                title: "Keyword Research",
                description: "Identifying the best keywords for your business",
            },
            {
                title: "On-Page Optimization",
                description: "Optimizing website content and structure",
            },
            {
                title: "Off-Page Optimization",
                description: "Building backlinks and improving domain authority",
            },
            {
                title: "Technical SEO",
                description: "Ensuring your website is technically sound",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our SEO Process",
            steps: [
                {
                    number: 1,
                    title: "Research",
                    description: "Understanding your business and target audience.",
                },
                {
                    number: 2,
                    title: "Strategy",
                    description: "Developing a comprehensive SEO strategy.",
                },
                {
                    number: 3,
                    title: "Implementation",
                    description: "Implementing SEO tactics.",
                },
                {
                    number: 4,
                    title: "Monitoring",
                    description: "Tracking and analyzing SEO performance.",
                },
                {
                    number: 5,
                    title: "Optimization",
                    description: "Refining strategies for better results.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "SEO Tools",
                    items: ["Google Analytics", "SEMrush", "Ahrefs"],
                },
                {
                    name: "Webmaster Tools",
                    items: ["Google Search Console", "Bing Webmaster Tools"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Marketing",
                title: "Digital Marketing",
                description: "Comprehensive Digital Marketing Services",
                slug: "digital-marketing",
            },
            {
                icon: "Marketing",
                title: "Social Media",
                description: "Social Media Management Services",
                slug: "social-media",
            },
            {
                icon: "Marketing",
                title: "PPC",
                description: "Pay-Per-Click Advertising Services",
                slug: "ppc",
            },
            {
                icon: "Marketing",
                title: "Content Marketing",
                description: "Content Marketing Services",
                slug: "content-marketing",
            },
            {
                icon: "Marketing",
                title: "Email Marketing",
                description: "Email Marketing Services",
                slug: "email-marketing",
            },
        ],
        whyChooseUs: [
            "Expert SEO specialists",
            "Custom solutions tailored to your needs",
            "Comprehensive strategies",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    "social-media": {
        id: "social-media",
        title: "Social Media",
        subtitle: "Social Media Management Services",
        description:
            "Our social media services enhance your brand's presence and engagement on social platforms.",
        image: "/services/social-media.webp",
        keyFeatures: [
            {
                title: "Content Creation",
                description: "Creating engaging content for social platforms",
            },
            {
                title: "Community Management",
                description: "Engaging with your audience and building relationships",
            },
            {
                title: "Social Advertising",
                description: "Targeted advertising on social platforms",
            },
            {
                title: "Analytics and Reporting",
                description: "Tracking and analyzing social media performance",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our Social Media Process",
            steps: [
                {
                    number: 1,
                    title: "Research",
                    description: "Understanding your business and target audience.",
                },
                {
                    number: 2,
                    title: "Strategy",
                    description: "Developing a comprehensive social media strategy.",
                },
                {
                    number: 3,
                    title: "Execution",
                    description: "Implementing social media campaigns.",
                },
                {
                    number: 4,
                    title: "Monitoring",
                    description: "Tracking and analyzing social media performance.",
                },
                {
                    number: 5,
                    title: "Optimization",
                    description: "Refining strategies for better results.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Social Media Tools",
                    items: ["Hootsuite", "Buffer", "Sprout Social"],
                },
                {
                    name: "Analytics Tools",
                    items: ["Google Analytics", "Facebook Insights", "Twitter Analytics"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Marketing",
                title: "Digital Marketing",
                description: "Comprehensive Digital Marketing Services",
                slug: "digital-marketing",
            },
            {
                icon: "Marketing",
                title: "SEO",
                description: "Search Engine Optimization Services",
                slug: "seo",
            },
            {
                icon: "Marketing",
                title: "PPC",
                description: "Pay-Per-Click Advertising Services",
                slug: "ppc",
            },
            {
                icon: "Marketing",
                title: "Content Marketing",
                description: "Content Marketing Services",
                slug: "content-marketing",
            },
            {
                icon: "Marketing",
                title: "Email Marketing",
                description: "Email Marketing Services",
                slug: "email-marketing",
            },
        ],
        whyChooseUs: [
            "Expert social media managers",
            "Custom solutions tailored to your needs",
            "Comprehensive strategies",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    "ppc": {
        id: "ppc",
        title: "PPC",
        subtitle: "Pay-Per-Click Advertising Services",
        description:
            "Our PPC services provide targeted advertising solutions to enhance your online presence and reach your target audience.",
        image: "/services/ppc.webp",
        keyFeatures: [
            {
                title: "Keyword Research",
                description: "Identifying the best keywords for your business",
            },
            {
                title: "Ad Creation",
                description: "Creating compelling ads for your campaigns",
            },
            {
                title: "Bid Management",
                description: "Optimizing bids for maximum ROI",
            },
            {
                title: "Analytics and Reporting",
                description: "Tracking and analyzing campaign performance",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our PPC Process",
            steps: [
                {
                    number: 1,
                    title: "Research",
                    description: "Understanding your business and target audience.",
                },
                {
                    number: 2,
                    title: "Strategy",
                    description: "Developing a comprehensive PPC strategy.",
                },
                {
                    number: 3,
                    title: "Execution",
                    description: "Implementing PPC campaigns.",
                },
                {
                    number: 4,
                    title: "Monitoring",
                    description: "Tracking and analyzing PPC performance.",
                },
                {
                    number: 5,
                    title: "Optimization",
                    description: "Refining strategies for better results.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "PPC Tools",
                    items: ["Google Ads", "Bing Ads", "Facebook Ads"],
                },
                {
                    name: "Analytics Tools",
                    items: ["Google Analytics", "SEMrush", "Ahrefs"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Marketing",
                title: "Digital Marketing",
                description: "Comprehensive Digital Marketing Services",
                slug: "digital-marketing",
            },
            {
                icon: "Marketing",
                title: "SEO",
                description: "Search Engine Optimization Services",
                slug: "seo",
            },
            {
                icon: "Marketing",
                title: "Social Media",
                description: "Social Media Management Services",
                slug: "social-media",
            },
            {
                icon: "Marketing",
                title: "Content Marketing",
                description: "Content Marketing Services",
                slug: "content-marketing",
            },
            {
                icon: "Marketing",
                title: "Email Marketing",
                description: "Email Marketing Services",
                slug: "email-marketing",
            },
        ],
        whyChooseUs: [
            "Expert PPC specialists",
            "Custom solutions tailored to your needs",
            "Comprehensive strategies",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    "content-marketing": {
        id: "content-marketing",
        title: "Content Marketing",
        subtitle: "Content Marketing Services",
        description:
            "Our content marketing services provide valuable content to attract and retain customers.",
        image: "/services/content-marketing.webp",
        keyFeatures: [
            {
                title: "Content Creation",
                description: "Creating valuable content for your audience",
            },
            {
                title: "Content Strategy",
                description: "Developing a comprehensive content strategy",
            },
            {
                title: "Content Distribution",
                description: "Distributing content across various channels",
            },
            {
                title: "Analytics and Reporting",
                description: "Tracking and analyzing content performance",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our Content Marketing Process",
            steps: [
                {
                    number: 1,
                    title: "Research",
                    description: "Understanding your business and target audience.",
                },
                {
                    number: 2,
                    title: "Strategy",
                    description: "Developing a comprehensive content strategy.",
                },
                {
                    number: 3,
                    title: "Execution",
                    description: "Creating and distributing content.",
                },
                {
                    number: 4,
                    title: "Monitoring",
                    description: "Tracking and analyzing content performance.",
                },
                {
                    number: 5,
                    title: "Optimization",
                    description: "Refining strategies for better results.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Content Tools",
                    items: ["WordPress", "HubSpot", "CoSchedule"],
                },
                {
                    name: "Analytics Tools",
                    items: ["Google Analytics", "SEMrush", "Ahrefs"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Marketing",
                title: "Digital Marketing",
                description: "Comprehensive Digital Marketing Services",
                slug: "digital-marketing",
            },
            {
                icon: "Marketing",
                title: "SEO",
                description: "Search Engine Optimization Services",
                slug: "seo",
            },
            {
                icon: "Marketing",
                title: "Social Media",
                description: "Social Media Management Services",
                slug: "social-media",
            },
            {
                icon: "Marketing",
                title: "PPC",
                description: "Pay-Per-Click Advertising Services",
                slug: "ppc",
            },
            {
                icon: "Marketing",
                title: "Email Marketing",
                description: "Email Marketing Services",
                slug: "email-marketing",
            },
        ],
        whyChooseUs: [
            "Expert content marketers",
            "Custom solutions tailored to your needs",
            "Comprehensive strategies",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    "email-marketing": {
        id: "email-marketing",
        title: "Email Marketing",
        subtitle: "Email Marketing Services",
        description:
            "Our email marketing services provide targeted email campaigns to build relationships and drive conversions.",
        image: "/services/email-marketing.webp",
        keyFeatures: [
            {
                title: "Campaign Creation",
                description: "Creating compelling email campaigns",
            },
            {
                title: "List Management",
                description: "Managing and segmenting email lists",
            },
            {
                title: "Automation",
                description: "Automating email workflows",
            },
            {
                title: "Analytics and Reporting",
                description: "Tracking and analyzing campaign performance",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our Email Marketing Process",
            steps: [
                {
                    number: 1,
                    title: "Research",
                    description: "Understanding your business and target audience.",
                },
                {
                    number: 2,
                    title: "Strategy",
                    description: "Developing a comprehensive email marketing strategy.",
                },
                {
                    number: 3,
                    title: "Execution",
                    description: "Creating and sending email campaigns.",
                },
                {
                    number: 4,
                    title: "Monitoring",
                    description: "Tracking and analyzing email performance.",
                },
                {
                    number: 5,
                    title: "Optimization",
                    description: "Refining strategies for better results.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Email Marketing Tools",
                    items: ["Mailchimp", "Constant Contact", "Sendinblue"],
                },
                {
                    name: "Analytics Tools",
                    items: ["Google Analytics", "SEMrush", "Ahrefs"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Marketing",
                title: "Digital Marketing",
                description: "Comprehensive Digital Marketing Services",
                slug: "digital-marketing",
            },
            {
                icon: "Marketing",
                title: "SEO",
                description: "Search Engine Optimization Services",
                slug: "seo",
            },
            {
                icon: "Marketing",
                title: "Social Media",
                description: "Social Media Management Services",
                slug: "social-media",
            },
            {
                icon: "Marketing",
                title: "PPC",
                description: "Pay-Per-Click Advertising Services",
                slug: "ppc",
            },
            {
                icon: "Marketing",
                title: "Content Marketing",
                description: "Content Marketing Services",
                slug: "content-marketing",
            },
        ],
        whyChooseUs: [
            "Expert email marketers",
            "Custom solutions tailored to your needs",
            "Comprehensive strategies",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    // AI / ML Services

    "ai-ml-solutions": {
        id: "ai-ml-solutions",
        title: "AI/ML Solutions",
        subtitle: "Advanced AI and Machine Learning Services",
        description:
            "Our AI/ML solutions provide cutting-edge artificial intelligence and machine learning services to enhance your business operations.",
        image: "/services/ai-ml.webp",
        keyFeatures: [
            {
                title: "Custom AI Models",
                description: "Tailored AI models to meet specific business needs",
            },
            {
                title: "Data Analysis",
                description: "In-depth analysis of data to extract valuable insights",
            },
            {
                title: "Automation",
                description: "Automating processes with intelligent systems",
            },
            {
                title: "Predictive Analytics",
                description: "Forecasting future trends and behaviors",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our AI/ML Process",
            steps: [
                {
                    number: 1,
                    title: "Requirement Analysis",
                    description: "Understanding your business needs and goals.",
                },
                {
                    number: 2,
                    title: "Data Collection",
                    description: "Gathering and preparing data for analysis.",
                },
                {
                    number: 3,
                    title: "Model Development",
                    description: "Building and training AI models.",
                },
                {
                    number: 4,
                    title: "Testing",
                    description: "Validating model performance and accuracy.",
                },
                {
                    number: 5,
                    title: "Deployment",
                    description: "Integrating AI solutions into your systems.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "AI Frameworks",
                    items: ["TensorFlow", "PyTorch", "Keras"],
                },
                {
                    name: "Data Processing",
                    items: ["Pandas", "NumPy", "Scikit-learn"],
                },
                {
                    name: "Cloud Platforms",
                    items: ["AWS", "Google Cloud", "Azure"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "AI",
                title: "Machine Learning",
                description: "Custom machine learning models for various applications",
                slug: "machine-learning",
            },
            {
                icon: "AI",
                title: "Computer Vision",
                description: "Advanced image and video analysis solutions",
                slug: "computer-vision",
            },
            {
                icon: "AI",
                title: "NLP",
                description: "Natural Language Processing for text analysis",
                slug: "nlp",
            },
            {
                icon: "AI",
                title: "Predictive Analytics",
                description: "Forecasting and trend analysis",
                slug: "predictive-analytics",
            },
        ],
        whyChooseUs: [
            "Expert AI/ML developers",
            "Custom solutions tailored to your needs",
            "Advanced technologies",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    "machine-learning": {
        id: "machine-learning",
        title: "Machine Learning",
        subtitle: "Custom Machine Learning Models",
        description:
            "Our machine learning services provide custom models to automate processes and enhance decision-making.",
        image: "/services/machine-learning.webp",
        keyFeatures: [
            {
                title: "Supervised Learning",
                description: "Training models with labeled data",
            },
            {
                title: "Unsupervised Learning",
                description: "Discovering patterns in unlabeled data",
            },
            {
                title: "Reinforcement Learning",
                description: "Training models through trial and error",
            },
            {
                title: "Model Optimization",
                description: "Improving model accuracy and performance",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our ML Process",
            steps: [
                {
                    number: 1,
                    title: "Data Collection",
                    description: "Gathering and preparing data for analysis.",
                },
                {
                    number: 2,
                    title: "Model Development",
                    description: "Building and training machine learning models.",
                },
                {
                    number: 3,
                    title: "Testing",
                    description: "Validating model performance and accuracy.",
                },
                {
                    number: 4,
                    title: "Deployment",
                    description: "Integrating models into your systems.",
                },
                {
                    number: 5,
                    title: "Monitoring",
                    description: "Tracking model performance and making improvements.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "ML Frameworks",
                    items: ["TensorFlow", "PyTorch", "Scikit-learn"],
                },
                {
                    name: "Data Processing",
                    items: ["Pandas", "NumPy"],
                },
                {
                    name: "Cloud Platforms",
                    items: ["AWS", "Google Cloud", "Azure"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "AI",
                title: "AI/ML Solutions",
                description: "Advanced AI and Machine Learning Services",
                slug: "ai-ml-solutions",
            },
            {
                icon: "AI",
                title: "Computer Vision",
                description: "Advanced image and video analysis solutions",
                slug: "computer-vision",
            },
            {
                icon: "AI",
                title: "NLP",
                description: "Natural Language Processing for text analysis",
                slug: "nlp",
            },
            {
                icon: "AI",
                title: "Predictive Analytics",
                description: "Forecasting and trend analysis",
                slug: "predictive-analytics",
            },
        ],
        whyChooseUs: [
            "Expert ML developers",
            "Custom solutions tailored to your needs",
            "Advanced technologies",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    "computer-vision": {
        id: "computer-vision",
        title: "Computer Vision",
        subtitle: "Advanced Image and Video Analysis",
        description:
            "Our computer vision services provide advanced image and video analysis solutions to automate visual tasks.",
        image: "/services/computer-vision.webp",
        keyFeatures: [
            {
                title: "Image Recognition",
                description: "Identifying objects and patterns in images",
            },
            {
                title: "Video Analysis",
                description: "Analyzing video content for insights",
            },
            {
                title: "Facial Recognition",
                description: "Identifying and verifying individuals",
            },
            {
                title: "Object Detection",
                description: "Detecting and classifying objects in real-time",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our Computer Vision Process",
            steps: [
                {
                    number: 1,
                    title: "Data Collection",
                    description: "Gathering and preparing visual data for analysis.",
                },
                {
                    number: 2,
                    title: "Model Development",
                    description: "Building and training computer vision models.",
                },
                {
                    number: 3,
                    title: "Testing",
                    description: "Validating model performance and accuracy.",
                },
                {
                    number: 4,
                    title: "Deployment",
                    description: "Integrating models into your systems.",
                },
                {
                    number: 5,
                    title: "Monitoring",
                    description: "Tracking model performance and making improvements.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "CV Frameworks",
                    items: ["OpenCV", "TensorFlow", "PyTorch"],
                },
                {
                    name: "Data Processing",
                    items: ["Pandas", "NumPy"],
                },
                {
                    name: "Cloud Platforms",
                    items: ["AWS", "Google Cloud", "Azure"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "AI",
                title: "AI/ML Solutions",
                description: "Advanced AI and Machine Learning Services",
                slug: "ai-ml-solutions",
            },
            {
                icon: "AI",
                title: "Machine Learning",
                description: "Custom machine learning models for various applications",
                slug: "machine-learning",
            },
            {
                icon: "AI",
                title: "NLP",
                description: "Natural Language Processing for text analysis",
                slug: "nlp",
            },
            {
                icon: "AI",
                title: "Predictive Analytics",
                description: "Forecasting and trend analysis",
                slug: "predictive-analytics",
            },
        ],
        whyChooseUs: [
            "Expert CV developers",
            "Custom solutions tailored to your needs",
            "Advanced technologies",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    "nlp": {
        id: "nlp",
        title: "NLP",
        subtitle: "Natural Language Processing Services",
        description:
            "Our NLP services provide advanced text analysis solutions to automate language-based tasks.",
        image: "/services/nlp.webp",
        keyFeatures: [
            {
                title: "Text Analysis",
                description: "Extracting insights from textual data",
            },
            {
                title: "Sentiment Analysis",
                description: "Understanding emotions and opinions in text",
            },
            {
                title: "Chatbots",
                description: "Automating customer interactions with intelligent bots",
            },
            {
                title: "Language Translation",
                description: "Translating text between languages",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our NLP Process",
            steps: [
                {
                    number: 1,
                    title: "Data Collection",
                    description: "Gathering and preparing textual data for analysis.",
                },
                {
                    number: 2,
                    title: "Model Development",
                    description: "Building and training NLP models.",
                },
                {
                    number: 3,
                    title: "Testing",
                    description: "Validating model performance and accuracy.",
                },
                {
                    number: 4,
                    title: "Deployment",
                    description: "Integrating models into your systems.",
                },
                {
                    number: 5,
                    title: "Monitoring",
                    description: "Tracking model performance and making improvements.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "NLP Frameworks",
                    items: ["NLTK", "SpaCy", "Transformers"],
                },
                {
                    name: "Data Processing",
                    items: ["Pandas", "NumPy"],
                },
                {
                    name: "Cloud Platforms",
                    items: ["AWS", "Google Cloud", "Azure"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "AI",
                title: "AI/ML Solutions",
                description: "Advanced AI and Machine Learning Services",
                slug: "ai-ml-solutions",
            },
            {
                icon: "AI",
                title: "Machine Learning",
                description: "Custom machine learning models for various applications",
                slug: "machine-learning",
            },
            {
                icon: "AI",
                title: "Computer Vision",
                description: "Advanced image and video analysis solutions",
                slug: "computer-vision",
            },
            {
                icon: "AI",
                title: "Predictive Analytics",
                description: "Forecasting and trend analysis",
                slug: "predictive-analytics",
            },
        ],
        whyChooseUs: [
            "Expert NLP developers",
            "Custom solutions tailored to your needs",
            "Advanced technologies",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    "predictive-analytics": {
        id: "predictive-analytics",
        title: "Predictive Analytics",
        subtitle: "Forecasting and Trend Analysis",
        description:
            "Our predictive analytics services provide forecasting and trend analysis to enhance decision-making.",
        image: "/services/predictive-analytics.webp",
        keyFeatures: [
            {
                title: "Data Modeling",
                description: "Building models to predict future outcomes",
            },
            {
                title: "Trend Analysis",
                description: "Identifying patterns and trends in data",
            },
            {
                title: "Risk Assessment",
                description: "Evaluating potential risks and opportunities",
            },
            {
                title: "Scenario Planning",
                description: "Exploring different future scenarios",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our Predictive Analytics Process",
            steps: [
                {
                    number: 1,
                    title: "Data Collection",
                    description: "Gathering and preparing data for analysis.",
                },
                {
                    number: 2,
                    title: "Model Development",
                    description: "Building and training predictive models.",
                },
                {
                    number: 3,
                    title: "Testing",
                    description: "Validating model performance and accuracy.",
                },
                {
                    number: 4,
                    title: "Deployment",
                    description: "Integrating models into your systems.",
                },
                {
                    number: 5,
                    title: "Monitoring",
                    description: "Tracking model performance and making improvements.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Analytics Tools",
                    items: ["R", "Python", "Tableau"],
                },
                {
                    name: "Data Processing",
                    items: ["Pandas", "NumPy"],
                },
                {
                    name: "Cloud Platforms",
                    items: ["AWS", "Google Cloud", "Azure"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "AI",
                title: "AI/ML Solutions",
                description: "Advanced AI and Machine Learning Services",
                slug: "ai-ml-solutions",
            },
            {
                icon: "AI",
                title: "Machine Learning",
                description: "Custom machine learning models for various applications",
                slug: "machine-learning",
            },
            {
                icon: "AI",
                title: "Computer Vision",
                description: "Advanced image and video analysis solutions",
                slug: "computer-vision",
            },
            {
                icon: "AI",
                title: "NLP",
                description: "Natural Language Processing for text analysis",
                slug: "nlp",
            },
        ],
        whyChooseUs: [
            "Expert analytics developers",
            "Custom solutions tailored to your needs",
            "Advanced technologies",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    // ERP Solution Services
    "enterprise-solutions": {
        id: "enterprise-solutions",
        title: "Enterprise Solutions",
        subtitle: "Comprehensive Enterprise Software Services",
        description:
            "Our enterprise solutions provide robust and scalable software services to streamline your business operations.",
        image: "/services/enterprise.webp",
        keyFeatures: [
            {
                title: "Custom ERP Systems",
                description: "Tailored ERP solutions for efficient resource management",
            },
            {
                title: "CRM Solutions",
                description: "Customer relationship management systems to enhance customer engagement",
            },
            {
                title: "Business Intelligence",
                description: "Data-driven insights for informed decision-making",
            },
            {
                title: "Cloud Solutions",
                description: "Scalable cloud infrastructure for your business",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our Enterprise Process",
            steps: [
                {
                    number: 1,
                    title: "Requirement Analysis",
                    description: "Understanding your business needs and goals.",
                },
                {
                    number: 2,
                    title: "Design & Prototyping",
                    description: "Creating wireframes and prototypes.",
                },
                {
                    number: 3,
                    title: "Development",
                    description: "Building the enterprise solution with the latest technologies.",
                },
                {
                    number: 4,
                    title: "Testing",
                    description: "Ensuring the solution is bug-free and performs well.",
                },
                {
                    number: 5,
                    title: "Deployment",
                    description: "Deploying the solution to your environment.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "ERP Platforms",
                    items: ["SAP", "Oracle", "Microsoft Dynamics"],
                },
                {
                    name: "CRM Platforms",
                    items: ["Salesforce", "HubSpot", "Zoho CRM"],
                },
                {
                    name: "Cloud Platforms",
                    items: ["AWS", "Google Cloud", "Azure"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Enterprise",
                title: "ERP Systems",
                description: "Comprehensive ERP solutions for resource management",
                slug: "erp-systems",
            },
            {
                icon: "Enterprise",
                title: "CRM Solutions",
                description: "Customer relationship management systems",
                slug: "crm-solutions",
            },
            {
                icon: "Enterprise",
                title: "Business Intelligence",
                description: "Data-driven insights for decision-making",
                slug: "business-intelligence",
            },
            {
                icon: "Enterprise",
                title: "Cloud Solutions",
                description: "Scalable cloud infrastructure for your business",
                slug: "cloud-solutions",
            },
        ],
        whyChooseUs: [
            "Expert enterprise developers",
            "Custom solutions tailored to your needs",
            "Robust and scalable architecture",
            "Comprehensive support",
            "Ongoing support and maintenance",
        ],
    },
    "erp-systems": {
        id: "erp-systems",
        title: "ERP Systems",
        subtitle: "Comprehensive ERP Solutions",
        description:
            "Our ERP systems provide comprehensive solutions for efficient resource management and business operations.",
        image: "/services/erp-systems.webp",
        keyFeatures: [
            {
                title: "Custom ERP Solutions",
                description: "Tailored ERP systems for your business needs",
            },
            {
                title: "Integration",
                description: "Seamless integration with existing systems",
            },
            {
                title: "Scalable Architecture",
                description: "Solutions that grow with your business",
            },
            {
                title: "Real-Time Analytics",
                description: "Data-driven insights for informed decision-making",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our ERP Process",
            steps: [
                {
                    number: 1,
                    title: "Requirement Analysis",
                    description: "Understanding your business needs and goals.",
                },
                {
                    number: 2,
                    title: "Design & Prototyping",
                    description: "Creating wireframes and prototypes.",
                },
                {
                    number: 3,
                    title: "Development",
                    description: "Building the ERP system with the latest technologies.",
                },
                {
                    number: 4,
                    title: "Testing",
                    description: "Ensuring the system is bug-free and performs well.",
                },
                {
                    number: 5,
                    title: "Deployment",
                    description: "Deploying the system to your environment.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "ERP Platforms",
                    items: ["SAP", "Oracle", "Microsoft Dynamics"],
                },
                {
                    name: "Database",
                    items: ["MySQL", "PostgreSQL", "MongoDB"],
                },
                {
                    name: "Cloud Platforms",
                    items: ["AWS", "Google Cloud", "Azure"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Enterprise",
                title: "Enterprise Solutions",
                description: "Comprehensive Enterprise Software Services",
                slug: "enterprise-solutions",
            },
            {
                icon: "Enterprise",
                title: "CRM Solutions",
                description: "Customer relationship management systems",
                slug: "crm-solutions",
            },
            {
                icon: "Enterprise",
                title: "Business Intelligence",
                description: "Data-driven insights for decision-making",
                slug: "business-intelligence",
            },
            {
                icon: "Enterprise",
                title: "Cloud Solutions",
                description: "Scalable cloud infrastructure for your business",
                slug: "cloud-solutions",
            },
        ],
        whyChooseUs: [
            "Expert ERP developers",
            "Custom solutions tailored to your needs",
            "Robust and scalable architecture",
            "Comprehensive support",
            "Ongoing support and maintenance",
        ],
    },
    "crm-solutions": {
        id: "crm-solutions",
        title: "CRM Solutions",
        subtitle: "Customer Relationship Management Systems",
        description:
            "Our CRM solutions provide comprehensive systems to enhance customer engagement and relationship management.",
        image: "/services/crm-solutions.webp",
        keyFeatures: [
            {
                title: "Custom CRM Solutions",
                description: "Tailored CRM systems for your business needs",
            },
            {
                title: "Integration",
                description: "Seamless integration with existing systems",
            },
            {
                title: "Scalable Architecture",
                description: "Solutions that grow with your business",
            },
            {
                title: "Real-Time Analytics",
                description: "Data-driven insights for informed decision-making",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our CRM Process",
            steps: [
                {
                    number: 1,
                    title: "Requirement Analysis",
                    description: "Understanding your business needs and goals.",
                },
                {
                    number: 2,
                    title: "Design & Prototyping",
                    description: "Creating wireframes and prototypes.",
                },
                {
                    number: 3,
                    title: "Development",
                    description: "Building the CRM system with the latest technologies.",
                },
                {
                    number: 4,
                    title: "Testing",
                    description: "Ensuring the system is bug-free and performs well.",
                },
                {
                    number: 5,
                    title: "Deployment",
                    description: "Deploying the system to your environment.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "CRM Platforms",
                    items: ["Salesforce", "HubSpot", "Zoho CRM"],
                },
                {
                    name: "Database",
                    items: ["MySQL", "PostgreSQL", "MongoDB"],
                },
                {
                    name: "Cloud Platforms",
                    items: ["AWS", "Google Cloud", "Azure"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Enterprise",
                title: "Enterprise Solutions",
                description: "Comprehensive Enterprise Software Services",
                slug: "enterprise-solutions",
            },
            {
                icon: "Enterprise",
                title: "ERP Systems",
                description: "Comprehensive ERP solutions for resource management",
                slug: "erp-systems",
            },
            {
                icon: "Enterprise",
                title: "Business Intelligence",
                description: "Data-driven insights for decision-making",
                slug: "business-intelligence",
            },
            {
                icon: "Enterprise",
                title: "Cloud Solutions",
                description: "Scalable cloud infrastructure for your business",
                slug: "cloud-solutions",
            },
        ],
        whyChooseUs: [
            "Expert CRM developers",
            "Custom solutions tailored to your needs",
            "Robust and scalable architecture",
            "Comprehensive support",
            "Ongoing support and maintenance",
        ],
    },
    "business-intelligence": {
        id: "business-intelligence",
        title: "Business Intelligence",
        subtitle: "Data-Driven Insights for Decision-Making",
        description:
            "Our business intelligence services provide data-driven insights to enhance decision-making and business operations.",
        image: "/services/business-intelligence.webp",
        keyFeatures: [
            {
                title: "Data Visualization",
                description: "Visualizing data for easy interpretation",
            },
            {
                title: "Dashboard Development",
                description: "Creating interactive dashboards for real-time insights",
            },
            {
                title: "Data Integration",
                description: "Integrating data from multiple sources",
            },
            {
                title: "Predictive Analytics",
                description: "Forecasting future trends and behaviors",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our BI Process",
            steps: [
                {
                    number: 1,
                    title: "Requirement Analysis",
                    description: "Understanding your business needs and goals.",
                },
                {
                    number: 2,
                    title: "Data Collection",
                    description: "Gathering and preparing data for analysis.",
                },
                {
                    number: 3,
                    title: "Dashboard Development",
                    description: "Creating interactive dashboards for insights.",
                },
                {
                    number: 4,
                    title: "Testing",
                    description: "Ensuring the dashboards are accurate and reliable.",
                },
                {
                    number: 5,
                    title: "Deployment",
                    description: "Deploying the dashboards to your environment.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "BI Tools",
                    items: ["Tableau", "Power BI", "Looker"],
                },
                {
                    name: "Data Processing",
                    items: ["Pandas", "NumPy"],
                },
                {
                    name: "Cloud Platforms",
                    items: ["AWS", "Google Cloud", "Azure"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Enterprise",
                title: "Enterprise Solutions",
                description: "Comprehensive Enterprise Software Services",
                slug: "enterprise-solutions",
            },
            {
                icon: "Enterprise",
                title: "ERP Systems",
                description: "Comprehensive ERP solutions for resource management",
                slug: "erp-systems",
            },
            {
                icon: "Enterprise",
                title: "CRM Solutions",
                description: "Customer relationship management systems",
                slug: "crm-solutions",
            },
            {
                icon: "Enterprise",
                title: "Cloud Solutions",
                description: "Scalable cloud infrastructure for your business",
                slug: "cloud-solutions",
            },
        ],
        whyChooseUs: [
            "Expert BI developers",
            "Custom solutions tailored to your needs",
            "Data-driven insights",
            "Scalable architecture",
            "Ongoing support and maintenance",
        ],
    },
    "cloud-solutions": {
        id: "cloud-solutions",
        title: "Cloud Solutions",
        subtitle: "Scalable Cloud Infrastructure",
        description:
            "Our cloud solutions provide scalable infrastructure to enhance your business operations and reduce costs.",
        image: "/services/cloud-solutions.webp",
        keyFeatures: [
            {
                title: "Cloud Migration",
                description: "Seamless migration to cloud platforms",
            },
            {
                title: "Infrastructure Management",
                description: "Managing and optimizing cloud infrastructure",
            },
            {
                title: "Security and Compliance",
                description: "Ensuring data security and regulatory compliance",
            },
            {
                title: "Cost Optimization",
                description: "Reducing costs with efficient cloud solutions",
            },
            {
                title: "Ongoing Support",
                description: "Continuous updates and maintenance",
            },
        ],
        process: {
            title: "Our Cloud Process",
            steps: [
                {
                    number: 1,
                    title: "Requirement Analysis",
                    description: "Understanding your business needs and goals.",
                },
                {
                    number: 2,
                    title: "Design & Prototyping",
                    description: "Creating wireframes and prototypes.",
                },
                {
                    number: 3,
                    title: "Migration",
                    description: "Migrating systems to the cloud.",
                },
                {
                    number: 4,
                    title: "Testing",
                    description: "Ensuring the cloud infrastructure is secure and reliable.",
                },
                {
                    number: 5,
                    title: "Deployment",
                    description: "Deploying the cloud infrastructure to your environment.",
                },
            ],
        },
        technologies: {
            title: "Technologies We Use",
            categories: [
                {
                    name: "Cloud Platforms",
                    items: ["AWS", "Google Cloud", "Azure"],
                },
                {
                    name: "Security Tools",
                    items: ["Cloudflare", "AWS Shield", "Azure Security Center"],
                },
                {
                    name: "Management Tools",
                    items: ["Terraform", "Kubernetes", "Docker"],
                },
            ],
        },
        specializedServices: [
            {
                icon: "Enterprise",
                title: "Enterprise Solutions",
                description: "Comprehensive Enterprise Software Services",
                slug: "enterprise-solutions",
            },
            {
                icon: "Enterprise",
                title: "ERP Systems",
                description: "Comprehensive ERP solutions for resource management",
                slug: "erp-systems",
            },
            {
                icon: "Enterprise",
                title: "CRM Solutions",
                description: "Customer relationship management systems",
                slug: "crm-solutions",
            },
            {
                icon: "Enterprise",
                title: "Business Intelligence",
                description: "Data-driven insights for decision-making",
                slug: "business-intelligence",
            },
        ],
        whyChooseUs: [
            "Expert cloud developers",
            "Custom solutions tailored to your needs",
            "Scalable and secure infrastructure",
            "Cost-effective solutions",
            "Ongoing support and maintenance",
        ],
    },
    // BPO Services
    "data-entry": {
        "id": "data-entry",
        "title": "Data Entry Services",
        "subtitle": "Accurate, Efficient, and Reliable Data Entry Solutions",
        "description": "Our top-notch data entry services streamline your data management processes, ensuring every detail is captured and organized flawlessly. Leveraging cutting-edge technology and meticulous attention to detail, our dedicated team delivers fast and reliable online and offline data entry solutions.",
        "image": "/services/data-entry.webp",
        "keyFeatures": [
            {
                "title": "High Accuracy",
                "description": "Proven track record of maintaining 99% data entry accuracy."
            },
            {
                "title": "Time Efficiency",
                "description": "Achieve up to 50% reduction in data processing time."
            },
            {
                "title": "Online Data Entry",
                "description": "We specialize in capturing and organizing data from online forms, websites, databases, and legal documents including case details, court forms, divorce forms, arbitration and litigation forms, and immigration forms. We also digitize business-critical documents like real estate records, insurance claims, legislation, import/export documentation, and contracts such as MOUs and partnership deeds, as well as manage mailing lists and labeling tasks."
            },
            {
                "title": "Offline Data Entry",
                "description": "Precise handling of offline data including transcribing handwritten documents, inputting customer/product data, extracting data from scanned images/documents and audio recordings, and converting data between formats."
            },
            {
                "title": "Cost-Effective",
                "description": "Providing cost-effective and timely data entry services."
            },
            {
                "title": "Latest Technology",
                "description": "Utilizing the latest technology to ensure world-class data entry services."
            }
        ],
        "process": {
            "title": "Our Data Entry Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Data Collection",
                    "description": "Gathering data from various online and offline sources."
                },
                {
                    "number": 2,
                    "title": "Data Entry",
                    "description": "Accurately inputting data into the required systems or formats."
                },
                {
                    "number": 3,
                    "title": "Quality Check",
                    "description": "Implementing rigorous quality checks to ensure 99% accuracy."
                },
                {
                    "number": 4,
                    "title": "Data Processing",
                    "description": "Organizing and processing the entered data as per requirements."
                },
                {
                    "number": 5,
                    "title": "Delivery & Reporting",
                    "description": "Delivering the processed data and providing necessary reports."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Data Entry Software",
                    "items": ["ABBYY FineReader", "Kofax Capture", "UiPath", "Automation Anywhere"]
                },
                {
                    "name": "Database Management",
                    "items": ["MySQL", "PostgreSQL", "Microsoft SQL Server"]
                },
                {
                    "name": "Cloud Platforms",
                    "items": ["Google Cloud Platform", "Amazon Web Services", "Microsoft Azure"]
                },
                {
                    "name": "Spreadsheet Software",
                    "items": ["Microsoft Excel", "Google Sheets"]
                }
            ]
        },
        "specializedServices": [
            {
                "icon": "FolderOpen",
                "title": "Online Data Entry",
                "description": "Efficient data entry from various online sources.",
                "slug": "online-data-entry"
            },
            {
                "icon": "FileText",
                "title": "Offline Data Entry",
                "description": "Accurate data entry from physical documents and non-digital formats.",
                "slug": "offline-data-entry"
            },
            {
                "icon": "Scale",
                "title": "Legal Data Management",
                "description": "Specialized data entry for legal documents and forms.",
                "slug": "legal-data-management"
            },
            {
                "icon": "FileSearch",
                "title": "Document Digitization",
                "description": "Converting physical documents into digital formats.",
                "slug": "document-digitization"
            },
            {
                "icon": "Label",
                "title": "Mailing and Labeling",
                "description": "Processing and managing mailing lists and labels.",
                "slug": "mailing-labeling"
            }
        ],
        "whyChooseUs": [
            "Top data entry service BPO company in USA and Europe.",
            "Dedicated skilled team ensures cost-effective and timely service.",
            "Proven track record of 99% accuracy.",
            "Up to 50% reduction in data processing time.",
            "Commitment to world-class service and the use of the latest technology.",
            "Tailored solutions for both online and offline data entry needs."
        ]
    },

    "online-data-entry": {
        "id": "online-data-entry",
        "title": "Online Data Entry Services",
        "subtitle": "Fast, Accurate, and Cloud-Compatible Data Entry Solutions",
        "description": "As a leading BPO service provider, our online data entry solutions are tailored to meet your specific business needs. Our skilled team excels at capturing and organizing data from a wide range of online sources in any operating system or database. From legal documentation to web forms and databases, we ensure your data is handled with utmost accuracy and confidentiality.",
        "image": "/services/online-data-entry.webp",
        "keyFeatures": [
            {
                "title": "Legal Data Management",
                "description": "Data entry for case details, court forms, divorce records, arbitration and litigation forms, and immigration documents."
            },
            {
                "title": "Document Digitization and Management",
                "description": "Digitization of real estate records, insurance claim files, legislation scans, import/export documents, and business contracts like MOUs and partnership deeds."
            },
            {
                "title": "Web and Database Entry",
                "description": "Accurate and structured entry of information from online forms, websites, and cloud databases."
            },
            {
                "title": "Mailing and Labeling Services",
                "description": "Data entry for mailing lists and creation of accurate address labels."
            },
            {
                "title": "Cross-Platform Compatibility",
                "description": "Seamless data processing across all operating systems and database environments."
            }
        ],
        "process": {
            "title": "Our Online Data Entry Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Requirement Analysis",
                    "description": "Understanding your online data sources, platforms, and business goals."
                },
                {
                    "number": 2,
                    "title": "Data Capture",
                    "description": "Gathering data from specified websites, online forms, and databases."
                },
                {
                    "number": 3,
                    "title": "Data Entry & Validation",
                    "description": "Entering data with real-time validation and consistency checks."
                },
                {
                    "number": 4,
                    "title": "Quality Review",
                    "description": "Reviewing all data entries for accuracy, completeness, and formatting."
                },
                {
                    "number": 5,
                    "title": "Secure Delivery",
                    "description": "Delivering final datasets in the required format securely and on time."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Web Scraping & Entry Tools",
                    "items": ["UiPath", "Automation Anywhere", "Octoparse", "Import.io"]
                },
                {
                    "name": "Database Platforms",
                    "items": ["MySQL", "PostgreSQL", "MongoDB", "Microsoft SQL Server"]
                },
                {
                    "name": "Cloud Integration",
                    "items": ["Google Sheets", "Microsoft Excel Online", "Zapier", "Google Cloud Functions"]
                },
                {
                    "name": "Security & Compliance",
                    "items": ["SSL Encryption", "GDPR Tools", "Two-Factor Authentication"]
                }
            ]
        },
        "specializedServices": [
            {
                "icon": "Scale",
                "title": "Legal Data Entry",
                "description": "Precise handling of legal forms and documents from online sources.",
                "slug": "legal-data-entry"
            },
            {
                "icon": "FileSearch",
                "title": "Digital Document Management",
                "description": "Digitization and structured input of scanned or online documents.",
                "slug": "digital-doc-management"
            },
            {
                "icon": "Globe",
                "title": "Web Forms & Cloud Entry",
                "description": "Accurate entry from web forms, platforms, or user-submitted data.",
                "slug": "web-cloud-entry"
            },
            {
                "icon": "Label",
                "title": "Mailing List Entry",
                "description": "Clean and structured mailing list data entry and label formatting.",
                "slug": "mailing-list-entry"
            }
        ],
        "whyChooseUs": [
            "Specialized in online data entry across industries and platforms.",
            "Ability to handle structured and unstructured web-based data.",
            "Proven speed and accuracy with every project.",
            "Flexible pricing with a commitment to data confidentiality.",
            "Top-tier BPO service provider trusted across the USA and Europe.",
            "Real-time collaboration and secure delivery options available."
        ]
    }
    , "offline-data-entry": {
        "id": "offline-data-entry",
        "title": "Offline Data Entry Services",
        "subtitle": "Accurate, Secure, and Tailored Offline Data Processing",
        "description": "We understand the value of accurate data management for your business. Our offline data entry services are designed to meet your unique requirements with precision, handling your offline data needs and providing you with reliable and actionable insights for your operations.",
        "image": "/services/offline-data-entry.webp",
        "keyFeatures": [
            {
                "title": "Handwritten Document Transcription",
                "description": "Accurate conversion of handwritten materials into structured digital formats."
            },
            {
                "title": "Database Entry",
                "description": "Input of customer, product, or transactional data into your preferred database."
            },
            {
                "title": "Scanned Document Processing",
                "description": "Extracting and entering data from scanned images, PDFs, and other non-editable formats."
            },
            {
                "title": "Audio-Based Data Entry",
                "description": "Manual data entry from voice recordings, interviews, or non-text sources."
            },
            {
                "title": "Data Conversion",
                "description": "Reformatting and converting data across formats such as Excel, CSV, Word, or custom structures."
            }
        ],
        "process": {
            "title": "Our Offline Data Entry Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Material Collection",
                    "description": "Receiving physical or digital documents and understanding the entry requirements."
                },
                {
                    "number": 2,
                    "title": "Data Entry Execution",
                    "description": "Entering data from source documents into the requested digital format or system."
                },
                {
                    "number": 3,
                    "title": "Accuracy Verification",
                    "description": "Cross-verifying entries with source documents to ensure consistency and accuracy."
                },
                {
                    "number": 4,
                    "title": "Data Formatting",
                    "description": "Structuring the entered data for easy use and integration."
                },
                {
                    "number": 5,
                    "title": "Delivery",
                    "description": "Submitting the finalized data securely in your desired format and timeline."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Scanning & OCR Tools",
                    "items": ["ABBYY FineReader", "Adobe Acrobat Pro", "Readiris", "Tesseract OCR"]
                },
                {
                    "name": "Database Platforms",
                    "items": ["Microsoft Access", "MySQL", "SQLite", "PostgreSQL"]
                },
                {
                    "name": "File Format Tools",
                    "items": ["Microsoft Excel", "LibreOffice", "Google Sheets", "CSV Editors"]
                },
                {
                    "name": "Audio Processing",
                    "items": ["Audacity", "Otter.ai", "Express Scribe"]
                }
            ]
        },
        "specializedServices": [
            {
                "icon": "FileText",
                "title": "Handwritten to Digital",
                "description": "Transcription of handwritten records into digital formats.",
                "slug": "handwritten-transcription"
            },
            {
                "icon": "Database",
                "title": "Customer/Product Data Entry",
                "description": "Offline input of structured data into databases.",
                "slug": "customer-data-entry"
            },
            {
                "icon": "Image",
                "title": "Scanned Document Processing",
                "description": "Data extraction and entry from scanned files and image formats.",
                "slug": "scanned-document-entry"
            },
            {
                "icon": "Mic",
                "title": "Audio-Based Entry",
                "description": "Manual entry from audio recordings or speech-to-text output.",
                "slug": "audio-data-entry"
            },
            {
                "icon": "Repeat",
                "title": "Data Format Conversion",
                "description": "Transforming data from one format to another for compatibility.",
                "slug": "data-format-conversion"
            }
        ],
        "whyChooseUs": [
            "Expertise in handling complex offline data entry projects.",
            "Secure handling of sensitive documents and information.",
            "Dedicated team for manual data verification and QA.",
            "Flexible delivery options based on your preferred format.",
            "Trusted by clients across the USA and Europe for accuracy and speed.",
            "Proven process for transforming physical inputs into digital value."
        ]
    },
    "data-processing": {
        "id": "data-processing",
        "title": "Data Processing Services",
        "subtitle": "Accelerate Decision-Making with Expert Data Processing",
        "description": "At Acote BPO, one of the top data processing BPO companies in the USA and Europe, we help you unlock the power of data-driven insights. We specialize in transforming raw data into meaningful information using advanced algorithms, data visualization, and statistical analysis. Our services ensure up to 95% accuracy and up to 40% faster processing time to help you make prompt, informed business decisions.",
        "image": "/services/data-processing.webp",
        "keyFeatures": [
            {
                "title": "Data Accuracy",
                "description": "Achieve up to 95% accuracy in your data analysis and processing."
            },
            {
                "title": "Faster Turnaround",
                "description": "Experience up to 40% reduction in data processing time."
            },
            {
                "title": "Advanced Analytics",
                "description": "Leverage advanced statistical and visualization tools for better insights."
            }
        ],
        "process": {
            "title": "Our Data Processing Workflow",
            "steps": [
                {
                    "number": 1,
                    "title": "Data Collection",
                    "description": "Gathering raw data from various digital and physical sources."
                },
                {
                    "number": 2,
                    "title": "Cleansing & Validation",
                    "description": "Removing inconsistencies and validating data for processing."
                },
                {
                    "number": 3,
                    "title": "Analysis & Summarization",
                    "description": "Applying algorithms and techniques to summarize and structure data."
                },
                {
                    "number": 4,
                    "title": "Visualization & Reporting",
                    "description": "Generating reports and visual dashboards from processed data."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Data Processing Tools",
                    "items": ["Apache Hadoop", "Talend", "KNIME", "RapidMiner"]
                },
                {
                    "name": "Data Visualization",
                    "items": ["Tableau", "Power BI", "Google Data Studio"]
                },
                {
                    "name": "Statistical Analysis",
                    "items": ["R", "Python (Pandas, NumPy)", "SPSS"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Top data processing BPO company in USA and Europe.",
            "Highly skilled team ensuring precision and insight.",
            "Tailored solutions for large-scale data processing needs.",
            "Secure handling and confidentiality of business-critical data."
        ]
    }
    ,
    "forms-processing-services": {
        "id": "forms-processing-services",
        "title": "Forms Processing Services",
        "subtitle": "Digitize and Structure Form Data Accurately",
        "description": "We specialize in the extraction and digitization of data from various types of forms such as surveys, applications, questionnaires, invoices, and other structured documents. Using a combination of advanced technologies and skilled professionals, Acote BPO delivers efficient and highly accurate forms processing services tailored to your needs.",
        "image": "/services/forms-processing.webp",
        "keyFeatures": [
            {
                "title": "Form Type Coverage",
                "description": "Supports a wide range of forms including surveys, applications, questionnaires, and invoices."
            },
            {
                "title": "Structured Data Output",
                "description": "Accurately digitizes handwritten or printed forms into structured digital formats."
            },
            {
                "title": "Automation Integration",
                "description": "Supports automated workflows with OCR and machine learning tools to speed up processing."
            }
        ],
        "process": {
            "title": "Our Forms Processing Workflow",
            "steps": [
                {
                    "number": 1,
                    "title": "Form Collection",
                    "description": "Receiving scanned or physical forms from clients in various formats."
                },
                {
                    "number": 2,
                    "title": "Data Extraction",
                    "description": "Using manual and automated methods to extract relevant fields."
                },
                {
                    "number": 3,
                    "title": "Data Validation",
                    "description": "Verifying extracted information for accuracy and completeness."
                },
                {
                    "number": 4,
                    "title": "Structured Output Delivery",
                    "description": "Delivering cleaned, structured data in client-specified formats."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "OCR & ICR Tools",
                    "items": ["ABBYY FlexiCapture", "Kofax", "Adobe Acrobat Pro", "Tesseract OCR"]
                },
                {
                    "name": "Form Processing Platforms",
                    "items": ["Formstack", "Google Forms", "Typeform", "JotForm"]
                },
                {
                    "name": "Data Output Formats",
                    "items": ["Excel", "CSV", "JSON", "SQL Databases"]
                }
            ]
        },
        "specializedServices": [
            {
                "icon": "FileText",
                "title": "Invoice Form Processing",
                "description": "Accurate capture and categorization of invoice data.",
                "slug": "invoice-form-processing"
            },
            {
                "icon": "Edit3",
                "title": "Survey and Feedback Forms",
                "description": "Digitizing and structuring large volumes of survey responses.",
                "slug": "survey-feedback-processing"
            },
            {
                "icon": "BookOpen",
                "title": "Application Forms",
                "description": "Efficient data entry and validation of application forms.",
                "slug": "application-form-entry"
            }
        ],
        "whyChooseUs": [
            "Advanced OCR and automation tools ensure speed and accuracy.",
            "Capability to handle high-volume form processing.",
            "Customized output formats tailored to client systems.",
            "Dedicated form processing specialists for quality control.",
            "Secure handling of sensitive form content."
        ]
    }
    ,
    "data-cleansing": {
        "id": "data-cleansing",
        "title": "Data Cleansing Services",
        "subtitle": "Enhance Data Quality, Reliability, and Consistency",
        "description": "At Acote BPO, we understand the critical importance of clean and accurate data for your business success. Our data cleansing services eliminate inconsistencies, errors, and redundancies from your datasets to ensure they are accurate, up-to-date, and ready for use in decision-making. We tailor each project to meet your business needs and industry standards.",
        "image": "/services/data-cleansing.webp",
        "keyFeatures": [
            {
                "title": "Error Removal",
                "description": "Identify and eliminate duplicate entries, typos, formatting issues, and obsolete data."
            },
            {
                "title": "Standardization",
                "description": "Ensure consistency in naming conventions, data types, and field structures."
            },
            {
                "title": "Validation & Enrichment",
                "description": "Validate entries against trusted sources and enrich data with relevant information."
            }
        ],
        "process": {
            "title": "Our Data Cleansing Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Data Assessment",
                    "description": "Reviewing the existing dataset to detect inconsistencies, gaps, and inaccuracies."
                },
                {
                    "number": 2,
                    "title": "Cleaning Execution",
                    "description": "Using automated tools and manual review to correct and update data records."
                },
                {
                    "number": 3,
                    "title": "Standardization",
                    "description": "Applying formatting rules to ensure uniformity across all fields."
                },
                {
                    "number": 4,
                    "title": "Validation",
                    "description": "Cross-checking data against reference databases to verify accuracy."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Data Cleaning Tools",
                    "items": ["OpenRefine", "Trifacta Wrangler", "Talend Data Prep", "Data Ladder"]
                },
                {
                    "name": "Database Systems",
                    "items": ["MySQL", "Microsoft SQL Server", "PostgreSQL", "MongoDB"]
                },
                {
                    "name": "Scripting & Automation",
                    "items": ["Python (Pandas)", "Excel Macros", "Google Apps Script"]
                }
            ]
        },
        "specializedServices": [
            {
                "icon": "Filter",
                "title": "Duplicate Removal",
                "description": "Identify and remove duplicate records for clean data sets.",
                "slug": "duplicate-removal"
            },
            {
                "icon": "Wand2",
                "title": "Field Formatting",
                "description": "Consistent formatting for names, addresses, phone numbers, and more.",
                "slug": "field-formatting"
            },
            {
                "icon": "ShieldCheck",
                "title": "Data Validation",
                "description": "Cross-check data against trusted sources to ensure accuracy.",
                "slug": "data-validation"
            }
        ],
        "whyChooseUs": [
            "Ensures your data is accurate, clean, and analysis-ready.",
            "Reduces operational risks caused by incorrect data.",
            "Expertise in handling sensitive and high-volume datasets.",
            "Use of advanced tools for faster, more reliable results.",
            "Custom cleansing rules tailored to your industry needs."
        ]
    }
    ,
    "data-mining-extraction": {
        "id": "data-mining-extraction",
        "title": "Data Mining & Extraction Services",
        "subtitle": "Uncover Hidden Insights and Patterns in Your Data",
        "description": "At Acote BPO, we specialize in data mining and extraction services that help businesses uncover hidden patterns, trends, and valuable insights. Using advanced algorithms, machine learning techniques, and data science methodologies, we extract meaningful information from large, unstructured datasets to drive smarter decisions and fuel business growth.",
        "image": "/services/data-mining-extraction.webp",
        "keyFeatures": [
            {
                "title": "Pattern Recognition",
                "description": "Discover hidden trends, correlations, and behaviors from structured or unstructured data."
            },
            {
                "title": "Automated Extraction",
                "description": "Use intelligent bots and crawlers to collect data from documents, websites, and databases."
            },
            {
                "title": "Predictive Analysis",
                "description": "Leverage past data to forecast future outcomes and support proactive strategies."
            }
        ],
        "process": {
            "title": "Our Data Mining & Extraction Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Data Collection",
                    "description": "Identify and gather data from relevant internal or external sources."
                },
                {
                    "number": 2,
                    "title": "Preprocessing",
                    "description": "Clean and normalize data to prepare for mining and extraction."
                },
                {
                    "number": 3,
                    "title": "Mining & Pattern Discovery",
                    "description": "Apply machine learning and statistical models to uncover insights."
                },
                {
                    "number": 4,
                    "title": "Insight Delivery",
                    "description": "Present findings through reports or visual dashboards for easy understanding."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Data Mining Tools",
                    "items": ["RapidMiner", "Weka", "Orange", "KNIME"]
                },
                {
                    "name": "Programming & ML",
                    "items": ["Python (Scikit-learn, Pandas)", "R", "SQL", "BeautifulSoup"]
                },
                {
                    "name": "Data Sources",
                    "items": ["Web Scraping", "APIs", "Internal Databases", "Public Datasets"]
                }
            ]
        },
        "specializedServices": [
            {
                "icon": "SearchCheck",
                "title": "Web Data Extraction",
                "description": "Scraping valuable content from websites and online directories.",
                "slug": "web-data-extraction"
            },
            {
                "icon": "LineChart",
                "title": "Trend & Pattern Discovery",
                "description": "Analyzing data to reveal hidden trends and behaviors.",
                "slug": "pattern-discovery"
            },
            {
                "icon": "BrainCircuit",
                "title": "Predictive Modeling",
                "description": "Building models to forecast outcomes based on historical data.",
                "slug": "predictive-modeling"
            }
        ],
        "whyChooseUs": [
            "Deep expertise in data science and machine learning.",
            "Scalable solutions for big data mining and scraping tasks.",
            "Custom insight generation tailored to your goals.",
            "Ethical and secure data extraction methods.",
            "Fast turnaround with high-impact deliverables."
        ]
    },
    "data-verification": {
        "id": "data-verification",
        "title": "Data Verification Services",
        "subtitle": "Ensure Data Accuracy, Compliance, and Reliability",
        "description": "At Acote BPO, we recognize that accurate and reliable data is vital for making informed business decisions. Our data verification services include thorough checks to validate accuracy, consistency, and compliance with business rules and regulatory standards. We help you avoid costly errors by ensuring your data is trustworthy, up-to-date, and aligned with your operational needs.",
        "image": "/services/data-verification.webp",
        "keyFeatures": [
            {
                "title": "Accuracy Verification",
                "description": "Cross-check data entries against original sources or authoritative databases."
            },
            {
                "title": "Compliance Validation",
                "description": "Ensure data adheres to internal policies, industry standards, and regulations."
            },
            {
                "title": "Consistency Checks",
                "description": "Identify and resolve mismatches or conflicting entries within and across datasets."
            }
        ],
        "process": {
            "title": "Our Data Verification Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Requirement Gathering",
                    "description": "Understanding the scope, rules, and sources for data validation."
                },
                {
                    "number": 2,
                    "title": "Data Review",
                    "description": "Running automated and manual checks to identify inconsistencies."
                },
                {
                    "number": 3,
                    "title": "Cross-Validation",
                    "description": "Verifying records against reference databases or third-party sources."
                },
                {
                    "number": 4,
                    "title": "Flagging & Reporting",
                    "description": "Flagging issues and generating reports for corrections or approvals."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Validation Tools",
                    "items": ["Talend Data Quality", "Informatica", "Melissa Data", "Data Ladder"]
                },
                {
                    "name": "Reference Sources",
                    "items": ["APIs (e.g., Google, LinkedIn)", "CRM systems", "Government and Industry Databases"]
                },
                {
                    "name": "Custom Scripting",
                    "items": ["Python (Regex, Pandas)", "Excel VBA", "SQL Triggers"]
                }
            ]
        },
        "specializedServices": [
            {
                "icon": "ShieldCheck",
                "title": "Compliance Checks",
                "description": "Verifying compliance with GDPR, HIPAA, and other data standards.",
                "slug": "compliance-checks"
            },
            {
                "icon": "ListChecks",
                "title": "Address & Contact Validation",
                "description": "Validation of phone numbers, email addresses, and postal information.",
                "slug": "contact-verification"
            },
            {
                "icon": "Repeat2",
                "title": "Duplicate & Conflict Resolution",
                "description": "Identification and elimination of duplicate or conflicting data entries.",
                "slug": "conflict-resolution"
            }
        ],
        "whyChooseUs": [
            "Boost your decision-making with verified, reliable data.",
            "Avoid compliance issues and ensure regulation-ready datasets.",
            "Dedicated verification team with industry-specific expertise.",
            "Flexible reporting and integration with your systems.",
            "Trusted partner for large-scale data quality assurance."
        ]
    }
    ,
    "data-transformation": {
        "id": "data-transformation",
        "title": "Data Transformation & Conversion Services",
        "subtitle": "Standardize, Integrate, and Unlock Data Value",
        "description": "Discover the power of your valuable data assets with Acote BPO's specialized data transformation and conversion services. We seamlessly convert and restructure your data into standardized, enriched, and compatible formats. Whether you're consolidating databases, migrating systems, or preparing for analytics, we ensure data flows accurately and efficiently across platforms.",
        "image": "/services/data-transformation.webp",
        "keyFeatures": [
            {
                "title": "Format Conversion",
                "description": "Convert data between formats like CSV, Excel, XML, JSON, SQL, and more."
            },
            {
                "title": "Data Standardization",
                "description": "Unify naming conventions, units, structures, and formats for consistency."
            },
            {
                "title": "System Migration Support",
                "description": "Prepare and transform data for seamless system transitions and software upgrades."
            }
        ],
        "process": {
            "title": "Our Data Transformation Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Requirement Analysis",
                    "description": "Understanding source and target formats, platforms, and goals."
                },
                {
                    "number": 2,
                    "title": "Data Mapping",
                    "description": "Designing transformation rules and defining field relationships."
                },
                {
                    "number": 3,
                    "title": "Transformation Execution",
                    "description": "Applying formatting, conversions, and validations to the dataset."
                },
                {
                    "number": 4,
                    "title": "Output & Quality Check",
                    "description": "Delivering the converted data in desired format with validation and QA."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Transformation Tools",
                    "items": ["Talend", "Pentaho", "Microsoft Power Query", "Alteryx"]
                },
                {
                    "name": "Data Formats Supported",
                    "items": ["CSV", "XLSX", "JSON", "XML", "SQL", "TXT"]
                },
                {
                    "name": "Custom Scripting",
                    "items": ["Python (Pandas, NumPy)", "Excel Macros", "SQL Procedures"]
                }
            ]
        },
        "specializedServices": [
            {
                "icon": "Shuffle",
                "title": "Format Conversion",
                "description": "Transform data between multiple industry-standard formats.",
                "slug": "format-conversion"
            },
            {
                "icon": "Cog",
                "title": "Data Structuring",
                "description": "Organize unstructured or semi-structured data into clean, usable formats.",
                "slug": "data-structuring"
            },
            {
                "icon": "Database",
                "title": "Migration Support",
                "description": "Assist with system migrations by restructuring and validating data.",
                "slug": "migration-support"
            }
        ],
        "whyChooseUs": [
            "Seamless data migration and standardization for any business system.",
            "Advanced tools to ensure fast and accurate transformation.",
            "Support for multiple industries and data environments.",
            "Custom workflows to suit your unique transformation needs.",
            "World-class team ensuring zero data loss and full traceability."
        ]
    },
    "property-management": {
        "id": "property-management",
        "title": "Property Management Services",
        "subtitle": "Streamlined Solutions for Real Estate Efficiency",
        "description": "Acote BPO offers world-class property management BPO services in the USA and Europe, supporting real estate firms, landlords, and developers in managing back-office operations efficiently. We handle tenant communications, document management, maintenance coordination, legal compliance, and more—so you can focus on growing your business while we manage the details.",
        "image": "/services/property-management.webp",
        "keyFeatures": [
            {
                "title": "Full-Service Support",
                "description": "Comprehensive back-office solutions covering tenant support, documentation, and vendor management."
            },
            {
                "title": "Cost-Effective",
                "description": "Reduce expenses by up to 60% with scalable and efficient outsourcing."
            },
            {
                "title": "24/7 Availability",
                "description": "Around-the-clock support to meet business needs in any time zone."
            }
        ],
        "process": {
            "title": "Our Property Management Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Needs Assessment",
                    "description": "We evaluate your property management requirements and business structure."
                },
                {
                    "number": 2,
                    "title": "Service Allocation",
                    "description": "Assign skilled professionals to handle communication, documentation, and operations."
                },
                {
                    "number": 3,
                    "title": "Ongoing Management",
                    "description": "Continuously manage, monitor, and report on all delegated property management tasks."
                },
                {
                    "number": 4,
                    "title": "Reporting & Optimization",
                    "description": "Provide weekly, monthly, and quarterly reports to improve future operations."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Property Management Software",
                    "items": ["Buildium", "AppFolio", "Yardi", "Propertyware"]
                },
                {
                    "name": "Communication Platforms",
                    "items": ["Zendesk", "Freshdesk", "Intercom"]
                },
                {
                    "name": "Documentation Tools",
                    "items": ["Google Workspace", "DocuSign", "Dropbox"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Top property management BPO service company in the USA and Europe.",
            "Experts in tenant support, legal compliance, and vendor coordination.",
            "Reduce overhead costs and improve service quality.",
            "24/7 availability and scalable operations to match your business growth."
        ]
    }
    ,
    "customer-support": {
        "id": "customer-support",
        "title": "Customer Support Services",
        "subtitle": "Responsive Support for Tenants and Property Clients",
        "description": "Our property management customer support services include handling tenant inquiries, issue resolution, and round-the-clock assistance. We provide friendly, professional, and timely support that improves tenant satisfaction and operational efficiency for property managers and landlords.",
        "image": "/services/customer-support.webp",
        "keyFeatures": [
            {
                "title": "24/7 Support",
                "description": "Always-on support via phone, email, or chat for urgent and routine tenant needs."
            },
            {
                "title": "Multichannel Communication",
                "description": "Handle queries across phone, email, helpdesk, and messaging platforms."
            },
            {
                "title": "Issue Tracking",
                "description": "Track, escalate, and resolve support tickets efficiently."
            }
        ],
        "process": {
            "title": "Our Customer Support Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Inquiry Logging",
                    "description": "Capture tenant issues through all available communication channels."
                },
                {
                    "number": 2,
                    "title": "Resolution Path Assignment",
                    "description": "Assign the request to the relevant team or process for action."
                },
                {
                    "number": 3,
                    "title": "Follow-Up",
                    "description": "Ensure the issue is resolved and follow up with the tenant for satisfaction."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Helpdesk Software",
                    "items": ["Freshdesk", "Zoho Desk", "Zendesk"]
                },
                {
                    "name": "CRM & Messaging",
                    "items": ["HubSpot", "Intercom", "Twilio"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Professional tenant communication 24/7/365.",
            "Increased tenant satisfaction and retention.",
            "Integrated systems for tracking and resolving requests."
        ]
    }
    ,
    "vendor-management": {
        "id": "vendor-management",
        "title": "Vendor Management Services",
        "subtitle": "Reliable Partnerships for Property Maintenance and Projects",
        "description": "Our vendor management services ensure that all maintenance, repair, and renovation vendors are thoroughly vetted, managed, and evaluated for quality. From sourcing to payments, we handle it all—so you can focus on your tenants and growth.",
        "image": "/services/vendor-management.webp",
        "keyFeatures": [
            {
                "title": "Vetted Vendor Pool",
                "description": "Access to a network of trusted vendors across maintenance and repair categories."
            },
            {
                "title": "Performance Monitoring",
                "description": "Track vendor reliability, timeliness, and cost-effectiveness."
            },
            {
                "title": "Contract & Invoice Management",
                "description": "Manage all vendor-related documentation, billing, and compliance tasks."
            }
        ],
        "process": {
            "title": "Our Vendor Management Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Vendor Onboarding",
                    "description": "Vet and register vendors for property-specific needs."
                },
                {
                    "number": 2,
                    "title": "Task Assignment",
                    "description": "Assign jobs based on availability, rating, and cost-efficiency."
                },
                {
                    "number": 3,
                    "title": "Review & Payment",
                    "description": "Review completed work, gather feedback, and process payment securely."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Vendor Platforms",
                    "items": ["SAP Ariba", "Precoro", "Zoho Creator"]
                },
                {
                    "name": "Communication Tools",
                    "items": ["Slack", "Trello", "Asana"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Ensure vendor quality and reliability.",
            "Reduce overhead with centralized vendor coordination.",
            "Improve service speed and maintenance turnaround."
        ]
    }
    ,
    "utility-bill-management": {
        "id": "utility-bill-management",
        "title": "Utility & Bill Management Services",
        "subtitle": "On-Time Payments and Utility Tracking Made Easy",
        "description": "We manage all utility accounts tied to your rental properties, including timely bill payments, tenant coordination, and charge reconciliations. Our utility and bill management service reduces late fees, enhances transparency, and boosts operational efficiency.",
        "image": "/services/utility-bill-management.webp",
        "keyFeatures": [
            {
                "title": "Utility Monitoring",
                "description": "Track utility usage, billing cycles, and due dates efficiently."
            },
            {
                "title": "Payment Handling",
                "description": "Ensure all utility bills are paid on time and accurately."
            },
            {
                "title": "Reconciliation",
                "description": "Split utility charges fairly and transparently between landlord and tenant."
            }
        ],
        "process": {
            "title": "Our Utility Management Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Utility Registration",
                    "description": "Manage account details for water, gas, electricity, and internet services."
                },
                {
                    "number": 2,
                    "title": "Billing Oversight",
                    "description": "Track incoming invoices and schedule payments accordingly."
                },
                {
                    "number": 3,
                    "title": "Charge Reconciliation",
                    "description": "Allocate expenses based on lease terms or tenant usage."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Accounting & Billing",
                    "items": ["QuickBooks", "Xero", "Bill.com"]
                },
                {
                    "name": "Utility Portals",
                    "items": ["Conservice", "Utility Smart", "Resident Link"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Never miss a utility payment again.",
            "Reduce overhead and avoid penalties.",
            "Transparent reconciliation with tenants."
        ]
    }
    ,
    "legal-compliance-support": {
        "id": "legal-compliance-support",
        "title": "Legal Compliance Support Services",
        "subtitle": "Stay Legally Sound and Audit-Ready",
        "description": "Our legal compliance support ensures your real estate operations comply with all relevant laws, codes, and standards in the USA and Europe. From lease auditing and document reviews to regulatory assessments and contract updates, we help you operate with full confidence.",
        "image": "/services/lead-generation.webp",
        "keyFeatures": [
            {
                "title": "Audit Support",
                "description": "Review contracts, documents, and leases for legal compliance."
            },
            {
                "title": "Regulation Alignment",
                "description": "Ensure operations follow local and international real estate laws."
            },
            {
                "title": "Process Enhancement",
                "description": "Identify gaps and improve legal and ethical procedures."
            }
        ],
        "process": {
            "title": "Our Legal Compliance Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Document Collection",
                    "description": "Gather relevant leases, agreements, and policies."
                },
                {
                    "number": 2,
                    "title": "Compliance Review",
                    "description": "Conduct audits and evaluate compliance with applicable laws."
                },
                {
                    "number": 3,
                    "title": "Improvement Planning",
                    "description": "Recommend changes and updates to ensure full compliance."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Legal Management Tools",
                    "items": ["ContractWorks", "LexisNexis", "DocuSign CLM"]
                },
                {
                    "name": "Document Storage",
                    "items": ["Dropbox", "Google Drive", "SharePoint"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Avoid legal penalties and maintain operational transparency.",
            "Specialized knowledge in real estate compliance regulations.",
            "Detailed audit support and improvement planning."
        ]
    }
    ,
    "data-analytics": {
        "id": "data-analytics",
        "title": "Data & Analytics Services",
        "subtitle": "Unlock Business Intelligence. Empower Decision-Making.",
        "description": "Maximize the value of your data resources and enhance decision-making with Acote BPO's Data & Analytics services. From building your data foundation to applying advanced analytics and driving innovation, we help you transform raw data into actionable insights that fuel growth, efficiency, and profitability.",
        "image": "/services/data-analytics.webp",
        "keyFeatures": [
            {
                "title": "Build Your Data Foundation",
                "description": "Establish a reliable, structured, and governed data architecture to support advanced analytics and decision-making."
            },
            {
                "title": "Apply Advanced Analytics",
                "description": "Leverage predictive and prescriptive analytics to uncover trends, mitigate risks, and identify new opportunities."
            },
            {
                "title": "Improve Business Performance",
                "description": "Optimize operations, pricing, and marketing strategies across industries using deep analytics."
            },
            {
                "title": "Explore Innovation Opportunities",
                "description": "Tap into emerging technologies and data-driven experimentation to discover fresh growth strategies."
            }
        ],
        "process": {
            "title": "Our Analytics Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Data Strategy",
                    "description": "Define objectives and assess current data maturity."
                },
                {
                    "number": 2,
                    "title": "Infrastructure Setup",
                    "description": "Build scalable, secure, and governed data systems."
                },
                {
                    "number": 3,
                    "title": "Analytics Application",
                    "description": "Apply models to uncover insights, forecast trends, and optimize processes."
                },
                {
                    "number": 4,
                    "title": "Action & Innovation",
                    "description": "Drive transformation through insights and continuous data-driven experimentation."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Analytics Platforms",
                    "items": ["Power BI", "Tableau", "Google Looker", "Qlik Sense"]
                },
                {
                    "name": "Data Processing & ML",
                    "items": ["Python", "R", "Spark", "Azure ML", "BigQuery"]
                },
                {
                    "name": "Data Warehousing",
                    "items": ["Snowflake", "Redshift", "Google BigQuery", "Azure Synapse"]
                }
            ]
        },
        "specializedServices": [
            {
                "icon": "Database",
                "title": "Data Management",
                "description": "Organize, store, and govern enterprise data for accurate and scalable use.",
                "slug": "data-management"
            },
            {
                "icon": "BarChart3",
                "title": "Data Visualization",
                "description": "Bring your data to life through interactive dashboards and visual storytelling.",
                "slug": "data-visualization"
            },
            {
                "icon": "FileBarChart",
                "title": "Business Reporting",
                "description": "Deliver insights through structured, dynamic, and scheduled business reports.",
                "slug": "business-reporting"
            }
        ],
        "whyChooseUs": [
            "Unlock insights hidden in your data with predictive and prescriptive analytics.",
            "Experienced team across data engineering, science, and BI visualization.",
            "End-to-end solutions from data strategy to innovation exploration.",
            "Faster, smarter decision-making through accurate and actionable data.",
            "Future-focused analytics aligned with emerging business and tech trends."
        ]
    }
    ,
    "data-management": {
        "id": "data-management",
        "title": "Data Management Services",
        "subtitle": "Secure, Scalable, and Structured Data Foundations",
        "description": "At Acote BPO, our Data Management services help you establish a reliable and scalable foundation for all your data operations. We ensure your data is clean, structured, well-governed, and accessible across systems—empowering advanced analytics, compliance, and business continuity.",
        "image": "/services/data-management.webp",
        "keyFeatures": [
            {
                "title": "Data Architecture Design",
                "description": "Design modern, scalable data structures aligned with your business strategy."
            },
            {
                "title": "Data Governance",
                "description": "Enforce policies and standards to ensure data quality, consistency, and compliance."
            },
            {
                "title": "Data Integration",
                "description": "Seamlessly integrate data across multiple sources, formats, and environments."
            }
        ],
        "process": {
            "title": "Our Data Management Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Assessment",
                    "description": "Evaluate current data systems, sources, and usage."
                },
                {
                    "number": 2,
                    "title": "Architecture & Planning",
                    "description": "Design optimal data models and governance structures."
                },
                {
                    "number": 3,
                    "title": "Implementation",
                    "description": "Build, integrate, and migrate data into governed frameworks."
                },
                {
                    "number": 4,
                    "title": "Monitoring & Maintenance",
                    "description": "Continuously improve data quality, availability, and compliance."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Databases & Warehousing",
                    "items": ["MySQL", "PostgreSQL", "Snowflake", "Redshift"]
                },
                {
                    "name": "ETL & Integration",
                    "items": ["Apache NiFi", "Talend", "Azure Data Factory", "Informatica"]
                },
                {
                    "name": "Governance Tools",
                    "items": ["Collibra", "Alation", "Apache Atlas"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Establish a strong data foundation for business growth.",
            "Maintain governance and data quality at scale.",
            "Support cloud, hybrid, and on-prem environments.",
            "Enable seamless access and integration across platforms.",
            "Ensure compliance with industry and legal standards."
        ]
    }
    ,
    "data-visualization": {
        "id": "data-visualization",
        "title": "Data Visualization Services",
        "subtitle": "Turn Raw Data Into Clear, Actionable Insights",
        "description": "Acote BPO’s Data Visualization services transform complex datasets into visually compelling dashboards and reports that drive clarity and informed decision-making. We help you reveal trends, monitor KPIs, and make data easy to understand across your organization through interactive charts, graphs, and dashboards.",
        "image": "/services/data-visualization.webp",
        "keyFeatures": [
            {
                "title": "Interactive Dashboards",
                "description": "Dynamic dashboards built for real-time monitoring and decision support."
            },
            {
                "title": "Custom Visuals",
                "description": "Tailored charts, graphs, and visuals aligned to your business goals and audience."
            },
            {
                "title": "Multi-Source Integration",
                "description": "Visualize data aggregated from spreadsheets, databases, CRMs, ERPs, and APIs."
            }
        ],
        "process": {
            "title": "Our Visualization Workflow",
            "steps": [
                {
                    "number": 1,
                    "title": "Requirement Gathering",
                    "description": "Define business questions, users, and key performance indicators."
                },
                {
                    "number": 2,
                    "title": "Data Preparation",
                    "description": "Clean, transform, and model data for effective visualization."
                },
                {
                    "number": 3,
                    "title": "Dashboard Design",
                    "description": "Create visually engaging layouts with intuitive navigation."
                },
                {
                    "number": 4,
                    "title": "Deployment & Maintenance",
                    "description": "Publish dashboards and maintain updates as your business evolves."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "BI Tools",
                    "items": ["Power BI", "Tableau", "Looker", "Google Data Studio"]
                },
                {
                    "name": "Data Sources",
                    "items": ["Google Sheets", "Excel", "SQL Databases", "APIs"]
                },
                {
                    "name": "Languages & Libraries",
                    "items": ["D3.js", "Chart.js", "Python (Plotly, Seaborn)"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Turn your data into engaging stories that drive action.",
            "Boost stakeholder engagement with real-time visuals.",
            "Custom-tailored dashboards for every department or role.",
            "Seamless integration with all major data platforms.",
            "Expertise in visual best practices and user experience design."
        ]
    }
    ,
    "business-reporting": {
        "id": "business-reporting",
        "title": "Business Reporting Services",
        "subtitle": "Data-Driven Reports for Smarter Decisions",
        "description": "Acote BPO’s Business Reporting services transform raw and structured data into clear, strategic reports. Whether you need daily performance summaries, monthly financial dashboards, or customized analytics packs for stakeholders, we deliver timely, accurate, and actionable reports tailored to your business objectives.",
        "image": "/services/business-reporting.webp",
        "keyFeatures": [
            {
                "title": "Custom Report Development",
                "description": "We design business reports tailored to your KPIs, audience, and data sources."
            },
            {
                "title": "Scheduled & Automated Delivery",
                "description": "Get your reports daily, weekly, or monthly—automated to save time."
            },
            {
                "title": "Executive & Departmental Views",
                "description": "Segment reporting to meet the needs of leadership, finance, marketing, and operations."
            }
        ],
        "process": {
            "title": "Our Reporting Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Requirement Gathering",
                    "description": "Understand business goals, data types, and stakeholders involved."
                },
                {
                    "number": 2,
                    "title": "Report Design",
                    "description": "Define structure, visualizations, and KPIs based on user roles."
                },
                {
                    "number": 3,
                    "title": "Data Integration",
                    "description": "Connect to spreadsheets, databases, CRMs, and ERPs for real-time accuracy."
                },
                {
                    "number": 4,
                    "title": "Publishing & Scheduling",
                    "description": "Deliver reports via dashboards, PDFs, or email with scheduled automation."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Reporting Tools",
                    "items": ["Power BI", "Tableau", "Google Data Studio", "Crystal Reports"]
                },
                {
                    "name": "Data Sources",
                    "items": ["MySQL", "Salesforce", "Google Sheets", "Excel"]
                },
                {
                    "name": "Automation & Delivery",
                    "items": ["Zapier", "Microsoft Power Automate", "Google Apps Script"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Make informed decisions with precise, timely reports.",
            "Automated delivery reduces time and increases consistency.",
            "Custom formats and dashboards to suit any business role.",
            "Expert support from setup to delivery and ongoing optimization.",
            "Visual and data-rich formats that drive strategic action."
        ]
    }
    ,
    "accounting-bookkeeping": {
        "id": "accounting-bookkeeping",
        "title": "Accounting & Bookkeeping Services",
        "subtitle": "Reliable Financial Solutions for Global Businesses",
        "description": "At Acote BPO, we are your trusted financial partner, offering professional accounting and bookkeeping services to streamline your financial operations. From balance sheets to compliance management, we ensure every transaction is accurate, timely, and fully compliant—so you can focus on growing your business while we handle the numbers.",
        "image": "/services/accounting-bookkeeping.webp",
        "keyFeatures": [
            {
                "title": "Balance Sheets & P&L",
                "description": "Maintain accurate balance sheets and profit/loss statements for financial clarity."
            },
            {
                "title": "Payables & Receivables",
                "description": "Track, reconcile, and manage vendor payments and customer collections."
            },
            {
                "title": "Budget Forecasting",
                "description": "Plan ahead with data-driven insights and forecasting models."
            },
            {
                "title": "Financial Auditing",
                "description": "Ensure transparency and compliance through detailed financial audits."
            },
            {
                "title": "Tax Management",
                "description": "Compute and file tax payments and returns in compliance with local regulations."
            },
            {
                "title": "Reporting & KPIs",
                "description": "Receive weekly, monthly, and quarterly reports to monitor company health."
            },
            {
                "title": "Compliance",
                "description": "Ensure your financials meet legal and regulatory requirements with accurate closings."
            }
        ],
        "process": {
            "title": "Our Accounting Workflow",
            "steps": [
                {
                    "number": 1,
                    "title": "Requirement Gathering",
                    "description": "Understand your financial structure and bookkeeping needs."
                },
                {
                    "number": 2,
                    "title": "Transaction Recording",
                    "description": "Maintain accurate records of expenses, income, and cash flow."
                },
                {
                    "number": 3,
                    "title": "Reconciliation & Review",
                    "description": "Cross-verify accounts, track payments, and correct discrepancies."
                },
                {
                    "number": 4,
                    "title": "Compliance & Reporting",
                    "description": "Generate reports, manage closings, and ensure tax compliance."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Accounting Software",
                    "items": ["QuickBooks", "Xero", "FreshBooks", "Zoho Books"]
                },
                {
                    "name": "Payroll & Tax",
                    "items": ["Gusto", "ADP", "TaxJar"]
                },
                {
                    "name": "Reporting Tools",
                    "items": ["Microsoft Excel", "Power BI", "Google Sheets"]
                }
            ]
        },
        "specializedServices": [
            {
                "icon": "FileText",
                "title": "Accounting",
                "description": "Complete accounting services for financial health and audit readiness.",
                "slug": "accounting"
            },
            {
                "icon": "Notebook",
                "title": "Bookkeeping",
                "description": "Day-to-day tracking of expenses, income, and financial records.",
                "slug": "bookkeeping"
            }
        ],
        "whyChooseUs": [
            "Top accounting service BPO company in USA, Europe, UK, and Canada.",
            "Skilled and certified financial professionals at your service.",
            "24/7 availability and transparent processes.",
            "Regular reports to keep you informed—weekly, monthly, or quarterly.",
            "Cost-effective solution to streamline financial management and reduce overhead."
        ]
    }
    ,
    "accounting": {
        "id": "accounting",
        "title": "Accounting Services",
        "subtitle": "Professional Accounting to Empower Financial Decisions",
        "description": "Acote BPO provides comprehensive accounting services designed to simplify financial operations and ensure full regulatory compliance. Our certified experts handle everything from managing balance sheets and profit/loss statements to auditing and tax preparation—ensuring your finances are transparent, timely, and strategically aligned with your business goals.",
        "image": "/services/accounting.webp",
        "keyFeatures": [
            {
                "title": "Balance Sheet & P&L Management",
                "description": "Maintain accurate financial statements that reflect your company’s performance."
            },
            {
                "title": "Financial Auditing",
                "description": "Audit transactions and financial records to maintain transparency and trust."
            },
            {
                "title": "Tax Payments & Returns",
                "description": "Prepare and process taxes in accordance with local and international regulations."
            },
            {
                "title": "Compliance & Closings",
                "description": "Handle monthly, quarterly, and annual closings while ensuring legal compliance."
            },
            {
                "title": "Reporting & Analysis",
                "description": "Get insightful financial reports and KPI dashboards tailored to your business."
            }
        ],
        "process": {
            "title": "Our Accounting Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Onboarding & Planning",
                    "description": "Assess your financial framework and reporting requirements."
                },
                {
                    "number": 2,
                    "title": "Financial Tracking",
                    "description": "Record transactions and reconcile financial statements."
                },
                {
                    "number": 3,
                    "title": "Audit & Tax Preparation",
                    "description": "Verify records, prepare taxes, and conduct audits for accuracy."
                },
                {
                    "number": 4,
                    "title": "Reporting & Optimization",
                    "description": "Deliver accurate reports and offer advice for financial improvement."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Accounting Software",
                    "items": ["QuickBooks", "Xero", "Sage", "Zoho Books"]
                },
                {
                    "name": "Audit & Compliance Tools",
                    "items": ["Gusto", "ADP", "AuditFile"]
                },
                {
                    "name": "Visualization & Analysis",
                    "items": ["Power BI", "Excel", "Google Sheets"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Top accounting BPO service provider in USA and Europe.",
            "Certified accountants with years of industry experience.",
            "Compliant with international tax laws and financial reporting standards.",
            "24/7 support and detailed weekly, monthly, and quarterly reports.",
            "Cost-effective financial management with no compromise on quality."
        ]
    }
    ,
    "bookkeeping": {
        "id": "bookkeeping",
        "title": "Bookkeeping Services",
        "subtitle": "Accurate Daily Financial Tracking for Business Success",
        "description": "Acote BPO offers reliable bookkeeping services to help you maintain organized, up-to-date, and accurate financial records. From recording daily transactions to reconciling accounts and managing vendor payments, our team ensures that your books stay balanced—freeing you to focus on growing your business.",
        "image": "/services/bookkeeping.webp",
        "keyFeatures": [
            {
                "title": "Transaction Recording",
                "description": "Accurate daily entry of expenses, revenue, and financial activity."
            },
            {
                "title": "Bank Reconciliation",
                "description": "Ensure your bank and credit card statements match your records."
            },
            {
                "title": "Accounts Payable & Receivable",
                "description": "Track incoming and outgoing payments, billing, and collections."
            },
            {
                "title": "Expense Categorization",
                "description": "Organize and classify spending for budgeting and reporting."
            },
            {
                "title": "Monthly Financial Snapshots",
                "description": "Receive periodic reports on your company’s financial status and cash flow."
            }
        ],
        "process": {
            "title": "Our Bookkeeping Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Setup & Ledger Structuring",
                    "description": "Create chart of accounts and configure bookkeeping software."
                },
                {
                    "number": 2,
                    "title": "Daily Data Entry",
                    "description": "Input all financial activity with precision and timeliness."
                },
                {
                    "number": 3,
                    "title": "Reconciliation & Review",
                    "description": "Verify accounts and resolve discrepancies in statements."
                },
                {
                    "number": 4,
                    "title": "Reporting",
                    "description": "Generate financial summaries and reports for business insight."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Bookkeeping Software",
                    "items": ["QuickBooks", "Xero", "Wave", "Zoho Books"]
                },
                {
                    "name": "Bank Sync Tools",
                    "items": ["Plaid", "Yodlee", "Gusto"]
                },
                {
                    "name": "Spreadsheets & Docs",
                    "items": ["Excel", "Google Sheets", "Notion"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Accurate and timely bookkeeping handled by experts.",
            "Perfect for small businesses, startups, and global teams.",
            "Flexible weekly, monthly, or quarterly reporting options.",
            "Scalable solutions as your business grows.",
            "24/7 support with affordable and transparent pricing."
        ]
    }
    ,
    "ecommerce-services": {
        "id": "ecommerce-services",
        "title": "E-commerce Services",
        "subtitle": "Scale Your Online Business with Expert E-commerce BPO",
        "description": "Acote BPO is one of the top E-commerce service BPO companies in the USA and Europe. We help businesses streamline and scale their online operations through expert outsourcing. From order management and product catalog handling to customer support, we ensure smooth functioning of your e-commerce workflow so you can focus on growing your brand.",
        "image": "/services/ecommerce-services.webp",
        "keyFeatures": [
            {
                "title": "Order Management",
                "description": "End-to-end processing including inventory management, order fulfillment, and returns handling."
            },
            {
                "title": "Catalog Management",
                "description": "Data entry, classification, enrichment, and SEO-optimized product descriptions."
            },
            {
                "title": "Customer Support",
                "description": "24/7 multichannel customer service for inquiries, orders, refunds, and satisfaction."
            }
        ],
        "process": {
            "title": "Our E-commerce Service Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Requirement Assessment",
                    "description": "Identify the specific functions to be outsourced and align goals and KPIs."
                },
                {
                    "number": 2,
                    "title": "Team Deployment",
                    "description": "Assign dedicated resources with time zone advantage and industry expertise."
                },
                {
                    "number": 3,
                    "title": "Operational Execution",
                    "description": "Run your catalog, order processing, and support services via streamlined workflows."
                },
                {
                    "number": 4,
                    "title": "Monitoring & Reporting",
                    "description": "Provide weekly, monthly, and quarterly reports for transparency and optimization."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "E-commerce Platforms",
                    "items": ["Shopify", "WooCommerce", "Magento", "BigCommerce"]
                },
                {
                    "name": "Order & Inventory Tools",
                    "items": ["Orderhive", "ShipStation", "Zoho Inventory"]
                },
                {
                    "name": "Support & Communication",
                    "items": ["Zendesk", "Freshdesk", "Gorgias"]
                }
            ]
        },
        "specializedServices": [
            {
                "icon": "PackageCheck",
                "title": "Order Management",
                "description": "Seamless processing of orders from purchase to delivery and return.",
                "slug": "order-management"
            },
            {
                "icon": "LayoutGrid",
                "title": "Catalog Management",
                "description": "Organize, enrich, and optimize product listings for higher visibility.",
                "slug": "catalog-management"
            },
            {
                "icon": "Headphones",
                "title": "Customer Support",
                "description": "Multichannel support team for real-time customer satisfaction.",
                "slug": "ecommerce-customer-support"
            }
        ],
        "whyChooseUs": [
            "Top E-commerce BPO company in USA and Europe with global outreach.",
            "Dedicated teams for catalog, order, and customer service management.",
            "Highly skilled professionals delivering cost-effective, quality service.",
            "24/7/365 support and seamless scalability of operations.",
            "Comprehensive business insights via regular performance reports.",
            "Single point of contact for project management and accountability."
        ]
    }
    ,
    "order-management": {
        "id": "order-management",
        "title": "Order Management Services",
        "subtitle": "Streamline E-commerce Fulfillment from Purchase to Delivery",
        "description": "Acote BPO offers reliable and efficient Order Management services for e-commerce businesses across the USA and Europe. Our experienced team ensures that every stage of the order lifecycle—from inventory checks to fulfillment and returns—is executed with precision, providing a smooth shopping experience for your customers.",
        "image": "/services/order-management.webp",
        "keyFeatures": [
            {
                "title": "Order Processing",
                "description": "Fast and accurate processing of customer orders from your online store or platform."
            },
            {
                "title": "Inventory Coordination",
                "description": "Track and manage stock levels in real-time to avoid overselling or delays."
            },
            {
                "title": "Fulfillment & Shipping",
                "description": "Handle packaging, dispatching, and tracking of customer orders efficiently."
            },
            {
                "title": "Returns Management",
                "description": "Process and resolve returns or exchanges to maintain customer satisfaction."
            }
        ],
        "process": {
            "title": "Our Order Management Workflow",
            "steps": [
                {
                    "number": 1,
                    "title": "Order Capture",
                    "description": "Receive and validate order details from website, marketplace, or CRM."
                },
                {
                    "number": 2,
                    "title": "Inventory Confirmation",
                    "description": "Check stock levels and allocate products to the order."
                },
                {
                    "number": 3,
                    "title": "Fulfillment Execution",
                    "description": "Pick, pack, and ship the order with tracking information."
                },
                {
                    "number": 4,
                    "title": "Post-Sale Support",
                    "description": "Handle cancellations, returns, refunds, and order-related inquiries."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "E-commerce Platforms",
                    "items": ["Shopify", "Magento", "WooCommerce", "BigCommerce"]
                },
                {
                    "name": "Order Tools",
                    "items": ["Orderhive", "ShipStation", "Zoho Inventory", "Cin7"]
                },
                {
                    "name": "Shipping APIs",
                    "items": ["Shippo", "EasyPost", "AfterShip"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Faster, reliable order handling to boost customer satisfaction.",
            "Real-time inventory coordination reduces errors and delays.",
            "End-to-end fulfillment support including returns and refunds.",
            "24/7 coverage for global e-commerce operations.",
            "Transparent reporting and dedicated project management."
        ]
    }
    ,
    "catalog-management": {
        "id": "catalog-management",
        "title": "Catalog Management Services",
        "subtitle": "Organize, Optimize, and Enrich Your Product Listings",
        "description": "Acote BPO’s Catalog Management services help e-commerce businesses maintain accurate, compelling, and SEO-optimized product listings. From product data entry and enrichment to classification and content updates, we ensure your online catalog is structured for discovery, engagement, and conversions.",
        "image": "/services/catalog-management.webp",
        "keyFeatures": [
            {
                "title": "Product Data Entry",
                "description": "Accurate and consistent input of product details like name, price, SKUs, descriptions, and images."
            },
            {
                "title": "SEO-Optimized Descriptions",
                "description": "Enhance product visibility with keyword-rich content tailored to search engines and user behavior."
            },
            {
                "title": "Data Enrichment",
                "description": "Supplement missing product information with researched, verified details and attributes."
            },
            {
                "title": "Categorization & Classification",
                "description": "Organize products into structured categories using advanced tagging and taxonomy techniques."
            }
        ],
        "process": {
            "title": "Our Catalog Management Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Product Intake",
                    "description": "Receive product files, catalogs, or feeds for processing and review."
                },
                {
                    "number": 2,
                    "title": "Data Structuring",
                    "description": "Format and organize product information to align with platform standards."
                },
                {
                    "number": 3,
                    "title": "Optimization",
                    "description": "Apply keyword strategy, enrich data, and refine visuals for enhanced user experience."
                },
                {
                    "number": 4,
                    "title": "Upload & QA",
                    "description": "Upload listings to the store backend and perform final quality assurance checks."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "E-commerce Platforms",
                    "items": ["Shopify", "Magento", "WooCommerce", "Amazon Seller Central"]
                },
                {
                    "name": "Spreadsheet Tools",
                    "items": ["Google Sheets", "Excel", "Airtable"]
                },
                {
                    "name": "Product Feed Management",
                    "items": ["DataFeedWatch", "ShoppingFeeder", "Channable"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Boost search visibility with SEO-rich product content.",
            "Maintain up-to-date, complete, and accurate listings.",
            "Scale your catalog quickly with a trained product team.",
            "Reduce cart abandonment with improved product clarity.",
            "Fast turnaround with strict quality control procedures."
        ]
    }
    ,
    "back-office-support": {
        "id": "back-office-support",
        "title": "Back-Office Support Services",
        "subtitle": "Seamless Support for Smarter Business Operations",
        "description": "Acote BPO is one of the top Back-Office Support BPO companies in the USA and Europe, offering expert solutions to help businesses focus on growth. From payroll to content development, our services reduce administrative burden, improve accuracy, and enhance productivity. Let us handle the behind-the-scenes work while you concentrate on what matters most.",
        "image": "/services/back-office-support.webp",
        "keyFeatures": [
            {
                "title": "Painless Payroll",
                "description": "Save up to 30% in time managing payroll with accurate, timely employee payments."
            },
            {
                "title": "Invigorating Invoice & Payment",
                "description": "Streamline invoicing and payment processing to reduce payment cycles and boost cash flow."
            },
            {
                "title": "Email & Calendar Mastery",
                "description": "Save an average of 2 hours/day by outsourcing your inbox and schedule management."
            },
            {
                "title": "Research Wizards",
                "description": "Get accurate, deep-dive research for business reports, competitive analysis, and strategic planning."
            },
            {
                "title": "Flawless Proofreading",
                "description": "Ensure all documents and content are polished, professional, and error-free."
            }
        ],
        "process": {
            "title": "Our Back-Office Support Workflow",
            "steps": [
                {
                    "number": 1,
                    "title": "Needs Assessment",
                    "description": "Understand your pain points and identify the most impactful tasks to delegate."
                },
                {
                    "number": 2,
                    "title": "Team Allocation",
                    "description": "Assign specialists based on the complexity and scope of each back-office function."
                },
                {
                    "number": 3,
                    "title": "Task Execution",
                    "description": "Execute assigned tasks with precision, using streamlined workflows and tools."
                },
                {
                    "number": 4,
                    "title": "Reporting & Optimization",
                    "description": "Provide weekly, monthly, and quarterly reports with insights for process improvement."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Payroll & Accounting",
                    "items": ["Gusto", "QuickBooks", "Xero"]
                },
                {
                    "name": "Productivity Tools",
                    "items": ["Google Workspace", "Microsoft 365", "Calendly"]
                },
                {
                    "name": "Project Management",
                    "items": ["Trello", "Asana", "Slack"]
                }
            ]
        },
        "specializedServices": [
            {
                "icon": "BadgeDollarSign",
                "title": "Painless Payroll",
                "description": "Accurate, timely payroll processing handled by dedicated specialists.",
                "slug": "painless-payroll"
            },
            {
                "icon": "ReceiptText",
                "title": "Invigorating Invoice & Payment",
                "description": "Professional invoicing and payment follow-up to improve cash flow.",
                "slug": "invoice-payment"
            },
            {
                "icon": "CalendarClock",
                "title": "Email & Calendar Mastery",
                "description": "Inbox and schedule management that saves you time daily.",
                "slug": "email-calendar"
            },
            {
                "icon": "Search",
                "title": "Research Wizards",
                "description": "In-depth research and fact-checking for business reports and analysis.",
                "slug": "research-wizards"
            },
            {
                "icon": "FileCheck2",
                "title": "Flawless Proofreading",
                "description": "Error-free content reviews for professional and polished communication.",
                "slug": "proofreading"
            }
        ],
        "whyChooseUs": [
            "Top-rated Back-Office BPO company in USA and Europe.",
            "Highly skilled professionals with 24/7 accessibility.",
            "Save time and reduce costs by delegating repetitive administrative tasks.",
            "Scalable and tailored support to meet your business’s evolving needs.",
            "Get consistent reporting and performance monitoring.",
            "Partner with a team that understands your business and supports growth."
        ]
    }
    ,
    "painless-payroll": {
        "id": "painless-payroll",
        "title": "Painless Payroll Services",
        "subtitle": "Accurate, Hassle-Free Payroll Management",
        "description": "Acote BPO’s Painless Payroll service helps businesses save time and eliminate stress by managing employee compensation with precision and timeliness. From salary calculations to tax deductions and payslip generation, our payroll experts ensure compliance and accuracy while giving you time to focus on growing your business.",
        "image": "/services/painless-payroll.webp",
        "keyFeatures": [
            {
                "title": "Payroll Calculation",
                "description": "Accurate computation of salaries, bonuses, and tax withholdings for all employees."
            },
            {
                "title": "Payslip Generation",
                "description": "Timely distribution of digital payslips to employees with full breakdowns."
            },
            {
                "title": "Tax Filing",
                "description": "Compliance with federal, state, and local payroll tax regulations."
            },
            {
                "title": "Employee Records Management",
                "description": "Maintain secure and up-to-date employee payroll data."
            }
        ],
        "process": {
            "title": "Our Payroll Management Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Employee Data Collection",
                    "description": "Gather employee details, compensation structure, and attendance data."
                },
                {
                    "number": 2,
                    "title": "Salary Processing",
                    "description": "Calculate gross/net pay, deductions, and benefits."
                },
                {
                    "number": 3,
                    "title": "Review & Approval",
                    "description": "Review reports with client and confirm approval."
                },
                {
                    "number": 4,
                    "title": "Disbursement & Reporting",
                    "description": "Transfer salaries, issue payslips, and submit required tax filings."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Payroll Systems",
                    "items": ["Gusto", "ADP", "Paychex", "QuickBooks Payroll"]
                },
                {
                    "name": "Compliance Tools",
                    "items": ["Zenefits", "BambooHR", "SurePayroll"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Save up to 30% of time spent on payroll tasks.",
            "Eliminate compliance risks with accurate payroll handling.",
            "Secure and confidential employee data management.",
            "Flexible payroll cycles and scalable operations.",
            "Transparent reporting with weekly and monthly summaries."
        ]
    }
    ,
    "invigorating-invoice-payment": {
        "id": "invigorating-invoice-payment",
        "title": "Invoice & Payment Services",
        "subtitle": "Streamlined Invoicing and Cash Flow Optimization",
        "description": "With Acote BPO's Invoice & Payment services, businesses can reduce payment cycles and improve cash flow accuracy. Our expert team manages everything from invoice creation to payment follow-up, reconciliation, and vendor communication—ensuring every transaction is recorded, tracked, and completed efficiently.",
        "image": "/services/invigorating-invoice-payment.webp",
        "keyFeatures": [
            {
                "title": "Invoice Creation",
                "description": "Generate professional, accurate invoices based on orders, contracts, or usage."
            },
            {
                "title": "Payment Tracking",
                "description": "Track all outgoing and incoming payments with real-time status updates."
            },
            {
                "title": "Reconciliation",
                "description": "Match payments with invoices and resolve discrepancies proactively."
            },
            {
                "title": "Late Payment Follow-up",
                "description": "Send payment reminders and escalate overdue invoices to minimize delays."
            }
        ],
        "process": {
            "title": "Our Invoice & Payment Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Invoice Setup",
                    "description": "Configure invoice templates and billing cycles based on your business needs."
                },
                {
                    "number": 2,
                    "title": "Issuance & Delivery",
                    "description": "Send invoices through email, portals, or APIs to clients and vendors."
                },
                {
                    "number": 3,
                    "title": "Payment Monitoring",
                    "description": "Track status, notify stakeholders, and log payments."
                },
                {
                    "number": 4,
                    "title": "Reporting & Audit Trail",
                    "description": "Generate audit-friendly reports and resolve inconsistencies."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Accounting & Billing",
                    "items": ["FreshBooks", "Zoho Invoice", "Xero", "QuickBooks"]
                },
                {
                    "name": "Payment Gateways",
                    "items": ["Stripe", "PayPal", "Square"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Reduce payment cycles by up to 20%.",
            "Accurate invoice generation and real-time reconciliation.",
            "End-to-end transaction visibility and follow-ups.",
            "Professional communication with vendors and customers.",
            "Improved cash flow and working capital efficiency."
        ]
    }
    ,
    "email-calendar-mastery": {
        "id": "email-calendar-mastery",
        "title": "Email & Calendar Management",
        "subtitle": "Save Time with Smart Inbox and Scheduling Support",
        "description": "Acote BPO’s Email & Calendar Mastery service helps busy professionals and teams stay organized and responsive. We manage your inbox, filter priority messages, and handle scheduling logistics so you can focus on high-value tasks. Clients save an average of 2 hours per day using our streamlined system.",
        "image": "/services/email-calendar-mastery.webp",
        "keyFeatures": [
            {
                "title": "Inbox Management",
                "description": "Sort, prioritize, and respond to emails based on urgency and relevance."
            },
            {
                "title": "Calendar Coordination",
                "description": "Schedule, reschedule, and manage meetings with reminders and agenda prep."
            },
            {
                "title": "Meeting Follow-ups",
                "description": "Send notes, confirmations, and action items after meetings automatically."
            },
            {
                "title": "Time Blocking",
                "description": "Optimize your schedule for productivity using structured time-block techniques."
            }
        ],
        "process": {
            "title": "Our Email & Calendar Workflow",
            "steps": [
                {
                    "number": 1,
                    "title": "Account Integration",
                    "description": "Securely connect to your email and calendar tools."
                },
                {
                    "number": 2,
                    "title": "Rules & Preferences Setup",
                    "description": "Set up inbox filters, meeting types, and preferred availability."
                },
                {
                    "number": 3,
                    "title": "Daily Management",
                    "description": "Monitor inbox and calendar daily, take necessary actions."
                },
                {
                    "number": 4,
                    "title": "Reporting",
                    "description": "Provide summary reports and suggestions for schedule optimization."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Productivity Tools",
                    "items": ["Google Workspace", "Microsoft 365", "Zoho Mail"]
                },
                {
                    "name": "Calendar Tools",
                    "items": ["Calendly", "Outlook", "Google Calendar"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Save 2+ hours per day by outsourcing inbox and calendar control.",
            "Never miss a meeting, deadline, or client follow-up again.",
            "Personalized support aligned with your working style and timezone.",
            "Maintain professionalism with timely and polished communication.",
            "Great for executives, entrepreneurs, and remote teams."
        ]
    }
    ,
    "research-wizards": {
        "id": "research-wizards",
        "title": "Research Services",
        "subtitle": "Business Insights That Drive Better Decisions",
        "description": "Our Research Wizards team at Acote BPO provides accurate, insightful, and tailored research to support strategic decisions. Whether you need competitive analysis, market intelligence, or data gathering for internal reports, we ensure every fact is verified and organized to give your business an edge.",
        "image": "/services/research-wizards.webp",
        "keyFeatures": [
            {
                "title": "Competitor Analysis",
                "description": "Track and benchmark competitors across offerings, pricing, and positioning."
            },
            {
                "title": "Market Intelligence",
                "description": "Collect industry insights, market size estimates, and trends."
            },
            {
                "title": "Custom Reports",
                "description": "Deliver tailored research packs aligned with your project or audience."
            },
            {
                "title": "Data Validation",
                "description": "Ensure every stat and reference is accurate and up to date."
            }
        ],
        "process": {
            "title": "Our Research Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Scope Definition",
                    "description": "Understand the research goal and audience."
                },
                {
                    "number": 2,
                    "title": "Information Gathering",
                    "description": "Use trusted sources to gather relevant data points."
                },
                {
                    "number": 3,
                    "title": "Synthesis",
                    "description": "Organize findings into digestible formats—slides, sheets, or reports."
                },
                {
                    "number": 4,
                    "title": "Review & Delivery",
                    "description": "Ensure clarity, accuracy, and usefulness before submission."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Research Platforms",
                    "items": ["Statista", "CB Insights", "Gartner", "Google Scholar"]
                },
                {
                    "name": "Documentation",
                    "items": ["Google Docs", "MS Word", "Notion"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Professional-grade research for startups to enterprises.",
            "Zero fluff—only relevant, credible, and clear data.",
            "Save time and effort while gaining critical insights.",
            "Flexible formats: reports, presentations, summaries.",
            "Dedicated analysts for custom or recurring research."
        ]
    }
    ,
    "flawless-proofreading": {
        "id": "flawless-proofreading",
        "title": "Proofreading Services",
        "subtitle": "Perfect Your Words with Professional Editing",
        "description": "Acote BPO’s Flawless Proofreading service ensures your documents are polished, professional, and error-free. Whether it's web content, reports, contracts, or presentations, our eagle-eyed editors review every detail for grammar, clarity, tone, and consistency.",
        "image": "/services/flawless-proofreading.webp",
        "keyFeatures": [
            {
                "title": "Grammar & Spelling Checks",
                "description": "Identify and fix typos, punctuation errors, and misspellings."
            },
            {
                "title": "Clarity & Tone Improvement",
                "description": "Refine phrasing to match brand voice and ensure readability."
            },
            {
                "title": "Consistency Review",
                "description": "Ensure consistent formatting, terminology, and naming conventions."
            },
            {
                "title": "Style Guide Adherence",
                "description": "Edit according to AP, Chicago, brand-specific, or custom style guides."
            }
        ],
        "process": {
            "title": "Our Proofreading Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Document Intake",
                    "description": "Receive the content file and define proofreading objectives."
                },
                {
                    "number": 2,
                    "title": "Line-by-Line Review",
                    "description": "Carefully check for errors, awkward phrasing, and formatting issues."
                },
                {
                    "number": 3,
                    "title": "Revisions",
                    "description": "Apply necessary edits and comments as required."
                },
                {
                    "number": 4,
                    "title": "Final Delivery",
                    "description": "Return the final draft with tracked changes or a clean version."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Proofing Tools",
                    "items": ["Grammarly", "Hemingway", "Microsoft Word", "Google Docs"]
                },
                {
                    "name": "File Support",
                    "items": ["DOCX", "PDF", "PPT", "Markdown"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Ensure your content is flawless and professional.",
            "Boost brand credibility with high-quality communication.",
            "Fast turnaround and multiple revision options available.",
            "Support for business, marketing, academic, and legal writing.",
            "Strict confidentiality and NDA compliance."
        ]
    }
    ,
    "content-moderation": {
        "id": "content-moderation",
        "title": "Content Moderation Services",
        "subtitle": "Protect Your Brand with Trusted Moderation Solutions",
        "description": "Acote BPO is one of the top content moderation BPO companies in the USA and Europe, offering a full suite of services to monitor, review, and moderate user-generated content. From text and images to audio and live interactions, our expert team and advanced tools ensure that your platforms remain safe, compliant, and engaging. We uphold community guidelines, safeguard your brand's reputation, and foster a respectful digital space.",
        "image": "/services/content-moderation.webp",
        "keyFeatures": [
            {
                "title": "Text & Chat Moderation",
                "description": "Monitor comments, posts, reviews, and live chat to remove spam, hate speech, or inappropriate content."
            },
            {
                "title": "Image & Video Moderation",
                "description": "Identify and remove explicit, violent, or misleading visuals using manual review and AI tools."
            },
            {
                "title": "Audio & Social Media Moderation",
                "description": "Review voice recordings, podcasts, and social content for policy violations."
            },
            {
                "title": "E-commerce Moderation",
                "description": "Ensure customer reviews, product listings, and interactions are authentic and policy-compliant."
            },
            {
                "title": "Real-Time Moderation",
                "description": "Live monitoring of platforms for immediate action on harmful or offensive content."
            }
        ],
        "process": {
            "title": "Our Moderation Workflow",
            "steps": [
                {
                    "number": 1,
                    "title": "Define Guidelines",
                    "description": "Collaborate to establish brand-specific moderation policies and standards."
                },
                {
                    "number": 2,
                    "title": "Tool Integration",
                    "description": "Implement AI-assisted and manual moderation workflows across platforms."
                },
                {
                    "number": 3,
                    "title": "Content Review",
                    "description": "Systematically review and filter text, images, videos, and audio for violations."
                },
                {
                    "number": 4,
                    "title": "Action & Reporting",
                    "description": "Remove flagged content, report findings, and optimize moderation protocols."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Moderation Tools",
                    "items": ["Hive AI", "Microsoft Content Moderator", "WebPurify", "Amazon Rekognition"]
                },
                {
                    "name": "Platforms Covered",
                    "items": ["Web apps", "Mobile apps", "Social platforms", "E-commerce portals"]
                },
                {
                    "name": "Automation & AI",
                    "items": ["TensorFlow", "Google Cloud Vision", "Custom ML models"]
                }
            ]
        },
        "specializedServices": [
            {
                "icon": "MessageSquareWarning",
                "title": "Text & Chat",
                "description": "Filter offensive text, spam, and hate speech across chats and forums.",
                "slug": "text-chat"
            },
            {
                "icon": "ImagePlus",
                "title": "Image & Video",
                "description": "Moderate uploaded media for graphic, violent, or inappropriate content.",
                "slug": "image-video"
            },
            {
                "icon": "Volume2",
                "title": "Audio & Social Media",
                "description": "Review audio clips, voice chats, and social media feeds in multiple languages.",
                "slug": "audio-social-media"
            },
            {
                "icon": "ShoppingCart",
                "title": "E-commerce",
                "description": "Maintain clean, genuine content in product reviews and listings.",
                "slug": "ecommerce-moderation"
            },
            {
                "icon": "Activity",
                "title": "Real-time Moderation",
                "description": "Live moderation for streaming, chat, and fast-paced platforms.",
                "slug": "real-time-moderation"
            }
        ],
        "whyChooseUs": [
            "End-to-end content moderation for all digital formats.",
            "Real-time protection for live and dynamic platforms.",
            "Customizable moderation aligned with your brand's policies.",
            "AI-powered workflows for efficiency with human oversight.",
            "24/7 global moderation team for scalable support.",
            "Detailed reporting and full transparency."
        ]
    }
    ,
    "text-chat": {
        "id": "text-chat",
        "title": "Text & Chat Moderation",
        "subtitle": "Filter Harmful Content and Foster Respectful Communication",
        "description": "Acote BPO’s Text & Chat Moderation services ensure that user-generated content such as reviews, posts, and live chats align with your platform’s community guidelines. Our skilled moderators use a blend of technology and human oversight to detect spam, hate speech, harassment, and inappropriate language—creating a safe, inclusive space for users.",
        "image": "/services/text-chat.webp",
        "keyFeatures": [
            {
                "title": "Live Chat Moderation",
                "description": "Monitor and filter real-time conversations across web and mobile chat."
            },
            {
                "title": "Forum & Comments Review",
                "description": "Scan and moderate comments, blog posts, and discussion boards."
            },
            {
                "title": "Spam & Abuse Detection",
                "description": "Automatically detect and flag offensive or irrelevant text."
            },
            {
                "title": "Multilingual Support",
                "description": "Moderate content in multiple languages using native-level expertise."
            }
        ],
        "process": {
            "title": "Our Text Moderation Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Setup Rules & Keywords",
                    "description": "Define trigger words, banned phrases, and review thresholds."
                },
                {
                    "number": 2,
                    "title": "Real-Time or Delayed Review",
                    "description": "Decide moderation mode (pre/post/live) based on platform needs."
                },
                {
                    "number": 3,
                    "title": "Moderation Action",
                    "description": "Remove, hide, or escalate content that violates guidelines."
                },
                {
                    "number": 4,
                    "title": "Reporting",
                    "description": "Generate moderation logs and performance summaries."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Moderation Tools",
                    "items": ["WebPurify", "Two Hat", "Tawk.to", "Zendesk Chat"]
                },
                {
                    "name": "Language Models",
                    "items": ["Google Natural Language", "GPT-based keyword filters"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Maintain a respectful, safe digital environment for users.",
            "Scalable real-time or delayed moderation coverage.",
            "Trained human reviewers and AI filters for accuracy.",
            "Adaptable to any platform or industry-specific guidelines.",
            "Supports over 20 languages and dialects."
        ]
    }
    ,
    "image-video": {
        "id": "image-video",
        "title": "Image & Video Moderation",
        "subtitle": "Keep Your Platform Visually Safe and Compliant",
        "description": "Acote BPO’s Image & Video Moderation service protects your users and brand by reviewing all visual content—whether static or motion—for explicit, offensive, or inappropriate imagery. Using advanced AI and trained human moderators, we evaluate uploads across your platform to ensure they align with guidelines and legal requirements.",
        "image": "/services/image-video.webp",
        "keyFeatures": [
            {
                "title": "Explicit Content Detection",
                "description": "Automatically identify and flag nudity, violence, and graphic visuals."
            },
            {
                "title": "Thumbnail & Frame Review",
                "description": "Manually review key frames or full clips for context and accuracy."
            },
            {
                "title": "Platform-Specific Compliance",
                "description": "Apply moderation standards for social, educational, or entertainment platforms."
            },
            {
                "title": "AI + Human Review",
                "description": "Combine algorithmic detection with expert human judgment for quality assurance."
            }
        ],
        "process": {
            "title": "Our Visual Moderation Workflow",
            "steps": [
                {
                    "number": 1,
                    "title": "Upload Interception",
                    "description": "Intercept image/video uploads for analysis before going live."
                },
                {
                    "number": 2,
                    "title": "AI Screening",
                    "description": "Use computer vision and ML to flag unsafe content."
                },
                {
                    "number": 3,
                    "title": "Manual Review",
                    "description": "Confirm or escalate cases with context-driven human review."
                },
                {
                    "number": 4,
                    "title": "Content Action",
                    "description": "Approve, restrict, blur, or reject based on policy match."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "AI Tools",
                    "items": ["Amazon Rekognition", "Google Cloud Vision", "Hive AI"]
                },
                {
                    "name": "Manual Review Systems",
                    "items": ["Custom CMS", "Crowd Control HQ", "Frame Grabber"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Detect unsafe visual content with over 95% accuracy.",
            "Flexible moderation rules for different industries.",
            "Support for GIFs, thumbnails, shorts, and long-form videos.",
            "Ensure brand safety and user protection at scale.",
            "Fast turnaround with real-time capability."
        ]
    }
    ,
    "audio-social-media": {
        "id": "audio-social-media",
        "title": "Audio & Social Media Moderation",
        "subtitle": "Protect Your Brand Voice Across All Platforms",
        "description": "Acote BPO offers comprehensive audio and social media moderation services to protect your brand’s presence in every format. From podcasts and audio clips to comments and replies across social channels, our experts ensure all content aligns with your policies and fosters safe interactions.",
        "image": "/services/social-media-management.webp",
        "keyFeatures": [
            {
                "title": "Audio Review",
                "description": "Listen to voice notes, recordings, and podcasts to identify harmful language or slurs."
            },
            {
                "title": "Social Post Moderation",
                "description": "Moderate user comments, tags, replies, and posts across all major platforms."
            },
            {
                "title": "Brand Reputation Protection",
                "description": "Detect and respond to content that threatens community trust or public image."
            },
            {
                "title": "Cultural Sensitivity Checks",
                "description": "Evaluate context for regional slang, sensitive topics, and nuanced meanings."
            }
        ],
        "process": {
            "title": "Our Moderation Approach",
            "steps": [
                {
                    "number": 1,
                    "title": "Audio/Feed Monitoring",
                    "description": "Track uploads and social activity from integrated accounts."
                },
                {
                    "number": 2,
                    "title": "Content Flagging",
                    "description": "Use keyword lists and speech analysis to identify concerns."
                },
                {
                    "number": 3,
                    "title": "Review & Action",
                    "description": "Escalate flagged content for manual review and decision-making."
                },
                {
                    "number": 4,
                    "title": "Engagement Support",
                    "description": "Respond or escalate PR-sensitive issues for client attention."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Social Tools",
                    "items": ["Hootsuite", "Sprout Social", "Meta Business Suite"]
                },
                {
                    "name": "Audio Tools",
                    "items": ["Sonix.ai", "AssemblyAI", "Rev"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Moderate across Instagram, Facebook, X (Twitter), LinkedIn, and more.",
            "Trained moderators in regional dialects and cultural sensitivity.",
            "Reduce audio content risk with expert review.",
            "Boost customer trust through real-time issue management.",
            "Transparent reporting on all flagged and handled cases."
        ]
    }
    ,
    "e-commerce": {
        "id": "e-commerce",
        "title": "E-commerce Moderation",
        "subtitle": "Build Trust and Safety on Your Online Storefront",
        "description": "Acote BPO’s E-commerce Moderation services ensure that your digital marketplace remains clean, credible, and compliant. We review product listings, customer reviews, seller content, and buyer interactions to filter spam, fraud, and policy violations—creating a secure and trustworthy shopping experience for your customers.",
        "image": "/services/ecommerce-services.webp",
        "keyFeatures": [
            {
                "title": "Product Listing Moderation",
                "description": "Check titles, descriptions, pricing, and images for accuracy, quality, and compliance."
            },
            {
                "title": "Customer Review Filtering",
                "description": "Moderate user reviews and ratings for spam, hate speech, fake content, and violations."
            },
            {
                "title": "Seller Verification Support",
                "description": "Assist in evaluating and verifying seller-uploaded content and credentials."
            },
            {
                "title": "Transaction Comment Monitoring",
                "description": "Filter feedback and Q&A sections for misinformation or abuse."
            }
        ],
        "process": {
            "title": "Our E-commerce Moderation Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Content Intake",
                    "description": "Monitor product uploads, user reviews, and Q&A sections."
                },
                {
                    "number": 2,
                    "title": "AI Flagging",
                    "description": "Use machine learning to detect price manipulation, scams, or inappropriate media."
                },
                {
                    "number": 3,
                    "title": "Manual Review",
                    "description": "Verify accuracy and integrity of listings and user-generated content."
                },
                {
                    "number": 4,
                    "title": "Action & Escalation",
                    "description": "Approve, reject, or escalate flagged content per your moderation policy."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "E-commerce Platforms",
                    "items": ["Shopify", "Amazon Seller Central", "WooCommerce", "Magento"]
                },
                {
                    "name": "Review Analysis Tools",
                    "items": ["Bazaarvoice", "Trustpilot", "Yotpo"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Maintain clean and trustworthy product listings and reviews.",
            "Prevent fraud and spam from degrading your user experience.",
            "Build buyer trust and increase conversions.",
            "Support 24/7 moderation across categories and marketplaces.",
            "Scalable for seasonal surges and large catalogs."
        ]
    }
    ,
    "real-time-moderation": {
        "id": "real-time-moderation",
        "title": "Real-Time Moderation",
        "subtitle": "Instant Protection for Dynamic Digital Environments",
        "description": "Acote BPO’s Real-Time Moderation services provide immediate filtering and action on user-generated content as it appears. Perfect for live streams, chats, gaming platforms, or high-traffic communities—our team and technology respond instantly to enforce policies and protect users, ensuring uninterrupted and compliant engagement.",
        "image": "/services/real-time-moderation.webp",
        "keyFeatures": [
            {
                "title": "Live Content Filtering",
                "description": "Instantly block harmful text, images, or video during broadcasts or live uploads."
            },
            {
                "title": "AI-Powered Detection",
                "description": "Use intelligent algorithms to flag offensive or sensitive content within seconds."
            },
            {
                "title": "Moderation Dashboards",
                "description": "Centralized tools for real-time alerts, actions, and escalation workflows."
            },
            {
                "title": "Scalable Agent Support",
                "description": "On-demand human moderation for high-volume, high-risk situations."
            }
        ],
        "process": {
            "title": "Our Real-Time Moderation Process",
            "steps": [
                {
                    "number": 1,
                    "title": "Content Monitoring Setup",
                    "description": "Integrate with streaming or interaction platforms to monitor activity live."
                },
                {
                    "number": 2,
                    "title": "Trigger & Detection",
                    "description": "Use keyword rules, AI, and human flagging to detect violations."
                },
                {
                    "number": 3,
                    "title": "Instant Action",
                    "description": "Immediately block, blur, or restrict content in breach of guidelines."
                },
                {
                    "number": 4,
                    "title": "Reporting & Feedback Loop",
                    "description": "Log actions and continuously improve detection accuracy with feedback."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Streaming & Chat Platforms",
                    "items": ["Twitch", "YouTube Live", "Discord", "Kick"]
                },
                {
                    "name": "Real-Time Detection Tools",
                    "items": ["Hive Live AI", "Microsoft Turing Content Moderator", "LivePerson"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Instant moderation to prevent harm before it spreads.",
            "Perfect for gaming, live events, and fast-paced communities.",
            "Blend of AI automation and real-time human judgment.",
            "Supports 24/7 global moderation coverage.",
            "Custom alert thresholds and action rules."
        ]
    }
    ,

    "annotation": {
        "id": "annotation",
        "title": "Annotation",
        "subtitle": "Precision Annotations for Unparalleled Insights",
        "description": "Acote BPO’s Annotation services enable businesses to transform raw data into intelligent insights through precise labeling. From AI training to automated systems, annotation is the key to unlocking smarter, faster, and more accurate machine learning outcomes. We work across industries—e-commerce, finance, healthcare—to ensure your data delivers actionable intelligence.",
        "image": "/services/annotation.webp",
        "keyFeatures": [
            {
                "title": "AI Training Support",
                "description": "Enhance AI accuracy with precisely annotated data."
            },
            {
                "title": "Cross-Industry Expertise",
                "description": "Annotation services for healthcare, finance, retail, and more."
            },
            {
                "title": "Multiple Data Types",
                "description": "We annotate images, text, video, and audio formats."
            },
            {
                "title": "Scalable Operations",
                "description": "High-volume data annotation managed with speed and precision."
            }
        ],
        "process": {
            "title": "Our Annotation Workflow",
            "steps": [
                {
                    "number": 1,
                    "title": "Requirement Analysis",
                    "description": "Understand client data and annotation objectives."
                },
                {
                    "number": 2,
                    "title": "Data Preprocessing",
                    "description": "Format and organize data for efficient labeling."
                },
                {
                    "number": 3,
                    "title": "Annotation Execution",
                    "description": "Tagging, categorizing, and labeling by trained experts."
                },
                {
                    "number": 4,
                    "title": "QA & Delivery",
                    "description": "Quality assurance checks and final data delivery."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Annotation Tools",
                    "items": ["Labelbox", "SuperAnnotate", "Scale AI", "V7"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Improve your AI with clean, labeled training data.",
            "Trusted by businesses across tech, health, and retail.",
            "Expert annotators and QA-driven pipelines.",
            "Custom annotation guidelines and formats supported."
        ]
    }
    ,
    "tagging-labelling": {
        "id": "tagging-labelling",
        "title": "Tagging & Labelling",
        "subtitle": "Structured Metadata for Smarter Systems",
        "description": "Acote BPO’s Tagging & Labelling services bring clarity to your data. From product categorization to geographic tagging, we help businesses organize digital assets and enhance discoverability, personalization, and automation across platforms. Precise tags ensure your systems respond smarter and your users find exactly what they need.",
        "image": "/services/tagging-labelling.webp",
        "keyFeatures": [
            {
                "title": "Product Categorization",
                "description": "Tag and classify products for seamless eCommerce navigation."
            },
            {
                "title": "Content Categorization",
                "description": "Group digital content by type, genre, or relevance."
            },
            {
                "title": "Geographic Tagging",
                "description": "Label content with location-based metadata for smarter services."
            },
            {
                "title": "Media Labeling",
                "description": "Audio, video, and image tagging to power recommendation engines."
            }
        ],
        "process": {
            "title": "How We Tag and Label",
            "steps": [
                {
                    "number": 1,
                    "title": "Content Ingestion",
                    "description": "Gather media or product data from client systems."
                },
                {
                    "number": 2,
                    "title": "Tagging Guidelines",
                    "description": "Define tags, labels, and structure based on objectives."
                },
                {
                    "number": 3,
                    "title": "Tagging Execution",
                    "description": "Apply consistent, scalable tagging across datasets."
                },
                {
                    "number": 4,
                    "title": "Review & Refinement",
                    "description": "Run quality checks and iterate based on feedback."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Tagging Tools",
                    "items": ["Clarifai", "AWS Rekognition", "Google AutoML", "Dataturks"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Boost searchability and personalization across platforms.",
            "Support for multi-language and international tagging.",
            "Fast turnaround for high-volume tagging projects.",
            "Reliable QA checks to ensure metadata accuracy."
        ]
    }
    ,
    "image-annotation": {
        "id": "image-annotation",
        "title": "Image Annotation",
        "subtitle": "Empowering Vision with Precision Labels",
        "description": "Acote BPO’s Image Annotation services provide accurate bounding boxes, polygons, and segmentation masks to train advanced computer vision models across industries including retail, healthcare, and autonomous systems.",
        "image": "/services/image-annotation.webp",
        "keyFeatures": [
            {
                "title": "Bounding Box & Polygon Tools",
                "description": "Precisely label objects for AI recognition."
            },
            {
                "title": "Semantic Segmentation",
                "description": "Detailed masks for high-accuracy visual learning."
            },
            {
                "title": "Facial Landmarking",
                "description": "Enable biometric and identity verification models."
            },
            {
                "title": "Medical Imaging",
                "description": "Support AI diagnostics with annotated x-rays, MRIs, and more."
            }
        ],
        "process": {
            "title": "Image Annotation Workflow",
            "steps": [
                {
                    "number": 1,
                    "title": "Use Case Understanding",
                    "description": "Define object types and labeling rules."
                },
                {
                    "number": 2,
                    "title": "Image Labeling",
                    "description": "Annotate images using specialized tools."
                },
                {
                    "number": 3,
                    "title": "Review & Revise",
                    "description": "Apply QA process for annotation consistency."
                },
                {
                    "number": 4,
                    "title": "Dataset Delivery",
                    "description": "Export in formats ready for model training."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Annotation Tools",
                    "items": ["LabelImg", "VGG Image Annotator", "SuperAnnotate"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Perfect for computer vision training.",
            "Supports custom label schemas and classes.",
            "High-quality output with scalable delivery.",
            "Strict QA for dataset integrity."
        ]
    }
    ,
    "text-annotation": {
        "id": "text-annotation",
        "title": "Text Annotation",
        "subtitle": "Fueling NLP with Structured Text Data",
        "description": "Text annotation is essential for training AI systems in language processing. Our team identifies entities, intent, sentiment, and syntax across vast corpora of documents, enabling smarter chatbots, recommendation engines, and language models.",
        "image": "/services/text-annotation.webp",
        "keyFeatures": [
            {
                "title": "Entity Recognition",
                "description": "Identify people, places, dates, and other entities."
            },
            {
                "title": "Sentiment Analysis",
                "description": "Label emotional tone—positive, neutral, or negative."
            },
            {
                "title": "Intent Detection",
                "description": "Power your chatbot and voice assistant with accurate understanding."
            },
            {
                "title": "Syntax Tagging",
                "description": "Label parts of speech, structure, and grammar rules."
            }
        ],
        "process": {
            "title": "Text Annotation Workflow",
            "steps": [
                {
                    "number": 1,
                    "title": "Corpus Collection",
                    "description": "Gather and clean text data."
                },
                {
                    "number": 2,
                    "title": "Annotation Guidelines",
                    "description": "Define custom labels and tagging protocols."
                },
                {
                    "number": 3,
                    "title": "Manual or Assisted Tagging",
                    "description": "Annotate text using expert linguists and tools."
                },
                {
                    "number": 4,
                    "title": "Review and Validate",
                    "description": "Perform QA and consistency checks."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Text Tools",
                    "items": ["Prodigy", "Doccano", "Spacy", "Amazon Comprehend"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Support for all major NLP annotation tasks.",
            "Multi-language support and scalable teams.",
            "Combines automation with human oversight.",
            "Customizable pipeline to suit your model needs."
        ]
    }
    ,
    "video-annotation": {
        "id": "video-annotation",
        "title": "Video Annotation",
        "subtitle": "Frame-by-Frame Accuracy for AI Vision",
        "description": "Our Video Annotation services bring clarity to moving images. From object tracking to activity detection, we label sequences that help models understand context over time—ideal for security, sports, retail, and autonomous systems.",
        "image": "/services/video-annotation.webp",
        "keyFeatures": [
            {
                "title": "Object Tracking",
                "description": "Track movement across frames with precision."
            },
            {
                "title": "Activity Detection",
                "description": "Tag human behavior, gestures, or interactions."
            },
            {
                "title": "Scene Classification",
                "description": "Categorize environment types or transitions."
            },
            {
                "title": "Multi-Object Labeling",
                "description": "Annotate simultaneous interactions in dynamic videos."
            }
        ],
        "process": {
            "title": "Video Annotation Workflow",
            "steps": [
                {
                    "number": 1,
                    "title": "Frame Extraction",
                    "description": "Break video into manageable labeling units."
                },
                {
                    "number": 2,
                    "title": "Tagging & Linking",
                    "description": "Label individual frames and track continuity."
                },
                {
                    "number": 3,
                    "title": "Review Across Timeline",
                    "description": "Ensure labeling accuracy over time."
                },
                {
                    "number": 4,
                    "title": "Final Compilation",
                    "description": "Export labeled video with metadata attached."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Video Tools",
                    "items": ["CVAT", "Vatic", "V7", "Labelbox Video"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Supports all common video formats.",
            "Ideal for computer vision and robotics applications.",
            "Temporal labeling for improved AI learning.",
            "QA process ensures continuity and precision."
        ]
    }
    ,
    "audio-annotation": {
        "id": "audio-annotation",
        "title": "Audio Annotation",
        "subtitle": "Sound Intelligence, Accurately Labeled",
        "description": "Acote’s Audio Annotation helps AI understand speech, detect events, and identify acoustic patterns. Whether transcribing conversations, detecting emotions, or recognizing keywords—our team delivers time-stamped and multilingual labeling with unmatched accuracy.",
        "image": "/services/audio-annotation.webp",
        "keyFeatures": [
            {
                "title": "Speech Transcription",
                "description": "Convert speech to text with time alignment."
            },
            {
                "title": "Speaker Identification",
                "description": "Distinguish between multiple speakers or voices."
            },
            {
                "title": "Emotion Detection",
                "description": "Tag vocal tones to reflect mood or sentiment."
            },
            {
                "title": "Keyword Tagging",
                "description": "Detect and label important phrases or triggers."
            }
        ],
        "process": {
            "title": "Audio Annotation Workflow",
            "steps": [
                {
                    "number": 1,
                    "title": "Audio Segmentation",
                    "description": "Break down audio files by timestamp or sentence."
                },
                {
                    "number": 2,
                    "title": "Annotation Rules",
                    "description": "Define what to transcribe, tag, or label."
                },
                {
                    "number": 3,
                    "title": "Tagging Execution",
                    "description": "Experts annotate and timestamp speech or sounds."
                },
                {
                    "number": 4,
                    "title": "QA & Final Export",
                    "description": "Ensure accuracy and provide final audio + metadata files."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Audio Tools",
                    "items": ["Audacity", "Praat", "Amazon Transcribe", "Label Studio"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Ideal for voice tech, call center AI, and sound recognition.",
            "Multilingual support and dialect tagging available.",
            "Time-synced accuracy for model training.",
            "Custom output formats per client need."
        ]
    }
    ,
    "virtual-assistant": {
        "id": "virtual-assistant",
        "title": "Virtual Assistant",
        "subtitle": "Your Trusted Virtual Assistance Partner",
        "description": "Acote BPO is one of the Top Virtual Assistant BPO companies in the USA and Europe. Our virtual assistance services are tailored to reduce your workload and increase your productivity. From managing communications to supporting business operations, our VAs help you focus on what truly matters.",
        "image": "/services/virtual-assistant.webp",
        "keyFeatures": [
            {
                "title": "Tailored Assistance",
                "description": "Customized support aligned with your business needs."
            },
            {
                "title": "Cost-Efficient",
                "description": "Save on workspace, equipment, and training costs."
            },
            {
                "title": "In-House Quality",
                "description": "Office-based VAs working under direct supervision."
            },
            {
                "title": "Multi-Skilled Team",
                "description": "VAs trained in admin, email, social media, research, and more."
            }
        ],
        "process": {
            "title": "How Our Virtual Assistant Service Works",
            "steps": [
                {
                    "number": 1,
                    "title": "Free Consultation",
                    "description": "Discuss your business needs and goals."
                },
                {
                    "number": 2,
                    "title": "Task Assignment",
                    "description": "We assign skilled VAs based on your tasks."
                },
                {
                    "number": 3,
                    "title": "Daily Execution",
                    "description": "Your VA performs tasks and reports updates."
                },
                {
                    "number": 4,
                    "title": "Performance Review",
                    "description": "QA team ensures consistent quality and results."
                }
            ]
        },
        "technologies": {
            "title": "Tools We Use",
            "categories": [
                {
                    "name": "Productivity & Communication",
                    "items": ["Slack", "Zoom", "Google Workspace", "Trello"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "100% supervised, office-based VAs.",
            "Expertise across business verticals.",
            "Personalized and scalable support.",
            "Streamlined processes and productivity tools."
        ]
    }
    ,
    "administrative-support": {
        "id": "administrative-support",
        "title": "Administrative Support",
        "subtitle": "Efficient Organization, Seamless Execution",
        "description": "Let Acote BPO’s virtual assistants handle your everyday administrative duties so you can focus on the big picture. From calendar scheduling to travel coordination, we ensure your operations run smoothly and professionally.",
        "image": "/services/administrative-support.webp",
        "keyFeatures": [
            {
                "title": "Calendar & Scheduling",
                "description": "Manage meetings, appointments, and reminders with accuracy."
            },
            {
                "title": "Document Handling",
                "description": "Organize, proof, and manage your digital paperwork."
            },
            {
                "title": "Travel Coordination",
                "description": "Plan and manage business travel logistics efficiently."
            },
            {
                "title": "Inbox Management",
                "description": "Sort, flag, and delegate daily communications."
            }
        ],
        "process": {
            "title": "How We Support Your Admin Needs",
            "steps": [
                { "number": 1, "title": "Requirement Setup", "description": "Define recurring admin tasks." },
                { "number": 2, "title": "Dedicated VA Assignment", "description": "Assign expert VA with administrative expertise." },
                { "number": 3, "title": "Daily Task Execution", "description": "Handle admin responsibilities during office hours." },
                { "number": 4, "title": "Review & Feedback", "description": "Ongoing optimization of workflows based on your input." }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                { "name": "Admin Tools", "items": ["MS Office", "Google Workspace", "Calendly", "Zoom"] }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Stay organized with a virtual admin by your side.",
            "Save time on repetitive daily tasks.",
            "Flexible and responsive support team.",
            "Office-based, supervised execution."
        ]
    }
    ,
    "email-calendar-management": {
        "id": "email-calendar-management",
        "title": "Email & Calendar Management",
        "subtitle": "Master Your Inbox, Own Your Schedule",
        "description": "Overwhelmed by emails or missing meetings? Let our VAs manage your inbox and calendar so you never lose track again. We prioritize your communications, handle follow-ups, and ensure you're always prepared.",
        "image": "/services/email-calendar-mastery.webp",
        "keyFeatures": [
            {
                "title": "Inbox Filtering",
                "description": "Sort spam, prioritize urgent emails, and archive noise."
            },
            {
                "title": "Timely Responses",
                "description": "Ensure prompt replies or escalation when necessary."
            },
            {
                "title": "Calendar Organization",
                "description": "Schedule meetings, avoid conflicts, and set reminders."
            },
            {
                "title": "Recurring Tasks",
                "description": "Automate weekly check-ins, follow-ups, and briefings."
            }
        ],
        "process": {
            "title": "How We Manage Your Email & Calendar",
            "steps": [
                { "number": 1, "title": "Account Access", "description": "Securely connect to email and calendar platforms." },
                { "number": 2, "title": "Preference Setup", "description": "Understand your priorities and contacts." },
                { "number": 3, "title": "Daily Inbox Sweep", "description": "Filter, tag, and respond to daily messages." },
                { "number": 4, "title": "Calendar Sync", "description": "Keep your schedule updated and optimized." }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                { "name": "Communication Tools", "items": ["Outlook", "Google Calendar", "Superhuman", "Zoom"] }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Save 1–2 hours per day in email management.",
            "Always stay ahead with a perfectly timed calendar.",
            "Secure and efficient inbox handling.",
            "Boost focus by letting us manage the noise."
        ]
    }
    ,
    "social-media-management": {
        "id": "social-media-management",
        "title": "Social Media Management",
        "subtitle": "Boost Your Brand Across Every Platform",
        "description": "Establish your digital presence with Acote BPO’s Social Media Management. Our VAs create, curate, schedule, and monitor content to keep your audience engaged and your brand active online.",
        "image": "/services/social-media.webp",
        "keyFeatures": [
            {
                "title": "Content Creation",
                "description": "Write engaging posts aligned with your brand voice."
            },
            {
                "title": "Post Scheduling",
                "description": "Automate your feed for consistency across platforms."
            },
            {
                "title": "Engagement Monitoring",
                "description": "Track comments, DMs, and reply in your brand tone."
            },
            {
                "title": "Analytics Reporting",
                "description": "Monthly insights on reach, impressions, and growth."
            }
        ],
        "process": {
            "title": "How We Manage Your Socials",
            "steps": [
                { "number": 1, "title": "Platform Audit", "description": "Review current social media presence." },
                { "number": 2, "title": "Content Plan", "description": "Build monthly themes and post schedules." },
                { "number": 3, "title": "Execution", "description": "Schedule posts and engage with followers." },
                { "number": 4, "title": "Report & Adjust", "description": "Refine strategy based on performance data." }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                { "name": "Social Tools", "items": ["Canva", "Buffer", "Hootsuite", "Meta Business Suite"] }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Boost online presence without the time drain.",
            "Experts in Facebook, Instagram, LinkedIn, and more.",
            "Quick replies, curated content, consistent voice.",
            "Analytics-backed strategy to grow your brand."
        ]
    }
    ,
    "research-data-analysis": {
        "id": "research-data-analysis",
        "title": "Research & Data Analysis",
        "subtitle": "Make Informed Decisions with Data-Driven Insights",
        "description": "Our VAs deliver market research, competitor analysis, and custom reporting to help you make confident decisions. We convert raw data into actionable knowledge tailored to your goals.",
        "image": "/services/research-wizards.webp",
        "keyFeatures": [
            {
                "title": "Market Research",
                "description": "Explore trends, opportunities, and threats in your niche."
            },
            {
                "title": "Competitor Insights",
                "description": "Understand your competitors’ strategies and advantages."
            },
            {
                "title": "Data Interpretation",
                "description": "Visualize insights and summaries in clear dashboards."
            },
            {
                "title": "Custom Reports",
                "description": "Tailored PDF, Excel, or Slide outputs based on your use case."
            }
        ],
        "process": {
            "title": "How We Analyze for You",
            "steps": [
                { "number": 1, "title": "Scope Definition", "description": "Identify what needs to be researched." },
                { "number": 2, "title": "Data Gathering", "description": "Pull insights from trusted sources." },
                { "number": 3, "title": "Analysis & Summary", "description": "Extract patterns, trends, and recommendations." },
                { "number": 4, "title": "Report Delivery", "description": "Present findings in ready-to-use formats." }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                { "name": "Research Tools", "items": ["Google Trends", "Statista", "SEMrush", "MS Excel"] }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Make smart, data-backed business moves.",
            "Stay competitive with real-time market info.",
            "Clean, digestible reports delivered on time.",
            "Flexible for ad hoc or long-term studies."
        ]
    }
    ,
    "project-coordination": {
        "id": "project-coordination",
        "title": "Project Coordination",
        "subtitle": "Keep Your Projects On Track and On Time",
        "description": "Acote BPO’s project coordination VAs keep your team aligned, tasks assigned, and timelines on track. From small campaigns to long-term rollouts, we bring structure to your strategy.",
        "image": "/services/project-coordination.webp",
        "keyFeatures": [
            {
                "title": "Task Assignment",
                "description": "Distribute project responsibilities across teams efficiently."
            },
            {
                "title": "Progress Tracking",
                "description": "Monitor milestones, delays, and upcoming deadlines."
            },
            {
                "title": "Team Communication",
                "description": "Facilitate stand-ups, updates, and feedback loops."
            },
            {
                "title": "Documentation",
                "description": "Maintain project wikis, updates, and reference sheets."
            }
        ],
        "process": {
            "title": "How We Coordinate Projects",
            "steps": [
                { "number": 1, "title": "Project Kickoff", "description": "Outline goals, team roles, and timelines." },
                { "number": 2, "title": "Daily Sync", "description": "Track updates and blockers." },
                { "number": 3, "title": "Midpoint Review", "description": "Assess progress and pivot if needed." },
                { "number": 4, "title": "Final Handover", "description": "Ensure closure and share post-project summary." }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                { "name": "Project Tools", "items": ["ClickUp", "Asana", "Notion", "Jira"] }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Run your projects with fewer headaches.",
            "Support agile, waterfall, and hybrid workflows.",
            "Daily communication with your stakeholders.",
            "Keep deliverables on budget and on time."
        ]
    }
    ,
    "menu-building": {
        "id": "menu-building",
        "title": "Menu Building",
        "subtitle": "Delightful Menus, Delivered with Precision",
        "description": "Acote BPO is a top menu building BPO company in the USA and Europe. Our menu building services transform ordinary menus into mouthwatering experiences. With enticing designs, structured categories, and deliciously crafted content, we enhance the entire food ordering experience.",
        "image": "/services/menu-building.webp",
        "keyFeatures": [
            {
                "title": "Visually Stunning Menus",
                "description": "Captivate with modern layouts and irresistible food imagery."
            },
            {
                "title": "Irresistible Descriptions",
                "description": "Craft mouthwatering descriptions that evoke craving and clarity."
            },
            {
                "title": "User-Friendly Structure",
                "description": "Categorize dishes for quick navigation and smoother ordering."
            },
            {
                "title": "Expertise & Flexibility",
                "description": "From layout to updates, our scalable team handles all menu needs."
            }
        ],
        "process": {
            "title": "How We Build Great Menus",
            "steps": [
                {
                    "number": 1,
                    "title": "Discovery",
                    "description": "Collect restaurant data, brand guidelines, and dish details."
                },
                {
                    "number": 2,
                    "title": "Design & Content Creation",
                    "description": "Design layout and write appetizing descriptions."
                },
                {
                    "number": 3,
                    "title": "Digitization & Categorization",
                    "description": "Structure for web/app and apply smart filters."
                },
                {
                    "number": 4,
                    "title": "Review & Update",
                    "description": "Ensure menus are accurate and current with ongoing edits."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Menu Tools",
                    "items": ["Canva", "Adobe Illustrator", "MenuDrive", "Deliverect"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Boost sales with optimized menu presentation.",
            "Reduce overhead through outsourced menu teams.",
            "Streamline delivery operations with digital-ready formats.",
            "Scale to support any restaurant or food platform."
        ]
    }
    ,
    "menu-design-layout": {
        "id": "menu-design-layout",
        "title": "Menu Design & Layout",
        "subtitle": "Visually Irresistible Menus That Sell",
        "description": "Our design experts craft menus that are both visually captivating and strategically structured to highlight your most profitable items. From typography to spacing, we ensure your layout elevates customer experience and sales.",
        "image": "/services/menu-design-layout.webp",
        "keyFeatures": [
            {
                "title": "Modern Design Aesthetics",
                "description": "Clean, elegant layouts tailored to your restaurant’s brand."
            },
            {
                "title": "Strategic Visual Flow",
                "description": "Guide customer attention to high-margin dishes and specials."
            },
            {
                "title": "Mobile-Optimized Layouts",
                "description": "Designs that work beautifully on both print and screens."
            },
            {
                "title": "Custom Styling Options",
                "description": "Fonts, icons, colors, and formats customized to match your brand."
            }
        ],
        "process": {
            "title": "Menu Design Process",
            "steps": [
                { "number": 1, "title": "Brief Collection", "description": "Understand your restaurant concept and design preferences." },
                { "number": 2, "title": "Wireframe Creation", "description": "Build layout prototypes and visual structure." },
                { "number": 3, "title": "Final Design & Review", "description": "Refine and finalize menu visuals for all platforms." }
            ]
        },
        "technologies": {
            "title": "Tools We Use",
            "categories": [
                { "name": "Design Tools", "items": ["Figma", "Adobe XD", "Illustrator", "Canva"] }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Menus that balance beauty with usability.",
            "Increase sales with psychological menu design.",
            "Responsive design for any platform or screen size.",
            "Fast turnaround with expert-level precision."
        ]
    }
    ,
    "menu-content-creation": {
        "id": "menu-content-creation",
        "title": "Menu Content Creation",
        "subtitle": "Crafted Descriptions That Tempt Every Taste",
        "description": "Our content writers specialize in creating appetizing, SEO-friendly descriptions that make your dishes irresistible. We balance creativity with clarity to help customers understand and crave your offerings.",
        "image": "/services/menu-design-layout.webp",
        "keyFeatures": [
            {
                "title": "Descriptive Copywriting",
                "description": "Highlight ingredients, flavor, and preparation in every item."
            },
            {
                "title": "Tone Customization",
                "description": "Match your brand—fun, elegant, modern, or rustic."
            },
            {
                "title": "Allergen & Dietary Tags",
                "description": "Add clarity with labels for vegan, gluten-free, spicy, etc."
            },
            {
                "title": "Multi-Language Support",
                "description": "Get your menu content localized for global audiences."
            }
        ],
        "process": {
            "title": "Our Menu Writing Process",
            "steps": [
                { "number": 1, "title": "Dish Info Collection", "description": "Gather all ingredients and prep details." },
                { "number": 2, "title": "Draft Descriptions", "description": "Write flavor-forward, compelling text." },
                { "number": 3, "title": "Client Review", "description": "Refine and finalize with your feedback." }
            ]
        },
        "technologies": {
            "title": "Writing & Localization Tools",
            "categories": [
                { "name": "Content Tools", "items": ["Grammarly", "Google Translate", "DeepL", "Copy.ai"] }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Entice customers with flavorful storytelling.",
            "Boost conversion with well-written food copy.",
            "Localization-ready menu content.",
            "Team of culinary-savvy content writers."
        ]
    }
    ,
    "menu-engineering": {
        "id": "menu-engineering",
        "title": "Menu Engineering",
        "subtitle": "Maximize Profit with Strategic Menu Planning",
        "description": "Our team analyzes performance metrics to engineer a menu that boosts profits and streamlines customer decision-making. From item positioning to portion optimization, we help you serve smarter.",
        "image": "/services/menu-design-layout.webp",
        "keyFeatures": [
            {
                "title": "Profitability Mapping",
                "description": "Rank items by sales and margins for maximum impact."
            },
            {
                "title": "Menu Psychology Tactics",
                "description": "Apply layout and naming strategies to influence choices."
            },
            {
                "title": "Data-Driven Pricing",
                "description": "Optimize price points based on cost and customer perception."
            },
            {
                "title": "Strategic Item Placement",
                "description": "Place best-sellers and high-margin items in key areas."
            }
        ],
        "process": {
            "title": "How We Engineer Menus",
            "steps": [
                { "number": 1, "title": "Sales & Cost Data Review", "description": "Analyze profitability of each item." },
                { "number": 2, "title": "Menu Matrix Strategy", "description": "Plot stars, plowhorses, puzzles, and dogs." },
                { "number": 3, "title": "Menu Adjustments", "description": "Revise placement and pricing strategies." }
            ]
        },
        "technologies": {
            "title": "Tools We Use",
            "categories": [
                { "name": "Analytics Tools", "items": ["Excel", "Power BI", "Tableau", "Google Sheets"] }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Turn menu into a profit-maximizing tool.",
            "Proven techniques from food & hospitality science.",
            "Perfect for restaurants, cafés, and food delivery apps.",
            "Real-time insights with measurable impact."
        ]
    }
    ,
    "menu-item-categorization": {
        "id": "menu-item-categorization",
        "title": "Menu Item Categorization",
        "subtitle": "Smart Structure for Seamless Ordering",
        "description": "We organize your menu into intuitive categories that help customers navigate faster and order more. From appetizers to beverages, everything is logically grouped for the best experience.",
        "image": "/services/menu-design-layout.webp",
        "keyFeatures": [
            {
                "title": "Category Structuring",
                "description": "Create logical, industry-standard groups for menu items."
            },
            {
                "title": "Filter Tags",
                "description": "Enable filtering by dietary preferences, ingredients, or spiciness."
            },
            {
                "title": "Cross-Mapping",
                "description": "Place items under multiple relevant categories when needed."
            },
            {
                "title": "UI-Optimized Layout",
                "description": "Perfect categorization for mobile and web-based menus."
            }
        ],
        "process": {
            "title": "How We Categorize",
            "steps": [
                { "number": 1, "title": "Menu Review", "description": "Assess existing structure or raw dish list." },
                { "number": 2, "title": "Category Framework Setup", "description": "Define top-level and subcategories." },
                { "number": 3, "title": "Apply & Review", "description": "Categorize all dishes and test navigation UX." }
            ]
        },
        "technologies": {
            "title": "Tools We Use",
            "categories": [
                { "name": "Menu Structuring", "items": ["Excel", "Notion", "Deliverect", "Toast Tab"] }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Easy browsing = higher conversion rates.",
            "Categorization designed with UX in mind.",
            "Custom tagging system for filters and combos.",
            "Scalable for 10 to 1000+ items."
        ]
    }
    ,
    "menu-digitization": {
        "id": "menu-digitization",
        "title": "Menu Digitization",
        "subtitle": "From Paper to Clickable Delight",
        "description": "Turn static menus into dynamic digital formats for web, mobile, or kiosk use. Perfect for food delivery, dine-in QR codes, or POS integration, our digital menus streamline the customer experience.",
        "image": "/services/menu-design-layout.webp",
        "keyFeatures": [
            {
                "title": "Web-Ready Formats",
                "description": "Convert into HTML, PDF, or platform-specific schema."
            },
            {
                "title": "QR Code Integration",
                "description": "Mobile-ready QR menus with updateable links."
            },
            {
                "title": "Platform Compliance",
                "description": "Menus formatted for UberEats, DoorDash, Foodpanda, etc."
            },
            {
                "title": "Interactive Layouts",
                "description": "Add buttons, filters, and images for high engagement."
            }
        ],
        "process": {
            "title": "How We Digitize Menus",
            "steps": [
                { "number": 1, "title": "Source Collection", "description": "Gather PDF, print, or Excel menu files." },
                { "number": 2, "title": "Platform Decision", "description": "Identify destination—POS, app, or web." },
                { "number": 3, "title": "Digitization & Testing", "description": "Format for use and test compatibility." }
            ]
        },
        "technologies": {
            "title": "Tools We Use",
            "categories": [
                { "name": "Digitization Tools", "items": ["WordPress", "Shopify Menu Builder", "QR Code Generator", "Notion"] }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Digitize your menu once, update it forever.",
            "Ready for 3rd-party food platforms.",
            "Supports dynamic pricing & item status toggling.",
            "Perfect for multi-location restaurants."
        ]
    }
    ,
    "menu-maintenance-updates": {
        "id": "menu-maintenance-updates",
        "title": "Menu Maintenance & Updates",
        "subtitle": "Stay Fresh with Real-Time Menu Adjustments",
        "description": "We ensure your menu stays current with seasonal items, stock changes, pricing updates, and promotions. Enjoy ongoing support and peace of mind knowing your customers always see the latest offerings.",
        "image": "/services/menu-design-layout.webp",
        "keyFeatures": [
            {
                "title": "Real-Time Updates",
                "description": "Add, remove, or adjust menu items anytime."
            },
            {
                "title": "Promotional Overlays",
                "description": "Highlight discounts, new launches, and bundles."
            },
            {
                "title": "Inventory Syncing",
                "description": "Adjust menus based on stock levels or availability."
            },
            {
                "title": "Multi-Platform Update",
                "description": "Push changes across delivery apps and POS at once."
            }
        ],
        "process": {
            "title": "How We Keep Menus Updated",
            "steps": [
                { "number": 1, "title": "Change Request", "description": "Client sends update details via portal or email." },
                { "number": 2, "title": "Execution", "description": "Implement updates and cross-check accuracy." },
                { "number": 3, "title": "Live Confirmation", "description": "Notify once changes are published and verified." }
            ]
        },
        "technologies": {
            "title": "Tools We Use",
            "categories": [
                { "name": "Update Tools", "items": ["Google Sheets", "Deliverect", "POS CMS", "Airtable"] }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Keep your menu fresh and relevant.",
            "Respond quickly to demand and stock changes.",
            "Perfect for seasonal offers and flash sales.",
            "One-click update across all digital platforms."
        ]
    }
    ,
    "lead-generation": {
        "id": "lead-generation",
        "title": "Lead Generation",
        "subtitle": "Empowering Your Business With Quality Leads",
        "description": "Acote BPO is your gateway to Lead Generation Excellence. We specialize in sourcing, nurturing, and converting high-quality leads that drive real growth. Our approach blends targeted research, strategic outreach, and persuasive communication to keep your sales funnel full and active.",
        "image": "/services/lead-generation.webp",
        "keyFeatures": [
            {
                "title": "B2B Lead Targeting",
                "description": "Generate qualified leads in industries aligned with your offerings."
            },
            {
                "title": "Email List Development",
                "description": "Curate custom audiences with advanced filtering and segmentation."
            },
            {
                "title": "Campaign-Driven Results",
                "description": "Use personalized campaigns to convert interest into engagement."
            },
            {
                "title": "Talent Lead Funnels",
                "description": "Source qualified professionals for hiring and recruitment needs."
            }
        ],
        "process": {
            "title": "How We Deliver Leads That Convert",
            "steps": [
                {
                    "number": 1,
                    "title": "Audience Discovery",
                    "description": "Define your ideal customer or candidate profiles."
                },
                {
                    "number": 2,
                    "title": "Data Collection",
                    "description": "Use tools and networks to identify qualified contacts."
                },
                {
                    "number": 3,
                    "title": "Outreach Execution",
                    "description": "Engage leads through email, LinkedIn, or phone campaigns."
                },
                {
                    "number": 4,
                    "title": "Qualification & Handover",
                    "description": "Deliver warm leads ready for your sales or HR team."
                }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                {
                    "name": "Lead Gen Tools",
                    "items": ["Apollo.io", "ZoomInfo", "Lusha", "Hunter.io"]
                }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Scalable lead generation tailored to your industry.",
            "Inbound and outbound strategy mix for better ROI.",
            "Access to verified databases and expert outreach teams.",
            "Drive revenue and recruitment goals efficiently."
        ]
    }
    ,
    "b2b-lead-generation": {
        "id": "b2b-lead-generation",
        "title": "B2B Lead Generation",
        "subtitle": "Forge Business Connections That Matter",
        "description": "Acote BPO’s B2B Lead Generation service identifies and cultivates high-value business prospects that match your ideal client profile. We help you expand your reach, engage key decision-makers, and create long-term partnerships with verified leads across industries.",
        "image": "/services/b2b-lead-generation.webp",
        "keyFeatures": [
            {
                "title": "ICP Targeting",
                "description": "Define and refine your Ideal Customer Profile to generate only high-fit leads."
            },
            {
                "title": "Multi-Channel Outreach",
                "description": "Combine email, LinkedIn, and phone outreach for higher conversion rates."
            },
            {
                "title": "Lead Scoring & Segmentation",
                "description": "Prioritize leads based on engagement, size, and potential value."
            },
            {
                "title": "Appointment Setting",
                "description": "Schedule qualified meetings for your sales team with ready-to-convert leads."
            }
        ],
        "process": {
            "title": "How We Generate B2B Leads",
            "steps": [
                { "number": 1, "title": "Account Profiling", "description": "Create a detailed map of target industries and roles." },
                { "number": 2, "title": "Data Mining & Validation", "description": "Pull clean, updated data from trusted sources." },
                { "number": 3, "title": "Outreach Campaign", "description": "Execute custom messages to initiate engagement." },
                { "number": 4, "title": "Lead Handover", "description": "Deliver hot leads or booked appointments to your CRM." }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                { "name": "Lead Gen Tools", "items": ["Apollo.io", "LinkedIn Sales Navigator", "Snov.io", "Reply.io"] }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Precise targeting of B2B decision-makers.",
            "Efficient lead handoff to your sales pipeline.",
            "Proven multi-channel strategies.",
            "Detailed reporting and analytics."
        ]
    }
    ,
    "email-audience": {
        "id": "email-audience",
        "title": "Email Audience Development",
        "subtitle": "Curated Contacts for Maximum Campaign Impact",
        "description": "Build and grow a tailored email list filled with high-interest, high-intent users. Acote BPO helps you define and segment your target audience for personalized outreach that lands where it matters most — the inbox.",
        "image": "/services/email-calendar-mastery.webp",
        "keyFeatures": [
            {
                "title": "Custom List Building",
                "description": "Generate segmented lists based on behavior, geography, and intent."
            },
            {
                "title": "Opt-In Acquisition",
                "description": "Ensure your lists are GDPR-compliant and permission-based."
            },
            {
                "title": "Demographic Analysis",
                "description": "Use insights like age, profession, and interest to refine targeting."
            },
            {
                "title": "Campaign-Ready Formatting",
                "description": "Lists formatted for CRM, email platforms, or external providers."
            }
        ],
        "process": {
            "title": "How We Build Your Email Audience",
            "steps": [
                { "number": 1, "title": "Audience Strategy", "description": "Identify the right segments and growth goals." },
                { "number": 2, "title": "Data Sourcing", "description": "Use ethical methods to collect and verify emails." },
                { "number": 3, "title": "List Curation", "description": "Group users into meaningful segments." },
                { "number": 4, "title": "List Delivery", "description": "Send in your preferred format — CSV, API, or platform sync." }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                { "name": "Email Data Tools", "items": ["Hunter.io", "BuiltWith", "Clearbit", "Google Forms"] }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Boost open and response rates with the right audience.",
            "GDPR-compliant acquisition strategies.",
            "CRM-ready formatting and segmentation.",
            "Perfect for both cold outreach and nurturing."
        ]
    }
    ,
    "talent-recruitment": {
        "id": "talent-recruitment",
        "title": "Talent Recruitment",
        "subtitle": "Connecting You with Top-Tier Talent",
        "description": "In today’s competitive hiring landscape, finding skilled professionals is key to business success. Acote BPO’s Talent Recruitment service helps you attract, evaluate, and onboard exceptional candidates who match your company’s culture and goals.",
        "image": "/services/talent-recruitment.webp",
        "keyFeatures": [
            {
                "title": "Candidate Sourcing",
                "description": "Access a wide pool of qualified talent across industries and roles."
            },
            {
                "title": "Resume Screening",
                "description": "Filter applications using AI-powered tools and expert review."
            },
            {
                "title": "Interview Coordination",
                "description": "Schedule and manage interviews for a seamless hiring flow."
            },
            {
                "title": "Hiring Support",
                "description": "Support with job offers, onboarding, and documentation."
            }
        ],
        "process": {
            "title": "How We Recruit Top Talent",
            "steps": [
                { "number": 1, "title": "Job Requirement Discovery", "description": "Understand role responsibilities and skills needed." },
                { "number": 2, "title": "Candidate Outreach", "description": "Advertise and approach candidates across job boards and platforms." },
                { "number": 3, "title": "Shortlisting & Assessment", "description": "Review applications, conduct initial interviews, and score candidates." },
                { "number": 4, "title": "Final Handoff", "description": "Provide top candidates for final selection and hiring." }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                { "name": "Recruitment Platforms", "items": ["LinkedIn Recruiter", "Indeed", "Workable", "Greenhouse"] }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "End-to-end recruitment solutions from sourcing to onboarding.",
            "Industry-specific hiring expertise.",
            "Faster time-to-hire with pre-vetted talent pools.",
            "Scalable hiring for startups, SMEs, and enterprises."
        ]
    },
    "network-security": {
        "id": "network-security",
        "title": "Network Security",
        "subtitle": "Fortify Your Network Against Intrusions",
        "description": "Acote’s Network Security services protect your IT infrastructure from unauthorized access, breaches, and other cyber threats. We implement multi-layered defense mechanisms to ensure your systems are secure 24/7.",
        "image": "/services/network-security.webp",
        "keyFeatures": [
            { "title": "Firewall Protection", "description": "Prevent unauthorized access with advanced firewall configurations." },
            { "title": "Intrusion Detection Systems", "description": "Identify and respond to threats in real time." },
            { "title": "VPN & Remote Access Security", "description": "Secure access for remote workers and distributed teams." },
            { "title": "Network Monitoring", "description": "24/7 surveillance of network activity and vulnerabilities." }
        ],
        "process": {
            "title": "Our Approach to Network Security",
            "steps": [
                { "number": 1, "title": "Assessment & Audit", "description": "Analyze your current network setup and vulnerabilities." },
                { "number": 2, "title": "Policy Definition", "description": "Establish network security rules and access control policies." },
                { "number": 3, "title": "Implementation", "description": "Deploy firewalls, monitoring tools, and access control." },
                { "number": 4, "title": "Ongoing Monitoring", "description": "Continuous threat detection and remediation." }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                { "name": "Security Tools", "items": ["Cisco ASA", "pfSense", "Fortinet", "Wireshark"] }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Expert firewall and IDS/IPS deployment.",
            "24/7 network surveillance and alerting.",
            "Scalable for small to enterprise networks.",
            "Backed by certified security professionals."
        ]
    }
    ,
    "endpoint-security": {
        "id": "endpoint-security",
        "title": "Endpoint Security",
        "subtitle": "Defend Every Device on Your Network",
        "description": "Our Endpoint Security services secure all connected devices, including laptops, desktops, and mobile devices, ensuring no weak links in your cybersecurity posture.",
        "image": "/services/endpoint-security.avif",
        "keyFeatures": [
            { "title": "Antivirus & Anti-malware", "description": "Protect against malicious software and viruses in real-time." },
            { "title": "Device Control", "description": "Manage USB and peripheral access to prevent data leaks." },
            { "title": "Patch Management", "description": "Ensure systems stay updated and protected from known vulnerabilities." },
            { "title": "Remote Threat Mitigation", "description": "Identify and neutralize threats from anywhere." }
        ],
        "process": {
            "title": "How We Secure Endpoints",
            "steps": [
                { "number": 1, "title": "Device Inventory", "description": "Catalog all endpoints across your organization." },
                { "number": 2, "title": "Policy Enforcement", "description": "Implement custom security policies per device type." },
                { "number": 3, "title": "Tool Deployment", "description": "Install endpoint protection and monitoring tools." },
                { "number": 4, "title": "Monitoring & Updates", "description": "Track endpoint health and push critical updates." }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                { "name": "Endpoint Protection", "items": ["CrowdStrike", "Symantec", "Bitdefender", "Microsoft Defender for Endpoint"] }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Cross-platform device protection.",
            "Remote threat response capabilities.",
            "Real-time visibility into endpoint health.",
            "Automated patching and updates."
        ]
    }
    ,
    "cloud-security": {
        "id": "cloud-security",
        "title": "Cloud Security",
        "subtitle": "Safeguard Your Cloud-Based Infrastructure",
        "description": "We provide end-to-end cloud security services to protect data, applications, and workloads in public, private, or hybrid cloud environments.",
        "image": "/services/cloud-security.webp",
        "keyFeatures": [
            { "title": "Cloud Access Controls", "description": "Restrict access based on user roles and permissions." },
            { "title": "Data Encryption", "description": "Ensure data is encrypted at rest and in transit." },
            { "title": "Threat Intelligence", "description": "Monitor cloud environments for threats and vulnerabilities." },
            { "title": "Compliance Monitoring", "description": "Maintain GDPR, HIPAA, and other regulatory standards." }
        ],
        "process": {
            "title": "Our Cloud Security Method",
            "steps": [
                { "number": 1, "title": "Architecture Review", "description": "Evaluate your cloud infrastructure for weaknesses." },
                { "number": 2, "title": "Policy Development", "description": "Define data access, storage, and encryption policies." },
                { "number": 3, "title": "Tool Integration", "description": "Integrate security platforms with your cloud provider." },
                { "number": 4, "title": "Continuous Monitoring", "description": "Track security posture and receive threat alerts." }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                { "name": "Cloud Security", "items": ["AWS Shield", "Azure Security Center", "Prisma Cloud", "Trend Micro"] }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Cloud-native security practices.",
            "Protection for multi-cloud environments.",
            "Automated compliance tracking.",
            "Secure and scalable architecture."
        ]
    }
    ,
    "email-security": {
        "id": "email-security",
        "title": "Email Security",
        "subtitle": "Block Phishing and Secure Communication",
        "description": "Our Email Security services shield your organization from phishing, spam, and malicious attachments, ensuring safe communication inside and outside the business.",
        "image": "/services/email-service.webp",
        "keyFeatures": [
            { "title": "Spam & Phishing Filters", "description": "Block unwanted emails and phishing attempts before they reach users." },
            { "title": "Attachment Sandboxing", "description": "Isolate suspicious files in a secure environment." },
            { "title": "Email Encryption", "description": "Protect sensitive content during transmission." },
            { "title": "DMARC, DKIM, SPF", "description": "Authenticate sender identity and protect against spoofing." }
        ],
        "process": {
            "title": "Email Security Workflow",
            "steps": [
                { "number": 1, "title": "Security Audit", "description": "Analyze your current email infrastructure and risks." },
                { "number": 2, "title": "Policy Setup", "description": "Implement rules for safe and compliant email communication." },
                { "number": 3, "title": "Tool Configuration", "description": "Deploy security tools and test email flow." },
                { "number": 4, "title": "User Awareness", "description": "Train employees on identifying email threats." }
            ]
        },
        "technologies": {
            "title": "Technologies We Use",
            "categories": [
                { "name": "Email Protection", "items": ["Proofpoint", "Mimecast", "Microsoft Defender", "Barracuda"] }
            ]
        },
        "specializedServices": [],
        "whyChooseUs": [
            "Advanced phishing protection.",
            "Full encryption and compliance support.",
            "Proactive monitoring and reporting.",
            "Employee phishing simulation training."
        ]
    }

}