import bcrypt from 'bcryptjs';
import { count, eq, sql } from 'drizzle-orm';
import { db } from './db.js';
import {
  admins,
  brandSettings,
  homeSettings,
  aboutSettings,
  servicesSettings,
  productsSettings,
  educationSettings,
  contactSettings,
  whyChooseItems,
  services,
  stats,
  countries,
  partners,
  visitorRegions,
  testimonials,
  products,
  courses,
  blogSettings,
  blogPosts,
  projectsSettings,
  projects,
  globalSettings,
  careerJobs,
} from './schema/index.js';

const DEFAULT_TECH_STACK = [
  { name: 'React.js', label: 'React.js', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'Node.js', label: 'Node.js', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { name: 'Express.js', label: 'Express.js', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg' },
  { name: 'MongoDB', label: 'MongoDB', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
  { name: 'JavaScript', label: 'JavaScript', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { name: 'TypeScript', label: 'TypeScript', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
  { name: 'Next.js', label: 'Next.js', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg' },
  { name: 'Tailwind CSS', label: 'Tailwind CSS', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'HTML5', label: 'HTML5', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  { name: 'CSS3', label: 'CSS3', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
  { name: 'PostgreSQL', label: 'PostgreSQL', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { name: 'Git', label: 'Git', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
  { name: 'GitHub', label: 'GitHub', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg' },
  { name: 'Docker', label: 'Docker', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { name: 'Socket.IO', label: 'Socket.IO', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/socketio/socketio-original.svg' },
  { name: 'Vite', label: 'Vite', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg' },
];

export async function seedDatabase() {
  // Ensure new JSONB columns exist on existing databases before querying
  await db.execute(
    sql`ALTER TABLE courses ADD COLUMN IF NOT EXISTS details jsonb NOT NULL DEFAULT '{}'::jsonb`
  );
  await db.execute(
    sql`ALTER TABLE contact_settings ADD COLUMN IF NOT EXISTS terms_of_service jsonb NOT NULL DEFAULT '{}'::jsonb`
  );
  await db.execute(
    sql`ALTER TABLE contact_settings ADD COLUMN IF NOT EXISTS privacy_policy jsonb NOT NULL DEFAULT '{}'::jsonb`
  );
  await db.execute(
    sql`ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS seo_title text DEFAULT ''`
  );
  await db.execute(
    sql`ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS seo_description text DEFAULT ''`
  );
  await db.execute(
    sql`ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS seo_keywords text DEFAULT ''`
  );
  await db.execute(
    sql`ALTER TABLE home_settings ADD COLUMN IF NOT EXISTS tech_stack jsonb NOT NULL DEFAULT '[]'::jsonb`
  );
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS career_settings (
      id integer PRIMARY KEY DEFAULT 1,
      careers_hero_bg_video_url text DEFAULT '',
      updated_at timestamp NOT NULL DEFAULT now()
    )
  `);
  await db.execute(sql`
    INSERT INTO career_settings (id, careers_hero_bg_video_url)
    VALUES (1, '')
    ON CONFLICT (id) DO NOTHING
  `);
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS career_jobs (
      id serial PRIMARY KEY,
      title text NOT NULL,
      department text NOT NULL DEFAULT 'Engineering',
      location text NOT NULL DEFAULT 'Vadodara / Hybrid',
      employment_type text NOT NULL DEFAULT 'Full-time',
      experience text NOT NULL DEFAULT '1–3 Years',
      salary_range text DEFAULT '',
      description text NOT NULL,
      requirements jsonb NOT NULL DEFAULT '[]'::jsonb,
      skills jsonb NOT NULL DEFAULT '[]'::jsonb,
      is_active boolean NOT NULL DEFAULT true,
      sort_order integer NOT NULL DEFAULT 0,
      created_at timestamp NOT NULL DEFAULT now()
    )
  `);
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS career_applications (
      id serial PRIMARY KEY,
      job_id integer,
      job_title text NOT NULL,
      full_name text NOT NULL,
      email text NOT NULL,
      phone text NOT NULL,
      experience text DEFAULT '',
      portfolio_url text DEFAULT '',
      cover_letter text DEFAULT '',
      resume_path text NOT NULL DEFAULT '',
      resume_original_name text NOT NULL DEFAULT '',
      resume_size_bytes integer NOT NULL DEFAULT 0,
      resume_compressed_bytes integer NOT NULL DEFAULT 0,
      is_compressed boolean NOT NULL DEFAULT false,
      status text NOT NULL DEFAULT 'new',
      reviewed_at timestamp,
      resume_expires_at timestamp,
      resume_deleted_at timestamp,
      created_at timestamp NOT NULL DEFAULT now()
    )
  `);

  // 1. Admin (admin / 123456)
  const [{ value: adminCount }] = await db.select({ value: count() }).from(admins);
  if (adminCount === 0) {
    const passwordHash = await bcrypt.hash('123456', 10);
    await db.insert(admins).values({ username: 'admin', passwordHash, role: 'admin' });
    console.log('Seeded default admin user (admin / 123456)');
  }

  // 2. Brand Settings
  const [{ value: brandCount }] = await db.select({ value: count() }).from(brandSettings);
  if (brandCount === 0) {
    await db.insert(brandSettings).values({
      id: 1,
      brandName: 'TARUNA',
      brandSubtext: 'TECHNOLOGY',
      brandTagline: 'INSPIRING THE INTELLIGENCE',
      logoUrl: '',
      navLinks: [
        { label: 'Home', href: '/' },
        { label: 'About', href: '/about' },
        { label: 'Services', href: '/services' },
        { label: 'Products', href: '/products' },
        { label: 'Projects', href: '/projects' },
        { label: 'Education', href: '/education' },
        { label: 'Blog', href: '/blog' },
        { label: 'Global Reach', href: '/global' },
      ],
      navCtaLabel: 'Contact Us',
      navCtaHref: '/contact',
      footerDescription:
        'Delivering comprehensive IT solutions designed to accelerate business growth. Trusted by companies across 35+ countries worldwide.',
      footerCopyright: '© 2026 Taruna Technology. All rights reserved.',
      footerTagline: 'INSPIRING THE INTELLIGENCE',
      socialLinks: [
        { platform: 'linkedin', url: 'https://linkedin.com' },
        { platform: 'instagram', url: 'https://instagram.com' },
        { platform: 'facebook', url: 'https://facebook.com' },
      ],
    });
  }

  // 3. Home Settings
  const [{ value: homeCount }] = await db.select({ value: count() }).from(homeSettings);
  if (homeCount > 0) {
    const [existingHome] = await db.select({ techStack: homeSettings.techStack }).from(homeSettings).where(eq(homeSettings.id, 1));
    if (!Array.isArray(existingHome?.techStack) || existingHome.techStack.length === 0) {
      await db.update(homeSettings).set({ techStack: DEFAULT_TECH_STACK }).where(eq(homeSettings.id, 1));
    }
  }
  if (homeCount === 0) {
    await db.insert(homeSettings).values({
      id: 1,
      heroEyebrow: 'ENTERPRISE SOFTWARE MADE EASY',
      heroTitleLine1: 'Next-generation',
      heroTitleLine2: 'Custom ERP & Software',
      heroTitleGradient: 'For Global Enterprises',
      heroSubtitleBefore: 'Taruna Technology helps businesses',
      heroHighlight1: 'build faster',
      heroSubtitleMid: 'and',
      heroHighlight2: 'scale effortlessly',
      heroSubtitleAfter: 'with custom ERPs, mobile apps, and intelligent AI software.',
      heroCtaLabel: 'Get Free Consultation',
      heroCtaHref: '#consultation',
      heroBgVideoUrl:
        'https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-blue-lines-99672-large.mp4',
      heroBgPosterUrl: '',
      heroBottomStat1: '15+ Years Experience',
      heroBottomStat2: '35+ Countries Served',
      heroBadgeText: 'DECADES OF HANDS-ON EXPERTISE • DECADES OF HANDS-ON EXPERTISE • ',
      techStack: DEFAULT_TECH_STACK,

      aboutEyebrow: 'ABOUT TARUNA TECHNOLOGY',
      aboutTitle: 'Innovating the Future with',
      aboutTitleHighlight: 'Cutting-Edge Technology Solutions.',
      aboutPara1:
        'At Taruna Technology, we specialize in delivering custom software development, intuitive UX/UI design, and scalable cloud solutions that drive digital transformation. Our innovative technology services help businesses streamline operations, enhance user experience, and stay ahead in today’s fast-paced digital landscape.',
      aboutPara2:
        'Our dedicated team of professionals is committed to delivering innovative and reliable technology services tailored to meet your unique needs. By leveraging the latest in technology and best practices, we help you achieve operational excellence and drive growth, positioning your business for long-term success.',
      aboutCtaLabel: 'LEARN MORE',
      aboutCtaHref: '/about',
      aboutFeatures: [
        { icon: 'Target', title: 'Personalized Solutions', description: 'Tailored to your unique business needs and workflows.' },
        { icon: 'Zap', title: 'Innovative Technology', description: 'Leveraging the latest tools to keep you ahead of the curve.' },
        { icon: 'Users', title: 'Expert Team', description: 'Seasoned professionals passionate about delivering excellence.' },
        { icon: 'Globe', title: 'Global Reach', description: 'Serving clients across India, USA, UK, UAE, Germany & Singapore.' },
      ],
      aboutCardFooterTitle: 'Serving the World, One Digital Solution at a Time',
      aboutCardFooterSubtitle: 'Taruna Technology working with worldwide to deliver excellence',

      whyEyebrow: 'WHY CHOOSE TARUNA TECHNOLOGY',
      whyTitle: 'Empowering Your Vision',
      whyTitleHighlight: 'with Innovation',

      servicesEyebrow: 'BETTER FUTURE WITH INNOVATIVE TECH',
      servicesTitle: 'Explore Our IT Services',
      servicesTitleHighlight: '& Solutions',
      servicesSubtitle:
        'From custom software to AI solutions, we deliver end-to-end technology services that transform businesses and drive measurable results.',

      statsEyebrow: "WHAT WE'VE ACCOMPLISHED",
      statsTitle: 'We pride ourselves on our',
      statsTitleHighlight: 'excellent support and service',

      globalTitle: 'Serving the World, One Digital',
      globalTitleHighlight: 'Solution at a Time',
      globalSubtitle: 'Taruna Technology working with worldwide to deliver excellence',

      partnersEyebrow: 'TRUSTED BY INDUSTRY LEADERS',
      partnersTitle: 'Our Associate Partners',
      partnersSubtitle: 'Proud to collaborate with these innovative companies across industries',

      supportEyebrow: "WHAT WE'VE ACCOMPLISHED",
      supportTitle: 'We pride ourselves on our excellent support and service',
      supportHexagons: [
        { value: '+4.9', star: true, label: 'Customer Satisfaction', gradient: 'from-orange-500 to-pink-600' },
        { value: '+4.9k', star: false, label: 'Active Our Members', gradient: 'from-indigo-500 to-purple-600' },
        { value: '+30%', star: false, label: 'Same Day Resolution', gradient: 'from-fuchsia-500 to-purple-700' },
      ],

      analyticsTitle: 'Global Visitor',
      analyticsTitleHighlight: 'Analytics',
      analyticsSubtitle: 'Visitors from around the world trust Taruna Technology for their IT needs.',
      totalVisitors: 31017,

      testimonialsEyebrow: 'TESTIMONIAL',
      testimonialsTitle: 'What Our Clients',
      testimonialsTitleHighlight: 'Say',

      consultBadge: 'Get Your IT Consultancy!',
      consultTitle: 'Discuss your project idea or business needs',
      consultTitleHighlight: 'with our experts — no obligation.',
      consultSubtitle: 'Looking for the best IT business solution?',
      consultSideText:
        'At Taruna Technology, we specialize in delivering custom software development, intuitive UX/UI design, and scalable cloud solutions that drive digital transformation.',
    });
  }

  // 4. About Settings
  const [{ value: aboutCount }] = await db.select({ value: count() }).from(aboutSettings);
  if (aboutCount === 0) {
    await db.insert(aboutSettings).values({
      id: 1,
      aboutHeroBgVideoUrl:
        'https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-code-monitor-close-up-1728-large.mp4',
      aboutHeroEyebrow: 'ABOUT TARUNA TECHNOLOGY',
      aboutHeroTitleLine1: 'Innovating the Future',
      aboutHeroTitleGradient: 'with Cutting-Edge',
      aboutHeroTitleLine2: 'Technology.',
      aboutHeroDescription:
        'At Taruna Technology, we specialize in developing advanced solutions that transform industries. Our expertise spans custom software, UX/UI design, and scalable cloud solutions.',
      aboutHeroPills: [
        { icon: 'Award', label: 'Digital Transformation & Custom Software Solutions' },
        { icon: 'Globe', label: '6+ Countries Served' },
        { icon: 'Zap', label: 'Decades of Expertise' },
      ],
      aboutHeroCtaLabel: 'CONTACT US',
      aboutTransformEyebrow: 'DIGITAL TRANSFORMATION & CUSTOM SOFTWARE SOLUTIONS',
      aboutTransformTitle: 'Innovating the Future with',
      aboutTransformTitleHighlight: 'Cutting-Edge Technology Solutions.',
      aboutTransformPara1:
        'At Taruna Technology, we specialize in delivering custom software development, intuitive UX/UI design, and scalable cloud solutions that drive digital transformation.',
      aboutTransformPara2:
        'Our dedicated team of professionals is committed to delivering innovative and reliable technology services tailored to meet your unique needs, positioning your business for long-term success.',
      aboutTransformPills: [
        { icon: 'Award', label: 'Digital Transformation & Software Solutions' },
        { icon: 'TrendingUp', label: '1250+ Clients' },
        { icon: 'Globe', label: '6+ Countries' },
        { icon: 'Zap', label: 'Decades of Expertise' },
      ],
      aboutCtaTitle: 'Ready to Build Something Better',
      aboutCtaSubtitle: "Get in touch with our team and let's discuss how we can help your business grow.",
      aboutCtaButtonLabel: 'CONTACT US',
    });
  }

  // 5. Services Settings
  const [{ value: svcSetCount }] = await db.select({ value: count() }).from(servicesSettings);
  if (svcSetCount === 0) {
    await db.insert(servicesSettings).values({
      id: 1,
      servicesHeroBgVideoUrl: '',
      servicesHeroBadge: 'TARUNATECH SERVICES',
      servicesHeroTitle: 'Comprehensive IT Solutions',
      servicesHeroTitleHighlight: 'Built for Your Business',
      servicesHeroDescription:
        'From custom software development to AI solutions, we deliver end-to-end technology services that transform businesses and drive measurable results.',
      servicesHeroSubnote: 'Enterprise-grade. Scalable. Delivered on time.',
      servicesPerfStat1Value: '500+',
      servicesPerfStat1Label: 'Projects Delivered',
      servicesPerfStat1Sub: '+12% this year',
      servicesPerfStat2Value: '98%',
      servicesPerfStat2Label: 'Client Satisfaction',
      servicesPerfStat2Sub: 'Industry avg 81%',
      servicesPerfRoi: '3.2x ROI avg',
      servicesProcessBadge: 'HOW WE WORK',
      servicesProcessTitle: 'From Idea to Impact,',
      servicesProcessTitleHighlight: 'We Build With You',
      servicesProcessSubtitle:
        'Our proven process combines business understanding, design, technology and continuous support to create solutions that grow with your business.',
      servicesProcessSteps: [
        {
          step: '01',
          tabLabel: 'Discover',
          phaseLabel: 'PHASE 01: INCEPTION & DISCOVERY',
          tags: 'Requirements • Workflow • Goals',
          title: 'Understand Your Business',
          description:
            'We dive deep into your operational processes, pain points, and commercial objectives to blueprint the optimal technology foundation.',
          pillars: [
            { title: 'Requirements Audit', desc: 'Comprehensive study of business logic, stakeholder needs, and operational bottlenecks.' },
            { title: 'Workflow Mapping', desc: 'Diagramming user journeys, role permissions, approval flows, and data handoffs.' },
            { title: 'Goal & KPI Alignment', desc: 'Defining crystal-clear performance benchmarks, milestone dates, and ROI metrics.' },
          ],
          deliverables: [
            'Scope of Work & Requirements Document',
            'Technical Feasibility Assessment',
            'Strategic Project Roadmap',
          ],
        },
        {
          step: '02',
          tabLabel: 'Plan',
          phaseLabel: 'PHASE 02: ARCHITECTURE & PLANNING',
          tags: 'Stack • Database • Milestones',
          title: 'Architect for Scale',
          description:
            'Our engineers design a resilient system architecture, database schema, and sprint plan tailored for long-term growth.',
          pillars: [
            { title: 'System Architecture', desc: 'Selecting cloud-native services, APIs, and security layers built for high availability.' },
            { title: 'Data Modeling', desc: 'Structuring normalized PostgreSQL schemas and fast indexing strategies.' },
            { title: 'Sprint Blueprint', desc: 'Breaking delivery into transparent weekly milestones with clear acceptance criteria.' },
          ],
          deliverables: ['System Architecture Blueprint', 'Database Schema Design', 'Sprint Delivery Schedule'],
        },
        {
          step: '03',
          tabLabel: 'Design',
          phaseLabel: 'PHASE 03: UI/UX & PROTOTYPING',
          tags: 'Wireframes • Design System • UX',
          title: 'Craft Intuitive Experiences',
          description:
            'We transform complex business workflows into clean, modern, and accessible interfaces that users love.',
          pillars: [
            { title: 'Interactive Wireframes', desc: 'Rapid clickable prototypes to validate navigation and user flows early.' },
            { title: 'Visual Design System', desc: 'Consistent typography, dark/light themes, and reusable component libraries.' },
            { title: 'Usability Testing', desc: 'Refining interactions for desktop, tablet, and mobile responsiveness.' },
          ],
          deliverables: ['Interactive Figma Prototype', 'UI Component Library', 'Responsive Design Specs'],
        },
        {
          step: '04',
          tabLabel: 'Develop',
          phaseLabel: 'PHASE 04: AGILE ENGINEERING',
          tags: 'Frontend • Backend • Integrations',
          title: 'Build With Precision',
          description:
            'Full-stack implementation using modern frameworks, clean modular code, automated tests, and continuous integration.',
          pillars: [
            { title: 'Modular Engineering', desc: 'Clean separation of APIs, business services, and reusable UI features.' },
            { title: 'API & AI Integration', desc: 'Seamless connection with ERPs, payment gateways, and intelligent automation.' },
            { title: 'Weekly Demos', desc: 'Live staging builds every sprint so you see real progress continuously.' },
          ],
          deliverables: ['Production-Ready Codebase', 'REST/GraphQL API Suite', 'Staging Environment Access'],
        },
        {
          step: '05',
          tabLabel: 'Test & Launch',
          phaseLabel: 'PHASE 05: QA & DEPLOYMENT',
          tags: 'Security • Performance • Go-Live',
          title: 'Verify & Launch Seamlessly',
          description:
            'Rigorous automated and manual testing ensures zero-downtime deployment, rock-solid security, and peak speed.',
          pillars: [
            { title: 'End-to-End QA', desc: 'Functional, cross-browser, and load testing under real-world traffic.' },
            { title: 'Security Hardening', desc: 'Auth audits, encrypted transport, and role-based access verification.' },
            { title: 'Zero-Downtime Rollout', desc: 'Managed cloud deployment, DNS cutover, and live monitoring setup.' },
          ],
          deliverables: ['QA & Security Sign-Off', 'Cloud Production Deployment', 'Admin Training & Docs'],
        },
        {
          step: '06',
          tabLabel: 'Support',
          phaseLabel: 'PHASE 06: CONTINUOUS GROWTH',
          tags: 'Monitoring • SLA • Enhancements',
          title: 'Scale With Confidence',
          description:
            'Post-launch monitoring, proactive optimization, and dedicated engineering support as your business evolves.',
          pillars: [
            { title: '24/7 Monitoring', desc: 'Real-time uptime alerts, log analytics, and automated backups.' },
            { title: 'Same-Day Resolution', desc: 'Fast SLA-backed issue resolution and dedicated account support.' },
            { title: 'Iterative Upgrades', desc: 'Rolling out new features and AI capabilities as your needs grow.' },
          ],
          deliverables: ['Dedicated SLA Support', 'Monthly Performance Reports', 'Continuous Feature Roadmap'],
        },
      ],
      servicesCtaTitle: 'Not Sure Which Service You Need?',
      servicesCtaSubtitle:
        'Our experts will analyze your business requirements and recommend the perfect solution. Get your consultation today.',
      servicesCtaButtonLabel: 'Get Your Consultation',
    });
  }

  // 6. Products Settings
  const [{ value: prodSetCount }] = await db.select({ value: count() }).from(productsSettings);
  if (prodSetCount === 0) {
    await db.insert(productsSettings).values({
      id: 1,
      productsHeroBgVideoUrl:
        'https://assets.mixkit.co/videos/preview/mixkit-rotating-planet-earth-in-space-33478-large.mp4',
      productsHeroBadge: 'Our Products & Solutions',
      productsHeroTitle: 'Business Solutions',
      productsHeroTitleHighlight: 'Built for Scale',
      productsHeroDescription:
        'Powerful, ready-to-deploy software solutions designed to streamline operations, boost productivity, and drive growth — from ERP and CRM to custom software, mobile apps, and AI.',
      productsSectionEyebrow: 'WHAT WE BUILD',
      productsSectionTitle: 'Our Core',
      productsSectionTitleHighlight: 'Software Solutions',
      productsCtaTitle: 'Not Sure Which Solution You Need?',
      productsCtaSubtitle:
        'Our experts will analyze your business requirements and recommend the perfect solution. Get your consultation today.',
    });
  }

  // 7. Education Settings
  const [{ value: eduSetCount }] = await db.select({ value: count() }).from(educationSettings);
  if (eduSetCount === 0) {
    await db.insert(educationSettings).values({
      id: 1,
      eduHeroBgVideoUrl:
        'https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-code-monitor-close-up-1728-large.mp4',
      eduHeroBadge: 'TARUNATECH EDUCATION PLATFORM',
      eduHeroTitleLine1: 'TarunaTech Education —',
      eduHeroTitleGradient: 'Empowering Global',
      eduHeroTitleLine2: 'IT Innovators',
      eduHeroDescription:
        'Get trained by world-class professionals. Master industry-leading technologies. Earn globally recognized certifications.',
      eduHeroSubnote: 'Transform your potential, compete globally, lead the future.',
      eduSectionBadge: 'INDUSTRY-ALIGNED PROGRAMS',
      eduSectionTitle: 'Our',
      eduSectionTitleHighlight: 'Featured Courses',
      eduSectionSubtitle:
        'Comprehensive, hands-on programs designed to make you job-ready from day one. Real projects, real skills, real careers.',
      eduCtaBadge: 'START TODAY',
      eduCtaTitle: 'Start Your Learning Journey',
      eduCtaSubtitle:
        'Join hundreds of students who have transformed their careers with Taruna Technology Education. Real skills, real projects, real results.',
    });
  }

  // 8. Contact Settings
  const [{ value: contactSetCount }] = await db.select({ value: count() }).from(contactSettings);
  if (contactSetCount === 0) {
    await db.insert(contactSettings).values({
      id: 1,
      consultPhone: '+91 91066 10595',
      consultEmail: 'info@tarunatechnology.com',
      footerIndiaAddress: '709–710 Broadway Empire, Nilamber Circle, Vasna Bhayli Main Rd, Vadodara, Gujarat 391410',
      footerIndiaPhone: '+91 91066 10595',
      footerUsaAddress: '7575 Bellaire Blvd, Houston, TX 77036, United States',
      footerUsaPhone: '+1 (832) 929-2131',
      contactMapEmbedUrl:
        'https://www.google.com/maps?q=Broadway+Empire+Nilamber+Circle+Vadodara+Gujarat+391410&output=embed',
      contactMapLinkUrl:
        'https://www.google.com/maps/search/?api=1&query=Taruna+Technology+Broadway+Empire+Vadodara',
      contactOfficeHours: 'Mon–Sat: 10:00 AM – 7:00 PM',
    });
  }

  // 9. Collections (Why Choose, Services, Stats, Countries, Partners, Visitor Regions, Testimonials, Products, Courses)
  const [{ value: whyCount }] = await db.select({ value: count() }).from(whyChooseItems);
  if (whyCount === 0) {
    await db.insert(whyChooseItems).values([
      {
        numberLabel: '01',
        icon: 'Target',
        title: 'Personalized Solutions:',
        description:
          'We understand that every business is unique. Our team excels in delivering tailored solutions that meet your specific needs and drive your success.',
        sortOrder: 1,
      },
      {
        numberLabel: '02',
        icon: 'Zap',
        title: 'Innovative Technology:',
        description:
          'At the forefront of technological advancements, we leverage the latest tools and frameworks to ensure your business stays ahead of the curve.',
        sortOrder: 2,
      },
      {
        numberLabel: '03',
        icon: 'Users',
        title: 'Expert Team:',
        description:
          'Our team of seasoned professionals brings a wealth of experience and a passion for innovation, ensuring that every project is executed to the highest standards.',
        sortOrder: 3,
      },
    ]);
  }

  const [{ value: serviceCount }] = await db.select({ value: count() }).from(services);
  if (serviceCount === 0) {
    await db.insert(services).values([
      { title: 'Customized Software', description: 'Tailor-made software solutions built to fit your unique business requirements and workflows.', icon: 'Code2', color: 'purple', link: '/contact', sortOrder: 1 },
      { title: 'Mobile App', description: 'Native and cross-platform mobile applications for iOS and Android platforms.', icon: 'Smartphone', color: 'blue', link: '/contact', sortOrder: 2 },
      { title: 'ERP', description: 'Enterprise Resource Planning systems to streamline and integrate all business operations.', icon: 'LayoutGrid', color: 'pink', link: '/contact', sortOrder: 3 },
      { title: 'CRM', description: 'Customer Relationship Management systems to enhance customer engagement and sales.', icon: 'Users', color: 'emerald', link: '/contact', sortOrder: 4 },
      { title: 'SEO Marketing', description: 'Data-driven digital marketing strategies to boost your online presence and drive growth.', icon: 'TrendingUp', color: 'amber', link: '/contact', sortOrder: 5 },
      { title: 'Web Hosting', description: 'Reliable, fast, and secure web hosting solutions for businesses of all sizes.', icon: 'Server', color: 'cyan', link: '/contact', sortOrder: 6 },
      { title: 'Dynamic Website', description: 'Feature-rich dynamic websites with CMS integration and interactive user experiences.', icon: 'Globe', color: 'violet', link: '/contact', sortOrder: 7 },
      { title: 'Static Website', description: 'Fast, secure, and cost-effective static websites for businesses and portfolios.', icon: 'Layout', color: 'sky', link: '/contact', sortOrder: 8 },
    ]);
  }

  const [{ value: statsCount }] = await db.select({ value: count() }).from(stats);
  if (statsCount === 0) {
    await db.insert(stats).values([
      { icon: 'Award', value: '1,250+', label: 'Clients Served', sortOrder: 1 },
      { icon: 'Package', value: '870+', label: 'Projects Delivered', sortOrder: 2 },
      { icon: 'RefreshCw', value: '120+', label: 'Active Clients', sortOrder: 3 },
      { icon: 'Globe', value: '35+', label: 'Countries Served', sortOrder: 4 },
    ]);
  }

  const [{ value: countriesCount }] = await db.select({ value: count() }).from(countries);
  if (countriesCount === 0) {
    await db.insert(countries).values([
      { name: 'United States', flagCode: 'us', sortOrder: 1 },
      { name: 'United Kingdom', flagCode: 'gb', sortOrder: 2 },
      { name: 'UAE', flagCode: 'ae', sortOrder: 3 },
      { name: 'Singapore', flagCode: 'sg', sortOrder: 4 },
      { name: 'Germany', flagCode: 'de', sortOrder: 5 },
      { name: 'India', flagCode: 'in', sortOrder: 6 },
      { name: 'Canada', flagCode: 'ca', sortOrder: 7 },
      { name: 'Australia', flagCode: 'au', sortOrder: 8 },
    ]);
  }

  const [{ value: partnersCount }] = await db.select({ value: count() }).from(partners);
  if (partnersCount === 0) {
    await db.insert(partners).values([
      { name: 'Gujarat Hazardwest', logoUrl: '', websiteUrl: '#', rowGroup: 1, sortOrder: 1 },
      { name: 'Instacook', logoUrl: '', websiteUrl: '#', rowGroup: 1, sortOrder: 2 },
      { name: 'Krisha Lights', logoUrl: '', websiteUrl: '#', rowGroup: 1, sortOrder: 3 },
      { name: 'Moonbyte', logoUrl: '', websiteUrl: '#', rowGroup: 1, sortOrder: 4 },
      { name: 'Nasmah', logoUrl: '', websiteUrl: '#', rowGroup: 1, sortOrder: 5 },
      { name: 'Nimbus Investment', logoUrl: '', websiteUrl: '#', rowGroup: 1, sortOrder: 6 },
      { name: 'Spark Surgical & Engg', logoUrl: '', websiteUrl: '#', rowGroup: 2, sortOrder: 7 },
      { name: 'Omnitrix Technologies', logoUrl: '', websiteUrl: '#', rowGroup: 2, sortOrder: 8 },
      { name: 'EventLok', logoUrl: '', websiteUrl: '#', rowGroup: 2, sortOrder: 9 },
      { name: 'Artful Corner', logoUrl: '', websiteUrl: '#', rowGroup: 2, sortOrder: 10 },
    ]);
  }

  const [{ value: regionsCount }] = await db.select({ value: count() }).from(visitorRegions);
  if (regionsCount === 0) {
    await db.insert(visitorRegions).values([
      { region: 'Asia', visitorsCount: 7312, percentage: 24, color: '#ec4899', sortOrder: 1 },
      { region: 'Europe', visitorsCount: 9125, percentage: 29, color: '#0ea5e9', sortOrder: 2 },
      { region: 'North America', visitorsCount: 14414, percentage: 46, color: '#10b981', sortOrder: 3 },
      { region: 'South America', visitorsCount: 166, percentage: 1, color: '#f43f5e', sortOrder: 4 },
    ]);
  }

  const [{ value: testCount }] = await db.select({ value: count() }).from(testimonials);
  if (testCount === 0) {
    await db.insert(testimonials).values([
      { quote: '“The team at Taruna Technology provided exceptional support and delivered a top-notch customized software solution that met all our requirements.”', authorName: 'Sneha Patel', authorRole: 'Marketing Manager', initials: 'SP', rating: 5, sortOrder: 1 },
      { quote: '“Our new website, developed by Taruna Technology, has greatly enhanced our online presence and customer engagement. Highly recommend their services!”', authorName: 'Arvind Patel', authorRole: 'Business Owner', initials: 'AP', rating: 5, sortOrder: 2 },
      { quote: '“The custom software solution provided by Taruna Technology seamlessly integrated with our existing systems and improved our operational efficiency.”', authorName: 'Anita Desai', authorRole: 'CTO', initials: 'AD', rating: 5, sortOrder: 3 },
      { quote: '“Taruna Technology transformed our legacy ERP into a fast, cloud-native platform. Their communication and delivery speed are unmatched.”', authorName: 'Rahul Mehta', authorRole: 'Operations Director', initials: 'RM', rating: 5, sortOrder: 4 },
    ]);
  }

  const [{ value: productsCount }] = await db.select({ value: count() }).from(products);
  if (productsCount === 0) {
    await db.insert(products).values([
      {
        title: 'ERP Solutions',
        badge: 'Most Popular',
        subtitle: 'Enterprise Resource Planning',
        description:
          'Enterprise Resource Planning systems to streamline and integrate all business operations. Our ERP solutions connect finance, HR, inventory, procurement, and operations into one unified platform for real-time visibility and control.',
        icon: 'LayoutGrid',
        color: 'purple',
        features: ['Financial Management & Accounting', 'Human Resource Management', 'Inventory & Warehouse Management', 'Purchase & Procurement', 'Sales & Distribution', 'Production Planning', 'Quality Management', 'Business Intelligence & Reporting'],
        sortOrder: 1,
      },
      {
        title: 'CRM Solutions',
        badge: '',
        subtitle: 'Customer Relationship Management',
        description:
          'Customer Relationship Management systems to enhance customer engagement and sales. Our CRM solutions help businesses manage leads, automate sales processes, and deliver exceptional customer experiences.',
        icon: 'Users',
        color: 'pink',
        features: ['Lead & Contact Management', 'Sales Pipeline Tracking', 'Email & Communication Tracking', 'Customer Support Management', 'Marketing Automation', 'Analytics Dashboard', 'Mobile Access', 'Third-Party Integrations'],
        sortOrder: 2,
      },
      {
        title: 'Customized Software',
        badge: '',
        subtitle: 'Bespoke Software Development',
        description:
          'Tailor-made software solutions built to fit your unique business requirements and workflows. We design and develop custom applications from the ground up, ensuring every feature aligns precisely with your operational needs.',
        icon: 'Code2',
        color: 'blue',
        features: ['Requirements Analysis & Planning', 'Custom UI/UX Design', 'Scalable Architecture', 'API Development & Integration', 'Database Design & Optimization', 'Quality Assurance & Testing', 'Deployment & Cloud Hosting', 'Ongoing Maintenance & Support'],
        sortOrder: 3,
      },
      {
        title: 'Billing System',
        badge: '',
        subtitle: 'Invoice & Payment Management',
        description:
          'Generate, manage, and track invoices, payments, and billing operations efficiently. Our billing system automates invoice creation, payment tracking, and financial reporting — helping businesses streamline their revenue operations.',
        icon: 'LayoutGrid',
        color: 'amber',
        features: ['Automated Invoice Generation', 'Payment Gateway Integration', 'Multi-Currency Support', 'Recurring Billing & Subscriptions', 'Payment Tracking & Reminders', 'Tax Calculation & Compliance', 'Expense Management', 'Financial Reports & Analytics'],
        sortOrder: 4,
      },
      {
        title: 'Dynamic Website',
        badge: '',
        subtitle: 'Web Development',
        description:
          'Feature-rich dynamic websites with CMS integration and interactive user experiences. Our dynamic websites are built for performance, scalability, and ease of management — giving your business a powerful online presence.',
        icon: 'Globe',
        color: 'cyan',
        features: ['Custom Design & Development', 'CMS Integration', 'Responsive & Mobile-First', 'SEO-Optimized Structure', 'E-Commerce Capabilities', 'Fast Loading Performance', 'Security & SSL', 'Analytics Integration'],
        sortOrder: 5,
      },
    ]);
  }

  const [{ value: coursesCount }] = await db.select({ value: count() }).from(courses);
  if (coursesCount === 0) {
    await db.insert(courses).values([
      { title: 'Full Stack / MERN', badge: 'Most Popular', description: 'Build end-to-end web apps with MongoDB, Express, React & Node.js.', duration: '3 Months', level: 'Beginner Friendly', icon: 'Code2', color: 'purple', tags: ['React.js', 'Node.js', 'MongoDB', 'Express.js'], sortOrder: 1 },
      { title: 'AI/ML', badge: 'Hot', description: 'Master machine learning, neural networks, and AI model deployment.', duration: '3 Months', level: 'Intermediate Level', icon: 'Sparkles', color: 'violet', tags: ['Python', 'TensorFlow', 'Keras', 'Scikit-learn'], sortOrder: 2 },
      { title: 'Mobile App Dev', badge: '', description: 'Create cross-platform apps with React Native & Flutter.', duration: '3 Months', level: 'Beginner Friendly', icon: 'Smartphone', color: 'blue', tags: ['React Native', 'Flutter', 'Firebase', 'Dart'], sortOrder: 3 },
      { title: 'Frontend Development', badge: '', description: 'Master HTML, CSS, JavaScript, and modern frameworks.', duration: '3 Months', level: 'Beginner Friendly', icon: 'Globe', color: 'cyan', tags: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'], sortOrder: 4 },
      { title: 'Backend Development', badge: '', description: 'Architect scalable APIs, microservices, and PostgreSQL databases.', duration: '3 Months', level: 'Beginner Friendly', icon: 'Zap', color: 'emerald', tags: ['Node.js', 'PostgreSQL', 'Drizzle ORM', 'REST APIs'], sortOrder: 5 },
      { title: 'React.js', badge: 'Trending', description: 'Build fast, reactive single-page applications with modern React.', duration: '2 Months', level: 'Beginner Friendly', icon: 'Code2', color: 'sky', tags: ['React 19', 'Hooks', 'Router', 'State Management'], sortOrder: 6 },
      { title: 'Data Analysis', badge: '', description: 'Turn raw data into actionable insights with Python, SQL & BI.', duration: '3 Months', level: 'Beginner Friendly', icon: 'TrendingUp', color: 'amber', tags: ['Python', 'Pandas', 'SQL', 'Power BI'], sortOrder: 7 },
      { title: 'UI / UX Design', badge: '', description: 'Design stunning, user-centered interfaces and interactive prototypes.', duration: '2 Months', level: 'Beginner Friendly', icon: 'Layout', color: 'pink', tags: ['Figma', 'Wireframing', 'Design Systems', 'Prototyping'], sortOrder: 8 },
    ]);
  }

  // Ensure existing brandSettings includes Blog, Projects, and /global nav links
  const [existingBrand] = await db.select().from(brandSettings).where(eq(brandSettings.id, 1));
  if (existingBrand && Array.isArray(existingBrand.navLinks)) {
    let changed = false;
    const nextLinks = existingBrand.navLinks.map((link) => {
      if (link.href === '/#global-reach' || link.href === '#global-reach') {
        changed = true;
        return { ...link, href: '/global' };
      }
      return link;
    });

    const ensureLink = (label, href) => {
      const exists = nextLinks.some(
        (link) => link.href === href || String(link.label).trim().toLowerCase() === label.toLowerCase()
      );
      if (!exists) {
        const globalIdx = nextLinks.findIndex((l) => l.href === '/global');
        if (globalIdx >= 0) nextLinks.splice(globalIdx, 0, { label, href });
        else nextLinks.push({ label, href });
        changed = true;
      }
    };

    ensureLink('Projects', '/projects');
    ensureLink('Blog', '/blog');
    ensureLink('Careers', '/careers');
    ensureLink('Global Reach', '/global');

    if (changed) {
      await db
        .update(brandSettings)
        .set({ navLinks: nextLinks, updatedAt: new Date() })
        .where(eq(brandSettings.id, 1));
    }
  }

  // Blog Settings
  const [{ value: blogSettingsCount }] = await db.select({ value: count() }).from(blogSettings);
  if (blogSettingsCount === 0) {
    await db.insert(blogSettings).values({
      id: 1,
      blogHeroBgVideoUrl: '',
      blogHeroBadge: 'INSIGHTS, ENGINEERING & INNOVATION',
      blogHeroTitle: 'Ideas Shaping',
      blogHeroTitleHighlight: 'Enterprise Software',
      blogHeroDescription:
        'Explore deep dives into custom ERP architecture, AI automation, scalable cloud platforms, and modern engineering practices from the Taruna Technology team.',
      blogFeaturedEyebrow: 'FEATURED STORY',
      blogSectionEyebrow: 'KNOWLEDGE HUB',
      blogSectionTitle: 'Latest Articles &',
      blogSectionTitleHighlight: 'Engineering Guides',
      blogCtaTitle: 'Have a Software Challenge in Mind?',
      blogCtaSubtitle:
        'Partner with our engineering team to architect custom ERPs, AI workflows, and high-performance digital products.',
    });
  }

  // Blog Posts
  const [{ value: blogPostsCount }] = await db.select({ value: count() }).from(blogPosts);
  if (blogPostsCount === 0) {
    await db.insert(blogPosts).values([
      {
        title: 'Architecting Multi-Tenant Enterprise ERPs for Global Scale',
        slug: 'architecting-multi-tenant-enterprise-erps',
        excerpt:
          'How modern enterprises replace fragmented legacy tools with unified, modular ERP platforms capable of handling millions of transactions across borders.',
        content: `## Why Legacy ERPs Slow Down Growing Enterprises

Most mid-to-large enterprises outgrow off-the-shelf software faster than expected. Disconnected spreadsheets, brittle third-party plugins, and regional compliance bottlenecks create operational drag.

## Key Pillars of Modern ERP Architecture

When we design custom ERP systems at Taruna Technology, we focus on three foundational principles:

- **Modular Domain Boundaries**: Inventory, finance, HR, and procurement run as decoupled modules sharing a single source of truth.
- **Role-Based Access & Audit Trails**: Every approval, invoice mutation, and stock transfer is cryptographically traceable.
- **Real-Time Analytics**: Decision-makers get live dashboards instead of waiting for end-of-month batch exports.

> "A great ERP should adapt to your business workflows — never force your teams to work around rigid software limitations."

### Designing for Zero-Downtime Upgrades

By pairing PostgreSQL schemas with event-driven background workers and automated schema migrations, enterprises can roll out new capabilities across 35+ regions without interrupting daily operations.`,
        coverImageUrl: '',
        category: 'Enterprise ERP',
        tags: ['ERP', 'Architecture', 'PostgreSQL', 'Scalability'],
        authorName: 'Aarav Mehta',
        authorRole: 'Principal Solutions Architect',
        readTime: '6 min read',
        publishedAt: '2026-11-28',
        isFeatured: true,
        isPublished: true,
        color: 'purple',
        sortOrder: 1,
      },
      {
        title: 'Practical AI Automation in CRM & Customer Operations',
        slug: 'practical-ai-automation-in-crm',
        excerpt:
          'Beyond hype: how intelligent lead scoring, automated ticket triage, and predictive forecasting measurably boost sales velocity.',
        content: `## Moving From Dashboards to Autonomous Workflows

Traditional CRMs are passive databases — teams spend hours logging calls and updating deal stages. Modern AI-assisted CRMs invert that model by surfacing next-best actions automatically.

## High-ROI AI Use Cases We Deploy

- **Intelligent Lead Qualification**: Automatically enrich incoming inquiries and route high-intent prospects to the right regional team in seconds.
- **Predictive Churn Signals**: Spot declining engagement patterns early and trigger proactive account manager check-ins.
- **Automated Proposal Drafting**: Generate tailored scope summaries directly from discovery call notes.

> "Automation works best when it removes repetitive admin work and gives human teams more time for high-trust conversations."

### Keeping Data Private & Governed

Every enterprise AI pipeline we build enforces strict tenant isolation, PII redaction, and human-in-the-loop review for sensitive customer communications.`,
        coverImageUrl: '',
        category: 'AI & Automation',
        tags: ['AI', 'CRM', 'Automation', 'Enterprise'],
        authorName: 'Priya Nair',
        authorRole: 'Head of AI Engineering',
        readTime: '5 min read',
        publishedAt: '2026-11-18',
        isFeatured: false,
        isPublished: true,
        color: 'pink',
        sortOrder: 2,
      },
      {
        title: 'Building Sub-Second Dynamic Websites with React & Edge Caching',
        slug: 'building-sub-second-dynamic-websites',
        excerpt:
          'A practical engineering breakdown of how we combine dynamic CMS-driven backends with modern frontend rendering for instant page loads.',
        content: `## Speed Is a Brand Experience

Enterprise buyers judge software credibility within the first three seconds of landing on your website. Smooth transitions, crisp typography, and instant responsiveness signal engineering maturity.

## Our Performance Checklist

- **Lean Bundle Splitting**: Load only the JavaScript required for the active route.
- **Semantic API Payloads**: Serve per-page endpoints so initial renders never wait on unused data.
- **GPU-Accelerated Motion**: Stick to transform and opacity transitions for silky 60fps animations across desktop and mobile.

### Empowering Marketing Teams Without Sacrificing Speed

With a clean admin CMS, content teams can update hero copy, publish articles, and swap media assets in real time — while developers keep full control over design consistency and Core Web Vitals.`,
        coverImageUrl: '',
        category: 'Web Engineering',
        tags: ['React', 'Performance', 'UX', 'CMS'],
        authorName: 'Rohan Kulkarni',
        authorRole: 'Lead Frontend Engineer',
        readTime: '4 min read',
        publishedAt: '2026-11-05',
        isFeatured: false,
        isPublished: true,
        color: 'cyan',
        sortOrder: 3,
      },
      {
        title: 'Cross-Platform Mobile Apps: Choosing the Right Stack in 2026',
        slug: 'cross-platform-mobile-apps-2026',
        excerpt:
          'Comparing native performance, offline-first sync, and shared codebases when launching enterprise field and customer mobile apps.',
        content: `## One Codebase, Native Feel

Businesses launching mobile apps for field operations, logistics, or customer portals no longer need to maintain two completely separate engineering teams to achieve native-grade polish.

## What Matters Most in Production

- **Offline-First Resilience**: Field teams need reliable local storage that syncs seamlessly once connectivity returns.
- **Biometric Security & Token Rotation**: Enterprise mobile apps must protect sensitive business data on every device.
- **Unified Design Systems**: Consistent components accelerate feature delivery across iOS, Android, and Web.

> "The best mobile architecture is the one your team can iterate on weekly without regression risk."`,
        coverImageUrl: '',
        category: 'Mobile Apps',
        tags: ['Mobile', 'React Native', 'Flutter', 'Security'],
        authorName: 'Sneha Verma',
        authorRole: 'Mobile Practice Lead',
        readTime: '5 min read',
        publishedAt: '2026-10-22',
        isFeatured: false,
        isPublished: true,
        color: 'blue',
        sortOrder: 4,
      },
    ]);
  }

  // Projects Settings
  const [{ value: projectsSettingsCount }] = await db.select({ value: count() }).from(projectsSettings);
  if (projectsSettingsCount === 0) {
    await db.insert(projectsSettings).values({
      id: 1,
      projectsHeroBgVideoUrl: '',
      projectsHeroBadge: 'PROVEN CASE STUDIES & CLIENT SUCCESS',
      projectsHeroTitle: 'Real Solutions That',
      projectsHeroTitleHighlight: 'Transform Businesses',
      projectsHeroDescription:
        'Explore how Taruna Technology researches complex operational bottlenecks, engineers custom software, and helps ambitious companies scale globally.',
      projectsSectionEyebrow: 'OUR WORK & IMPACT',
      projectsSectionTitle: 'Client Case Studies &',
      projectsSectionTitleHighlight: 'Business Outcomes',
      projectsCtaTitle: 'Ready to Build Your Next Success Story?',
      projectsCtaSubtitle:
        'Tell us about your operational challenges and our architects will design a tailored roadmap to scale your business.',
    });
  }

  // Projects Case Studies
  const [{ value: projectsCount }] = await db.select({ value: count() }).from(projects);
  if (projectsCount === 0) {
    await db.insert(projects).values([
      {
        title: 'Global Multi-Warehouse ERP & Supply Chain Platform',
        slug: 'global-multi-warehouse-erp-supply-chain',
        clientName: 'ApexLogix Global',
        clientLogoUrl: '',
        coverImageUrl: '',
        industry: 'Logistics & Supply Chain',
        summary:
          'Unified 18 regional warehouses under a single real-time ERP, eliminating manual spreadsheet reconciliation and cutting order fulfillment delays by 62%.',
        challenge:
          'ApexLogix operated across 12 countries using disconnected legacy accounting tools and manual Excel inventory sheets. Stockouts, delayed customs paperwork, and zero real-time visibility across hubs cost them millions in SLA penalties.',
        solution:
          'We engineered a multi-tenant cloud ERP with automated barcode/RFID inventory sync, multi-currency invoicing, role-based warehouse dashboards, and predictive reorder alerts.',
        businessImpact:
          'Enabled ApexLogix to onboard 4 new international distribution hubs in 6 months without adding back-office headcount, turning supply chain speed into their #1 competitive advantage.',
        researchNotes:
          'Conducted 3 weeks of on-site warehouse shadowing and API latency audits across 4 time zones before finalizing an event-driven PostgreSQL + Node.js microservices architecture.',
        metrics: [
          { label: 'Fulfillment Speed', value: '3.2x Faster' },
          { label: 'Inventory Accuracy', value: '99.7%' },
          { label: 'Operational Cost Saved', value: '41%' },
        ],
        technologies: ['React', 'Node.js', 'PostgreSQL', 'Drizzle ORM', 'Docker', 'AWS'],
        liveUrl: '',
        timeline: '16 Weeks',
        color: 'purple',
        isFeatured: true,
        isPublished: true,
        sortOrder: 1,
        seoTitle: 'Global Multi-Warehouse ERP Case Study — ApexLogix | Taruna Technology',
        seoDescription:
          'How Taruna Technology built a custom multi-warehouse ERP for ApexLogix Global, achieving 99.7% inventory accuracy and 3.2x faster order fulfillment.',
      },
      {
        title: 'AI-Powered Automated Billing & Revenue Intelligence Suite',
        slug: 'ai-automated-billing-revenue-intelligence',
        clientName: 'FinPulse Capital',
        clientLogoUrl: '',
        coverImageUrl: '',
        industry: 'FinTech & SaaS',
        summary:
          'Replaced error-prone manual invoicing with an automated subscription billing engine and real-time CFO revenue forecasting dashboard.',
        challenge:
          'As FinPulse scaled past 2,500 B2B clients, tiered usage billing, GST/VAT compliance across jurisdictions, and failed-payment dunning overwhelmed their finance team.',
        solution:
          'Built a custom Billing & Revenue Management platform with automated tax rules, multi-gateway webhook reconciliation, smart retry workflows, and AI-driven MRR/churn forecasting.',
        businessImpact:
          'Recovered $480K+ in involuntary churn within the first year and reduced monthly financial close from 9 days to under 4 hours.',
        researchNotes:
          'Audited 18 months of historical payment gateway failure codes and designed idempotent ledger state machines to guarantee zero duplicate charges.',
        metrics: [
          { label: 'Monthly Close Time', value: '< 4 Hours' },
          { label: 'Revenue Recovered', value: '$480K+' },
          { label: 'Billing Errors', value: '0.01%' },
        ],
        technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe API', 'Tailwind CSS'],
        liveUrl: '',
        timeline: '12 Weeks',
        color: 'pink',
        isFeatured: false,
        isPublished: true,
        sortOrder: 2,
        seoTitle: 'AI Billing & Revenue Suite Case Study — FinPulse Capital | Taruna Technology',
        seoDescription:
          'Discover how Taruna Technology automated B2B subscription billing and revenue intelligence for FinPulse Capital, cutting monthly close to under 4 hours.',
      },
      {
        title: 'Omnichannel Retail CRM & Field Sales Mobile App',
        slug: 'omnichannel-retail-crm-mobile-app',
        clientName: 'VerveMart Retail Group',
        clientLogoUrl: '',
        coverImageUrl: '',
        industry: 'Retail & E-Commerce',
        summary:
          'Connected 140+ retail stores and 300 field representatives with an offline-first mobile CRM and centralized loyalty engine.',
        challenge:
          'Store managers and field reps lacked unified customer purchase history, leading to missed upsell opportunities and fragmented regional promotions.',
        solution:
          'Delivered a cross-platform mobile app with offline-first local sync, instant QR loyalty scanning, automated WhatsApp/SMS campaign triggers, and a live HQ command center.',
        businessImpact:
          'Boosted repeat customer retention by 38% and empowered field sales reps to close B2B restock orders 2.5x faster on the road.',
        researchNotes:
          'Field-tested prototype builds in low-connectivity retail basements to optimize SQLite-to-cloud conflict resolution.',
        metrics: [
          { label: 'Repeat Retention', value: '+38%' },
          { label: 'Order Velocity', value: '2.5x' },
          { label: 'Active Stores', value: '140+' },
        ],
        technologies: ['React Native', 'React', 'Express', 'PostgreSQL', 'Firebase'],
        liveUrl: '',
        timeline: '14 Weeks',
        color: 'cyan',
        isFeatured: false,
        isPublished: true,
        sortOrder: 3,
        seoTitle: 'Omnichannel Retail CRM & Mobile App — VerveMart | Taruna Technology',
        seoDescription:
          'How Taruna Technology helped VerveMart Retail Group connect 140+ stores with an offline-first mobile CRM, boosting retention by 38%.',
      },
    ]);
  }

  // Global Reach Settings
  const [{ value: globalCount }] = await db.select({ value: count() }).from(globalSettings);
  if (globalCount === 0) {
    await db.insert(globalSettings).values({
      id: 1,
      heroBgVideoUrl: '',
      heroBadge: 'GLOBAL REACH — SOFTWARE COMPANY IN INDIA',
      heroTitle1: 'Delivering Custom',
      heroTitleHighlight: 'Software Solutions',
      heroTitle2: 'Worldwide',
      heroDesc1:
        'Taruna Technology is a leading custom software development company in India delivering innovative digital solutions for businesses across the USA, Europe, the Middle East, Asia-Pacific, and beyond.',
      heroDesc2:
        'From custom ERP development to CRM solutions, business automation, and enterprise software — our team is built for global delivery, no matter where in the world your business operates.',
      heroPills: [
        { icon: 'Building2', text: 'Based in India' },
        { icon: 'Globe', text: '35+ Countries Served' },
        { icon: 'Package', text: '870+ Projects Delivered' },
      ],
      presenceEyebrow: 'INTERNATIONAL SOFTWARE COMPANY',
      presenceTitle: 'Global Presence',
      presenceTitleHighlight: 'Across 35+ Countries',
      presenceSubtitle:
        'From our headquarters in India, Taruna Technology delivers world-class software solutions to clients across six continents — building long-term technology partnerships with businesses that demand excellence.',
      presenceHubs: [
        {
          name: 'India',
          subtitle: 'Headquarters & Innovation Center',
          flag: '🇮🇳',
          flagUrl: 'https://flagcdn.com/w160/in.png',
          color: 'purple',
          status: 'ACTIVE',
          description:
            'Taruna Technology is headquartered in Vadodara, India — our primary innovation hub where our engineering, design, and delivery teams collaborate to serve clients across the globe.',
        },
        {
          name: 'USA',
          subtitle: 'North American Business Hub',
          flag: '🇺🇸',
          flagUrl: 'https://flagcdn.com/w160/us.png',
          color: 'blue',
          status: 'ACTIVE',
          description:
            'A key market for Taruna Technology, the United States represents one of our strongest client bases — spanning startups, mid-market companies, and large enterprises across multiple industries.',
        },
        {
          name: 'United Kingdom',
          subtitle: 'Strategic Technology Partner Network',
          flag: '🇬🇧',
          flagUrl: 'https://flagcdn.com/w160/gb.png',
          color: 'cyan',
          status: 'ACTIVE',
          description:
            'The United Kingdom is a significant part of our European footprint. We collaborate closely with UK organisations to deliver technology solutions aligned with British business and compliance standards.',
        },
        {
          name: 'Germany',
          subtitle: 'Enterprise Client Operations',
          flag: '🇩🇪',
          flagUrl: 'https://flagcdn.com/w160/de.png',
          color: 'emerald',
          status: 'ACTIVE',
          description:
            'Germany is home to some of our most established enterprise partnerships. We deliver precision-engineered digital solutions that meet the high standards expected by European industrial and corporate clients.',
        },
        {
          name: 'Singapore',
          subtitle: 'Asia-Pacific Business Hub',
          flag: '🇸🇬',
          flagUrl: 'https://flagcdn.com/w160/sg.png',
          color: 'amber',
          status: 'ACTIVE',
          description:
            'Singapore serves as our gateway to the Asia-Pacific region. Our presence here enables us to serve clients across South-East Asia with rapid, reliable, and culturally aligned digital solutions.',
        },
        {
          name: 'UAE',
          subtitle: 'Middle East Business Presence',
          flag: '🇦🇪',
          flagUrl: 'https://flagcdn.com/w160/ae.png',
          color: 'pink',
          status: 'ACTIVE',
          description:
            'The UAE represents our Middle East operations hub. From Dubai to Abu Dhabi, we partner with forward-looking businesses to accelerate their digital transformation in one of the world’s fastest-growing economies.',
        },
      ],
      servicesEyebrow: 'ENTERPRISE SOFTWARE DEVELOPMENT',
      servicesTitle: 'Global Software',
      servicesTitleHighlight: 'Services & Solutions',
      servicesSubtitle:
        'Taruna Technology delivers the full spectrum of enterprise software capabilities — every solution built to global quality standards and deployed for clients across industries and time zones worldwide.',
      globalServices: [
        {
          title: 'Custom Software Development',
          description:
            'Full-cycle bespoke software engineered around your unique workflows — from concept and architecture through to cloud deployment and ongoing support.',
          icon: 'Code2',
          color: 'purple',
        },
        {
          title: 'Enterprise ERP Solutions',
          description:
            'Integrated enterprise resource planning platforms that unify finance, HR, inventory, procurement, and operations across your entire organisation.',
          icon: 'LayoutGrid',
          color: 'emerald',
        },
        {
          title: 'CRM & Sales Platforms',
          description:
            'Customer relationship management systems built to streamline pipelines, automate follow-ups, and maximise client retention for growth-focused businesses.',
          icon: 'Users',
          color: 'amber',
        },
        {
          title: 'Business Process Automation',
          description:
            'Smart automation solutions that eliminate repetitive manual tasks, reduce operational overhead, and accelerate decision-making across your business.',
          icon: 'Workflow',
          color: 'pink',
        },
        {
          title: 'Web Application Development',
          description:
            'High-performance, responsive web platforms and client portals engineered with modern frameworks for global speed and enterprise reliability.',
          icon: 'Globe',
          color: 'blue',
        },
        {
          title: 'Mobile App Development',
          description:
            'Cross-platform iOS and Android applications built for seamless user experiences, offline resilience, and scalable enterprise integrations.',
          icon: 'Smartphone',
          color: 'cyan',
        },
        {
          title: 'Quotation & Order Management',
          description:
            'End-to-end quotation, invoicing, and order tracking platforms designed to simplify complex multi-currency B2B sales cycles.',
          icon: 'FileText',
          color: 'purple',
        },
        {
          title: 'Inventory & Supply Chain Software',
          description:
            'Real-time multi-warehouse inventory tracking, barcode/RFID sync, and supplier management tailored for global logistics.',
          icon: 'Package',
          color: 'blue',
        },
      ],
      standardsEyebrow: 'WHY GLOBAL CLIENTS CHOOSE TARUNA TECHNOLOGY',
      standardsTitle: 'Built for Global',
      standardsTitleHighlight: 'Enterprise Standards',
      standardsSubtitle:
        'Clients across the USA, Europe, the Middle East, and Asia-Pacific choose Taruna Technology for our uncompromising quality, reliable delivery, and long-term partnership approach.',
      globalStandards: [
        {
          number: '01',
          title: 'Tailor-Made Solutions',
          description:
            "Every product we build is crafted specifically around each client's unique business requirements, workflows, and growth goals — never a generic off-the-shelf template.",
          icon: 'Code2',
          color: 'purple',
        },
        {
          number: '02',
          title: 'Global Collaboration',
          description:
            'Our structured communication process and agile project management ensure efficient delivery across multiple time zones — from India to the USA, Germany, UAE, and beyond.',
          icon: 'Globe',
          color: 'blue',
        },
        {
          number: '03',
          title: 'Secure & Scalable Development',
          description:
            'We engineer reliable, future-ready software architectures following industry-leading security standards and best practices, so your platform grows with your business.',
          icon: 'ShieldCheck',
          color: 'emerald',
        },
        {
          number: '04',
          title: 'Long-Term Support',
          description:
            'Our partnership does not end at launch. We provide continuous maintenance, version updates, performance monitoring, and dedicated technical assistance after every deployment.',
          icon: 'Clock',
          color: 'amber',
        },
      ],
      impactEyebrow: 'GLOBAL IMPACT',
      impactTitle: 'Numbers That Reflect Our',
      impactTitleHighlight: 'Worldwide Commitment',
      impactStats: [
        { value: '35+', label: 'Across 35+ Countries', icon: 'Globe' },
        { value: '870+', label: 'Successful Projects Delivered', icon: 'Package' },
        { value: '1,250+', label: 'Business Solutions Developed', icon: 'Lightbulb' },
        { value: '99%', label: 'Client Satisfaction Focus', icon: 'Star' },
        { value: '24/7', label: 'Global Support Available', icon: 'RefreshCw' },
      ],
      partnerEyebrow: 'SOFTWARE COMPANY IN INDIA — SERVING THE WORLD',
      partnerTitle: 'Trusted Global Software',
      partnerTitleHighlight: 'Development Partner',
      partnerPillars: [
        {
          title: 'Custom ERP Development',
          description:
            'As a specialist ERP development company, we build fully integrated enterprise resource planning systems for businesses across multiple continents — connecting finance, HR, inventory, procurement, and operations on a single unified platform.',
          color: 'purple',
        },
        {
          title: 'Custom CRM Development',
          description:
            "Our CRM development services help businesses worldwide manage customer relationships, automate sales pipelines, and maximise retention through intelligent, purpose-built platforms tailored to each client's unique sales process.",
          color: 'blue',
        },
        {
          title: 'Business Process Automation',
          description:
            'We design and deploy business automation solutions that eliminate manual effort, reduce operational errors, and accelerate decision-making for enterprises operating across multiple regions and time zones.',
          color: 'emerald',
        },
        {
          title: 'Mobile App Development',
          description:
            'From React Native to Flutter, our mobile app development team delivers cross-platform applications for iOS and Android used by global businesses in over 35 countries, supporting millions of end-users worldwide.',
          color: 'amber',
        },
      ],
      ctaBadge: 'Consultation Available',
      ctaTitle: "Let's Build Your Next",
      ctaTitleHighlight: 'Software Solution',
      ctaSubtitle:
        'Looking for a trusted software development company to transform your business operations? Our team is ready to build custom software, ERP systems, CRM solutions, and enterprise applications tailored to your unique needs — no matter where you are in the world.',
      ctaPills: ['35+ Countries', '870+ Projects', '1250+ Clients', '24/7 Support'],
    });
  } else {
    // Ensure existing globalSettings hubs include flagUrl images
    const [existingGlobal] = await db.select().from(globalSettings).where(eq(globalSettings.id, 1));
    if (existingGlobal && Array.isArray(existingGlobal.presenceHubs)) {
      const flagMap = {
        india: 'https://flagcdn.com/w160/in.png',
        usa: 'https://flagcdn.com/w160/us.png',
        'united kingdom': 'https://flagcdn.com/w160/gb.png',
        germany: 'https://flagcdn.com/w160/de.png',
        singapore: 'https://flagcdn.com/w160/sg.png',
        uae: 'https://flagcdn.com/w160/ae.png',
      };
      let updated = false;
      const nextHubs = existingGlobal.presenceHubs.map((hub) => {
        if (!hub.flagUrl) {
          const fallback = flagMap[String(hub.name || '').trim().toLowerCase()];
          if (fallback) {
            updated = true;
            return { ...hub, flagUrl: fallback };
          }
        }
        return hub;
      });
      if (updated) {
        await db
          .update(globalSettings)
          .set({ presenceHubs: nextHubs, updatedAt: new Date() })
          .where(eq(globalSettings.id, 1));
      }
    }
  }

  const [{ value: careerCount }] = await db.select({ value: count() }).from(careerJobs);
  if (careerCount === 0) {
    await db.insert(careerJobs).values([
      {
        title: 'Full Stack MERN / PostgreSQL Developer',
        department: 'Engineering',
        location: 'Vadodara / Hybrid',
        employmentType: 'Full-time',
        experience: '1–3 Years',
        salaryRange: 'Competitive + Performance Bonus',
        description:
          'Build scalable web applications, REST APIs, and modern React interfaces for our global enterprise and SaaS clients.',
        requirements: [
          'Strong proficiency in React.js, Node.js, and Express.js',
          'Hands-on experience with PostgreSQL / MongoDB and schema design',
          'Understanding of RESTful APIs, JWT authentication, and Git workflows',
        ],
        skills: ['React.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'REST APIs'],
        isActive: true,
        sortOrder: 1,
      },
      {
        title: 'AI / Machine Learning Engineer',
        department: 'AI & Data',
        location: 'Remote / Vadodara',
        employmentType: 'Full-time',
        experience: '1–4 Years',
        salaryRange: 'Competitive + Research Allowance',
        description:
          'Design, train, and deploy production AI/ML models, LLM workflows, and intelligent automation pipelines.',
        requirements: [
          'Strong Python skills with TensorFlow, PyTorch, or Scikit-learn',
          'Experience building and deploying FastAPI / Node inference endpoints',
          'Familiarity with RAG pipelines, embeddings, and prompt engineering',
        ],
        skills: ['Python', 'TensorFlow', 'LLMs', 'FastAPI', 'Vector DBs'],
        isActive: true,
        sortOrder: 2,
      },
      {
        title: 'UI / UX Product Designer',
        department: 'Design',
        location: 'Vadodara / Hybrid',
        employmentType: 'Full-time',
        experience: '1–3 Years',
        salaryRange: 'Competitive',
        description:
          'Craft intuitive user journeys, design systems, and high-craft interfaces for web and mobile products.',
        requirements: [
          'Portfolio demonstrating web & mobile product design in Figma',
          'Strong grasp of design systems, typography, and micro-interactions',
          'Ability to collaborate closely with frontend engineers',
        ],
        skills: ['Figma', 'Design Systems', 'Prototyping', 'UX Research'],
        isActive: true,
        sortOrder: 3,
      },
      {
        title: 'Software Engineering Intern',
        department: 'Engineering',
        location: 'Vadodara (On-site / Hybrid)',
        employmentType: 'Internship',
        experience: '0–1 Year',
        salaryRange: 'Stipend + PPO Opportunity',
        description:
          'Work alongside senior engineers on live client projects, learn production engineering practices, and grow into a full-time role.',
        requirements: [
          'Solid fundamentals in JavaScript, HTML/CSS, or Python',
          'Eagerness to learn React, Node.js, and relational databases',
          'Strong problem-solving mindset and team communication',
        ],
        skills: ['JavaScript', 'React', 'Node.js', 'Git'],
        isActive: true,
        sortOrder: 4,
      },
    ]);
  }
}
