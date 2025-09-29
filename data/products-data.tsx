type TechSpecs = {
  frontend: string[];
  backend: string[];
};

type ProductShowcaseData = {
  id: string;
  title: string;
  description: string;
  features: string[];
  image: string;
  screenshots: string[];
  video?: string
  techSpecs: TechSpecs;
  category: "Beauty" | "Business" | "Ecommerce" | "AI/ML" | "IOT";

};

export const products: ProductShowcaseData[] = [
  {
    id: 'product-1',
    title: "AI Powered Skincare Solution",
    description: "AI Powered Skincare Solution is a complete marketplace web development solution designed for cosmetic retailers. This platform offers a seamless shopping experience with intuitive navigation, advanced product filtering, and secure checkout processes.",
    features: [
      "Responsive design for all devices and screen sizes",
      "Advanced product filtering and search functionality",
      "Secure payment gateway integration with multiple options",
      "User account management and order tracking",
      "Inventory management system with real-time updates"
    ],
    image: "/products/1/skincare-01.webp",
    screenshots: [
      "/products/1/skincare-02.webp",
      "/products/1/skincare-03.webp",
      "/products/1/skincare-06.webp"
    ],
    techSpecs: {
      frontend: [
        "React.js with Next.js for server-side rendering",
        "Responsive design with Tailwind CSS",
        "Redux for state management",
        "Progressive Web App (PWA) capabilities"
      ],
      backend: [
        "Node.js with Express.js API",
        "MongoDB database for flexible data storage",
        "RESTful API architecture",
        "JWT authentication and role-based access control"
      ]
    },
    category: "Beauty"
  },
  {
    id: 'product-2',
    title: "School Management Software",
    description: "By Professionals School Management App Development Company for Mac, Linux, and DOS. Online Shipping Software for Mobile Usage. No reviews yet.",
    features: [
      "100% Working Functionality",
      "Multi-language Support",
      "Professional Development Team",
      "24/7 Online Chat Support",
      "100% Activation Online Globally"
    ],
    image: "/products/2/school-mgt-02.webp",
    screenshots: [
      "/products/2/school-mgt-01.webp",
      "/products/2/school-mgt-02.webp",
      "/products/2/school-mgt-03.webp"
    ],
    techSpecs: {
      frontend: [],
      backend: []
    },
    category: "Business"
  },
  {
    id: 'product-3',
    title: "Human Resource Management System",
    description: "Buy Human Resource Management System | HRMS Software Development and Design with Customized Function Available. No reviews yet.",
    features: [
      "High quality software with user-friendly design",
      "Customized features and OEM availability",
      "Cross-platform support (Windows, Mac, Linux, DOS)",
      "Globally available with 100% online activation",
      "Developed by expert team with tailored business solutions"
    ],
    image: "/products/3/human-resource-thumbnail.webp",
    screenshots: [
      "/products/3/product-03.avif",
      "/products/3/product-032.avif",
      "/products/3/product-031.webp"
    ],
    techSpecs: {
      frontend: [
        "Responsive design with HTML5/CSS3",
        "Custom UI/UX using Bootstrap",
        "React or Angular integration (optional)",
        "Multi-language interface support"
      ],
      backend: [
        "Custom-built backend with Node.js or PHP",
        "MySQL or MongoDB database integration",
        "Role-based access and employee data encryption",
        "API for attendance & payroll integration"
      ]
    },
    category: "Business"
  },
  {
    id: 'product-4',
    title: "EU Automatic License Plate Recognition Parking System Software",
    description: "EU Automatic License Plate Recognition Parking System Software by Shenzhen Zento Traffic Equipment Co., Ltd. (3 reviews, 3 sold). Most popular in Parking System.",
    features: [
      "Automatic number plate recognition with CCD sensor",
      "LPR, digital camera reading, and network management technology",
      "Customizable language support",
      "1360x1024 maximum resolution with over 5 years of lifespan",
      "Custom manufacturer with 10 years of industry experience"
    ],
    image: "/products/4/product-01.webp",
    screenshots: [
      "/products/4/product-01.webp",
      "/products/4/product-02.webp",
      "/products/4/product-03.webp"
    ],
    techSpecs: {
      frontend: [
        "Responsive UI for management dashboard",
        "Live camera feed integration",
        "Real-time plate recognition display",
        "Custom control panel with user management"
      ],
      backend: [
        "ANPR software with real-time recognition",
        "Integration with barrier control and ticketing system",
        "CCD-based LPR technology with digital camera input",
        "Multilingual support and network configuration modules"
      ]
    },
    category: "AI/ML"
  },
  {
    id: 'product-5',
    title: "Anti Jammer GPS Tracker with Fuel Sensor",
    description: "Anti Jammer Multiple Vehicle Tracking Device GPS Tracker with Resistance Fuel Sensor. Designed for fleet management with high reliability and anti-theft protection. 13 units sold.",
    features: [
      "Real-time GPS tracking with anti-jamming electronics",
      "Integrated resistance-based fuel level sensor",
      "Supports GPS/BDS/GLONASS with 20 tracking channels",
      "Works with 2G SIM cards and global map coverage",
      "Position accuracy within 10 meters and speed accuracy of 0.1 m/s"
    ],
    image: "/products/5/product-01.webp",
    screenshots: [
      "/products/5/product-02.webp",
      "/products/5/product-03.webp"
    ],
    techSpecs: {
      frontend: [
        "Online fleet management dashboard",
        "Real-time vehicle monitoring and alerts",
        "User interface for configuring geofences and speed limits"
      ],
      backend: [
        "Supports UDP/TCP communication protocols",
        "Positioning through GPS/BDS/GLONASS",
        "20 channels for accurate tracking",
        "Vehicle data logging and cloud API integration"
      ]
    },
    category: "IOT",
  },
  {
    id: 'product-6',
    title: "AI Edge Computer with Face Recognition",
    description: "Industrial AI Algorithm Embedded Computer with Face Recognition and RJ45. Designed for safety production, fire emergency, and high-traffic public smart monitoring environments.",
    features: [
      "Supports 8-CH IP video input with 8 x 8MP@30 decoding",
      "Edge computing AI with advanced facial recognition algorithms",
      "Built-in face library with support for up to 50,000 images",
      "Dual RJ45 Ethernet ports (10M/100M/1000M)",
      "Compact and durable design, includes 1TB HDD, 12V power, 1-year warranty"
    ],
    image: "/products/6/product-01.avif",
    screenshots: [
      "/products/6/product-02.avif",
      "/products/6/product-03.avif",
      "/products/6/product-04.avif",
    ],
    techSpecs: {
      frontend: [
        "Web-based dashboard for live video monitoring",
        "Face match history and biometric event logs",
        "Admin controls for facial library management"
      ],
      backend: [
        "8-channel 8MP decoding AI inference engine",
        "Face database support up to 50,000 records",
        "Real-time edge analytics and alarm output",
        "RJ45 LAN with 1TB HDD and 12V/3A power management"
      ]
    },
    category: "AI/ML"
  },
  {
    id: 'product-7',
    title: "AI-Based Fire Detection System",
    video: "https://www.youtube.com/watch?v=2l-7vXP8_OQ",
    description: "For the first time in Bangladesh, Acote Group is implementing an advanced AI-powered fire detection system at MGI Paper & Tissue Factory and Warehouse. This solution detects fire within 5 seconds and instantly alerts authorities for rapid response.",
    features: [
      "AI-powered fire detection within 5 seconds",
      "Trained model distinguishes real fires from false alarms",
      "Real-time notification and emergency alert system",
      "Next-gen fire safety for industrial settings",
      "High-precision surveillance and risk mitigation"
    ],
    image: "/products/7/product-01.webp",
    screenshots: [
      "/products/7/product-02.webp",
      "/products/7/product-03.webp",
      "/products/7/product-04.webp",
    ],
    techSpecs: {
      frontend: [
        "Live fire monitoring interface with video overlay",
        "Emergency alerts integrated with web/mobile dashboard",
        "Notification controls with tiered admin access"
      ],
      backend: [
        "Deep learning fire detection algorithm",
        "Real-time image processing and alert generation",
        "Cloud-based event logging with secure backups",
        "Integrated with Acote Alert System and Water Cannon"
      ]
    },
    category: "AI/ML"
  }
  ,
  {
    id: 'product-8',
    title: "Toll Management System",
    video: "https://youtu.be/yNMb56T96Ms",
    description: "An AI-powered vehicle classification and toll management system deployed at the toll station. The system was trained on a balanced dataset of over 24,000 images to improve recognition of various vehicle types including trailers, heavy trucks, and minibuses.",
    features: [
      "AI-powered vehicle detection and classification",
      "Trained with over 24,000 images for high accuracy",
      "Enhanced detection of trailers, heavy trucks, and minibuses",
      "Real-time toll calculation and reporting",
      "Improved performance through iterative dataset enhancement"
    ],
    image: "/products/8/product-01.webp",
    screenshots: [
      "/products/8/product-02.webp",
      "/products/8/product-03.webp",
      "/products/8/product-04.webp",
    ],
    techSpecs: {
      frontend: [
        "Real-time camera feed with vehicle class overlay",
        "Dashboard for traffic monitoring and analytics",
        "Toll booth interface with automated billing"
      ],
      backend: [
        "Balanced dataset with 24,000+ labeled vehicle images",
        "Custom AI model for multiclass vehicle recognition",
        "Improved detection accuracy across similar classes",
        "Reporting system with data logging and audit trails"
      ]
    },
    category: "AI/ML"
  }
  ,
  {
    id: 'product-9',
    title: "AI-Powered Customer Support Suite",
    description: "An intelligent, generative AI chatbot suite offering real-time customer service automation with seamless integrations. Powered by proprietary AI models, this platform enables rapid, accurate, and standalone support experiences without relying on external providers like ChatGPT.",
    features: [
      "Resolve up to 80% of customer queries with AI",
      "Scan and train models using website, articles, or help center content",
      "Fully customizable chatbot workflows with dynamic skills",
      "Real-time customer engagement with no response lag",
      "Enterprise-grade data security hosted within platform"
    ],
    image: "/products/9/product-04.webp",
    screenshots: [
      "/products/9/product-01.webp",
      "/products/9/product-02.webp",
      "/products/9/product-03.webp",
    ],
    techSpecs: {
      frontend: [
        "Conversational UI with branded avatars and widgets",
        "Visual builder for chatbot flows and response mapping",
        "Live preview and analytics dashboard for admins"
      ],
      backend: [
        "Proprietary AI model (no external dependencies)",
        "Multi-source knowledge training (web, articles, help centers)",
        "Dynamic chatbot skills: collect info, create tickets, show products, escalate"
      ]
    },
    category: "AI/ML"
  },
  {
    id: 'product-10',
    title: "AI Voice Recognition for Conversational Chatbots",
    description: "An advanced voice recognition solution by Intellisense Technology, designed to power conversational AI chatbots with real-time speech recognition and personalized voice interaction. Ideal for smart homes, automotive control, and enterprise AI systems.",
    features: [
      "Real-time speech generation and recognition",
      "Voice authentication and personalized voice assistant support",
      "Supports WiFi, 4G, Bluetooth, GPRS connectivity",
      "Easy installation with app-based control and sound alarms",
      "Smart home, automotive, and custom AI use cases"
    ],
    image: "/products/10/product-01.avif",
    screenshots: [
      "/products/10/product-02.avif",
      "/products/10/product-03.avif",
      "/products/10/product-04.avif",
    ],
    techSpecs: {
      frontend: [
        "Voice interface with real-time AI response",
        "App-controlled configuration and user preferences",
        "Customizable voice command sets and response flows"
      ],
      backend: [
        "AI-powered voice recognition engine with NLP",
        "Motion and sound sensor integration with alarms",
        "433 MHz wireless frequency and multi-language support",
        "Battery powered (AAA x2) with optional cloud connectivity"
      ]
    },
    category: "AI/ML"
  }



]
