/* Change this file to get your personal Porfolio */

// Website related settings
const settings = {
  isSplash: false, // Change this to false if you don't want Splash screen.
};

//SEO Related settings
const seo = {
  title: "Abdul's Portfolio",
  description:
    "A passionate individual who always thrives to work on end to end products which develop sustainable and scalable social and technical systems to create impact.",
  og: {
    title: "AbdulRehman Portfolio",
    type: "website",
    url: "http://abdulrehman.com/",
  },
};

//Home Page
const greeting = {
  title: "Abdul rehman",
  logo_name: "Abdulrehman",
  // nickname: "dual_star",
  subTitle:
    "A passionate individual who always thrives to work on end to end products which develop sustainable and scalable social and technical systems to create impact.",
  resumeLink:
    "https://drive.google.com/file/d/1V7I5IRzHXLaikWTPtMtGsJofoFiSQYoY/view?usp=drive_link",
  // portfolio_repository: "https://github.com/Moeez37/Portfolio",
  githubProfile: "https://github.com/Abdul123x",
};

const socialMediaLinks = [
  /* Your Social Media Link */
  // github: "https://github.com/ashutosh1919",
  // linkedin: "https://www.linkedin.com/in/ashutosh-hathidara-88710b138/",
  // gmail: "MoeezHayder98@gmail.com",
  // gitlab: "https://gitlab.com/MoeezHayder98",
  // facebook: "https://www.facebook.com/laymanbrother.19/",
  // twitter: "https://twitter.com/ashutosh_1919",
  // instagram: "https://www.instagram.com/dual_star/"

  {
    name: "Github",
    link: "https://github.com/Abdul123x",
    fontAwesomeIcon: "fa-github", // Reference https://fontawesome.com/icons/github?style=brands
    backgroundColor: "#181717", // Reference https://simpleicons.org/?q=github
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/abdulrehman-saleem/",
    fontAwesomeIcon: "fa-linkedin-in", // Reference https://fontawesome.com/icons/linkedin-in?style=brands
    backgroundColor: "#0077B5", // Reference https://simpleicons.org/?q=linkedin
  },
  // {
  //   // name: "YouTube",
  //   // link: "https://www.youtube.com/@MonsterGaming-sb4sd",
  //   // fontAwesomeIcon: "fa-youtube", // Reference https://fontawesome.com/icons/youtube?style=brands
  //   // backgroundColor: "#FF0000", // Reference https://simpleicons.org/?q=youtube
  // },
  {
    name: "Gmail",
    link: "mailto:work.abdulrehman2@gmail.com",
    fontAwesomeIcon: "fa-google", // Reference https://fontawesome.com/icons/google?style=brands
    backgroundColor: "#D14836", // Reference https://simpleicons.org/?q=gmail
  },
  {
    name: "X-Twitter",
    link: "https://x.com/",
    fontAwesomeIcon: "fa-x-twitter", // Reference https://fontawesome.com/icons/x-twitter?f=brands&s=solid
    backgroundColor: "#000000", // Reference https://simpleicons.org/?q=x
  },
  {
    name: "Facebook",
    link: "https://www.facebook.com/",
    fontAwesomeIcon: "fa-facebook-f", // Reference https://fontawesome.com/icons/facebook-f?style=brands
    backgroundColor: "#1877F2", // Reference https://simpleicons.org/?q=facebook
  },
  {
    name: "Instagram",
    link: "https://www.instagram.com/",
    fontAwesomeIcon: "fa-instagram", // Reference https://fontawesome.com/icons/instagram?style=brands
    backgroundColor: "#E4405F", // Reference https://simpleicons.org/?q=instagram
  },
];

const skills = {
  data: [
    {
      title: "Graphics Designing",
      fileName: "DataScienceImg",
      skills: [
        "⚡ Creating visually appealing designs using Adobe Photoshop, Illustrator, and Canva",
        "⚡ Expertise in logo design, branding, and social media graphics",
        "⚡ Designing engaging UI/UX layouts, posters, and marketing materials",
      ],

      softwareSkills: [],
    },
    {
      title: "Full Stack Development",
      fileName: "FullStackImg",
      skills: [
        "⚡ Building responsive website front end using React-NextJS, ",
        "⚡ Creating application backend in Node, Express",
      ],
      softwareSkills: [
        {
          skillName: "HTML5",
          fontAwesomeClassname: "simple-icons:html5",
          style: {
            color: "#E34F26",
          },
        },
        {
          skillName: "CSS3",
          fontAwesomeClassname: "fa-css3",
          style: {
            color: "#1572B6",
          },
        },
        {
          skillName: "Sass",
          fontAwesomeClassname: "simple-icons:sass",
          style: {
            color: "#CC6699",
          },
        },
        {
          skillName: "JavaScript",
          fontAwesomeClassname: "simple-icons:javascript",
          style: {
            backgroundColor: "#000000",
            color: "#F7DF1E",
          },
        },
        {
          skillName: "ReactJS",
          fontAwesomeClassname: "simple-icons:react",
          style: {
            color: "#61DAFB",
          },
        },
        {
          skillName: "NodeJS",
          fontAwesomeClassname: "devicon-plain:nodejs-wordmark",
          style: {
            color: "#339933",
          },
        },
        {
          skillName: "NPM",
          fontAwesomeClassname: "simple-icons:npm",
          style: {
            color: "#CB3837",
          },
        },
        {
          skillName: "Yarn",
          fontAwesomeClassname: "simple-icons:yarn",
          style: {
            color: "#2C8EBB",
          },
        },
        {
          skillName: "NextJs",
          fontAwesomeClassname: "simple-icons:nextdotjs",
          style: {
            color: "#000000",
          },
        },
        // {
        //   skillName: "Flutter",
        //   fontAwesomeClassname: "simple-icons:flutter",
        //   style: {
        //     color: "#02569B",
        //   },
        // },
      ],
    },
    // {
    //   title: "Cloud Infra-Architecture",
    //   fileName: "CloudInfraImg",
    //   skills: [
    //     "⚡ Experience working on multiple cloud platforms",
    //     "⚡ Hosting and maintaining websites on virtual machine instances along with integration of databases",
    //     "⚡ Deploying deep learning models on cloud to use on mobile devices",
    //     "⚡ Setting up streaming jobs from DB to Server or vice-versa on GCP and AWS",
    //   ],
    //   softwareSkills: [
    //     {
    //       skillName: "GCP",
    //       fontAwesomeClassname: "simple-icons:googlecloud",
    //       style: {
    //         color: "#4285F4",
    //       },
    //     },
    //     {
    //       skillName: "AWS",
    //       fontAwesomeClassname: "simple-icons:amazonaws",
    //       style: {
    //         color: "#FF9900",
    //       },
    //     },
    //     {
    //       skillName: "Azure",
    //       fontAwesomeClassname: "simple-icons:microsoftazure",
    //       style: {
    //         color: "#0089D6",
    //       },
    //     },
    //     {
    //       skillName: "Firebase",
    //       fontAwesomeClassname: "simple-icons:firebase",
    //       style: {
    //         color: "#FFCA28",
    //       },
    //     },
    //     {
    //       skillName: "PostgreSQL",
    //       fontAwesomeClassname: "simple-icons:postgresql",
    //       style: {
    //         color: "#336791",
    //       },
    //     },
    //     {
    //       skillName: "MongoDB",
    //       fontAwesomeClassname: "simple-icons:mongodb",
    //       style: {
    //         color: "#47A248",
    //       },
    //     },
    //     {
    //       skillName: "Docker",
    //       fontAwesomeClassname: "simple-icons:docker",
    //       style: {
    //         color: "#1488C6",
    //       },
    //     },
    //     {
    //       skillName: "Kubernetes",
    //       fontAwesomeClassname: "simple-icons:kubernetes",
    //       style: {
    //         color: "#326CE5",
    //       },
    //     },
    //   ],
    // },
    {
      title: "UI/UX Design",
      fileName: "DesignImg",
      skills: [
        "⚡ Designing highly attractive user interface for mobile and web applications",
        "⚡ Customizing logo designs and building logos from scratch",
        "⚡ Creating the flow of application functionalities to optimize user experience",
      ],
      softwareSkills: [
        {
          skillName: "Adobe XD",
          fontAwesomeClassname: "simple-icons:adobexd",
          style: {
            color: "#FF2BC2",
          },
        },
        {
          skillName: "Figma",
          fontAwesomeClassname: "simple-icons:figma",
          style: {
            color: "#F24E1E",
          },
        },
        {
          skillName: "Adobe Illustrator",
          fontAwesomeClassname: "simple-icons:adobeillustrator",
          style: {
            color: "#FF7C00",
          },
        },
        {
          skillName: "Inkscape",
          fontAwesomeClassname: "simple-icons:inkscape",
          style: {
            color: "#000000",
          },
        },
      ],
    },
  ],
};

// Education Page
const competitiveSites = {
  competitiveSites: [
    // {
    //   siteName: "LeetCode",
    //   iconifyClassname: "simple-icons:leetcode",
    //   style: {
    //     color: "#F79F1B",
    //   },
    //   profileLink: "https://leetcode.com/u/Moeez786/",
    // },
    // {
    //   siteName: "HackerRank",
    //   iconifyClassname: "simple-icons:hackerrank",
    //   style: {
    //     color: "#2EC866",
    //   },
    //   profileLink: "https://www.hackerrank.com/profile/haydermoeez",
    // },
    // {
    //   siteName: "Codechef",
    //   iconifyClassname: "simple-icons:codechef",
    //   style: {
    //     color: "#5B4638",
    //   },
    //   profileLink: "https://www.codechef.com/users/haydermoeez",
    // },
    // {
    //   siteName: "Codeforces",
    //   iconifyClassname: "simple-icons:codeforces",
    //   style: {
    //     color: "#1F8ACB",
    //   },
    //   profileLink: "https://codeforces.com/profile/Moeezhayder",
    // },
    // {
    //   siteName: "Hackerearth",
    //   iconifyClassname: "simple-icons:hackerearth",
    //   style: {
    //     color: "#323754",
    //   },
    //   profileLink: "https://www.hackerearth.com/@haydermoeez",
    // },
  ],
};
// pucit-conducts-entrance-test-1501449030-8869

const degrees = {
  degrees: [
    {
      title: "Virtual University of Pakistan",
      subtitle: "Bachlor of Science in Computer Science",
      logo_path: "pucit.png",
      alt_name: "Vu",
      duration: "2021 - 2025",
      descriptions: [
        "⚡ I have studied basic Computer Science subjects like DS, Algorithms, DBMS, OS, CA, AI etc.",
        "⚡ Apart from this, I have done courses on Graphics Designing and Full Stack Development.",
      ],
      website_link: "https://www.vu.edu.pk/",
    },
  ],
};

const certifications = {
  certifications: [
    // {
    //   title: "Web Development Bootcamp",
    //   subtitle: "- Prishant Sir",
    //   logo_path: "OIP.jpeg",
    //   certificate_link: "https://www.udemy.com/certificate/UC-12345/",
    //   alt_name: "Udemy",
    //   color_code: "#EC525299",
    // },
    {
      title: "JavaScript: The Advanced Concepts",
      subtitle: "- Akshay Saini",
      logo_path: "advanced_js.jpg",
      certificate_link:
        "https://www.youtube.com/watch?v=pN6jk0uUrD8&list=PLlasXeu85E9cQ32gLCvAvr9vNaUccPVNP",
      alt_name: "Zero To Mastery",
      color_code: "#00000099",
    },
    // {
    //   title: "Python for Everybody",
    //   subtitle: "- Charles Severance",
    //   logo_path: "Python.jpg",
    //   certificate_link:
    //     "https://www.coursera.org/account/accomplishments/verify/ABC123XYZ",
    //   alt_name: "Coursera",
    //   color_code: "#2A73CC",
    // },
    {
      title: "React - The Complete Guide",
      subtitle: "- Kg Coding By Prishant sir",
      logo_path: "react.jpeg",
      certificate_link: "https://www.youtube.com/watch?v=eILUmCJhl64&t=38233s",
      alt_name: "Udemy",
      color_code: "#EC525299",
    },
    {
      title: "MERN Stack Front To Back",
      subtitle: "- Akshay Saini",
      logo_path: "MERN Stack Front To Back.png",
      certificate_link: "https://namastedev.com/learn/namaste-node",
      alt_name: "Traversy Media",
      color_code: "#D83B0199",
    },
    {
      title: "Advanced CSS and Sass",
      subtitle: "- Jonas Schmedtmann",
      logo_path: "css and sass.jpg",
      certificate_link: "https://www.udemy.com/certificate/UC-20202/",
      alt_name: "Udemy",
      color_code: "#EC525299",
    },
    {
      title: "Node.js, Express, MongoDB & More",
      subtitle: "- Andrew Mead",
      logo_path: "Building-a-RESTful-API-Using-Node.webp",
      certificate_link: "https://www.udemy.com/certificate/UC-30303/",
      alt_name: "Udemy",
      color_code: "#EC525299",
    },
    // {
    //   title: "Vue - The Complete Guide",
    //   subtitle: "- Maximilian Schwarzmüller",
    //   logo_path: "vuecomp.jpeg",
    //   certificate_link: "https://www.udemy.com/certificate/UC-40404/",
    //   alt_name: "Udemy",
    //   color_code: "#EC525299",
    // },
    {
      title: "Fullstack Open",
      subtitle: "- University of Helsinki",
      logo_path: "fullstack.jpg",
      certificate_link: "https://fullstackopen.com/en/certificates/UC-50505/",
      alt_name: "University of Helsinki",
      color_code: "#0000FF",
    },
    // {
    //   title: "Django for Everybody",
    //   subtitle: "- Charles Severance",
    //   logo_path: "django app.png",
    //   certificate_link:
    //     "https://www.coursera.org/account/accomplishments/verify/DEF456UVW",
    //   alt_name: "Coursera",
    //   color_code: "#2A73CC",
    // },
    {
      title: "JavaScript Algorithms and Data Structures",
      subtitle: "- Colt Steele",
      logo_path: "maxresdefault.jpg",
      certificate_link: "https://www.udemy.com/certificate/UC-60606/",
      alt_name: "Udemy",
      color_code: "#EC525299",
    },
    // {
    //   title: "AWS Certified Solutions Architect",
    //   subtitle: "- Neal Davis",
    //   logo_path: "th.jpeg",
    //   certificate_link: "https://www.udemy.com/certificate/UC-70707/",
    //   alt_name: "Udemy",
    //   color_code: "#FF9900",
    // },
  ],
};

// Experience Page
const experience = {
  title: "Experience",
  subtitle: "Work, Internship and Volunteership",
  description:
    "I am working as a MERN Stack Developer, building scalable and user-friendly web applications. With a strong focus on React.js, Node.js, Express, and MongoDB, I enjoy turning ideas into real-world solutions. I have collaborated with both startups and established companies, gaining hands-on experience in modern web development. Outside of coding, I also love creating engaging cricket content and staying active in tech communities to learn, share, and grow.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Work",
      work: true,
      experiences: [
        {
          title: "MERN Stack Developer",
          company: "Freelance / Projects",
          company_url: "https://www.linkedin.com/in/abdulrehman-saleem/",
          logo_path: "Arrivy_new_logo.svg",
          duration: "June 2024 - Present",
          location: "Lahore, Pakistan",
          description:
            "I have been working as a MERN Stack Developer, building responsive and scalable web applications using React.js, Node.js, Express, and MongoDB. My work involves creating dynamic and user-friendly interfaces with React and Tailwind CSS while ensuring efficient backend functionality with Node.js and Express. I have also worked with Strapi CMS to manage content seamlessly and integrated REST APIs with authentication using JWT and cookies. Additionally, I have collaborated with startups to deliver complete MERN-based solutions and deployed applications on platforms such as Vercel, Netlify, and Render.",
          color: "#000000",
        },
      ],
    },
    // {
    //   title: "Internships",
    //   experiences: [
    //     {
    //       title: "Software Developer",
    //       company: "Arrivy Inc.",
    //       company_url: "https://www.linkedin.com/company/arrivy/about",
    //       logo_path: "Arrivy_new_logo.svg",
    //       duration: "April 2023 - present",
    //       location: "Lahore, Pakistan",
    //       description:
    //         "Developed dynamic interfaces with ReactJS and React-Bootstrap, enhancing user experience. Built efficient APIs using Python Django and integrated APIs like Calendly and Nimble for seamless communication. Created solutions to process data effectively without server management.",
    //       color: "#000000",
    //     },
    //     {
    //       title: "Freelancing",
    //       company: "Platform: Fiverr",
    //       company_url: "https://www.fiverr.com/",
    //       logo_path: "Fiverr.png",
    //       duration: "May 2021 - April 2023",
    //       location: "Remote",
    //       description:
    //         "As a freelancer on Fiverr, I have successfully developed various projects using the MERN stack (MongoDB, Express.js, React.js, Node.js). My work focuses was on creating efficient and scalable web applications, delivering high-quality results for my clients.i developed i lot of E-Commerece App, CMS and many more.",
    //       color: "#0071C5",
    //     },
    //     {
    //       title: "Frontend Web Developer",
    //       company: "Interns Pakistan · Internship",
    //       company_url:
    //         "https://www.linkedin.com/company/interns-pakistan/about/",
    //       logo_path: "internship_pakistan.jpeg",
    //       duration: "May 2021 - Aug 2022",
    //       location: "Remote",
    //       description:
    //         "During my internship, I mastered essential front-end tools such as HTML, CSS, Bootstrap, JQuery, and JSP, using them to develop cross-platform features with a focus on enhancing user interaction and design flexibility. This experience provided me with practical skills in crafting seamless web experiences and refining user interfaces.",
    //       color: "#ee3c26",
    //     },
    //   ],
    // },
    {
      title: "Co-curricular activities",
      experiences: [
        // {
        //   title: "Head of Indoor Games",
        //   company: "PUCIT",
        //   company_url: "https://pucit.edu.pk/",
        //   logo_path: "pucit.png",
        //   duration: "June 2022 - April-2024 ",
        //   location: "Lahore, Punjab",
        //   description:
        //     "As the Head of Indoor Games at Punjab University College of Information Technology (PUCIT), I spearheaded initiatives to foster engagement and camaraderie among students through a diverse range of indoor activities. Within the vibrant community of PUCIT, I organized and facilitated events designed to cater to various interests and skill levels, promoting inclusivity and teamwork. ",
        //   color: "#4285F4",
        // },
        {
          title: "Microsoft Student Partner",
          company: "Microsoft",
          company_url: "https://www.microsoft.com/",
          logo_path: "microsoft_logo.png",
          duration: "Aug 2023 - May 2024",
          location: "Punjab, Pakistan",
          description:
            "Microsoft Student Partner is a program for university students to lead the awareness and use of Cloud especially Azure tools in the development of their projects and startups. Under this program, I have organised hands on workshops and seminars to teach Cloud Computing concepts to students.",
          color: "#D83B01",
        },
      ],
    },
  ],
};

// Projects Page
const projectsHeader = {
  title: "Projects",
  description:
    "My projects makes use of vast variety of latest technology tools. My best experience is to create MERN Stack projects and deploy them to web applications using cloud infrastructure.",
  avatar_image_path: "projects_image.svg",
};

const publicationsHeader = {};

const publications = {
  data: [],
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Contact Me",
    profile_image_path: "Moeez-hayder.svg",
    description:
      "I am available on almost every social media. You can message me, I will reply within 24 hours. I can help you with React, Next, Node and MERN stack apps.",
  },
  blogSection: {
    title: "LinkedIn",
    subtitle:
      "I use LinkedIn to share my professional journey, document my experiences as a MERN Stack Developer, and post insights about web development and modern technologies. It’s also where I connect with other developers, exchange knowledge, and stay updated with industry trends.",
    link: "https://www.linkedin.com/in/abdulrehman-saleem/",
    avatar_image_path: "blogs_image.svg",
  },
  addressSection: {
    title: "Address",
    subtitle: "Lahore, Punjab",
    locality: "Lahore",
    country: "Pakistan",
    region: "Asia",
    postalCode: "37110",
    streetAddress: "Bhatta Chowk",
    avatar_image_path: "address_image.svg",
    location_map_link: "https://maps.app.goo.gl/PbpYYUS5crXJ2jH9A",
  },
  phoneSection: {
    title: "",
    subtitle: "",
  },
};

export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  experience,
  projectsHeader,
  publicationsHeader,
  publications,
  contactPageData,
};
