export type Project = {
  name: string;
  description: string;
  tech: string[];
  href: string;
  live?: string;
  featured?: boolean;
};

export type Course = {
  code: string;
  name: string;
  semester: string;
  rating: number;
  difficulty: number;
  workload: number;
  review: string;
  advice: string;
};

export type TravelStop = {
  city: string;
  country: string;
  x: number;
  y: number;
  date: string;
  blurb: string;
  memory: string;
  image: string;
};

export type SkillBill = {
  name: string;
  value: number;
  descriptor: string;
  years: string;
  proof: string;
  theme: string;
  logo: string;
};

export type SkillSection = {
  title: string;
  items: string[];
};

export const profile = {
  name: "Musheer Siddiqui",
  initials: "MS",
  role: "Computer Software Engineering Student",
  location: "Toronto, Canada",
  status: "Available for interesting work in USA & Canada",
  intro:
    "I build innovative and thoughtful software, automation, and digital experiences that make overwhelming tasks feel simple.",
  email: "musheersid098@gmail.com",
  github: "https://github.com/musheersid098",
  linkedin: "https://www.linkedin.com/in/musheer-siddiqui/",
};

export const projects: Project[] = [
  {
    name: "Weather Pattern Analyzer",
    description:
      "A C program that analyzes historical weather data to identify patterns and trends, using algorithms for data processing and statistical analysis.",
    tech: ["C"],
    href: "https://github.com/musheersid098/Weather-Pattern-Analysis",
    featured: true,
  },
  {
    name: "Bookstore Application",
    description:
      "This application simulates a bookstore management system from customer and owner perspectives, featuring a loyalty system using the state design pattern, and a checkout process with login functionality.",
    tech: ["Java", "JavaFX"],
    href: "https://github.com/musheersid098/Bookstore",
    featured: true,
  },
  {
    name: "Unique CPU",
    description:
      "This VHDL proJECT includes three Central Processing Units, all equipped to make alterations to a sequence of numbers where the switches and controls execute the coded functions.",
    tech: ["VHDL"],
    href: "https://github.com/musheersid098/UniqueCPU", 
    featured: true,
  },
  {
    name: "Job Board Database Management System",
    description:
      "This program is a database management system for a job board, allowing users to post and search for job listings, manage applications, and track application progress.",
    tech: ["Java", "HTML", "CSS", "SQL"],
    href: "https://github.com/musheersid098/Job-Board-DBMS",
    featured: true,
  },
];

export const courses: Course[] = [
  {
    code: "CEN 100",
    name: "Introduction to Engineering",
    semester: "Semester 1",
    rating: 3.5,
    difficulty: 1,
    workload: 2.5,
    review:
      "A great opportunity to learn about different disciplines within engineering. It's tutorials allow one to enhance their team building and communication skills.",
    advice: "Keep an open mind to all engineering disciplines.",
  },
  {
    code: "CHY 102",
    name: "General Chemistry",
    semester: "Semester 1",
    rating: 9.5,
    difficulty: 4,
    workload: 4,
    review:
      "Grade 11 and 12 highschool chemistry set me up for this course! As you have a fair understanding of secondary school chemistry concepts, you should be fine.",
    advice: "Treat the homework assignments as problem sets for the exam.",
  },
  {
    code: "MTH 140",
    name: "Calculus I",
    semester: "Semester 1",
    rating: 5.9,
    difficulty: 4,
    workload: 4,
    review:
      "This course begins as a course review, but continues into newer concepts such as definite and indefinite integrals, the Fundamental Theorem of Integral Calculus, and Areas & Volumes. Tutorials consist of a weekly quiz, but they're difficult! ",
    advice: "Attend the lectures and do past exams.",
  },
  {
    code: "MTH 141",
    name: "Linear Algebra",
    semester: "Semester 1",
    rating: 4.5,
    difficulty: 5,
    workload: 4,
    review:
      "This is a very heavy course because it tends to differ from math ideas and concepts taught in highschool. I found it difficult to manage the homework, labs and exams.",
    advice: "Focus on understanding the details for this course.",
  },
  {
    code: "PCS 211",
    name: "Physics - Mechanics",
    semester: "Semester 1",
    rating: 9.2,
    difficulty: 2,
    workload: 2,
    review:
      "This course reviews the foundations of high school mechanics, and the labs give you hands on experience with theoretical concepts.",
    advice: "Attend the study halls and do practice exams.",
  },
  {
    code: "CPS 188",
    name: "Computer Programming Fundamentals",
    semester: "Semester 2",
    rating: 9.5,
    difficulty: 1,
    workload: 1,
    review:
      "If you have never learned C before, this course gives you a good balance of programming standards, as well as C-specific syntax/concepts.",
    advice: "Understanding the labs will set you up for exam success.",
  },

    {
    code: "ECN 801",
    name: "Principles of Engineering Economics",
    semester: "Semester 2",
    rating: 3.8,
    difficulty: 4,
    workload: 2,
    review:
      "This is an important course to relate finances to engineering. I feel the concepts would be better retained if it was taught later in the program though.",
    advice: "Heavy curves are applied to the exams, as tests are difficult.",
  },

    {
    code: "ELE 202",
    name: "Electric Circuit Analysis",
    semester: "Semester 2",
    rating: 9.7,
    difficulty: 3,
    workload: 3,
    review:
      "This course is an awesome introductory class to circuits, and it gives context to electrical jargon you may have heard in high school.",
    advice: "Learn how to use the bread board during labs. Electrical labs build on eachother.",
  },
    {
    code: "MTH 240",
    name: "Calculus II",
    semester: "Semester 2",
    rating: 10.0,
    difficulty: 1,
    workload: 1,
    review:
      "Calculus II is different from Calculus I. It focusses on integration and derivatives, and learning about the implications of it in future courses is interesting.",
    advice: "Do all of the lecture practice problems, it will set you up for success in the exams.",
  },
    {
    code: "PCS 125",
    name: "Physics - Waves and Fields",
    semester: "Semester 2",
    rating: 6.6,
    difficulty: 3,
    workload: 2,
    review:
      "This course focusses on waves and fields. There parallels from Grade 12 Physics in this course, but we also discussed sinusoidal wave design too.",
    advice: "Understand the theoretical portion of this course, as many exam questions focus on the theory.",
  },
    {
    code: "COE 318",
    name: "Software Systems",
    semester: "Semester 3",
    rating: 4.3,
    difficulty: 2,
    workload: 2,
    review:
      "This is an introductory Java course, and it is a good course to build a foundation for Object Oriented Programming.",
    advice: "Syntax memorization is important, as it is tested during the exams.",
  },
    {
    code: "COE 328",
    name: "Digital Systems",
    semester: "Semester 3",
    rating: 3.9,
    difficulty: 2,
    workload: 5,
    review:
      "It is really easy to fall behind in this course. The course moves very quick, and binary concepts require some time to adjust to.",
    advice: "Start the labs as soon as possible. They require a lot of time.",
  },
    {
    code: "ELE 302",
    name: "Electric Networks",
    semester: "Semester 3",
    rating: 8.5,
    difficulty: 2,
    workload: 2,
    review:
      "This course builds on the concepts from ELE 202, but also introduces AC circuitry. The course was very interesting, and the labs were fun.",
    advice: "Do practice exams, as they follow a very similar format each year.",
  },
    {
    code: "MTH 425/MTH 312",
    name: "Differential Equations and Vector Calculus",
    semester: "Semester 3",
    rating: 4.2,
    difficulty: 4,
    workload: 1,
    review:
      "Understanding this course depends on how it is taught. The introduction of the z-space while applying diffrential and vector concepts could be overwhelming.",
    advice: "Do practice problems, it will help you understand concepts clearer.",
  },
    {
    code: "PCS 224",
    name: "Solid State Physics",
    semester: "Semester 3",
    rating: 8.9,
    difficulty: 2,
    workload: 2,
    review:
      "This course blends physics and electronic circuits together. It provides a theoretical background to how MOSFETs work, and their purpose circuitry.",
    advice: "Tutorial sessions are similar to exam problems. Sometimes the TA will drop hints!",
  },
    {
    code: "CMN 432",
    name: "Communication in the Engineering Professions",
    semester: "Semester 4",
    rating: 8.9,
    difficulty: 1,
    workload: 2,
    review:
      "As engineering students, its very important to learn how to communicate both professionally and effectively. This course reminds us of that, and teaches us why it is important.",
    advice: "Take this course through Chang.",
  },
    {
    code: "COE 428",
    name: "Engineering Algorithms and Data Structures",
    semester: "Semester 4",
    rating: 9.6,
    difficulty: 3,
    workload: 2,
    review:
      "This course refreshes one's knowledge of algorithms and data structures. It is a great introductory course which focusses on time complexities and common search and sorting algorithms.",
    advice: "Attend the lectures, as the professor goes through meaningful co-op interview questions.",
  },
    {
    code: "COE 528",
    name: "Object Oriented Eng Analysis and Design",
    semester: "Semester 4",
    rating: 9.7,
    difficulty: 3,
    workload: 2,
    review:
      "This course is the foundation of software engineering co-ops. It reviews COE 318 OOP concepts, and explains different design patterns and when to use them.",
    advice: "Start the final phase of the group project early!",
  },
    {
    code: "ELE 404",
    name: "Electronic Circuits I",
    semester: "Semester 4",
    rating: 6.5,
    difficulty: 3,
    workload: 2,
    review:
      "This course is related to PCS 224 in the sense it touches on the uses of MOSFETS. Taking this along with PCS 224 was helpful in overcoming concept hurdles.",
    advice: "Do textbook problems for the exams, as a lot of inspiration is pulled from the book.",
  },
    {
    code: "MTH 314",
    name: "Discrete Mathematics for Engineers",
    semester: "Semester 4",
    rating: 4.4,
    difficulty: 2,
    workload: 3,
    review:
      "This course is the foundation for many computer engineering courses. Discrete mathematics concepts come up in many future courses, so concrete concepts are important.",
    advice: "Excercise the use of a cheat sheet for the exams if permitted, it will be VERY helpful.",
  },
    {
    code: "CPS 510",
    name: "Database Systems I",
    semester: "Semester 5",
    rating: 7.5,
    difficulty: 3,
    workload: 3,
    review:
      "As someone who had no prior experience to databases and SQL, this course does a great job of introducing the concepts and syntax. The labs also provides a strong practical experience of the concepts.",
    advice: "Try to work on labs as soon as possible, as they build upon eachother towards a final project.",
  },
    {
    code: "COE 538",
    name: "Microprocessor Systems",
    semester: "Semester 5",
    rating: 7.4,
    difficulty: 3,
    workload: 3,
    review:
      "This course gives the inside detail of how computers work. Hands on experience in the microprocessor labs made concepts easier to understand, and held more value than the lecture concepts.",
    advice: "Ensure your robot car is fully changed when testing your project.",
  },
    {
    code: "ELE 532",
    name: "Signals and Systems II",
    semester: "Semester 5",
    rating: 4.9,
    difficulty: 5,
    workload: 4,
    review:
      "It is very difficult to understand these concepts without being able to SEE them. Signals and Systems is a purely theoretical course, and graphical models matter but are not sufficient on their own.",
    advice: "Do as many practice problems as possible, the more you do, the more you'll understand.",
  },
    {
    code: "MEC 511",
    name: "Thermo and Fluids",
    semester: "Semester 5",
    rating: 9.6,
    difficulty: 1,
    workload: 3,
    review:
      "A lot of this course is knowing when to apply one of it's many formulas. Labs are practically demonstrations, where the TA does the lab, and students record values.",
    advice: "Past exam questions are repeated, but with different numerical values.",
  },
    {
    code: "MTH 514",
    name: "Probability and Stochastic Processes",
    semester: "Semester 5",
    rating: 5.3,
    difficulty: 4,
    workload: 1,
    review:
      "Many programs have their variation of this course. Probability is a very important subject for research, but the professor's teaching style matters a lot on getting the point across.",
    advice: "Read exam questions carefully, because details will change how formulas should look.",
  },
];

export const skillBills: SkillBill[] = [
  {
    name: "Java",
    value: 92,
    descriptor: "Advanced",
    years: "5+ years",
    proof: "JavaFX applications, algorithms, OOP, and design patterns",
    theme: "java",
    logo: "/skills/java.svg",
  },
  {
    name: "Python",
    value: 86,
    descriptor: "Strong",
    years: "4+ years",
    proof: "Automation, scripting, data work, and interview problem solving",
    theme: "python",
    logo: "/skills/python.svg",
  },
  {
    name: "C",
    value: 82,
    descriptor: "Strong",
    years: "2+ years",
    proof: "Systems programming, file processing, arrays, and algorithms",
    theme: "c",
    logo: "/skills/c.svg",
  },
  {
    name: "TypeScript",
    value: 84,
    descriptor: "Strong",
    years: "3+ years",
    proof: "React interfaces, API integrations, and typed application logic",
    theme: "typescript",
    logo: "/skills/typescript.svg",
  },
  {
    name: "SQL",
    value: 78,
    descriptor: "Proficient",
    years: "3+ years",
    proof: "Relational modelling, joins, reporting, and query design",
    theme: "sql",
    logo: "/skills/sql.svg",
  },
    {
    name: "React",
    value: 70,
    descriptor: "Proficient",
    years: "1+ years",
    proof: "Interactive interfaces, reusable components, and application state.",
    theme: "python",
    logo: "/skills/python.svg",
  },
];

export const languages = [
  "Java",
  "Python",
  "C",
  "SQL",
  "JavaScript",
  "TypeScript",
  "VHDL",
  "Assembly",
  "YAML",
  "WDL",
];

export const technologiesAndFrameworks = [
  "JavaFX",
  "React",
  "Oracle Database",
  "JDBC",
  "Git/GitHub",
  "Power Automate",
  "Power BI",
  "ServiceNow",
  "Ansible",
  "HashiCorp Vault",
  "Infoblox",
  "MATLAB",
  "Quartus",
];

export const skillSections: SkillSection[] = [
  {
    title: "Languages",
    items: languages,
  },
  {
    title: "Technologies / Frameworks",
    items: technologiesAndFrameworks,
  },
];

export const travelStops: TravelStop[] = [
  {
    city: "Toronto",
    country: "Canada",
    x: 28.6,
    y: 25.7,
    date: "Home",
    blurb: "The city where it all started...",
    memory: "Growing up, making good friends, and learning everything I know.",
    image: "/travel/toronto.jpg",
  },
  {
    city: "Montréal",
    country: "Canada",
    x: 35.0,
    y: 24.7,
    date: "July 2026",
    blurb: "A great fusion of European architecture and Canadian mannerisms.",
    memory: "Seeing Ariana Grande at the Eternal Sunshine Tour set the bar high for live performers.",
    image: "/travel/montreal.jpg",
  },
  {
    city: "London",
    country: "United Kingdom",
    x: 46,
    y: 25,
    date: "August 2026",
    blurb: "There is always something to do in the city, so many stories on the street.",
    memory: "Spending quality time with families and friends.",
    image: "/travel/london.jpeg",
  },
  {
    city: "Paris",
    country: "France",
    x: 49,
    y: 30.5,
    date: "September 2026",
    blurb: "A fast paced city with much to discover. The countryside doesn't get the hype it equally deserves.",
    memory: "Seeing one of the most photographed buildings in real life was surreal.",
    image: "/travel/paris.jpeg",
  },
   {
    city: "Chicago",
    country: "USA",
    x: 25.7,
    y: 30.7,
    date: "July 2025",
    blurb: "This was a short family related trip! This city is by far the most similar to Toronto in terms of proximity, city culture, and suburbs.",
    memory: "Their deep-dish pizza is a must-try!",
    image: "/travel/chicago.jpg",
  },
   {
    city: "Washington DC",
    country: "USA",
    x: 28.9,
    y: 36.4,
    date: "January 2023",
    blurb: "I stopped by here while on my trip to New York City. ",
    memory: "It was awesome seeing the Neoclassical architecture of important buildings, and visit the Smithsonian Museum.",
    image: "/travel/washington.jpg",
  },
   {
    city: "New York City",
    country: "USA",
    x: 31.4,
    y: 31.4,
    date: "January 2023",
    blurb: "Spending time in NYC during New Year's was a blast! Times Square was very busy, but being among tourists made navigating the city's subway lines much easier.",
    memory: "Highlights of this trip was getting lost in the city core, trying NYC style pizza, and visiting the many POIs (such as the Statue of Liberty, Central Park, and Empire State Building).",
    image: "/travel/nyc.jpg",
  },
  {
    city: "Riyadh",
    country: "Saudi Arabia",
    x: 57,
    y: 46.8,
    date: "May 2024",
    blurb: "Although this trip was short, it was worthwhile. The food is amazing, and the people are kind!",
    memory: "The nightlife is is bustling, it truly never sleeps. The wilderness is equally as fun, nothing less of sand dunes and camels.",
    image: "/travel/riyadh.JPG",
  },
   {
    city: "Jeddah",
    country: "Saudi Arabia",
    x: 55.9,
    y: 42.1,
    date: "May 2024",
    blurb: "Although this was a short trip, it was a great place to visit. The city has a good residential/city balance, and some cool architecture.",
    memory: "Seeing and visitng the floating mosque was a lovely experience.",
    image: "/travel/jeddah.JPG",
  },
 
   {
    city: "Doha",
    country: "Qatar",
    x: 62.3,
    y: 46,
    date: "June 2024",
    blurb: "Qatar, as a country, is quite small. Nevertheless, I enjoyed my short stay here.",
    memory: "The Qatari public is very hospitable, and it was fun seeing where the 2022 FIFA World Cup took place.",
    image: "/travel/doha.jpeg",
  },
   {
    city: "Dubai",
    country: "UAE",
    x: 61.4,
    y: 41.5,
    date: "August 2019",
    blurb: "Dubai is the city of extravagence. The city manages to fit all of the world's extremes in one place.",
    memory: "The Dubai Mall itself required multiple days to visit it's entirety, and other landmarks required days of their own.",
    image: "/travel/dubai.jpg",
  },
   {
    city: "Mumbai",
    country: "India",
    x: 64.2,
    y: 52.4,
    date: "June 2019",
    blurb: "Mumbai is one of the country's biggest cities, and it is also star studded. There are many Bollywood stars' residences here. Being a coastal city, the climate is equally as warm as it is humid.",
    memory: "There are beautiful sites of rich history, including Kanheri Caves (built in the 1st century).",
    image: "/travel/mumbai.jpeg",
  },
   {
    city: "Nagpur",
    country: "India",
    x: 61,
    y: 58,
    date: "June 2024",
    blurb: "Nagpur is known as the center of undivided Hindustan. The city is also known as the orange city nationally (similar to Georgia, USA being known for peaches).",
    memory: "Spending time in Nagpur is full of family, pets, and shopping. I love visiting every time!",
    image: "/travel/nagpur.JPG",
  },
   {
    city: "Hyderabad",
    country: "India",
    x: 66.6,
    y: 58,
    date: "June 2024",
    blurb: "I have been visiting this city for as long as I could remember. It is always fun seeing my grandparents and learning more about the city as I get older.",
    memory: "Some of my favourite memories are seeing historians' statues, palaces, and the intricate bazaars.",
    image: "/travel/hyderabad.JPG",
  },
];

export const resume = {
  summary:
    "Software engineering student and automation-focused developer with experience converting operational pain points into efficient systems.",
  education: [
    {
      school: "Toronto Metropolitan University",
      credential: "Computer Software Engineering",
      date: "2023 - Current",
    },
  ],
  experience: [
    {company: "Royal Bank of Canada (RBC)",
      role: "Automation Analyst Engineer Co-op",
      date: "Sept. 2026 -",
      bullets: [
        "Develop and enhance automation solutions that streamline network security, risk, and compliance processes across RBC Technology & Operations.",
        "Collaborate with SRE and security teams to identify manual workflows, troubleshoot issues, and implement reliable process improvements.",
        "Support the monitoring, testing, and documentation of automated workflows to improve operational efficiency, accuracy, and control.",
      ],
    },
    {
      company: "Canadian Imperial Bank of Commerce (CIBC)",
      role: "Technical Systems Analyst Co-op",
      date: "Jan. 2026 - Aug. 2026",
      bullets: [
       "Automated a daily turnover report using Power Automate and ServiceNow integrations, reducing manual data entry by 25%, improving team handoffs, and saving $1,600 annually in server costs by leveraging Microsoft Office environment.",
        "Built a DNS record workflow using Ansible, ServiceNow, and Infoblox to validate, and apply infrastructure changes.",
        "Reviewed 125 knowledge-base documents, reducing outdated documentation by 15% and improving process accuracy.",
      ],
    },

    {
      company: "Faculty of Engineering and Architectural Science (TMU)",
      role: "Project Manager Intern",
      date: "Sept. 2025 - Dec. 2025",
      bullets: [
       "Facilitated project delivery for 30–40 first-year engineering students through teamwork, planning, and progress tracking.",
        "Supported Graduate Assistants with 50% of grading, reflections, training modules, and student communication tasks.",
        "Wrote weekly project reflections to track team progress, risks, and collaboration issues among 10–15 groups."
      ],
    },
  ],

  skills: skillSections,
};
