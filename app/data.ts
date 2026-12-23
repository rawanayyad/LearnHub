// All the content of the site lives here.
// To add a course: copy one object, change it, and put its photo in public/courses.

export type Lesson = { title: string; minutes: number };

export type Course = {
  id: number;
  title: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  instructor: string;
  rating: number;
  students: number;
  hours: number;
  price: number;
  img: string;
  learn: string[];
  requirements: string[];
  lessons: Lesson[];
};

export const courses: Course[] = [
  {
    id: 1,
    title: "Complete Web Development Bootcamp",
    category: "Web Development",
    level: "Beginner",
    description:
      "Master full-stack web development with HTML, CSS, JavaScript, React, Node.js, and MongoDB. Build real-world projects and launch your career as a web developer.",
    instructor: "Sarah Johnson",
    rating: 4.8,
    students: 15420,
    hours: 42,
    price: 89.99,
    img: "/courses/web-development.jpg",
    learn: [
      "Build responsive pages with HTML and CSS",
      "Add behaviour to pages with JavaScript",
      "Build interfaces from React components",
      "Create a server with Node.js and store data in MongoDB",
    ],
    requirements: [
      "No prior experience required - we'll teach you everything you need to know",
      "A computer with internet connection",
      "Enthusiasm and willingness to learn",
    ],
    lessons: [
      { title: "Introduction to Web Development", minutes: 15 },
      { title: "HTML Fundamentals", minutes: 45 },
      { title: "CSS Styling Basics", minutes: 55 },
      { title: "JavaScript Essentials", minutes: 80 },
      { title: "Building Your First Website", minutes: 120 },
      { title: "React Framework Introduction", minutes: 75 },
      { title: "Backend Development with Node.js", minutes: 105 },
      { title: "Database Design with MongoDB", minutes: 90 },
    ],
  },
  {
    id: 2,
    title: "UI/UX Design Masterclass",
    category: "Design",
    level: "Intermediate",
    description:
      "Learn professional UI/UX design principles, Figma, Adobe XD, and create stunning user interfaces. Perfect for aspiring designers and developers.",
    instructor: "Michael Chen",
    rating: 4.9,
    students: 8930,
    hours: 28,
    price: 79.99,
    img: "/courses/ui-ux-design.jpg",
    learn: [
      "Understand users with simple research methods",
      "Turn ideas into wireframes and prototypes",
      "Choose colors and type that work together",
      "Design complete screens and systems in Figma",
    ],
    requirements: [
      "Basic computer skills",
      "A free Figma account",
      "A computer with internet connection",
    ],
    lessons: [
      { title: "Design Thinking Fundamentals", minutes: 30 },
      { title: "User Research Methods", minutes: 45 },
      { title: "Wireframing and Prototyping", minutes: 70 },
      { title: "Color Theory and Typography", minutes: 50 },
      { title: "Mastering Figma", minutes: 120 },
      { title: "Creating Design Systems", minutes: 90 },
    ],
  },
  {
    id: 3,
    title: "Digital Marketing Strategy",
    category: "Business",
    level: "Beginner",
    description:
      "Build successful marketing campaigns with SEO, social media, content marketing, and analytics. Grow your business or start your marketing career.",
    instructor: "Emily Rodriguez",
    rating: 4.7,
    students: 12100,
    hours: 22,
    price: 69.99,
    img: "/courses/digital-marketing.jpg",
    learn: [
      "Plan a campaign with a clear goal",
      "Help people find you with SEO",
      "Write content for social media and email",
      "Read your numbers and improve the next campaign",
    ],
    requirements: [
      "No marketing experience required",
      "A computer with internet connection",
      "A business or an idea to practise on",
    ],
    lessons: [
      { title: "Marketing Fundamentals", minutes: 25 },
      { title: "SEO Best Practices", minutes: 60 },
      { title: "Social Media Marketing", minutes: 55 },
      { title: "Content Marketing Strategy", minutes: 75 },
      { title: "Email Marketing Campaigns", minutes: 45 },
      { title: "Analytics and Measurement", minutes: 70 },
    ],
  },
  {
    id: 4,
    title: "Data Science with Python",
    category: "Data Science",
    level: "Intermediate",
    description:
      "Master data analysis, visualization, and machine learning with Python, Pandas, NumPy, and scikit-learn. Work with real datasets from the first week.",
    instructor: "Dr. James Wilson",
    rating: 4.8,
    students: 9240,
    hours: 38,
    price: 94.99,
    img: "/courses/data-science.jpg",
    learn: [
      "Clean messy data with Pandas",
      "Do fast calculations with NumPy",
      "Explain results with clear charts",
      "Train and test your first models",
    ],
    requirements: [
      "Basic Python: variables, loops and functions",
      "High school level mathematics",
      "A computer with internet connection",
    ],
    lessons: [
      { title: "Python for Data Analysis", minutes: 40 },
      { title: "Working with NumPy", minutes: 50 },
      { title: "Data Cleaning with Pandas", minutes: 80 },
      { title: "Data Visualization", minutes: 65 },
      { title: "Statistics You Need", minutes: 70 },
      { title: "Your First Machine Learning Model", minutes: 105 },
    ],
  },
  {
    id: 5,
    title: "Professional Photography Course",
    category: "Photography",
    level: "Beginner",
    description:
      "Learn photography from basics to advanced techniques. Master composition, lighting, and editing, and take photos you are proud to share.",
    instructor: "Alex Turner",
    rating: 4.9,
    students: 6780,
    hours: 26,
    price: 74.99,
    img: "/courses/photography.jpg",
    learn: [
      "Control aperture, shutter speed and ISO",
      "Compose a photo that leads the eye",
      "Use natural and artificial light",
      "Edit photos without overdoing it",
    ],
    requirements: [
      "Any camera, a phone camera is fine to start",
      "No prior experience required",
      "Time to go out and practise",
    ],
    lessons: [
      { title: "Getting to Know Your Camera", minutes: 30 },
      { title: "Exposure: Aperture, Shutter and ISO", minutes: 60 },
      { title: "Composition Rules", minutes: 45 },
      { title: "Working with Light", minutes: 70 },
      { title: "Shooting Portraits and Places", minutes: 85 },
      { title: "Editing Your Photos", minutes: 75 },
    ],
  },
  {
    id: 6,
    title: "Artificial Intelligence Fundamentals",
    category: "AI & Machine Learning",
    level: "Advanced",
    description:
      "Explore AI, machine learning, neural networks, and deep learning. Build intelligent applications and understand how they reach their answers.",
    instructor: "Dr. Sophia Lee",
    rating: 4.8,
    students: 7350,
    hours: 45,
    price: 99.99,
    img: "/courses/artificial-intelligence.jpg",
    learn: [
      "Explain how machines learn from data",
      "Build a neural network step by step",
      "Work with images and text",
      "Use AI in a responsible way",
    ],
    requirements: [
      "Good Python skills",
      "Linear algebra and probability basics",
      "A computer with internet connection",
    ],
    lessons: [
      { title: "What Is Artificial Intelligence?", minutes: 35 },
      { title: "Machine Learning Basics", minutes: 75 },
      { title: "Neural Networks", minutes: 90 },
      { title: "Deep Learning for Images", minutes: 100 },
      { title: "Working with Language", minutes: 95 },
      { title: "Responsible AI", minutes: 40 },
    ],
  },
];

export const categories = ["All", ...new Set(courses.map((course) => course.category))];

// The numbers on the home page are calculated from the courses above,
// so they always match what the visitor can really see.
export const stats = {
  students: courses.reduce((sum, course) => sum + course.students, 0),
  instructors: new Set(courses.map((course) => course.instructor)).size,
  courses: courses.length,
  rating: courses.reduce((sum, course) => sum + course.rating, 0) / courses.length,
};

export function getCourse(id: number) {
  return courses.find((course) => course.id === id);
}

export function formatPrice(price: number) {
  return `$${price.toFixed(2)}`;
}

export function formatNumber(value: number) {
  return value.toLocaleString("en-US");
}

// 80 -> "1h 20min", 120 -> "2h", 45 -> "45 min"
export function formatMinutes(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours}h` : `${hours}h ${rest}min`;
}
