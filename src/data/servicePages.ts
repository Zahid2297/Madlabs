export type ServiceDetailItem = { title: string; body: string };

export type ServicePageTab = {
  id: string;
  label: string;
  headline: string;
  intro: string;
  items: ServiceDetailItem[];
};

export type ServicePageContent = {
  slug: string;
  tabs: ServicePageTab[];
};

const sapCxIntro =
  "MadLabs helps organizations design and deliver exceptional customer experiences across marketing, commerce, sales, and service — unifying every touchpoint into cohesive customer journeys that turn vision into lasting engagement.";

const sapTabHeadline =
  "Customer Experience at Madlabs : Where Vision Becomes Visual";

export const servicePages: ServicePageContent[] = [
  {
    slug: "sap-customer-experience",
    tabs: [
      {
        id: "customer-experience",
        label: "Customer Experience",
        headline: sapTabHeadline,
        intro: sapCxIntro,
        items: [
          {
            title: "SAP Marketing Cloud",
            body: "Revolutionize your marketing strategy with SAP Marketing Cloud. This powerful tool enables you to understand and engage your customers like never before, using data-driven insights to deliver personalized experiences across every channel. Enhance customer engagement, boost loyalty, and drive revenue with targeted marketing campaigns.",
          },
          {
            title: "SAP Commerce Cloud",
            body: "Elevate your commerce strategy with SAP Commerce Cloud. This comprehensive commerce solution is designed to adapt to your business needs, offering a seamless and personalized shopping experience for your customers across multiple channels. From product content management to order fulfillment, SAP Commerce Cloud empowers you to exceed customer expectations while optimizing business operations",
          },
          {
            title: "SAP Sales Cloud",
            body: "Transform your sales process with SAP Sales Cloud. By integrating customer information, sales activities, and analytics, SAP Sales Cloud provides sales teams with the tools they need to engage effectively with customers and close deals faster. With features such as sales automation, forecasting, and performance management, your sales team can focus on building relationships and driving revenue.",
          },
          {
            title: "SAP Service Cloud",
            body: "Enhance your customer service with SAP Service Cloud. This solution enables you to offer exceptional service experiences by equipping your service team with the right tools and information to address customer needs promptly and efficiently. From omnichannel support to field service management, SAP Service Cloud helps you build trust and maintain long-lasting customer relationships.",
          },
          {
            title: "SAP Customer Data Cloud",
            body: "Securely and responsibly manage your customers' data with SAP Customer Data Cloud. This platform helps businesses build better customer profiles, manage consents, and personalize engagements while complying with data protection regulations. It's all about fostering trust by giving customers control over their data and ensuring their privacy is respected.",
          },
          {
            title: "Commerce Cloud",
            body: "SAP Commerce Cloud empowers organizations to build unified, scalable commerce experiences that bridge online and offline channels, strengthen customer engagement, and optimize conversions using real-time insights and automated processes.",
          },
          {
            title: "SAP Hybris",
            body: "Before being rebranded as SAP Commerce Cloud, SAP Hybris was known for its leading e-commerce and product content management solutions. It laid the foundation for creating engaging digital commerce experiences, personalized content, and a unified customer journey across all channels.",
          },
          {
            title: "SAP Spartacus",
            body: "A modern, open-source JavaScript storefront for SAP Commerce Cloud, SAP Spartacus is designed to connect with SAP Commerce Cloud's backend through a decoupled and library-based framework. It enables businesses to create highly engaging, progressive web applications with the flexibility to innovate and scale as needed.",
          },
        ],
      },
      {
        id: "moving-to-cloud",
        label: "Moving to Cloud",
        headline: sapTabHeadline,
        intro:
          "Accelerate your cloud journey with starter solutions and commerce add-ons that simplify migration, reduce complexity, and unlock agility at scale.",
        items: [
          {
            title: "Starter Solution",
            body: "This offering is designed to help businesses kick-start their journey to the cloud with ease. The Starter Solution provides a simplified, cost-effective entry point, allowing companies to quickly benefit from cloud agility, scalability, and innovation without the complexity typically associated with cloud transitions.",
          },
          {
            title: "Add-Ons SAP Commerce",
            body: "Enhance your SAP Commerce Cloud with specific add-ons tailored to meet unique business requirements. From payment integration and social media connectivity to advanced analytics and customer service tools, these add-ons empower businesses to extend their commerce capabilities and provide a richer, more customized online shopping experience.",
          },
        ],
      },
      {
        id: "bi-analytics",
        label: "BI & Analytics",
        headline: sapTabHeadline,
        intro:
          "Turn data into decisive action with SAP analytics, business intelligence, planning, and next-generation data warehouse solutions.",
        items: [
          {
            title: "SAP Analytics Cloud",
            body: "A single solution for business intelligence (BI) and planning, SAP Analytics Cloud enables businesses to make end-to-end decisions with confidence. It integrates business data for comprehensive analytics, predictive insights, and budget planning, all within a unified cloud environment.",
          },
          {
            title: "SAP Business Objects",
            body: "A robust business intelligence platform, SAP Business Objects provides comprehensive tools and applications for reporting, interactive visualization, and sharing insights across the organization. It helps companies to make informed decisions based on reliable data and advanced analytics.",
          },
          {
            title: "Business Intelligence",
            body: "Encompassing a range of tools and strategies for data analysis, Business Intelligence solutions offer insights into business operations, supporting better decision-making through real-time data analysis, dashboards, and reporting",
          },
          {
            title: "SAP Predictive Analytics Lumira",
            body: "Combining the capabilities of SAP Lumira and SAP Predictive Analytics, this tool allows businesses to explore and visualize data for predictive insights. It helps in uncovering trends and patterns that can guide strategic planning and operational improvements.",
          },
          {
            title: "SAP Planning and Consolidation",
            body: "Streamline planning, budgeting, forecasting, and financial consolidation processes with this application. It enables businesses to adjust plans and forecasts, speed up budget and closing cycles, and ensure compliance with financial reporting standards.",
          },
          {
            title: "SAP BW/4HANA",
            body: "A next-generation data warehouse application, SAP BW/4HANA simplifies data modelling, reduces data management costs, and provides real-time insights. It leverages the power of SAP HANA to process vast amounts of data efficiently.",
          },
        ],
      },
      {
        id: "user-experience",
        label: "User Experience",
        headline: sapTabHeadline,
        intro:
          "Deliver intuitive, role-based experiences across SAP applications with modern design language and personalized screen experiences.",
        items: [
          {
            title: "SAP Fiori",
            body: "Revolutionize the user experience with SAP Fiori, a design language that brings a user-friendly, responsive, and consistent interface to SAP applications. It enhances productivity and satisfaction through personalized, simple, and intuitive interactions across devices.",
          },
          {
            title: "Add-Ons SAP Commerce",
            body: "Improve user productivity and adoption by customizing SAP GUI screens to meet individual or role-based needs. SAP Screen Personas allows for the simplification and personalization of SAP screens without coding, making them more intuitive and efficient.",
          },
        ],
      },
      {
        id: "digital-supply-chain",
        label: "Digital Supply Chain",
        headline: sapTabHeadline,
        intro:
          "Connect product lifecycle, supply chain, and asset management processes to drive efficiency, collaboration, and operational excellence.",
        items: [
          {
            title: "R&D/Engineering (PLM)",
            body: "Streamline product lifecycle management with integrated tools that support research, design, and engineering processes. Enhance innovation, manage product data, and collaborate across the entire product lifecycle.",
          },
          {
            title: "Supply Chain (SCM)",
            body: "Optimize your supply chain management with solutions that improve planning, execution, coordination, and collaboration among all supply chain partners, ensuring timely delivery of products and services.",
          },
          {
            title: "Asset Management (EAM)",
            body: "Enhance the management of physical assets throughout their lifecycle to improve quality, utilization, and performance. Reduce maintenance costs and extend asset life with comprehensive tools for planning, execution, and monitoring.",
          },
        ],
      },
      {
        id: "erp",
        label: "ERP",
        headline: sapTabHeadline,
        intro:
          "Modernize core business processes with next-generation ERP built for real-time operations and digital transformation.",
        items: [
          {
            title: "SAP S/4HANA",
            body: "The next-generation ERP suite designed for in-memory computing, SAP S/4HANA offers a personalized, consumer-grade user experience with SAP Fiori. It simplifies business processes, drives them in real-time, and provides the foundation for digital transformation.",
          },
        ],
      },
      {
        id: "alm-services",
        label: "ALM Services",
        headline: sapTabHeadline,
        intro:
          "Manage the full application lifecycle with tools for implementation, operations, process modeling, and continuous improvement.",
        items: [
          {
            title: "SAP Solution Manager",
            body: "Facilitate the implementation, operation, and monitoring of SAP solutions across their lifecycle with this comprehensive management solution. It supports IT services, application lifecycle management, and business processes.",
          },
          {
            title: "SAP Cloud ALM",
            body: "SAP Cloud ALM is a cloud-native solution designed to support the implementation and ongoing operations of SAP applications. It offers capabilities such as project management, process monitoring, and performance insights, helping businesses maintain stable systems and optimize their SAP environments.",
          },
          {
            title: "Signavio Process Manager",
            body: "An intuitive tool for professional process modeling. It allows businesses to document, design, and simulate processes, facilitating continuous process improvement and transformation.",
          },
          {
            title: "Signavio Process Intelligence",
            body: "Leverages process mining technology to analyze and visualize process flows. It helps in identifying bottlenecks, inefficiencies, and opportunities for optimization based on actual data.",
          },
        ],
      },
      {
        id: "cloud",
        label: "Cloud",
        headline: sapTabHeadline,
        intro:
          "Embrace cloud transformation with SAP offerings that unify customer experience, platform services, and business technology.",
        items: [
          {
            title: "RISE with SAP",
            body: "A comprehensive offering designed to drive business transformation as a service. It helps businesses become agile, resilient, and capable of continuously adapting to new circumstances and challenges",
          },
          {
            title: "SAP C/4HANA Cloud",
            body: "A suite of cloud solutions for customer experience and commerce, it integrates marketing, sales, commerce, and service processes to engage customers throughout their journey.",
          },
          {
            title: "SAP Cloud Platform",
            body: "An open platform as a service (PaaS) that provides unique in-memory database and application services. It is the quickest way to build, deploy, and manage applications in the cloud.",
          },
          {
            title: "SAP Business Technology Platform",
            body: "Unifies data and analytics, application development, and integration in one platform for intelligent enterprises.",
          },
        ],
      },
    ],
  },
  {
    slug: "web-development",
    tabs: [
      {
        id: "web-development",
        label: "Web Development",
        headline:
          "WEB DEVELOPMENT AT MAD LABS: BUILDING THE DIGITAL FOUNDATIONS OF YOUR BRAND",
        intro: "",
        items: [
          {
            title: "Creating Websites That Captivate, Connect, and Convert",
            body: "Web Development at Mad Labs is not just about coding; it's about crafting digital experiences that narrate your brand's story in the most compelling way. Imagine a place where aesthetics meet functionality, where every click unveils a page of your brand's journey, engaging visitors and guiding them effortlessly towards their destination. That's the essence of our web development service.",
          },
          {
            title: "Tailored Solutions for Every Digital Dream",
            body: "Whether you envision an elegant brochure website that showcases your brand, an e-commerce platform that turns browsers into buyers, or a feature-rich web application that serves your community, we have the expertise to bring your digital dreams to life. Our approach is bespoke, ensuring that your website is as unique as your brand, designed not just to meet but exceed your expectations.",
          },
          {
            title: "Responsive Design: Excellence on Every Screen",
            body: "In today's multi-device world, a website must perform flawlessly across all screens and devices. Our web development ethos is anchored in responsive design, guaranteeing that your site offers an optimal viewing experience—easy reading and navigation with a minimum of resizing, panning, and scrolling—across a wide range of devices. From desktop to mobile, we make sure your digital presence is seamless and engaging.",
          },
          {
            title: "Optimized Performance and Speed",
            body: "We understand that a website's performance is as crucial as its appearance. Slow-loading pages not only test the patience of your visitors but also affect your search engine rankings. Our development process emphasizes optimized coding, efficient content delivery, and streamlined design to ensure your website loads swiftly and smoothly, keeping users engaged and Google happy.",
          },
          {
            title: "Security and Scalability",
            body: "In an era where cyber threats loom large, securing your digital presence is paramount. We integrate robust security measures into every website we develop, protecting your and your customers' data from vulnerabilities. Additionally, we architect websites with scalability in mind, ensuring they can grow and evolve as your business does, accommodating new features and functionalities with ease.",
          },
          {
            title: "SEO-Friendly Development",
            body: "A great website is only as good as its visibility. Our web development strategy includes SEO-friendly practices from the ground up, ensuring that your site is not just visible but prominent on search engine results pages. We consider everything from site structure to meta tags, ensuring that your website speaks Google's language, driving organic traffic and boosting your online presence.",
          },
          {
            title: "Continuous Support and Evolution",
            body: "Launching your website is just the beginning. Our team at Mad Labs remains at your side, offering continuous support, maintenance, and updates to ensure your digital presence remains vibrant, relevant, and ahead of the curve. Whether it's adapting to new web standards, implementing new features, or refreshing the design, we're here to ensure your website continues to thrive in the dynamic digital landscape.",
          },
        ],
      },
      {
        id: "developer",
        label: "Developer",
        headline:
          "WEB DEVELOPMENT AT MADLABS: CRAFTING DIGITAL MASTERPIECES",
        intro:
          "Under the expansive umbrella of Web Development, Mad Labs specializes in three core disciplines, each integral to creating comprehensive, dynamic, and engaging digital experiences. Whether you're looking to polish the visual appeal, enhance the functional backbone, or need an all-encompassing development solution, we've got you covered.",
        items: [
          {
            title: "Front-end Developer",
            body: "Front End Development at Mad Labs is where aesthetics meet interaction. It's about translating the essence of your brand into a visually stunning and intuitively navigable user interface. We focus on crafting web experiences that captivate at first glance and engage through every click, scroll, and interaction. Utilizing the latest technologies and trends in HTML, CSS, and JavaScript, we ensure your website not only looks exceptional on all devices but also provides an effortlessly smooth user journey.",
          },
          {
            title: "Back-end Developer",
            body: "The magic behind the scenes, Back End Development, is the powerhouse of your website. It's where we ensure that your site is not just a pretty face but has the muscle to perform complex functions, manage data, and offer seamless interactions. Our back-end wizards specialize in server-side languages and frameworks, database management, and API integration, building the robust, scalable infrastructure that powers everything from user authentication to content management systems and e-commerce platforms.",
          },
          {
            title: "Full Stack Developer",
            body: "For those who need it all, our Full Stack Development service offers the complete package. Combining the artistry of front-end design with the technical prowess of back-end programming, Mad Labs' full-stack developers are akin to Renaissance artists of the digital age. We take a holistic approach to web development, ensuring that every aspect of your site, from the user interface to the underlying systems, works in perfect harmony. This comprehensive service is ideal for clients looking for a one-stop solution to bring their digital vision to life, ensuring balance, functionality, and beauty across every touchpoint.",
          },
        ],
      },
      {
        id: "web-management",
        label: "Web Management",
        headline:
          "WEB MANAGEMENT AT MADLABS: ENSURING YOUR DIGITAL PRESENCE NEVER SKIPS A BEAT",
        intro:
          "In the dynamic world of the internet, creating a website is just the beginning. Keeping it running smoothly, securely, and swiftly is an ongoing journey. That's where Mad Labs' Web Management services come into play. We're like the pit crew for your digital race car, ensuring everything under the hood is optimized, up-to-date, and performing at its peak. Dive into our comprehensive suite of Web Management services, divided into three critical areas:",
        items: [
          {
            title: "Hosting and Maintenance",
            body: "Think of Hosting and Maintenance with Mad Labs as giving your website not just a place to live, but a luxury condo with all the amenities. We don't just host your website; we pamper it, ensuring that it's not only accessible but thriving. Our hosting solutions are robust and reliable, designed to keep your site up and running smoothly around the clock. But we don't stop there. Regular maintenance is key to a website's longevity and relevance. From updating content to fixing bugs and ensuring all integrations work flawlessly, we handle the nuts and bolts so you can focus on running your business.",
          },
          {
            title: "Security Updates",
            body: "In an age where cyber threats loom larger than ever, Security Updates are your website's knight in shining Armor. At Mad Labs, we're ever-vigilant, constantly monitoring the digital horizon for potential threats and vulnerabilities. Our proactive approach to security means that we don't just respond to threats; we anticipate them. Regular updates to your website's security systems keep hackers at bay, protect your and your customers' data, and ensure compliance with the latest internet security standards. Peace of mind comes standard with our security measures, allowing you to conduct your online operations with confidence.",
          },
          {
            title: "Performance Optimization",
            body: "Performance Optimization is the fine art of tuning your website to perform at its best under any conditions. Like a well-oiled machine, your website should load quickly, respond promptly, and deliver content seamlessly to users, regardless of their device or connection speed. At Mad Labs, we dive deep into the mechanics of your website, optimizing everything from code efficiency and server response times to image sizes and caching strategies. The result? A website that not only ranks better on search engines but also provides a superior user experience that keeps visitors coming back for more.",
          },
        ],
      },
    ],
  },
  {
    slug: "app-development",
    tabs: [
      {
        id: "app-development",
        label: "App Development",
        headline: "APP DEVELOPMENT AT MADLABS : CRAFTING DIGITAL EXPERIENCE",
        intro:
          "App Development at MadLabs is not just about coding; it's about crafting digital experiences that narrate your brand's story in the most compelling way. Imagine a place where aesthetics meet functionality, where every click unveils a page of your brand's journey, engaging visitors and guiding them effortlessly towards their destination. That's the essence of our web development service.",
        items: [
          {
            title: "Bringing Ideas to Life with a Touch of Magic",
            body: "At Mad Labs, app development isn't just about coding; it's about breathing life into ideas with a touch of creativity, innovation, and, yes, a bit of magic. Imagine a place where your wildest digital dreams take shape, morphing from sketches on a napkin to dynamic, engaging applications that users can't put down. That's what we do here.",
          },
          {
            title: "A Seamless Fusion of Form and Function",
            body: "We believe that the best apps are born at the intersection of sleek design and robust functionality. Our team of wizards—ahem, developers and designers—specializes in translating your vision into reality, ensuring that every tap, swipe, and scroll is both intuitive and impactful. Whether it's a mobile app that becomes the talk of the app stores or a web application that sets new standards in user engagement, we're all about creating experiences that resonate and endure.",
          },
          {
            title: "Mobile Mastery: Android, iOS, and Beyond",
            body: "In the realm of mobile app development, we're not just fluent; we're polyglots. Android or iOS, native or cross-platform, our expertise spans the spectrum. We tailor our approach to fit not just the technical specifications but the very soul of your project. It's not about choosing between aesthetics and functionality; it's about achieving the perfect balance that elevates your app from good to unforgettable.",
          },
          {
            title: "Web Wonders: Interactive, Responsive, & Ready to Wow",
            body: "And let's not overlook the power of web applications. In an age where the web is the world's playground, we craft sites that are more than just digital spaces—they're experiences. Responsive, interactive, and designed with the user's journey in mind, our web apps don't just tell your story; they invite users to become a part of it.",
          },
          {
            title: "Tailored Solutions, Transparent Process",
            body: "From ideation to launch and beyond, we walk with you every step of the way. Our process is as transparent as it is collaborative, ensuring you're not just a spectator but an integral part of the creative journey. We're big on communication, setting clear milestones, and providing regular updates because, at Mad Labs, we believe the best results are born from true partnerships.",
          },
          {
            title: "Why MadLabs for App Development?",
            body: "Choosing MadLabs means opting for a partner who understands that app development is more than just a service; it's an art. It's about making your mark in the digital world with something that's uniquely yours. So, if you're ready to turn your app idea into a digital masterpiece that stands out for its innovation, usability, and sheer brilliance, let's get started. Welcome to the future of app development—welcome to Mad Labs.",
          },
        ],
      },
      {
        id: "ios",
        label: "iOS App Development",
        headline: "APP DEVELOPMENT AT MADLABS : CRAFTING DIGITAL EXPERIENCE",
        intro:
          "App Development at MadLabs is not just about coding; it's about crafting digital experiences that narrate your brand's story in the most compelling way. Imagine a place where aesthetics meet functionality, where every click unveils a page of your brand's journey, engaging visitors and guiding them effortlessly towards their destination. That's the essence of our web development service.",
        items: [
          {
            title: "UI/UX Design",
            body: "Dive into the heart of iOS app development with Mad Labs, where every pixel, every swipe, and every tap is meticulously designed to deliver an experience as elegant as it is intuitive. Our UI/UX design philosophy for iOS marries aesthetic precision with user-centric functionality, creating apps that not just look stunning on the sleek screens of iPhones and iPads but feel like an extension of the user's lifestyle. We prioritize simplicity, clarity, and fluidity, ensuring that every interaction is a delight.",
          },
          {
            title: "App Coding & Testing",
            body: "At the core of our iOS app development process lies a rigorous coding and testing regimen. Our coding maestros breathe life into designs with swift (pun intended) precision, leveraging the latest Apple technologies to ensure your app runs smoothly, efficiently, and reliably. But brilliance isn't just about building; it's about refining. Our testing process is thorough and exhaustive, covering every scenario to ensure that when your app meets the world, it's flawless.",
          },
          {
            title: "Development",
            body: "The journey from concept to launch is a path we've walked many times. Our development process is streamlined, transparent, and tailored to bring your iOS app to the market with speed and scalability. We navigate the complexities of app store submissions, adhere to Apple's stringent guidelines, and strategize for launch and beyond, ensuring your app not only sees the light of day but shines brightly once it does.",
          },
        ],
      },
      {
        id: "android",
        label: "Android App Development",
        headline: "APP DEVELOPMENT AT MADLABS : CRAFTING DIGITAL EXPERIENCE",
        intro:
          "App Development at MadLabs is not just about coding; it's about crafting digital experiences that narrate your brand's story in the most compelling way. Imagine a place where aesthetics meet functionality, where every click unveils a page of your brand's journey, engaging visitors and guiding them effortlessly towards their destination. That's the essence of our web development service.",
        items: [
          {
            title: "UI/UX Design",
            body: "Step into the versatile world of Android app development with Mad Labs, where we create experiences that resonate across a myriad of devices and screen sizes. Our UI/UX designs for Android stand out for their inclusivity and adaptability, ensuring that from the smallest smartphone to the largest tablet, your app offers an engaging and seamless experience. We navigate the diversity of the Android ecosystem with designs that are both flexible and focused, ensuring every user finds familiarity and functionality.",
          },
          {
            title: "App Coding & Testing",
            body: "The Android platform, with its vast array of devices, demands a level of coding finesse and testing rigor that's second to none. Our developers harness the power of Android's open ecosystem to build apps that are robust, responsive, and ready for anything. Through meticulous coding and a comprehensive testing strategy that covers a spectrum of devices and OS versions, we ensure your Android app delivers consistent performance and unparalleled reliability.",
          },
          {
            title: "Development",
            body: "Bringing an Android app to market involves navigating a landscape that's as challenging as it is rewarding. At Mad Labs, we excel in turning concepts into global presences, leveraging the Android platform's extensive reach. Our development process encompasses everything from technical optimization for Google Play Store success to post-launch support and scaling, ensuring your app not only launches but thrives in the diverse Android marketplace.",
          },
        ],
      },
    ],
  },
  {
    slug: "business-consultation",
    tabs: [
      {
        id: "consultation",
        label: "Business Consultation",
        headline:
          "Business Consultation at MadLabs: Strategic Guidance. Smarter Growth. Lasting Success",
        intro: "",
        items: [
          {
            title: "Smooth Business Launch",
            body: "Just like we effortlessly secure your digital world, launching your business is another smooth operation at Mad Labs.",
          },
          {
            title: "Naming & Incorporation",
            body: "From crafting that perfect name to navigating the incorporation process and the maze of business law, think of us as your savvy guide.",
          },
          {
            title: "Legal Expertise",
            body: "With our expert legal team at the helm, we untangle legal complexities, streamline registration, and ensure compliance, all while keeping it as chill as our morning coffee.",
          },
          {
            title: "End-to-End Setup",
            body: "Setting you up for success, we manage every detail—so you can focus on the big picture.",
          },
          {
            title: "Stress-Free Process",
            body: "After all, why sweat the small stuff when Mad Labs has got it covered?",
          },
          {
            title: "Ready for Takeoff",
            body: "Watch your business take off with ease, knowing every legal i is dotted and every t is crossed.",
          },
        ],
      },
    ],
  },
  {
    slug: "cybersecurity",
    tabs: [
      {
        id: "cybersecurity",
        label: "Cybersecurity",
        headline:
          "Cyber Security at MadLabs: Defend. Detect. Respond. Secure Your Future",
        intro:
          "At MadLabs, we handle cybersecurity like we handle our coffee: seriously, but it's just part of our everyday. From spotting those sneaky digital threats before they even know we're onto them, to locking down data tighter than our favorite playlist, we've got it all under control. Should anything unexpected pop up, we're on it faster than you can say 'incident response'. It's just how we roll keeping everything secure, without breaking a sweat. Because, let's be real, in this digital age, being casual about cyber security is just not our style. There are 3 major areas of concerns that we have expertise in to deal with",
        items: [
          {
            title: "Threat Detection and Prevention",
            body: "This service involves continuously monitoring and analysing your clients' networks for signs of malicious activity. By identifying potential threats before they can cause harm, you can prevent data breaches, ransomware attacks, and other cybersecurity incidents. This proactive approach often includes the use of advanced algorithms, machine learning techniques, and threat intelligence to stay ahead of cybercriminals.",
          },
          {
            title: "Data Encryption",
            body: "Encrypting data is vital for protecting sensitive information from unauthorized access. Whether it's data at rest (stored data) or data in transit (data being transmitted over a network), encryption ensures that even if data is intercepted or accessed by intruders, it remains unreadable and secure. This service is particularly important for compliance with data protection regulations and for maintaining customer trust.",
          },
          {
            title: "Incident Response",
            body: "Despite the best prevention measures, incidents can still occur. Your incident response service is about quickly and effectively addressing security breaches or attacks when they happen. This involves identifying the extent of the breach, containing the threat, eradicating the cause, and recovering any compromised data. A solid incident response plan also includes post-incident analysis to improve security posture and prevent future breaches.",
          },
        ],
      },
    ],
  },
  {
    slug: "advertising",
    tabs: [
      {
        id: "advertising",
        label: "Advertising",
        headline: "Advertising at MadLabs: Where Creativity Meets Strategy",
        intro:
          "Advertising is the art of storytelling, where creativity meets commerce in a dance designed to captivate the imagination and inspire action. It's the spark that ignites curiosity and transforms it into a connection, turning viewers into visitors, visitors into customers, and customers into loyal fans. In the bustling marketplace of ideas, products, and services, advertising is your voice, your style, your handshake with the world. It's not just about being seen or heard; it's about being remembered, resonating with your audience in a way that feels both personal and profound. Through a blend of strategic insight, innovative thinking, and a pinch of magic, advertising is the key to unlocking the full potential of your brand, making every campaign not just a pitch, but a memorable chapter in your brand's ongoing story.",
        items: [
          {
            title: "Paid Advertising",
            body: "Think of paid advertising with MadLabs as the spotlight you've always wanted on your brand. It's not just about getting seen; it's about shining in the right places, at the right times. We navigate the intricate web of pay-per-click (PPC), social media ads, and display campaigns with the ease of a seasoned maestro, crafting strategies that not only capture attention but convert curiosity into action. Imagine crafting campaigns that are so tailored, they seem like a personal invitation to each viewer, guiding them through a journey that's both engaging and rewarding. With Mad Labs, it's about leveraging data-driven insights and creative flair to ensure your brand doesn't just appear in the digital realm but dominates it. Whether you're looking to ignite your presence on search engines or make a splash on social media, we've got the tools, the talent, and the tricks of the trade to make it happen.",
          },
          {
            title: "Email Marketing",
            body: "Now, let's talk about getting personal; email marketing with Mad Labs is like sending a hand-written note in a digital age. It's personal, precise, and packed with just the right amount of pizzazz to perk up that mid-week slump. We're talking about beautifully designed emails, thoughtfully crafted messages, and strategically timed sends that make every recipient feel like the VIP of your brand's exclusive club. Our approach is far from the one-size-fits-all blast. It's about segmentation, automation, and personalization, turning every email sent into an opportunity to connect, engage, and convert. From the welcome series that makes a dazzling first impression to the promotional emails that drive action, our team ensures every message is a meticulously designed piece of your brand's story, waiting to be unfolded by the right people, at the right moment. At Mad Labs, advertising isn't just about making noise; it's about making an impact. With our blend of paid advertising prowess and email marketing magic, we help your brand carve out its niche in the bustling digital marketplace. So, if you're ready to see your brand soar to new heights of recognition",
          },
        ],
      },
    ],
  },
  {
    slug: "digital-marketing",
    tabs: [
      {
        id: "digital-marketing",
        label: "Digital Marketing",
        headline:
          "Digital Marketing at MadLabs: Amplifying Your Brand in the Digital Arena",
        intro:
          "App Development at MadLabs is not just about coding; it's about crafting digital experiences that narrate your brand's story in the most compelling way. Imagine a place where aesthetics meet functionality, where every click unveils a page of your brand's journey, engaging visitors and guiding them effortlessly towards their destination. That's the essence of our web development service.",
        items: [
          {
            title: "Navigating the Digital Landscape with Precision and Creativity",
            body: "In the vast, ever-changing expanse of the digital world, standing out requires more than just showing up—it demands strategy, creativity, and a touch of Mad Labs magic. Our Digital Marketing services are designed to elevate your brand's online presence, turning the digital space into a playground of possibilities. Whether you're looking to boost engagement, increase conversions, or build lasting relationships with your audience, we've got the toolbox and the talent to make it happen",
          },
          {
            title: "A Customized Approach for Measurable Impact",
            body: "At Mad Labs, we understand that every brand is unique, with its own story to tell and goals to achieve. That's why our approach to Digital Marketing is as diverse as the digital landscape itself. We tailor our strategies to fit your specific needs, leveraging a mix of channels and tactics to reach your audience where they are most receptive. From search engine optimization (SEO) and pay-per-click (PPC) advertising to social media management and content marketing, we create a customized mix that resonates with your audience and aligns with your objectives.",
          },
          {
            title: "SEO",
            body: "Visibility is key in the digital age, and SEO is the master key. We optimize your online content so that search engines love to show it off, enhancing your brand's visibility and driving organic traffic to your website. It's not just about ranking higher; it's about connecting with your audience through relevant, valuable content that speaks their language and answers their questions.",
          },
          {
            title: "PPC",
            body: "When it comes to immediate visibility and targeted reach, PPC advertising is your best bet. Our PPC strategies are meticulously crafted to place your brand in front of the right people at the right time, ensuring that every click counts. We manage your campaigns with precision, constantly optimizing for performance to ensure that your advertising budget delivers maximum ROI.",
          },
          {
            title: "Social Media Management",
            body: "Social media is where brands come to life, engaging directly with their audience in real-time. Our Social Media Management services are all about sparking conversations, building communities, and creating share-worthy content that amplifies your brand's voice. We help you navigate the nuances of each platform, crafting strategies that foster engagement and loyalty among your followers.",
          },
          {
            title: "Analytics",
            body: "Knowledge is power, especially in the digital marketing world. We harness the power of analytics to monitor performance, gain insights, and make informed decisions that steer your digital marketing efforts in the right direction. From tracking website traffic and user behaviour to analysing campaign performance, our data-driven approach ensures that your digital marketing strategy remains agile, relevant, and effective.",
          },
          {
            title: "Content Marketing",
            body: "At the heart of Digital Marketing is content—the stories you tell and the value you provide. Our Content Marketing strategies focus on creating and distributing valuable, relevant, and consistent content to attract and retain a clearly defined audience. We believe in content that educates, entertains, and inspires, turning readers into customers and customers into advocates.",
          },
        ],
      },
      {
        id: "social-media",
        label: "Social Media Marketing",
        headline:
          "Digital Marketing at MadLabs: Amplifying Your Brand in the Digital Arena",
        intro:
          "App Development at MadLabs is not just about coding; it's about crafting digital experiences that narrate your brand's story in the most compelling way. Imagine a place where aesthetics meet functionality, where every click unveils a page of your brand's journey, engaging visitors and guiding them effortlessly towards their destination. That's the essence of our web development service.",
        items: [
          {
            title: "Instagram Management",
            body: "Dive into the visually rich world of Instagram with Mad Labs, where every post, story, and reel is an opportunity to showcase your brand's unique aesthetic and story. Our Instagram Management focuses on creating visually compelling content that captures your brand essence, engages your audience, and builds a community of loyal followers. It's about weaving a narrative that's not just seen but felt, turning passive scrollers into engaged participants in your brand's journey.",
          },
          {
            title: "Facebook Marketing",
            body: "With billions of users, Facebook offers a vast landscape for brands to connect, engage, and convert. Our Facebook Marketing strategies are designed to navigate this vastness, targeting your message to reach the right audience through precise demographic targeting, engaging content, and interactive campaigns. We leverage Facebook's diverse tools to create a dynamic presence that speaks directly to your audience, fostering community, conversation, and conversion.",
          },
          {
            title: "Twitter Engagement",
            body: "Twitter's fast-paced, conversational nature makes it a powerhouse for engagement and brand visibility. Our Twitter Engagement strategies focus on capturing the moment—leveraging trending topics, hashtags, and Twitter chats to insert your brand into the broader conversation. It's about being timely, relevant, and engaging, turning tweets into touchpoints that drive awareness, loyalty, and action.",
          },
        ],
      },
      {
        id: "seo",
        label: "SEO",
        headline:
          "Digital Marketing at MadLabs: Amplifying Your Brand in the Digital Arena",
        intro:
          "App Development at MadLabs is not just about coding; it's about crafting digital experiences that narrate your brand's story in the most compelling way. Imagine a place where aesthetics meet functionality, where every click unveils a page of your brand's journey, engaging visitors and guiding them effortlessly towards their destination. That's the essence of our web development service.",
        items: [
          {
            title: "On-Page Optimization",
            body: "Optimize your website for better search engine visibility and user experience with effective on-page SEO strategies. From keyword optimization and meta tags to content structure and internal linking, we ensure your pages are search-friendly, fast, and designed to rank higher in search results.",
          },
          {
            title: "Off-Page Optimization",
            body: "Strengthen your website's authority and search engine rankings with effective off-page SEO strategies. Through quality backlink building, social signals, content promotion, and online reputation management, off-page optimization helps increase your website's credibility, visibility, and organic traffic.",
          },
          {
            title: "Keyword Strategy",
            body: "Develop a strong keyword strategy to target the terms your audience is actively searching for. Through in-depth research and analysis, we identify high-value keywords that improve search visibility, attract the right traffic, and support long-term SEO growth.",
          },
        ],
      },
    ],
  },
  {
    slug: "brand-strategy",
    tabs: [
      {
        id: "brand-strategy",
        label: "Brand Strategy",
        headline: "Brand Strategy: Where Vision Becomes Visual",
        intro: "",
        items: [
          {
            title: "Crafting Identities That Resonate and Endure",
            body: "At Mad Labs, Brand Strategy isn't just about logos and taglines; it's about delving deep into the essence of your brand and sculpting an identity that resonates with your audience and endures over time. Imagine a blend of psychology, art, and business strategy coming together to create a unique brand narrative that captures hearts and minds. That's the magic we aim to weave.",
          },
          {
            title: "Understanding Your Vision and Values",
            body: "Our journey begins with understanding—the core of your brand, what it stands for, and the dreams it aspires to achieve. We become students of your vision, immersing ourselves in the ethos that drives your business. It's about peeling back the layers to uncover the compelling story at the heart of your brand, translating it into a strategy that aligns with your values, goals, and the needs of your audience.",
          },
          {
            title: "A Blueprint for Success",
            body: "Think of your brand strategy as a blueprint; it guides every aspect of your brand's expression and interaction with the world. From positioning to voice, from visual identity to digital presence, every decision is informed by a strategic foundation that ensures consistency, relevance, and impact. We help you carve out a distinctive position in the marketplace, one that differentiates you from the competition and speaks directly to the desires of your customers.",
          },
          {
            title: "Engaging Your Audience with Authenticity",
            body: "In today's crowded market, authenticity isn't just a buzzword—it's your brand's superpower. Our approach to Brand Strategy focuses on building authentic connections, crafting messages that engage and inspire. We believe in brands that stand for something bigger, brands that foster community, loyalty, and advocacy. It's about creating a dialogue, not a monologue, inviting your audience to be part of your brand's journey.",
          },
          {
            title: "Navigating the Digital Landscape",
            body: "With the digital world evolving at breakneck speed, a robust Brand Strategy must be agile, ready to adapt and thrive online. We ensure your brand not only stands out in the digital landscape but also leverages the myriad opportunities it offers for growth, engagement, and innovation. From social media to SEO, from content marketing to online reputation management, we align your digital strategy with your brand's core values and objectives, ensuring a cohesive and compelling online presence.",
          },
          {
            title: "Partnership for Transformation",
            body: "Choosing Mad Labs for your Brand Strategy means partnering with a team that's passionate about transformation. We don't just work for you; we work with you, embracing your vision as our own and committing to a process that's collaborative, transparent, and tailored to your unique needs. Together, we'll navigate the challenges and celebrate the victories, driving your brand towards a future filled with potential and promise.",
          },
        ],
      },
      {
        id: "logo-designing",
        label: "Logo Designing",
        headline: "Logo Designing: Crafting the Heartbeat of Your Brand",
        intro: "",
        items: [
          {
            title: "Brand Identity Creation",
            body: "At Mad Labs, logo designing is the alchemy of transforming your brand's essence into a visual symbol that tells your story immediately. We embark on a creative expedition to unearth the core elements that make your brand unique, crafting an identity that's not just seen but felt. It's about distilling the spirit of your brand into a design that serves as the heartbeat of your visual narrative, ensuring instant recognition and lasting impact.",
          },
          {
            title: "Logo Variation Design",
            body: "Understanding the diverse arenas your brand will play in, we create logo variations that maintain your brand's integrity across different mediums and contexts. From the minimalist elegance required for an app icon to the detailed rendition for official merchandise, our designs ensure consistency and adaptability. This approach guarantees that no matter where your brand makes an appearance, it's always putting its best face forward, aligned with your overarching brand strategy",
          },
        ],
      },
      {
        id: "graphics-visuals",
        label: "Graphics & Visuals",
        headline: "Graphic and Visuals: Painting Your Brand's Universe",
        intro: "",
        items: [
          {
            title: "Posters and Banners",
            body: "The creation of posters and banners at Mad Labs goes beyond mere design; it's about making statements that captivate and engage. Whether it's announcing an event or launching a new product, our designs stand out in the sea of visual noise, commanding attention and sparking curiosity. We blend striking imagery with compelling narratives, creating posters and banners that not only inform but also intrigue and inspire.",
          },
          {
            title: "Colour Code Definition",
            body: "Colours speak louder than words, and at Mad Labs, we meticulously define your brand's color code to resonate with your brand's personality and values. This foundational aspect of your visual identity influences perception, evokes emotions, and enhances recall. We delve into colour psychology to select hues that align with your brand's essence, ensuring a cohesive and powerful visual language across all touchpoints.",
          },
          {
            title: "UI/UX Design for Website",
            body: "Your website is often the first point of interaction with your audience, and at Mad Labs, we ensure its love at first sight—and click. Our approach to UI/UX design combines aesthetics with usability, crafting websites that are not only beautiful but also intuitive and user-friendly. We prioritize the user journey, ensuring every interaction reinforces your brand's story and values, transforming visitors into loyal customers with every scroll.",
          },
        ],
      },
    ],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((p) => p.slug === slug);
}

export function getAllServicePageSlugs() {
  return servicePages.map((p) => p.slug);
}
