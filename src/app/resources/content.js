import { InlineCode } from "@/once-ui/components";

const person = {
  firstName: "Do Van",
  lastName: "Thinh",
  get name() {
    return `${this.firstName} ${this.lastName}`;
  },
  role: "Junior Frontend Developer",
  avatar: "/images/avatar.jpg",
  location: "Asia/Ho_Chi_Minh", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["Vietnamese", "English"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter = {
  display: true,
  title: <>Subscribe to {person.lastName}'s Newsletter</>,
  description: (
    <>
      I occasionally write about frontend development, mobile apps, and share
      thoughts on building scalable digital products.
    </>
  ),
};

const social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/thinh0311",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/do-van-thinh-635864196",
  },
  {
    name: "X",
    icon: "x",
    link: "",
  },
  {
    name: "Email",
    icon: "email",
    link: "mailto:thinhxt2000@gmail.com",
  },
  {
    name: "0398749931",
    icon: "phone",
    link: "tel:0398749931",
  },
];

const home = {
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Junior Frontend Developer</>,
  subline: (
    <>
      I'm {person.name}, a Frontend & Mobile Developer with 3 years of
      experience building scalable, production-ready web apps, mobile apps, and
      mini apps.
    </>
  ),
};

const about = {
  label: "About",
  title: "About me",
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Junior Frontend Developer with 3 years of experience building scalable,
        production-ready mobile applications, websites, and mini apps. Strong
        expertise in security, performance, stability, and modular architecture.
        Experienced in leading small teams.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "APPIFAI CO.,LTD",
        timeframe: "09/2023 - 07/2026",
        role: "Junior Frontend Developer",
        achievements: [
          <>
            Develop end-to-end mobile and web applications for multiple client
            projects.
          </>,
          <>
            Designed scalable React and React Native architectures for
            production environments.
          </>,
          <>
            Supported and guided 1 intern frontend developer; conducted code
            reviews and task planning.
          </>,
          <>
            Worked directly with clients to clarify requirements and deliver
            solutions.
          </>,
        ],
        images: [],
      },
      {
        company: "LARION CO.,LTD",
        timeframe: "03/2023 - 09/2023",
        role: "Mobile Developer",
        achievements: [
          <>Developed internal-use mobile application clients.</>,
          <>
            Implemented user-friendly features under the direction of team
            leads.
          </>,
        ],
        images: [],
      },
      {
        company: "DATVIET CO.,LTD",
        timeframe: "10/2022 - 01/2023",
        role: "Intern React Native Developer",
        achievements: [
          <>
            Developed new features and maintained existing ones under the
            direction of team leads.
          </>,
          <>Learned basic and advanced React Native concepts.</>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Education",
    institutions: [
      {
        name: "Posts and Telecommunications Institute of Technology",
        description: <>Information Technology (2018 - 2023).</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Web Development",
        description: (
          <>
            ReactJS, NextJS, Tailwind CSS, TypeScript, Vite, MUI Design, Zalo
            Mini App, Recharts.
          </>
        ),
        images: [],
      },
      {
        title: "Mobile Development",
        description: <>React Native, Expo, TypeScript, MoMo Mini App.</>,
        images: [],
      },
      {
        title: "Architecture & State Management",
        description: (
          <>
            Zustand, Redux, React Query, MMKV, Redux Toolkit, Context API.
          </>
        ),
        images: [],
      },
      {
        title: "Real-time & Native Integrations",
        description: (
          <>
            WebRTC (Janus Gateway), Socket.io, Firebase (FCM), MoEngage, Google
            Maps SDK, real-time tracking.
          </>
        ),
        images: [],
      },
      {
        title: "Tools",
        description: <>Xcode, Android Studio, Git, Jira, Bitbucket, AI.</>,
        images: [],
      },
    ],
  },
};

const blog = {
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work = {
  label: "Work",
  title: "My projects",
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery = {
  label: "Gallery",
  title: "My photo gallery",
  description: `A photo collection by ${person.name}`,
  // Images from https://pexels.com
  images: [
    {
      src: "/images/gallery/img-01.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/img-02.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/img-03.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/img-04.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/img-05.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/img-06.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/img-07.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/img-08.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/img-09.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/img-10.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/img-11.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/img-12.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/img-13.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/img-14.jpg",
      alt: "image",
      orientation: "horizontal",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
