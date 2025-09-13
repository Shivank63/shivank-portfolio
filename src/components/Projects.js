import "./Projects.css"

const projects = [
  {
    title: "Blog-Swipe Web",
    description: "Blog Swipe is a feature-rich, responsive blogging platform designed for seamless user interaction and content management. Developed using the MERN stack ",
    image: "/blogswipe.png",
    technologies: ["React JS", "JavaScript", "Node JS", "MongoDB"],
    githubUrl: "https://github.com/Shivank63/blog-swipe",
    liveUrl: "https://blogswipe-shivank63s-projects.vercel.app/",
  },
  {
    title: "Meta Marketing Web",
    description: "A modern, fully animated portfolio website built using React.js, Framer Motion, and Tailwind CSS, designed to showcase PS Meta Works' creative branding services",
    image: "/meta works.png",
    technologies: ["Next JS", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/Shivank63/ps-meta-works",
    liveUrl: "https://ps-meta-works.vercel.app/",
  },

  {
  title: "Wrinn Rahat NGO Website",
  description: "A full-stack NGO donation and membership platform built with Next.js, Node.js, and MongoDB. Features secure Razorpay integration for donations starting at ₹99, dynamic UPI QR generation, and automatic membership card downloads after successful payments. Includes an admin panel to manage donors, track personal details, and monitor payment statuses in real time.",
  image: "/wrinnrahat.png", // add your project screenshot here
  technologies: ["Next.js", "Node.js", "MongoDB", "Razorpay"],
  // githubUrl: "https://github.com/your-repo-link", // replace with your repo link
  liveUrl: "https://www.wrinnrahat.org/",
},

{
  title: "Health Vista Group – Job Application Portal",
  description: "A dynamic job application platform built with PHP, MySQL, HTML, and CSS. Candidates can fill and submit application forms, complete payments via Pay0 integration, and receive automated email confirmations with PDF payment receipts. The system allows applicants to check status, download admit cards, and view results. The admin panel enables uploading results, generating admit cards, and managing candidate data efficiently.",
  image: "/healthvista.png", // add your project screenshot here
  technologies: ["PHP", "MySQL", "HTML", "CSS" ],
  // githubUrl: "https://github.com/your-repo-link", // replace with your repo if public
  liveUrl: "https://healthvistagroup.in/",
},
{
  title: "Medaxo Healthcare – Home Healthcare Services Platform",
  description: "A service-oriented platform built to deliver home healthcare services including physiotherapy, nursing, lab tests and doctor consultations. Users can apply online, pay examination fees, download admit cards, check application status and view results. Admin panel handles service management, applications, and result uploads.",
  image: "/medaxohealthcare.png", // add your screenshot of the site
  technologies: ["PHP", "MySQL", "HTML", "CSS", "Pay0shop" ],
  // githubUrl: "https://github.com/your-repo-link", // replace if available
  liveUrl: "https://medaxohealthcare.com/",
},
{
  title: "Fifth Planet Corp – Digital Marketing Agency Website",
  description: "A sleek, responsive digital marketing agency website designed to showcase services, client portfolios, and lead generation. Features include service sections, testimonial sliders, contact forms, and SEO-optimized content. Built to attract clients and convert leads with clean design and smooth UX.",
  image: "/fifthplanetcorp.png", // replace with your website’s screenshot
  technologies: [ "React.js", "Tailwind CSS", "Node.js"], // adjust technologies used
  githubUrl: "https://github.com/your-repo-link", // replace if available
  liveUrl: "https://www.fifthplanetcorp.com/",
},
{
  title: "Right Basket – Organic Grocery Delivery",
  description: "An online store delivering traditional organic foods from Bihar (like murmura, gurh, chana, chura, shattu, and khell) to customers’ doorsteps. Features include product categorization, featured offers, user reviews/testimonials, secure checkout, and support for Cash on Delivery and online payments. Built to bring authentic, fresh, and handmade snacks with a great UX for customers to shop easily.",
  image: "/rightbasket.png", // use a good screenshot of the site
  technologies: ["Next.js", "React", "Node.js", "MongoDB", "Payment Gateway"], // replace / adjust with actual tech used
  // githubUrl: "https://github.com/your-repo-link", // if you have a public repo
  liveUrl: "https://rightbasket.in/",
},

{
  title: "Learning Solutioneers – LMS Portal",
  description: "A feature-rich Learning Management System (LMS) enabling course delivery, user enrollments, progress tracking, quizzes, and certificates. Students can register, view course content, take assessments, and download completion certificates. Instructors/admins have dashboards to upload new courses, manage students, track performance, and issue certificates.",
  image: "/learning-solutioneers.png", // add a screenshot of the LMS
  technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"], // replace with actual tech stack
  // githubUrl: "https://github.com/your-repo-link", // your repo if public
  liveUrl: "https://learning.solutioneers.in/",
},
{
  title: "Inspire Interiors ‒ Interior Design Studio Website",
  description: "A premium interior design showcase website built to highlight Inspire Interiors’ luxury and bespoke services. Features include service category displays (residential, commercial, renovation, 3D visualization), a portfolio of past projects, online consultation booking, and rich imagery/designs to reflect brand identity and craftsmanship.",
  image: "/inspire-interiors.png", // replace with your project screenshot
  technologies: ["Next.js", "React", "Tailwind CSS"], // adjust as per actual stack
  // githubUrl: "https://github.com/your-repo-link", // replace if public
  liveUrl: "https://inspire-interiors-2sm7.vercel.app/",
},

  // {
  //   title: "Portfolio Website",
  //   description: "A responsive portfolio website showcasing projects and skills with a modern design.",
  //   image: "/placeholder.jpg",
  //   technologies: ["React", "CSS", "Framer Motion"],
  //   githubUrl: "#",
  //   liveUrl: "#",
  // },
  // {
  //   title: "Weather Dashboard",
  //   description: "A weather application that displays current conditions and forecasts for any location.",
  //   image: "/placeholder.jpg",
  //   technologies: ["React", "OpenWeather API", "Chart.js", "CSS Modules"],
  //   githubUrl: "#",
  //   liveUrl: "#",
  // },
]

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>My Portfolio & Delivered Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              {/* <div className="project-image">
                <img src={project.image || "/placeholder.jpg"} alt={project.title} />
              </div> */}

              <div className="project-content">
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="github-link">
                    <i className="icon-github"></i>
                    Code
                  </a>

                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="demo-link">
                    <i className="icon-external-link"></i>
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
