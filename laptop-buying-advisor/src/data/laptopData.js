
export const laptopProfiles = [
  {
    id: "budget",
    name: "Budget Everyday Laptop",
    description: "An affordable laptop for everyday computing and basic productivity.",
    price: "$300–$600",
    cpu: "Modern Intel Core i3 / AMD Ryzen 3 or better",
    ram: "8 GB minimum; 16 GB preferred",
    storage: "256–512 GB SSD",
    gpu: "Integrated graphics",
    screen: "14–15.6 inches",
    battery: "5–8 hours (target)",
    portability: "High",
    gaming: "Basic games",
    uses: ["study", "office", "browsing"],
    minBudget: 300,
    maxBudget: 600,
    level: "Basic"
  },
  {
    id: "student",
    name: "Student & Productivity Laptop",
    description: "A balanced laptop for studying, research, multitasking, and office work.",
    price: "$500–$900",
    cpu: "Intel Core i5 / AMD Ryzen 5 or equivalent",
    ram: "16 GB",
    storage: "512 GB SSD",
    gpu: "Integrated graphics",
    screen: "14–15.6 inches",
    battery: "7–10 hours (target)",
    portability: "High",
    gaming: "Light gaming",
    uses: ["study", "office", "programming", "browsing"],
    minBudget: 500,
    maxBudget: 900,
    level: "Mid-range"
  },
  {
    id: "business",
    name: "Business & Professional Laptop",
    description: "A productivity-focused laptop with an emphasis on reliability, portability, and multitasking.",
    price: "$800–$1,400",
    cpu: "Intel Core i5/i7 or AMD Ryzen 5/7",
    ram: "16–32 GB",
    storage: "512 GB–1 TB SSD",
    gpu: "Integrated or entry-level dedicated GPU",
    screen: "13–15.6 inches",
    battery: "8–12 hours (target)",
    portability: "Very high",
    gaming: "Limited",
    uses: ["office", "programming", "business", "browsing"],
    minBudget: 800,
    maxBudget: 1400,
    level: "Premium"
  },
  {
    id: "developer",
    name: "Software Development Laptop",
    description: "A multitasking machine for programming, development tools, and virtual machines.",
    price: "$800–$1,600",
    cpu: "Intel Core i7 / AMD Ryzen 7 or equivalent",
    ram: "16–32 GB",
    storage: "1 TB SSD preferred",
    gpu: "Integrated or dedicated GPU depending on workload",
    screen: "14–16 inches",
    battery: "6–10 hours (target)",
    portability: "Medium to high",
    gaming: "Light to moderate",
    uses: ["programming", "office", "business"],
    minBudget: 800,
    maxBudget: 1600,
    level: "Performance"
  },
  {
    id: "gaming",
    name: "Gaming Laptop",
    description: "A performance-focused laptop for modern games and demanding graphics workloads.",
    price: "$900–$2,500+",
    cpu: "Modern Intel Core i7 / AMD Ryzen 7 or better",
    ram: "16–32 GB",
    storage: "1 TB SSD preferred",
    gpu: "Dedicated NVIDIA GeForce RTX or AMD Radeon GPU",
    screen: "15.6–17.3 inches",
    battery: "Usually limited during gaming",
    portability: "Low to medium",
    gaming: "High",
    uses: ["gaming", "programming", "creative"],
    minBudget: 900,
    maxBudget: 3000,
    level: "High performance"
  },
  {
    id: "creator",
    name: "Creative Workstation Laptop",
    description: "Designed for video editing, graphic design, photography, and 3D workloads.",
    price: "$1,200–$3,000+",
    cpu: "Intel Core i7/i9 or AMD Ryzen 7/9",
    ram: "32 GB preferred",
    storage: "1 TB SSD or more",
    gpu: "Dedicated GPU with sufficient graphics memory",
    screen: "15–16 inches, color-accurate display",
    battery: "5–9 hours (target)",
    portability: "Medium",
    gaming: "High, model dependent",
    uses: ["creative", "video", "design", "programming"],
    minBudget: 1200,
    maxBudget: 3500,
    level: "Workstation"
  },
  {
    id: "ultrabook",
    name: "Premium Ultrabook",
    description: "A lightweight laptop for frequent travel, long workdays, and everyday productivity.",
    price: "$900–$2,000",
    cpu: "Modern Intel Core Ultra / AMD Ryzen 7 or Apple M-series",
    ram: "16 GB",
    storage: "512 GB–1 TB SSD",
    gpu: "Efficient integrated graphics",
    screen: "13–14 inches",
    battery: "10–15 hours (target)",
    portability: "Excellent",
    gaming: "Basic to moderate",
    uses: ["travel", "office", "study", "business", "browsing"],
    minBudget: 900,
    maxBudget: 2000,
    level: "Premium"
  }
];

export const questions = [
  {
    id: "budget",
    title: "What is your budget?",
    description: "Choose the maximum amount you are comfortable spending.",
    options: [
      { label: "Under $400", value: 350 },
      { label: "$400–$600", value: 600 },
      { label: "$600–$900", value: 900 },
      { label: "$900–$1,200", value: 1200 },
      { label: "$1,200–$1,600", value: 1600 },
      { label: "$1,600–$2,000", value: 2000 },
      { label: "$2,000+", value: 3000 }
    ]
  },
  {
    id: "primaryUse",
    title: "What will you mainly use the laptop for?",
    description: "Select the most important use.",
    options: [
      { label: "Studying and university", value: "study" },
      { label: "Office and everyday work", value: "office" },
      { label: "Programming and software development", value: "programming" },
      { label: "Gaming", value: "gaming" },
      { label: "Video editing and creative work", value: "creative" },
      { label: "Business and professional work", value: "business" },
      { label: "Browsing and entertainment", value: "browsing" }
    ]
  },
  {
    id: "secondaryUse",
    title: "Do you have another important use?",
    description: "Choose the closest match, or select none.",
    options: [
      { label: "No additional use", value: "none" },
      { label: "Gaming", value: "gaming" },
      { label: "Programming", value: "programming" },
      { label: "Video editing and design", value: "creative" },
      { label: "Office and multitasking", value: "office" },
      { label: "Travel and portability", value: "travel" }
    ]
  },
  {
    id: "gamingLevel",
    title: "How demanding are your gaming needs?",
    description: "Select your expected gaming workload.",
    options: [
      { label: "No gaming", value: "none" },
      { label: "Casual and indie games", value: "casual" },
      { label: "Popular games at medium settings", value: "medium" },
      { label: "Modern AAA games at high settings", value: "high" },
      { label: "Competitive gaming and high refresh rates", value: "competitive" }
    ]
  },
  {
    id: "portability",
    title: "How important is portability?",
    description: "Consider how often you will carry your laptop.",
    options: [
      { label: "Very important — lightweight laptop", value: "veryHigh" },
      { label: "Important — balanced weight", value: "high" },
      { label: "Not very important", value: "medium" },
      { label: "Performance matters more than weight", value: "low" }
    ]
  },
  {
    id: "screen",
    title: "What screen size do you prefer?",
    description: "Choose your preferred display size.",
    options: [
      { label: "13–14 inches", value: "small" },
      { label: "15–16 inches", value: "medium" },
      { label: "17 inches or larger", value: "large" },
      { label: "No preference", value: "any" }
    ]
  },
  {
    id: "ram",
    title: "How much memory do you need?",
    description: "Choose your preferred RAM capacity.",
    options: [
      { label: "8 GB — basic tasks", value: 8 },
      { label: "16 GB — everyday multitasking", value: 16 },
      { label: "32 GB — heavy multitasking", value: 32 },
      { label: "64 GB or more — demanding workloads", value: 64 },
      { label: "Not sure — recommend for me", value: 0 }
    ]
  },
  {
    id: "storage",
    title: "How much storage do you need?",
    description: "Think about applications, documents, games, and media.",
    options: [
      { label: "256 GB", value: 256 },
      { label: "512 GB", value: 512 },
      { label: "1 TB", value: 1024 },
      { label: "2 TB or more", value: 2048 },
      { label: "Not sure", value: 0 }
    ]
  },
  {
    id: "battery",
    title: "How important is battery life?",
    description: "Choose your expected battery experience.",
    options: [
      { label: "Maximum battery life", value: "maximum" },
      { label: "A full working or study day", value: "high" },
      { label: "Average battery life is fine", value: "medium" },
      { label: "Battery is not important", value: "low" }
    ]
  },
  {
    id: "os",
    title: "Which operating system do you prefer?",
    description: "Choose your preferred operating system.",
    options: [
      { label: "Windows", value: "windows" },
      { label: "macOS", value: "macos" },
      { label: "Linux", value: "linux" },
      { label: "ChromeOS", value: "chromeos" },
      { label: "No preference", value: "any" }
    ]
  }
];
