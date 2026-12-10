export function toCourseSlug(title = '') {
  return String(title)
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const COURSE_DETAILS_MAP = {
  'full-stack-mern': {
    codeFile: 'mern-stack.js',
    codeTags: ['React.js', 'Node.js', 'MongoDB', 'Express'],
    codeLines: [
      { tokens: [{ t: 'kw', v: 'import' }, { t: 'pl', v: ' React, { useState } ' }, { t: 'kw', v: 'from' }, { t: 'str', v: ' "react"' }, { t: 'pl', v: ';' }] },
      { tokens: [{ t: 'kw', v: 'import' }, { t: 'pl', v: ' express ' }, { t: 'kw', v: 'from' }, { t: 'str', v: ' "express"' }, { t: 'pl', v: ';' }] },
      { tokens: [{ t: 'kw', v: 'import' }, { t: 'pl', v: ' mongoose ' }, { t: 'kw', v: 'from' }, { t: 'str', v: ' "mongoose"' }, { t: 'pl', v: ';' }] },
      { tokens: [] },
      { tokens: [{ t: 'kw', v: 'const' }, { t: 'fn', v: ' app' }, { t: 'pl', v: ' = express();' }] },
      { tokens: [{ t: 'pl', v: 'app.' }, { t: 'fn', v: 'use' }, { t: 'pl', v: '(express.json());' }] },
      { tokens: [] },
      { tokens: [{ t: 'pl', v: 'mongoose.' }, { t: 'fn', v: 'connect' }, { t: 'pl', v: '(process.env.MONGO_URI)' }] },
      { tokens: [{ t: 'pl', v: '  .' }, { t: 'fn', v: 'then' }, { t: 'pl', v: '(() => console.' }, { t: 'fn', v: 'log' }, { t: 'pl', v: '(' }, { t: 'str', v: '"DB Connected ✓"' }, { t: 'pl', v: '));' }] },
      { tokens: [] },
      { tokens: [{ t: 'pl', v: 'app.' }, { t: 'fn', v: 'listen' }, { t: 'pl', v: '(5000, () => {' }] },
      { tokens: [{ t: 'pl', v: '  console.' }, { t: 'fn', v: 'log' }, { t: 'pl', v: '(' }, { t: 'str', v: '"Server running 🚀"' }, { t: 'pl', v: ');' }] },
      { tokens: [{ t: 'pl', v: '});' }] },
    ],
    overview:
      'Master the complete MERN stack and build production-ready full-stack web applications. This industry-driven program takes you from HTML basics to deploying scalable apps on the cloud. Designed for beginners and IT professionals alike, you will gain real-world experience through hands-on projects.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs', 'Git'],
    certificate: 'Globally Recognized',
    mode: 'Online & Offline',
    curriculum: [
      'Build responsive websites with HTML5, CSS3, and Tailwind',
      'Master modern JavaScript and DOM manipulation',
      'Develop dynamic UIs with React.js, Hooks, and React Router',
      'Create RESTful APIs using Node.js and Express.js',
      'Store and manage data with MongoDB and Mongoose ODM',
      'Implement secure user authentication using JWT and bcrypt',
      'Connect front-end and back-end via Axios and async/await',
      'Deploy full-stack apps on Vercel, Render, and Railway',
    ],
    projects: [
      {
        title: 'E-Commerce Platform',
        description: 'Full-featured online store with cart, payments, and admin panel.',
      },
      {
        title: 'Social Media App',
        description: 'Real-time social platform with posts, likes, and messaging.',
      },
      {
        title: 'Task Management System',
        description: 'Collaborative project tracker with auth and real-time updates.',
      },
    ],
    tools: ['VS Code', 'Postman', 'MongoDB Atlas', 'GitHub', 'Vercel', 'Render'],
    roles: [
      'Full Stack Developer',
      'Frontend Developer',
      'Backend Developer',
      'MERN Stack Engineer',
      'Tech Lead',
      'DevOps Engineer',
    ],
    eligibility: [
      'Beginners with no prior coding experience',
      'IT graduates looking to enter web development',
      'Professionals wanting to switch to tech careers',
      'Entrepreneurs building their own web products',
    ],
    faqs: [
      {
        q: 'Do I need prior coding experience?',
        a: 'No prior coding experience is required. We start from the fundamentals of HTML, CSS, and JavaScript before moving into React, Node.js, and MongoDB.',
      },
      {
        q: 'What certificate will I receive?',
        a: 'Upon completing the course and real-world projects, you will receive an industry-recognized Taruna Technology Completion & Project Certificate.',
      },
      {
        q: 'Are the projects real-world?',
        a: 'Yes! You will build 3 production-grade applications from scratch, deploy them live, and add them directly to your GitHub portfolio.',
      },
      {
        q: 'Is placement assistance provided?',
        a: 'Yes. We provide resume reviews, mock technical interviews, portfolio polishing, and direct referrals to our hiring partner network.',
      },
      {
        q: 'What is the class schedule?',
        a: 'We offer flexible weekday and weekend batches in both live online and offline classroom modes at our Vadodara center.',
      },
    ],
  },
  'ai-ml': {
    codeFile: 'train_model.py',
    codeTags: ['Python', 'TensorFlow', 'Keras', 'Scikit-learn'],
    codeLines: [
      { tokens: [{ t: 'kw', v: 'import' }, { t: 'pl', v: ' tensorflow ' }, { t: 'kw', v: 'as' }, { t: 'pl', v: ' tf' }] },
      { tokens: [{ t: 'kw', v: 'from' }, { t: 'pl', v: ' sklearn.model_selection ' }, { t: 'kw', v: 'import' }, { t: 'pl', v: ' train_test_split' }] },
      { tokens: [] },
      { tokens: [{ t: 'pl', v: 'model = tf.keras.' }, { t: 'fn', v: 'Sequential' }, { t: 'pl', v: '([' }] },
      { tokens: [{ t: 'pl', v: '  tf.keras.layers.' }, { t: 'fn', v: 'Dense' }, { t: 'pl', v: '(128, activation=' }, { t: 'str', v: '"relu"' }, { t: 'pl', v: '),' }] },
      { tokens: [{ t: 'pl', v: '  tf.keras.layers.' }, { t: 'fn', v: 'Dense' }, { t: 'pl', v: '(10, activation=' }, { t: 'str', v: '"softmax"' }, { t: 'pl', v: ')' }] },
      { tokens: [{ t: 'pl', v: '])' }] },
      { tokens: [] },
      { tokens: [{ t: 'pl', v: 'model.' }, { t: 'fn', v: 'compile' }, { t: 'pl', v: '(optimizer=' }, { t: 'str', v: '"adam"' }, { t: 'pl', v: ', metrics=[' }, { t: 'str', v: '"accuracy"' }, { t: 'pl', v: '])' }] },
      { tokens: [{ t: 'pl', v: 'model.' }, { t: 'fn', v: 'fit' }, { t: 'pl', v: '(X_train, y_train, epochs=20)' }] },
      { tokens: [{ t: 'fn', v: 'print' }, { t: 'pl', v: '(' }, { t: 'str', v: '"Model Trained ✓"' }, { t: 'pl', v: ')' }] },
    ],
    overview:
      'Dive deep into Artificial Intelligence and Machine Learning with Python. Learn supervised and unsupervised learning, deep neural networks, natural language processing, and how to deploy trained AI models into production APIs.',
    technologies: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow', 'Keras', 'OpenCV', 'FastAPI', 'Jupyter'],
    certificate: 'Globally Recognized',
    mode: 'Online & Offline',
    curriculum: [
      'Master Python programming for data science and numerical computing',
      'Perform data cleaning, feature engineering, and EDA with Pandas',
      'Build regression, classification, and clustering models in Scikit-learn',
      'Design deep neural networks and CNNs using TensorFlow & Keras',
      'Work with NLP pipelines, embeddings, and transformer models',
      'Evaluate, tune, and prevent overfitting in ML pipelines',
      'Serve trained ML models through FastAPI REST endpoints',
      'Deploy interactive AI apps on Hugging Face Spaces and cloud servers',
    ],
    projects: [
      {
        title: 'Predictive Analytics Engine',
        description: 'End-to-end churn and demand forecasting pipeline with live dashboard.',
      },
      {
        title: 'Computer Vision Classifier',
        description: 'CNN-based image recognition system deployed with FastAPI.',
      },
      {
        title: 'AI Chatbot Assistant',
        description: 'NLP-powered domain assistant with semantic search and context memory.',
      },
    ],
    tools: ['Jupyter Lab', 'Google Colab', 'VS Code', 'GitHub', 'Hugging Face', 'FastAPI'],
    roles: [
      'Machine Learning Engineer',
      'AI Developer',
      'Data Scientist',
      'NLP Engineer',
      'Computer Vision Engineer',
      'MLOps Associate',
    ],
    eligibility: [
      'Graduates with basic programming or math familiarity',
      'Software developers transitioning into AI & ML',
      'Data analysts wanting to build predictive models',
      'Students aiming for high-growth AI engineering roles',
    ],
    faqs: [
      {
        q: 'Do I need advanced mathematics?',
        a: 'Basic high-school math is enough. We teach the intuition behind linear algebra, probability, and gradient descent step by step.',
      },
      {
        q: 'Will we train real neural networks?',
        a: 'Yes, you will train and fine-tune models on real datasets using Google Colab GPUs and TensorFlow/Keras.',
      },
      {
        q: 'Are the projects real-world?',
        a: 'Every project solves a practical industry problem and includes model deployment so recruiters can test your work live.',
      },
      {
        q: 'Is placement assistance provided?',
        a: 'Yes, including technical interview prep, Kaggle/GitHub portfolio review, and hiring partner referrals.',
      },
      {
        q: 'What is the class schedule?',
        a: 'Flexible weekday and weekend batches available in both online live and offline classroom formats.',
      },
    ],
  },
  'mobile-app-dev': {
    codeFile: 'App.tsx',
    codeTags: ['React Native', 'Flutter', 'Firebase', 'Dart'],
    codeLines: [
      { tokens: [{ t: 'kw', v: 'import' }, { t: 'pl', v: ' { View, Text, Pressable } ' }, { t: 'kw', v: 'from' }, { t: 'str', v: ' "react-native"' }, { t: 'pl', v: ';' }] },
      { tokens: [{ t: 'kw', v: 'import' }, { t: 'pl', v: ' auth ' }, { t: 'kw', v: 'from' }, { t: 'str', v: ' "@react-native-firebase/auth"' }, { t: 'pl', v: ';' }] },
      { tokens: [] },
      { tokens: [{ t: 'kw', v: 'export default function' }, { t: 'fn', v: ' HomeScreen' }, { t: 'pl', v: '() {' }] },
      { tokens: [{ t: 'pl', v: '  ' }, { t: 'kw', v: 'return' }, { t: 'pl', v: ' (' }] },
      { tokens: [{ t: 'pl', v: '    <View style={{ flex: 1 }}>' }] },
      { tokens: [{ t: 'pl', v: '      <Text>' }, { t: 'str', v: 'Taruna Mobile App ✓' }, { t: 'pl', v: '</Text>' }] },
      { tokens: [{ t: 'pl', v: '    </View>' }] },
      { tokens: [{ t: 'pl', v: '  );' }] },
      { tokens: [{ t: 'pl', v: '}' }] },
    ],
    overview:
      'Build high-performance iOS and Android applications from a single codebase. Master React Native and Flutter UI architecture, state management, native device APIs, Firebase real-time backends, and Play Store / App Store publishing.',
    technologies: ['React Native', 'Flutter', 'Dart', 'TypeScript', 'Firebase', 'Expo', 'REST APIs', 'Push Notifications'],
    certificate: 'Globally Recognized',
    mode: 'Online & Offline',
    curriculum: [
      'Design responsive mobile layouts with Flexbox and Material/Cupertino widgets',
      'Build cross-platform screens and navigation stacks in React Native & Flutter',
      'Manage global app state cleanly using Redux Toolkit / Riverpod',
      'Integrate Firebase Auth, Cloud Firestore, and real-time listeners',
      'Access native device features: Camera, GPS, Biometrics, and Storage',
      'Implement smooth 60fps gestures and micro-animations',
      'Handle offline caching and push notifications with FCM',
      'Package, sign, and publish apps to Google Play Store & Apple App Store',
    ],
    projects: [
      {
        title: 'Food & Delivery App',
        description: 'Live order tracking, cart flow, maps integration, and push alerts.',
      },
      {
        title: 'FinTech Wallet App',
        description: 'Biometric login, transaction history, QR payments, and analytics.',
      },
      {
        title: 'Real-Time Chat Messenger',
        description: 'End-to-end Firebase chat with media sharing and typing status.',
      },
    ],
    tools: ['VS Code', 'Android Studio', 'Xcode', 'Expo Go', 'Firebase Console', 'GitHub'],
    roles: [
      'Mobile App Developer',
      'React Native Developer',
      'Flutter Developer',
      'Cross-Platform Engineer',
      'Frontend Mobile Architect',
      'Product App Engineer',
    ],
    eligibility: [
      'Beginners eager to build Android and iOS apps',
      'Web developers expanding into mobile development',
      'CS/IT students building capstone mobile projects',
      'Founders launching their own mobile MVP',
    ],
    faqs: [
      {
        q: 'Do I need a Mac to build mobile apps?',
        a: 'No! You can build and test Android apps on Windows/Linux using Expo and Android Studio, and use cloud builds for iOS.',
      },
      {
        q: 'Do we learn both React Native and Flutter?',
        a: 'Yes, you get hands-on experience with cross-platform fundamentals in React Native and Flutter/Dart.',
      },
      {
        q: 'Will my app be ready for the Play Store?',
        a: 'Yes, we walk through signing APKs/AABs, store assets, and the complete Play Store submission checklist.',
      },
      {
        q: 'Is placement assistance provided?',
        a: 'Yes, we assist with mobile portfolio reviews, mock interviews, and job referrals.',
      },
      {
        q: 'What is the class schedule?',
        a: 'Weekday and weekend batches are available in both online and offline modes.',
      },
    ],
  },
  'frontend-development': {
    codeFile: 'components.jsx',
    codeTags: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
    codeLines: [
      { tokens: [{ t: 'kw', v: 'const' }, { t: 'fn', v: ' animateCards' }, { t: 'pl', v: ' = (cards) => {' }] },
      { tokens: [{ t: 'pl', v: '  cards.' }, { t: 'fn', v: 'forEach' }, { t: 'pl', v: '((card, idx) => {' }] },
      { tokens: [{ t: 'pl', v: '    card.style.transitionDelay = ' }, { t: 'str', v: '`${idx * 80}ms`' }, { t: 'pl', v: ';' }] },
      { tokens: [{ t: 'pl', v: '    card.classList.' }, { t: 'fn', v: 'add' }, { t: 'pl', v: '(' }, { t: 'str', v: '"is-visible"' }, { t: 'pl', v: ');' }] },
      { tokens: [{ t: 'pl', v: '  });' }] },
      { tokens: [{ t: 'pl', v: '};' }] },
      { tokens: [] },
      { tokens: [{ t: 'pl', v: 'document.' }, { t: 'fn', v: 'addEventListener' }, { t: 'pl', v: '(' }, { t: 'str', v: '"DOMContentLoaded"' }, { t: 'pl', v: ', () => {' }] },
      { tokens: [{ t: 'pl', v: '  console.' }, { t: 'fn', v: 'log' }, { t: 'pl', v: '(' }, { t: 'str', v: '"UI Ready ✨"' }, { t: 'pl', v: ');' }] },
      { tokens: [{ t: 'pl', v: '});' }] },
    ],
    overview:
      'Become a modern Frontend Engineer capable of crafting pixel-perfect, accessible, and ultra-responsive web interfaces. Master semantic HTML5, modern CSS Grid/Flexbox, Tailwind CSS, ES6+ JavaScript, and interactive UI engineering.',
    technologies: ['HTML5', 'CSS3', 'JavaScript ES6+', 'Tailwind CSS', 'Responsive Design', 'REST APIs', 'Git', 'Vite'],
    certificate: 'Globally Recognized',
    mode: 'Online & Offline',
    curriculum: [
      'Write clean, semantic, SEO-friendly HTML5 markup',
      'Master CSS Grid, Flexbox, animations, and responsive breakpoints',
      'Build rapid, consistent UI systems with Tailwind CSS',
      'Master JavaScript ES6+, closures, async/await, and Fetch API',
      'Manipulate the DOM cleanly and handle browser events efficiently',
      'Optimize Core Web Vitals, accessibility (a11y), and asset loading',
      'Collaborate using Git, GitHub pull requests, and Vite tooling',
      'Deploy production websites with custom domains on Vercel & Netlify',
    ],
    projects: [
      {
        title: 'SaaS Landing & Dashboard UI',
        description: 'Responsive multi-page marketing site with interactive pricing and charts.',
      },
      {
        title: 'Interactive Movie & Media Explorer',
        description: 'Live API-driven search, filters, watchlists, and smooth transitions.',
      },
      {
        title: 'Personal Developer Portfolio',
        description: 'High-Lighthouse-score portfolio with dark/light theming and contact form.',
      },
    ],
    tools: ['VS Code', 'Chrome DevTools', 'Figma', 'GitHub', 'Vercel', 'Netlify'],
    roles: [
      'Frontend Developer',
      'UI Engineer',
      'Web Designer & Developer',
      'JavaScript Developer',
      'Creative Technologist',
      'Junior React Developer',
    ],
    eligibility: [
      'Complete beginners starting their coding journey',
      'Designers who want to code their own interfaces',
      'Students preparing for web development internships',
      'Professionals upgrading from legacy HTML/CSS',
    ],
    faqs: [
      {
        q: 'Do I need prior coding experience?',
        a: 'Not at all! This course starts from scratch and builds your confidence step by step.',
      },
      {
        q: 'Will I learn Tailwind CSS?',
        a: 'Yes, Tailwind CSS is a core part of the curriculum alongside vanilla CSS3 fundamentals.',
      },
      {
        q: 'Are the projects real-world?',
        a: 'Yes, every project is built to industry standards and deployed live for your portfolio.',
      },
      {
        q: 'Is placement assistance provided?',
        a: 'Yes, we provide portfolio reviews, interview prep, and placement referrals.',
      },
      {
        q: 'What is the class schedule?',
        a: 'Both weekday and weekend batches are available online and offline.',
      },
    ],
  },
  'backend-development': {
    codeFile: 'server.js',
    codeTags: ['Node.js', 'PostgreSQL', 'Drizzle ORM', 'REST APIs'],
    codeLines: [
      { tokens: [{ t: 'kw', v: 'import' }, { t: 'pl', v: ' express ' }, { t: 'kw', v: 'from' }, { t: 'str', v: ' "express"' }, { t: 'pl', v: ';' }] },
      { tokens: [{ t: 'kw', v: 'import' }, { t: 'pl', v: ' { db } ' }, { t: 'kw', v: 'from' }, { t: 'str', v: ' "./db/index.js"' }, { t: 'pl', v: ';' }] },
      { tokens: [] },
      { tokens: [{ t: 'kw', v: 'const' }, { t: 'fn', v: ' router' }, { t: 'pl', v: ' = express.Router();' }] },
      { tokens: [{ t: 'pl', v: 'router.' }, { t: 'fn', v: 'get' }, { t: 'pl', v: '(' }, { t: 'str', v: '"/api/health"' }, { t: 'pl', v: ', async (req, res) => {' }] },
      { tokens: [{ t: 'pl', v: '  ' }, { t: 'kw', v: 'const' }, { t: 'pl', v: ' result = ' }, { t: 'kw', v: 'await' }, { t: 'pl', v: ' db.' }, { t: 'fn', v: 'execute' }, { t: 'pl', v: '(' }, { t: 'str', v: '"SELECT 1"' }, { t: 'pl', v: ');' }] },
      { tokens: [{ t: 'pl', v: '  res.' }, { t: 'fn', v: 'json' }, { t: 'pl', v: '({ status: ' }, { t: 'str', v: '"healthy"' }, { t: 'pl', v: ', result });' }] },
      { tokens: [{ t: 'pl', v: '});' }] },
    ],
    overview:
      'Architect fast, secure, and scalable server-side systems. Learn Node.js, Express, relational database modeling with PostgreSQL & Drizzle ORM, JWT authentication, caching, WebSockets, and cloud deployment.',
    technologies: ['Node.js', 'Express.js', 'PostgreSQL', 'Drizzle ORM', 'JWT', 'Redis', 'Socket.io', 'Docker'],
    certificate: 'Globally Recognized',
    mode: 'Online & Offline',
    curriculum: [
      'Understand Node.js event loop, streams, and asynchronous architecture',
      'Design clean RESTful APIs with Express middleware and error handling',
      'Model relational schemas, joins, and migrations in PostgreSQL',
      'Write type-safe queries using Drizzle ORM',
      'Implement RBAC, JWT authentication, and password hashing with bcrypt',
      'Build real-time features with Socket.io WebSockets',
      'Add rate limiting, CORS security, and API validation',
      'Containerize with Docker and deploy on Render / Railway / AWS',
    ],
    projects: [
      {
        title: 'Multi-Tenant SaaS API',
        description: 'Role-based auth, PostgreSQL schema, rate limiting, and audit logs.',
      },
      {
        title: 'Real-Time Notification Engine',
        description: 'WebSocket event server with rooms, persistence, and health metrics.',
      },
      {
        title: 'Payment & Webhook Service',
        description: 'Idempotent order processing API with secure webhook verification.',
      },
    ],
    tools: ['VS Code', 'Postman', 'pgAdmin', 'Docker', 'GitHub', 'Render'],
    roles: [
      'Backend Developer',
      'Node.js Engineer',
      'API Architect',
      'Database Engineer',
      'Platform Engineer',
      'Full Stack Backend Lead',
    ],
    eligibility: [
      'Beginners with basic JavaScript or programming logic',
      'Frontend developers wanting to master servers & databases',
      'CS/IT students targeting backend engineering roles',
      'Engineers building scalable SaaS APIs',
    ],
    faqs: [
      {
        q: 'Is SQL/PostgreSQL covered in depth?',
        a: 'Yes! You will learn relational database design, indexing, joins, transactions, and Drizzle ORM.',
      },
      {
        q: 'Will we build real-time APIs?',
        a: 'Yes, we cover both RESTful HTTP APIs and real-time WebSocket servers.',
      },
      {
        q: 'Are security best practices included?',
        a: 'Absolutely — JWT, bcrypt, CORS, input validation, and environment secret management are all covered.',
      },
      {
        q: 'Is placement assistance provided?',
        a: 'Yes, we help with system design interview prep, resume reviews, and job referrals.',
      },
      {
        q: 'What is the class schedule?',
        a: 'Flexible weekday and weekend batches in online and offline modes.',
      },
    ],
  },
  'react-js': {
    codeFile: 'useCourses.jsx',
    codeTags: ['React 19', 'Hooks', 'Router', 'State Management'],
    codeLines: [
      { tokens: [{ t: 'kw', v: 'import' }, { t: 'pl', v: ' { useState, useEffect } ' }, { t: 'kw', v: 'from' }, { t: 'str', v: ' "react"' }, { t: 'pl', v: ';' }] },
      { tokens: [] },
      { tokens: [{ t: 'kw', v: 'export function' }, { t: 'fn', v: ' CourseDashboard' }, { t: 'pl', v: '() {' }] },
      { tokens: [{ t: 'pl', v: '  ' }, { t: 'kw', v: 'const' }, { t: 'pl', v: ' [enrolled, setEnrolled] = ' }, { t: 'fn', v: 'useState' }, { t: 'pl', v: '(true);' }] },
      { tokens: [{ t: 'pl', v: '  ' }, { t: 'fn', v: 'useEffect' }, { t: 'pl', v: '(() => {' }] },
      { tokens: [{ t: 'pl', v: '    document.title = ' }, { t: 'str', v: '"Taruna React 19"' }, { t: 'pl', v: ';' }] },
      { tokens: [{ t: 'pl', v: '  }, []);' }] },
      { tokens: [{ t: 'pl', v: '  ' }, { t: 'kw', v: 'return' }, { t: 'pl', v: ' <Badge active={enrolled} />;' }] },
      { tokens: [{ t: 'pl', v: '}' }] },
    ],
    overview:
      'Master modern React.js from component fundamentals to advanced state management, custom hooks, performance optimization, and scalable SPA architecture.',
    technologies: ['React 19', 'JSX', 'Hooks', 'React Router', 'TanStack Query', 'Tailwind CSS', 'Vite', 'TypeScript'],
    certificate: 'Globally Recognized',
    mode: 'Online & Offline',
    curriculum: [
      'Build reusable component architectures with JSX and props',
      'Master useState, useEffect, useRef, useMemo, and custom hooks',
      'Implement multi-page navigation with React Router',
      'Fetch, cache, and synchronize server state with TanStack Query',
      'Manage complex global state with Context API and Zustand',
      'Build accessible forms with validation and error boundaries',
      'Optimize bundle splitting, lazy loading, and re-renders',
      'Deploy production React SPAs on Vercel and Netlify',
    ],
    projects: [
      {
        title: 'Admin Analytics Dashboard',
        description: 'Interactive charts, filters, live search, and role-based views.',
      },
      {
        title: 'E-Learning Course Portal',
        description: 'Dynamic routing, progress tracking, and interactive curriculum player.',
      },
      {
        title: 'Kanban Workspace App',
        description: 'Drag-and-drop task boards with instant optimistic UI updates.',
      },
    ],
    tools: ['VS Code', 'React DevTools', 'Vite', 'GitHub', 'Vercel', 'Postman'],
    roles: [
      'React.js Developer',
      'Frontend Engineer',
      'UI Architect',
      'SPA Developer',
      'JavaScript Engineer',
      'Web App Developer',
    ],
    eligibility: [
      'Learners familiar with basic HTML, CSS, and JavaScript',
      'Frontend developers upgrading to React 19 patterns',
      'Students preparing for React developer interviews',
      'Full-stack aspirants specializing in frontend UI',
    ],
    faqs: [
      {
        q: 'Do I need to know JavaScript first?',
        a: 'Basic JavaScript (variables, functions, arrays) helps, and we quickly review ES6+ concepts in week one.',
      },
      {
        q: 'Is React 19 covered?',
        a: 'Yes! All patterns use modern functional components, hooks, and React 19 best practices.',
      },
      {
        q: 'Are projects deployed live?',
        a: 'Yes, every project is deployed to Vercel with a live link for your resume.',
      },
      {
        q: 'Is placement assistance provided?',
        a: 'Yes, including React-specific mock interviews and referrals.',
      },
      {
        q: 'What is the class schedule?',
        a: 'Weekday and weekend batches available online and offline.',
      },
    ],
  },
  'data-analysis': {
    codeFile: 'analytics.py',
    codeTags: ['Python', 'Pandas', 'SQL', 'Power BI'],
    codeLines: [
      { tokens: [{ t: 'kw', v: 'import' }, { t: 'pl', v: ' pandas ' }, { t: 'kw', v: 'as' }, { t: 'pl', v: ' pd' }] },
      { tokens: [] },
      { tokens: [{ t: 'pl', v: 'df = pd.' }, { t: 'fn', v: 'read_csv' }, { t: 'pl', v: '(' }, { t: 'str', v: '"sales_2026.csv"' }, { t: 'pl', v: ')' }] },
      { tokens: [{ t: 'pl', v: 'summary = (' }] },
      { tokens: [{ t: 'pl', v: '  df.' }, { t: 'fn', v: 'groupby' }, { t: 'pl', v: '(' }, { t: 'str', v: '"region"' }, { t: 'pl', v: ')[' }, { t: 'str', v: '"revenue"' }, { t: 'pl', v: ']' }] },
      { tokens: [{ t: 'pl', v: '    .' }, { t: 'fn', v: 'sum' }, { t: 'pl', v: '()' }] },
      { tokens: [{ t: 'pl', v: '    .' }, { t: 'fn', v: 'sort_values' }, { t: 'pl', v: '(ascending=False)' }] },
      { tokens: [{ t: 'pl', v: ')' }] },
      { tokens: [{ t: 'fn', v: 'print' }, { t: 'pl', v: '(summary.head())' }] },
    ],
    overview:
      'Turn raw business data into clear, actionable insights. Master Excel, SQL querying, Python with Pandas & Matplotlib, and executive dashboarding in Power BI.',
    technologies: ['Python', 'Pandas', 'NumPy', 'SQL', 'Power BI', 'Excel', 'Matplotlib', 'Data Cleaning'],
    certificate: 'Globally Recognized',
    mode: 'Online & Offline',
    curriculum: [
      'Clean, pivot, and automate reports in Advanced Excel',
      'Write complex SQL queries, joins, CTEs, and window functions',
      'Analyze and transform large datasets with Python & Pandas',
      'Visualize trends and KPIs with Matplotlib and Seaborn',
      'Build interactive executive dashboards in Microsoft Power BI',
      'Apply statistical thinking, A/B testing, and cohort analysis',
      'Present data stories that drive real business decisions',
      'Publish a complete multi-tool Data Analytics portfolio',
    ],
    projects: [
      {
        title: 'Retail Revenue & Cohort Dashboard',
        description: 'Power BI + SQL pipeline uncovering customer retention and top SKUs.',
      },
      {
        title: 'E-Commerce Funnel Analysis',
        description: 'Python EDA identifying drop-off points and conversion opportunities.',
      },
      {
        title: 'HR & Workforce Analytics',
        description: 'Interactive attrition and hiring efficiency report for leadership.',
      },
    ],
    tools: ['Power BI', 'PostgreSQL', 'Jupyter Lab', 'Excel', 'VS Code', 'GitHub'],
    roles: [
      'Data Analyst',
      'Business Intelligence Analyst',
      'SQL Developer',
      'Reporting Analyst',
      'Product Analyst',
      'Operations Analyst',
    ],
    eligibility: [
      'Graduates from any stream (IT, Commerce, Management)',
      'Working professionals transitioning into analytics',
      'Excel users looking to level up to SQL, Python & Power BI',
      'Aspiring Business Intelligence specialists',
    ],
    faqs: [
      {
        q: 'Do I need a technical background?',
        a: 'No! Data Analysis is ideal for both technical and non-technical graduates.',
      },
      {
        q: 'Is Power BI included?',
        a: 'Yes, you will build and publish multiple interactive Power BI dashboards.',
      },
      {
        q: 'How much SQL will I learn?',
        a: 'You will master everything from basic SELECTs to joins, subqueries, and window functions.',
      },
      {
        q: 'Is placement assistance provided?',
        a: 'Yes, we provide case-study interview prep, resume reviews, and job referrals.',
      },
      {
        q: 'What is the class schedule?',
        a: 'Flexible weekday and weekend batches in online and offline modes.',
      },
    ],
  },
  'ui-ux-design': {
    codeFile: 'design-tokens.json',
    codeTags: ['Figma', 'Wireframing', 'Design Systems', 'Prototyping'],
    codeLines: [
      { tokens: [{ t: 'pl', v: '{' }] },
      { tokens: [{ t: 'kw', v: '  "theme"' }, { t: 'pl', v: ': ' }, { t: 'str', v: '"taruna-dark"' }, { t: 'pl', v: ',' }] },
      { tokens: [{ t: 'kw', v: '  "colors"' }, { t: 'pl', v: ': {' }] },
      { tokens: [{ t: 'kw', v: '    "primary"' }, { t: 'pl', v: ': ' }, { t: 'str', v: '"#a855f7"' }, { t: 'pl', v: ',' }] },
      { tokens: [{ t: 'kw', v: '    "accent"' }, { t: 'pl', v: ': ' }, { t: 'str', v: '"#ec4899"' }] },
      { tokens: [{ t: 'pl', v: '  },' }] },
      { tokens: [{ t: 'kw', v: '  "radius"' }, { t: 'pl', v: ': ' }, { t: 'str', v: '"16px"' }, { t: 'pl', v: ',' }] },
      { tokens: [{ t: 'kw', v: '  "grid"' }, { t: 'pl', v: ': ' }, { t: 'str', v: '"8pt-system"' }] },
      { tokens: [{ t: 'pl', v: '}' }] },
    ],
    overview:
      'Learn end-to-end Product Design from user research and wireframing to high-fidelity UI systems and interactive Figma prototypes that developers love to build.',
    technologies: ['Figma', 'Auto Layout', 'Design Systems', 'Wireframing', 'Prototyping', 'UX Research', 'Accessibility'],
    certificate: 'Globally Recognized',
    mode: 'Online & Offline',
    curriculum: [
      'Conduct user research, personas, and user journey mapping',
      'Structure information architecture and low-fidelity wireframes',
      'Master Figma Auto Layout, variants, variables, and components',
      'Apply typography, color theory, spacing, and 8pt grid systems',
      'Design responsive web and mobile interfaces for iOS & Android',
      'Create interactive micro-animations and clickable prototypes',
      'Run usability tests and iterate based on real user feedback',
      'Prepare clean developer handoff specs and a Behance/Dribbble portfolio',
    ],
    projects: [
      {
        title: 'FinTech Mobile App Redesign',
        description: 'Complete UX case study from user interviews to interactive Figma prototype.',
      },
      {
        title: 'SaaS Design System',
        description: 'Scalable token library with 40+ responsive components and documentation.',
      },
      {
        title: 'E-Commerce Checkout Experience',
        description: 'Conversion-focused desktop & mobile web flows with usability testing.',
      },
    ],
    tools: ['Figma', 'FigJam', 'Notion', 'Maze', 'Behance', 'Dribbble'],
    roles: [
      'UI / UX Designer',
      'Product Designer',
      'Interaction Designer',
      'Design Systems Specialist',
      'UX Researcher',
      'Visual Designer',
    ],
    eligibility: [
      'Creative beginners with an eye for clean digital products',
      'Graphic designers transitioning into UI/UX product design',
      'Frontend developers wanting stronger design skills',
      'Founders designing their own startup interfaces',
    ],
    faqs: [
      {
        q: 'Do I need to know how to code?',
        a: 'No coding is required! We focus on user experience, visual design, and Figma mastery.',
      },
      {
        q: 'Will I build a design portfolio?',
        a: 'Yes, you will finish with 3 detailed case studies ready for Behance, Dribbble, and job applications.',
      },
      {
        q: 'Is Figma free to use?',
        a: 'Yes, Figma has a generous free tier that covers everything we do in class.',
      },
      {
        q: 'Is placement assistance provided?',
        a: 'Yes, including portfolio critiques, design challenge prep, and hiring referrals.',
      },
      {
        q: 'What is the class schedule?',
        a: 'Flexible weekday and weekend batches in online and offline modes.',
      },
    ],
  },
};

export function codeLinesToText(codeLines = []) {
  return codeLines.map((line) => (line.tokens || []).map((t) => t.v).join('')).join('\n');
}

export function getSuggestedCourseDetails(course) {
  const slug = toCourseSlug(course?.title || '');
  const preset = COURSE_DETAILS_MAP[slug];
  if (preset) {
    return {
      slug,
      ...preset,
      codeText: codeLinesToText(preset.codeLines),
    };
  }

  const tags =
    Array.isArray(course?.tags) && course.tags.length > 0
      ? course.tags
      : ['Core Concepts', 'Hands-on Labs', 'Live Projects'];

  const fallbackLines = [
    { tokens: [{ t: 'kw', v: 'const' }, { t: 'fn', v: ' course' }, { t: 'pl', v: ' = {' }] },
    { tokens: [{ t: 'pl', v: '  title: ' }, { t: 'str', v: `"${course?.title || 'IT Training'}"` }, { t: 'pl', v: ',' }] },
    { tokens: [{ t: 'pl', v: '  duration: ' }, { t: 'str', v: `"${course?.duration || '3 Months'}"` }, { t: 'pl', v: ',' }] },
    { tokens: [{ t: 'pl', v: '  level: ' }, { t: 'str', v: `"${course?.level || 'Beginner Friendly'}"` }] },
    { tokens: [{ t: 'pl', v: '};' }] },
    { tokens: [] },
    { tokens: [{ t: 'pl', v: 'console.' }, { t: 'fn', v: 'log' }, { t: 'pl', v: '(' }, { t: 'str', v: '"Ready to build real projects 🚀"' }, { t: 'pl', v: ');' }] },
  ];

  return {
    slug,
    codeFile: `${slug || 'course'}.js`,
    codeTags: tags.slice(0, 4),
    codeLines: fallbackLines,
    codeText: codeLinesToText(fallbackLines),
    overview:
      course?.description ||
      'Master industry-relevant skills through structured mentorship, hands-on labs, and production-grade projects designed to make you job-ready.',
    technologies: tags,
    certificate: 'Globally Recognized',
    mode: 'Online & Offline',
    curriculum: [
      `Master the core foundations and architecture of ${course?.title || 'this track'}`,
      'Write clean, maintainable, industry-standard code and workflows',
      'Build interactive, real-world features with mentor code reviews',
      'Work with modern version control, testing, and debugging tools',
      'Collaborate on team-style sprints and agile problem solving',
      'Deploy and present your final capstone projects live',
    ],
    projects: [
      {
        title: 'Foundation Capstone',
        description: `Practical starter project applying core ${course?.title || ''} concepts.`,
      },
      {
        title: 'Industry Workflow App',
        description: 'Production-styled application with real data and user flows.',
      },
      {
        title: 'Portfolio Showcase Project',
        description: 'End-to-end deployed project ready to present to hiring managers.',
      },
    ],
    tools: ['VS Code', 'GitHub', 'Postman', ...tags.slice(0, 3)],
    roles: [
      `${course?.title || 'Software'} Specialist`,
      'Junior Engineer',
      'Associate Developer',
      'Technical Consultant',
    ],
    eligibility: [
      'Students and fresh graduates eager to build practical skills',
      'Professionals looking to upskill or switch into tech',
      'Self-learners seeking structured mentorship and live projects',
      'Entrepreneurs building their own digital products',
    ],
    faqs: [
      {
        q: 'Do I need prior experience?',
        a: 'We start from the fundamentals and guide you step by step with mentor support.',
      },
      {
        q: 'What certificate will I receive?',
        a: 'You will receive an industry-recognized Taruna Technology Completion Certificate.',
      },
      {
        q: 'Are the projects real-world?',
        a: 'Yes, every project is hands-on and designed to strengthen your portfolio.',
      },
      {
        q: 'Is placement assistance provided?',
        a: 'Yes, we offer resume reviews, mock interviews, and placement support.',
      },
    ],
  };
}

export function getCourseDetail(course) {
  const suggested = getSuggestedCourseDetails(course);
  const saved = course?.details && typeof course.details === 'object' ? course.details : {};

  const pickString = (val, fallback) => (typeof val === 'string' && val.trim() ? val.trim() : fallback);
  const pickArray = (val, fallback) => (Array.isArray(val) && val.length > 0 ? val : fallback);

  return {
    ...suggested,
    codeFile: pickString(saved.codeFile, suggested.codeFile),
    codeTags: pickArray(saved.codeTags, suggested.codeTags),
    codeText: pickString(saved.codeText, ''),
    overview: pickString(saved.overview, suggested.overview),
    technologies: pickArray(saved.technologies, suggested.technologies),
    certificate: pickString(saved.certificate, suggested.certificate),
    mode: pickString(saved.mode, suggested.mode),
    curriculum: pickArray(saved.curriculum, suggested.curriculum),
    projects: pickArray(saved.projects, suggested.projects),
    tools: pickArray(saved.tools, suggested.tools),
    roles: pickArray(saved.roles, suggested.roles),
    eligibility: pickArray(saved.eligibility, suggested.eligibility),
    faqs: pickArray(saved.faqs, suggested.faqs),
  };
}
