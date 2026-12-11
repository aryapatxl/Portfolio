import kitchenImage from './images/kitchenGuru.jpeg';
import slackImage from './images/slackimage.jpeg';
import epikImage from './images/epikImage.jpeg';
import ChatBotImage from './images/ChatBotImage.jpeg';
import CalcImage from './images/Calcimage.jpeg';
import warrantsImage from './images/warrantsImage.jpeg';

import CalcVisual from './images/CalcAPI.png';
import KitchenVideo from './videos/KitchenGuru.mov';
import SlackVideo from './videos/SlackBotDemo.mov';
import EpikVideo from './videos/EPIKVideo.MOV';
import DSAVideo from './videos/DSA-bot-dem.mov';

const projects = [
  {
    id: 'auditory',
    title: 'Auditory Learning App',
    subtitle: 'Personal · Ongoing',
    tagline: 'An audio-first study app aims to turn commutes and runs into review time.',
    role: 'Founder / Designer / Engineer',
    company: 'Independent',
    problem:
      'People absorb a surprising amount of information passively — on walks, runs, commutes — but flashcards, lecture clips, and interview prep all assume you are sitting in front of a screen.',
    about:
      'People absorb a surprising amount of information passively — on walks, runs, commutes — but flashcards, lecture clips, and interview prep all assume you are sitting in front of a screen. I am building an audio-first study app that turns that dead time into review time: it reads you prompts, listens to your answers, and gives real-time feedback, so studying can happen while you move. The app combines exercise with studying through AI voice prompts, and layers Anki-compatible spaced repetition on top so the right card comes back at the right time.',
    build: [
      'Conducting user interviews to validate the concept and define the MVP.',
      'Scoping the app to combine exercise with studying through AI voice prompts and real-time feedback.',
      'Anki-compatible spaced repetition plus interview-prep tooling powered by manual and auto-generated flashcards.',
    ],
    stack: ['React Native', 'AI Voice', 'Spaced Repetition', 'Anki'],
    techDetail: [
      { label: 'Platform', value: 'React Native' },
      { label: 'Core', value: 'AI voice prompts, real-time feedback' },
      { label: 'Learning engine', value: 'Anki-compatible spaced repetition' },
    ],
    links: [],
    cover: null,
    coverColor: '#f4c95d',
    coverAccent: '#e63946',
    coverLabel: 'NEW',
  },
  {
    id: 'brainjail',
    title: 'Brain Jail',
    subtitle: 'Personal',
    tagline: 'An open-source Mac tool closes the loopholes that let focus slip.',
    role: 'Creator / Engineer',
    company: 'Independent',
    problem: 'Every focus app has a loophole, and your future distracted self already knows all of them.',
    about:
      'Brain Jail is an open-source macOS productivity tool, written in Bash, that pairs Pomodoro sessions with app- and DNS-level website blocking. I built it around the usual escape hatches people rely on to wriggle out of a blocker, so the easy workarounds simply do not work and staying focused becomes the path of least resistance.',
    build: [
      'Combined Pomodoro timing with app and DNS-level site blocking.',
      'Designed around common bypass tricks to make distraction harder to reach.',
      'Shipped open-source for macOS.',
    ],
    stack: ['Bash', 'macOS', 'DNS'],
    techDetail: [
      { label: 'Platform', value: 'macOS' },
      { label: 'Core', value: 'Bash' },
      { label: 'Blocking', value: 'App-level and DNS-level' },
    ],
    links: [],
    cover: null,
    coverColor: '#5a3e85',
    coverAccent: '#2b2140',
    coverLabel: 'FOCUS',
  },
  {
    id: 'kitchen',
    title: 'Kitchen Guru',
    subtitle: 'Personal',
    tagline: "A home cook's app turns whatever is in the fridge into dinner.",
    role: 'Full-stack Engineer',
    company: 'Independent',
    problem:
      'Recipe sites assume you have every ingredient. Most weeknights you have six things and a deadline.',
    about:
      "Cooking can be full of challenges. After a busy day at work, I often find myself forgetting what ingredients I already have at home — and coming up with new recipes that use up my current stock is a huge struggle. To fix this, I developed a full-stack web application that makes meal preparation and inventory management easier. The app lets users create an account through Google, add and remove items in their inventory, and uses LLMs to generate new recipes based on their current stock, cuisine preferences, dietary restrictions, and the number of people they're cooking for.",
    build: [
      'Full-stack Next.js app that uses GROQ AI to save ingredients and dynamically generate personalized recipes.',
      'Inputs include diet and cuisine preferences for virtually unlimited variations.',
      'Launched on Vercel with CI/CD, Firebase for the database, and Google Sign-In for OAuth.',
    ],
    stack: ['Next.js', 'GROQ', 'Firebase', 'Vercel', 'OAuth'],
    techDetail: [
      { label: 'User Interface', value: 'Next.js, Material UI' },
      { label: 'Backend', value: 'Firebase for data management and Google Sign-In' },
      { label: "External API's", value: 'GROQ API' },
      { label: 'Deployment', value: 'Vercel with CI/CD' },
    ],
    video: KitchenVideo,
    links: [{ label: 'Live app', href: 'https://kitchen-guru.vercel.app' }],
    cover: kitchenImage,
  },
  {
    id: 'epik',
    title: 'AI Conversation Catalyst',
    subtitle: 'The EPIK Project',
    tagline: 'A GPT-4 tool gives anti-trafficking volunteers real-time backup in the hardest conversations.',
    role: 'ML Engineer',
    company: 'The EPIK Project',
    problem:
      'Volunteers were entering high-stakes conversations with no scaffolding. Response latency cost trust.',
    about:
      'The EPIK Project is a non-profit dedicated to combating human trafficking in the US by reducing sexual exploitation. EPIK deploys fake advertisements to attract potential perpetrators, then volunteers engage them in “therapeutic” conversations to dissuade them from committing exploitation. These conversations are critical — but they can be difficult to navigate and emotionally draining. Our team built a conversation-analysis tool designed to assist volunteers in managing these conversations effectively, deployed on Hugging Face with a GPT-4–powered real-time support layer and an NLP classification pipeline that improved response efficiency by 30%.',
    build: [
      'Deployed a GPT-4–powered real-time support tool on Hugging Face for intervention volunteers.',
      'Built an NLP classification pipeline that improved response efficiency by 30%.',
    ],
    stack: ['GPT-4', 'Hugging Face', 'NLP', 'Python'],
    techDetail: [
      { label: 'User Interface', value: 'Hugging Face' },
      { label: 'Backend', value: 'Python' },
      {
        label: 'Libraries & APIs',
        value: 'Torch, Transformers, Gradio, LangChain, OpenAI API, COSMIC Model, SpaCy, NLTK, Matplotlib, Pandas',
      },
    ],
    video: EpikVideo,
    note: 'This project was developed for an external stakeholder for exclusive use. The code is stored in a private repository, so the project link is not publicly accessible.',
    links: [],
    cover: epikImage,
  },
  {
    id: 'slack',
    title: 'DEI Slack Bot',
    subtitle: 'Community Health Analytics in Open-Source Software',
    tagline: 'A Slack bot cuts the hunt for professional, inclusive language by 70 percent.',
    role: 'Software Engineer',
    company: 'CHAOSS',
    problem:
      'International students were burning hours digging for the "right" professional phrasing on threads and search engines.',
    about:
      'With the growing presence of international students in universities, adapting to professional and DEI-oriented language can be a significant challenge. As a project for CHAOSS, I worked alongside a team to solve this. Our solution is a friendly, inclusive word-checking Slack Bot that detects and guides students toward appropriate language use — checking the messages Slack users send and suggesting corrections in the flow of conversation, cutting search time by 70%.',
    build: [
      'Built a Bolt.js feedback-learning Slack bot.',
      'Integrated 2 external APIs and 1 custom REST API.',
      'Reduced search time by 70%.',
    ],
    stack: ['Bolt.js', 'Slack API', 'REST'],
    techDetail: [
      { label: 'User Interface', value: 'Slack' },
      { label: 'Backend', value: 'Bolt.js' },
      { label: "External API's", value: 'Alex.js, Free Dictionary API' },
    ],
    video: SlackVideo,
    note: 'This project was developed for an external stakeholder for exclusive use. The code is stored in a private repository, so the project link is not publicly accessible.',
    links: [],
    cover: slackImage,
  },
  {
    id: 'calc',
    title: 'Financial Calculator API',
    subtitle: 'Reliance Inc.',
    tagline: 'A standalone API hands a live store its financial math across 10-plus endpoints.',
    role: 'Software Engineering Intern',
    company: 'Reliance Inc.',
    problem:
      'Live e-commerce store needed financial calculation logic that could be reused across product surfaces without duplicating math.',
    about:
      'Inspired by the Intro to Finance course I took at Boston University, I created a Financial Calculator API that handles core financial calculations. It makes HTTP POST requests to specified endpoints, processes them, and returns results in JSON. This project was a great way to familiarize myself with the inner workings of ASP.NET Core in preparation for my internship at Reliance Inc., where I shipped it as a standalone service and wired it into a live e-commerce platform.',
    build: [
      'Created a Financial Calculator API with 10+ REST endpoints and shipped it as a standalone service.',
      'Integrated separate features into a live e-commerce platform.',
      'Optimized page load through targeted bug fixes using browser dev tools.',
    ],
    stack: ['REST', 'JavaScript', 'E-commerce'],
    techDetail: [
      { label: 'User Interface', value: 'Swagger' },
      { label: 'Backend', value: 'C#' },
      { label: 'Framework', value: 'ASP.NET Core' },
    ],
    image: CalcVisual,
    links: [],
    cover: CalcImage,
  },
  {
    id: 'dsa',
    title: 'DSA ChatBot',
    subtitle: 'Personal',
    tagline: 'A chatbot tutor walks students through data structures, one hint at a time.',
    role: 'Full-stack Engineer',
    company: 'Independent',
    problem: 'Practicing DSA solo means no one to nudge you when you are about to brute-force an O(n²) solution.',
    about:
      'Students often struggle to master data structures and algorithms. As a personal project, I collaborated with two others to build a chatbot that assists learners with clear, concise explanations of various data structures and algorithms. It engages users in interactive conversations — answering questions and offering detailed explanations — to enhance understanding and support students through complex topics with accurate, on-demand guidance.',
    build: ['Built a chatbot tutor for DSA practice with hint-laddering and topic detection.'],
    stack: ['React', 'OpenAI', 'Node'],
    techDetail: [
      { label: 'User Interface', value: 'Next.js, Material UI' },
      { label: 'Backend', value: 'Clerk for Google Sign-In' },
      { label: "External API's", value: 'GROQ API' },
      { label: 'Deployment', value: 'Vercel with CI/CD' },
    ],
    video: DSAVideo,
    links: [{ label: 'Live app', href: 'https://dsa-chat-bot.vercel.app' }],
    cover: ChatBotImage,
  },
  {
    id: 'warrants',
    title: 'Warrants Project',
    subtitle: 'Boston University',
    tagline: 'Thousands of court documents, scanned and searched, for an investigative story.',
    role: 'Data / Frontend',
    company: 'The Boston Globe',
    problem: 'Warrant data sits in PDFs and tables that nobody reads.',
    about:
      'This project was part of an investigative journalism story for The Boston Globe. While the story has not been published, I can share the work involved: the goal was to automate tasks that would take humans hundreds of hours. We had thousands of JPEG images of court documents and needed to efficiently scan them into machine-readable text, run similarity checks, and summarize the documents at scale.',
    build: ['Built interactive visualizations to surface patterns in the data for non-technical audiences.'],
    stack: ['React', 'D3', 'Data viz'],
    techDetail: [
      { label: 'Programming', value: 'Python' },
      { label: 'Libraries & APIs', value: 'Torch, Transformers, Matplotlib, Pandas' },
    ],
    note: 'This project was developed for an external stakeholder for exclusive use. The full code is stored in a private repository, so the project link is not publicly accessible.',
    links: [{ label: 'GitHub', href: 'https://github.com/aryapatxl/Warrants-Text-Summerizer-' }],
    cover: warrantsImage,
  },
];

export default projects;
