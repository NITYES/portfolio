import React, { useState, memo, useCallback } from 'react';
import { Menu, X, Code, Globe, Smartphone, Brain, Database, Phone, Mail, MapPin, Star, ChevronRight, Play, Clock, User, MessageCircle, ExternalLink, Users } from 'lucide-react';
import './App.css';

// Utility function for WhatsApp integration
const openWhatsApp = (courseName, phoneNumber = "919876543210") => {
  const message = `Hi! I'm interested in the ${courseName} course. Can you provide more details?`;
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
};

// Reusable Button Components
const PrimaryButton = memo(({ children, onClick, className = "", icon: Icon }) => (
  <button 
    onClick={onClick}
    className={`btn btn-primary ${className}`}
  >
    {Icon && <Icon className="btn-icon" />}
    {children}
  </button>
));

const WhatsAppButton = memo(({ courseName, className = "" }) => (
  <button 
    onClick={() => openWhatsApp(courseName)}
    className={`btn btn-whatsapp ${className}`}
  >
    <MessageCircle className="btn-icon" />
    WhatsApp
  </button>
));

// Tech Stack Component
const TechStackSection = memo(({ title, items, color }) => (
  <div className="tech-stack-section">
    <h5 className={`tech-stack-title ${color}`}>{title}</h5>
    <div className="tech-stack-items">
      {items.map((tech, i) => (
        <span key={i} className="tech-tag">
          {tech}
        </span>
      ))}
    </div>
  </div>
));

// Header Component
const Header = memo(({ isMenuOpen, setIsMenuOpen }) => {
  const navItems = [
    { href: "#home", label: "Home" },
    { href: "#courses", label: "Courses" },
    { href: "#instructors", label: "Instructors" },
    { href: "#success", label: "Success Stories" },
    { href: "#contact", label: "Contact" }
  ];

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-icon">
              <Code className="icon" />
            </div>
            <div className="logo-text">
              <h1 className="logo-title">TechMaster Academy</h1>
              <p className="logo-subtitle">Fullstack • AI • Cloud</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="mobile-menu-btn"
          >
            {isMenuOpen ? <X className="icon" /> : <Menu className="icon" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="mobile-nav">
            {navItems.map((item) => (
              <a 
                key={item.href} 
                href={item.href} 
                className="mobile-nav-link"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
});

// Hero Section Component
const HeroSection = memo(() => (
  <section id="home" className="hero-section">
    <div className="container">
      <div className="hero-content">
        <div className="hero-badge">
          🚀 Transform Your Career in Tech
        </div>
        <h2 className="hero-title">
          Master <span className="gradient-text-purple">Fullstack Development</span> 
          <br />& <span className="gradient-text-blue">Artificial Intelligence</span>
        </h2>
        <p className="hero-description">
          Learn cutting-edge technologies from industry experts. Build real projects, get mentored 1-on-1, 
          and land your dream job in tech with our comprehensive, hands-on courses.
        </p>
        <div className="hero-buttons">
          <PrimaryButton icon={Play}>
            Start Learning Today
          </PrimaryButton>
          <WhatsAppButton courseName="Free Career Consultation" />
        </div>
      </div>
    </div>
  </section>
));

// Stats Section Component
const StatsSection = memo(() => {
  const stats = [
    { value: "2500+", label: "Students Placed", color: "stat-purple" },
    { value: "94%", label: "Job Placement Rate", color: "stat-green" },
    { value: "₹12L", label: "Average Package", color: "stat-blue" },
    { value: "500+", label: "Hiring Partners", color: "stat-orange" }
  ];

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className={`stat-value ${stat.color}`}>
                {stat.value}
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

// Course Card Component
const CourseCard = memo(({ course, index }) => {
  const renderTechStack = useCallback(() => {
    const techStackSections = [
      { key: 'frontend', title: 'Frontend', color: 'color-blue' },
      { key: 'backend', title: 'Backend', color: 'color-green' },
      { key: 'database', title: 'Database', color: 'color-purple' },
      { key: 'tools', title: 'Tools', color: 'color-orange' },
      { key: 'native', title: 'Native Development', color: 'color-blue' },
      { key: 'crossPlatform', title: 'Cross-Platform', color: 'color-green' },
      { key: 'languages', title: 'Languages', color: 'color-blue' },
      { key: 'frameworks', title: 'AI/ML Frameworks', color: 'color-purple' },
      { key: 'cloud', title: 'Cloud Platforms', color: 'color-green' },
      { key: 'containers', title: 'Containers', color: 'color-blue' },
      { key: 'cicd', title: 'CI/CD', color: 'color-purple' },
      { key: 'monitoring', title: 'Monitoring', color: 'color-orange' },
      { key: 'iac', title: 'Infrastructure as Code', color: 'color-red' }
    ];

    return techStackSections
      .filter(section => course.techStack[section.key])
      .map(section => (
        <TechStackSection
          key={section.key}
          title={section.title}
          items={course.techStack[section.key]}
          color={section.color}
        />
      ));
  }, [course.techStack]);

  return (
    <div className="course-card">
      <div className="course-header">
        <div className="course-icon-wrapper">
          <div className="course-icon">
            {course.icon}
          </div>
          <div className="course-info">
            <h3 className="course-title">{course.title}</h3>
            <div className="course-meta">
              <div className="meta-item">
                <Clock className="meta-icon" />
                {course.duration}
              </div>
              <div className="meta-item">
                <Users className="meta-icon" />
                {course.students}
              </div>
              <div className="meta-item">
                <Star className="meta-icon star-icon" />
                {course.rating}
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="course-description">{course.description}</p>

      <div className="course-section">
        <h4 className="section-title">Tech Stack You'll Master:</h4>
        <div className="tech-stack-container">
          {renderTechStack()}
        </div>
      </div>

      <div className="course-section">
        <h4 className="section-title">What You'll Get:</h4>
        <ul className="features-list">
          {course.features.map((feature, i) => (
            <li key={i} className="feature-item">
              <ChevronRight className="feature-icon" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="price-section">
        <div className="price-info">
          <span className="current-price">{course.price}</span>
          <span className="original-price">{course.originalPrice}</span>
        </div>
        <span className="offer-badge">
          Limited Offer
        </span>
      </div>

      <div className="course-buttons">
        <PrimaryButton className="flex-1">
          <ExternalLink className="btn-icon" />
          Enroll Now
        </PrimaryButton>
        <WhatsAppButton courseName={course.title} className="flex-1" />
      </div>
    </div>
  );
});

// Instructor Card Component
const InstructorCard = memo(({ instructor }) => (
  <div className="instructor-card">
    <div className="instructor-avatar">{instructor.image}</div>
    <h3 className="instructor-name">{instructor.name}</h3>
    <p className="instructor-specialty">{instructor.specialty}</p>
    <p className="instructor-experience">{instructor.experience}</p>
    <p className="instructor-expertise">{instructor.expertise}</p>
  </div>
));

// Testimonial Card Component
const TestimonialCard = memo(({ testimonial }) => (
  <div className="testimonial-card">
    <div className="testimonial-rating">
      {[...Array(testimonial.rating)].map((_, i) => (
        <Star key={i} className="star-filled" />
      ))}
    </div>
    <p className="testimonial-text">"{testimonial.text}"</p>
    <div className="testimonial-author">
      <div className="author-avatar">{testimonial.image}</div>
      <div className="author-info">
        <h4 className="author-name">{testimonial.name}</h4>
        <p className="author-course">{testimonial.course}</p>
        <p className="author-company">{testimonial.company}</p>
      </div>
    </div>
  </div>
));

// Contact Form Component
const ContactForm = memo(() => (
  <div className="contact-form">
    <div className="form-fields">
      <input
        type="text"
        placeholder="Your Name"
        className="form-input"
      />
      <input
        type="email"
        placeholder="Your Email"
        className="form-input"
      />
      <input
        type="tel"
        placeholder="Your Phone"
        className="form-input"
      />
      <select className="form-select">
        <option>Select Course Interest</option>
        <option>Full Stack Web Development</option>
        <option>Mobile App Development</option>
        <option>AI & Machine Learning</option>
        <option>DevOps & Cloud Computing</option>
      </select>
      <textarea
        rows="4"
        placeholder="Your Message"
        className="form-textarea"
      ></textarea>
      <PrimaryButton className="form-submit">
        Send Message
      </PrimaryButton>
    </div>
  </div>
));

// Main App Component
const TechEducationPlatform = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Course data
  const courses = [
    {
      title: "Full Stack Web Development",
      duration: "6 Months",
      students: 250,
      rating: 4.9,
      price: "₹49,999",
      originalPrice: "₹79,999",
      icon: <Globe className="course-icon-svg" />,
      description: "Master modern web development with hands-on projects and industry best practices.",
      techStack: {
        frontend: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "HTML5/CSS3"],
        backend: ["Node.js", "Express.js", "Python", "Django", "REST APIs"],
        database: ["MongoDB", "PostgreSQL", "Redis", "Firebase"],
        tools: ["Git", "Docker", "AWS", "Vercel", "Postman"]
      },
      features: [
        "20+ Real-world Projects",
        "Live Coding Sessions", 
        "1-on-1 Mentorship",
        "Job Placement Support",
        "Industry Certification"
      ]
    },
    {
      title: "Mobile App Development",
      duration: "4 Months",
      students: 180,
      rating: 4.8,
      price: "₹39,999",
      originalPrice: "₹59,999",
      icon: <Smartphone className="course-icon-svg" />,
      description: "Build native and cross-platform mobile apps for iOS and Android.",
      techStack: {
        native: ["React Native", "Flutter", "Dart", "Swift", "Kotlin"],
        crossPlatform: ["Expo", "Ionic", "Cordova"],
        backend: ["Firebase", "AWS Amplify", "Node.js", "GraphQL"],
        tools: ["Xcode", "Android Studio", "VS Code", "Git"]
      },
      features: [
        "iOS & Android Development",
        "App Store Deployment",
        "Real Device Testing",
        "UI/UX Best Practices",
        "Performance Optimization"
      ]
    },
    {
      title: "Artificial Intelligence & Machine Learning",
      duration: "8 Months", 
      students: 320,
      rating: 4.9,
      price: "₹69,999",
      originalPrice: "₹99,999",
      icon: <Brain className="course-icon-svg" />,
      description: "Dive deep into AI/ML algorithms, neural networks, and practical applications.",
      techStack: {
        languages: ["Python", "R", "Julia", "SQL"],
        frameworks: ["TensorFlow", "PyTorch", "Scikit-learn", "Keras", "OpenCV"],
        tools: ["Jupyter", "Google Colab", "Docker", "MLflow", "Weights & Biases"],
        cloud: ["AWS SageMaker", "Google AI Platform", "Azure ML", "Hugging Face"]
      },
      features: [
        "Deep Learning Projects",
        "Computer Vision & NLP",
        "MLOps & Deployment",
        "Industry Case Studies", 
        "Research Paper Reviews"
      ]
    },
    {
      title: "DevOps & Cloud Computing",
      duration: "5 Months",
      students: 150,
      rating: 4.7,
      price: "₹44,999",
      originalPrice: "₹64,999",
      icon: <Database className="course-icon-svg" />,
      description: "Master cloud infrastructure, CI/CD, and modern deployment practices.",
      techStack: {
        cloud: ["AWS", "Google Cloud", "Microsoft Azure", "Digital Ocean"],
        containers: ["Docker", "Kubernetes", "Helm", "Docker Compose"],
        cicd: ["Jenkins", "GitHub Actions", "GitLab CI", "CircleCI"],
        monitoring: ["Prometheus", "Grafana", "ELK Stack", "Datadog"],
        iac: ["Terraform", "Ansible", "CloudFormation"]
      },
      features: [
        "Multi-Cloud Architecture",
        "Microservices Deployment",
        "Infrastructure as Code",
        "Monitoring & Logging",
        "Security Best Practices"
      ]
    }
  ];

  const testimonials = [
    {
      name: "Arjun Patel",
      course: "Full Stack Development",
      company: "Google",
      rating: 5,
      image: "👨‍💻",
      text: "This course transformed my career! Got placed at Google as a Software Engineer within 3 months of completion."
    },
    {
      name: "Priya Sharma",
      course: "AI & Machine Learning", 
      company: "Microsoft",
      rating: 5,
      image: "👩‍💻",
      text: "Excellent AI curriculum with hands-on projects. Now working as ML Engineer at Microsoft!"
    },
    {
      name: "Rohit Kumar",
      course: "Mobile Development",
      company: "Startup Founder",
      rating: 5,
      image: "👨‍🚀",
      text: "Built and launched my own app startup after this course. The mentorship was invaluable!"
    }
  ];

  const instructors = [
    {
      name: "Rajesh Kumar",
      specialty: "Full Stack Development",
      experience: "8+ Years at Meta",
      expertise: "React, Node.js, System Design",
      image: "👨‍🏫"
    },
    {
      name: "Dr. Anita Singh", 
      specialty: "AI/ML Research",
      experience: "PhD from IIT, Ex-OpenAI",
      expertise: "Deep Learning, NLP, Computer Vision",
      image: "👩‍🔬"
    },
    {
      name: "Vikram Joshi",
      specialty: "DevOps & Cloud",
      experience: "10+ Years at AWS",
      expertise: "Kubernetes, Terraform, Microservices",
      image: "👨‍💼"
    }
  ];

  return (
    <div className="app">
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <HeroSection />
      <StatsSection />

      {/* Our Mission Section */}
<section id="mission" className="mission-section">
  <div className="container">
    <div className="mission-content">
      <h2 className="mission-title">Our Mission</h2>
      <p className="mission-text">
        In this internet age, we aim to transform the face of Nepal by creating ample resources and leveraging the power of the tech and AI revolution happening all around us.
      </p>
      <p className="mission-text">
        We are on a mission to educate our generation — to inspire critical thinking, empower innovation, and build a better future for Nepal and the world.
      </p>
    </div>
  </div>
</section>

      
      {/* Courses Section */}
      <section id="courses" className="courses-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Tech Courses</h2>
            <p className="section-description">
              Industry-relevant curriculum designed by experts from top tech companies
            </p>
          </div>
          <div className="courses-grid">
            {courses.map((course, index) => (
              <CourseCard key={index} course={course} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Instructors Section */}
      <section id="instructors" className="instructors-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Learn from Industry Experts</h2>
            <p className="section-description">Our instructors have worked at top tech companies worldwide</p>
          </div>
          <div className="instructors-grid">
            {instructors.map((instructor, index) => (
              <InstructorCard key={index} instructor={instructor} />
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section id="success" className="success-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Success Stories</h2>
            <p className="section-description">Our students are now working at top tech companies globally</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Transform Your Career?</h2>
            <p className="cta-description">
              Join thousands of successful developers and AI engineers who started their journey with us.
            </p>
            <div className="cta-buttons">
              <button className="btn btn-secondary">
                View All Courses
              </button>
              <WhatsAppButton 
                courseName="Career Guidance"
                className="btn-outline"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-description">Ready to start your tech journey? We're here to help!</p>
          </div>

          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">
                  <Phone className="icon" />
                </div>
                <div className="contact-details">
                  <h3 className="contact-label">Phone</h3>
                  <p className="contact-value">+91 98765 43210</p>
                  <p className="contact-value">+91 87654 32109</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <Mail className="icon" />
                </div>
                <div className="contact-details">
                  <h3 className="contact-label">Email</h3>
                  <p className="contact-value">hello@techmasteracademy.com</p>
                  <p className="contact-value">support@techmasteracademy.com</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <MapPin className="icon" />
                </div>
                <div className="contact-details">
                  <h3 className="contact-label">Address</h3>
                  <p className="contact-value">Tech Hub, 4th Floor<br />Innovation Street, Bangalore<br />Karnataka 560001</p>
                </div>
              </div>

              <WhatsAppButton 
                courseName="General Inquiry"
                className="contact-whatsapp"
              />
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="footer-logo">
                <div className="logo-icon">
                  <Code className="icon" />
                </div>
                <div className="logo-text">
                  <h3 className="footer-brand-name">TechMaster</h3>
                  <p className="footer-brand-subtitle">Academy</p>
                </div>
              </div>
              <p className="footer-description">
                Empowering developers to build the future with cutting-edge technology education.
              </p>
            </div>

            <div className="footer-links">
              <h4 className="footer-title">Quick Links</h4>
              <ul className="footer-list">
                <li><a href="#home" className="footer-link">Home</a></li>
                <li><a href="#courses" className="footer-link">Courses</a></li>
                <li><a href="#instructors" className="footer-link">Instructors</a></li>
                <li><a href="#success" className="footer-link">Success Stories</a></li>
              </ul>
            </div>

            <div className="footer-links">
              <h4 className="footer-title">Courses</h4>
              <ul className="footer-list">
                <li className="footer-text">Full Stack Development</li>
                <li className="footer-text">Mobile App Development</li>
                <li className="footer-text">AI & Machine Learning</li>
                <li className="footer-text">DevOps & Cloud</li>
              </ul>
            </div>

            <div className="footer-links">
              <h4 className="footer-title">Contact Info</h4>
              <ul className="footer-list">
                <li className="footer-text">+91 98765 43210</li>
                <li className="footer-text">hello@techmasteracademy.com</li>
                <li className="footer-text">Tech Hub, 4th Floor<br />Bangalore, Karnataka</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2025 TechMaster Academy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TechEducationPlatform;