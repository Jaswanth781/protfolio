import React, { useState } from "react";
import Header from "./Header";
import { Typewriter } from 'react-simple-typewriter';



function App() {
  const [isHovered, setIsHovered] = useState(false);
    const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [subject, setSubject] = useState("");
const [message, setMessage] = useState("");

const [nameError, setNameError] = useState("");
const [emailError, setEmailError] = useState("");
const [subjectError, setSubjectError] = useState("");
const [messageError, setMessageError] = useState("");



  return (
    <>
      <Header />
      <div style={{ paddingTop: "100px", padding: "0rem" }}>
        
        {/* 🌟 HOME SECTION */}

        <section id="home" style={homeContainer}>
          <div style={imageContainer}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img
                src="/Jassu1.jpg"
                alt="Jassu Peddinti"
                style={imageStyle}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.boxShadow = "0 0 40px rgba(0, 188, 212, 0.7)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "0 0 20px rgba(241, 212, 212, 0.4)";
                }}
              />

              {/* 🌐 Social Icons */}
              <div style={socialContainer}>
                {/* GitHub */}
<a href="https://github.com/Jaswanth781" target="_blank" rel="noreferrer" className="social-icon">
  <img 
    src="https://cdn-icons-png.flaticon.com/512/733/733553.png" 
    alt="GitHub" 
    style={{ width: "24px", height: "24px" }} 
  />
</a>


{/* LinkedIn */}
<a href="https://www.linkedin.com/in/peddintijaswanth/" target="_blank" rel="noreferrer" className="social-icon">
  <img src="https://cdn-icons-png.flaticon.com/512/174/174857.png" alt="LinkedIn" style={{ width: "24px", height: "24px" }} />
</a>

{/* WhatsApp */}
<a href="https://wa.me/7815859963" target="_blank" rel="noreferrer" className="social-icon">
  <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" style={{ width: "24px", height: "24px" }} />
</a>

                <a href="https://leetcode.com/u/jaswanth_1/" target="_blank" rel="noreferrer" className="social-icon"> 
  <img src="https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png" alt="LeetCode" style={{ width: "24px", height: "24px" }} />
</a>

              
                
              </div>
            </div>
          </div>

          <div style={textContainer}>
<h1 style={{ color: "#fff" }}>
  Hello, I’m <span style={{ color: "#00bcd4", fontSize: "2rem", fontWeight: "bold" }}>
    <Typewriter
      words={['PEDDINTI JASWANTH KUMAR']}
      loop={"infinity"}
      cursor
      cursorStyle="|"
      typeSpeed={70}
      deleteSpeed={50}
      delaySpeed={1000}
    />
  </span>
</h1>

<p style={{ fontSize: "1.2rem", color: "#ccc" }}>
  I'm a <strong style={{ color: "#00bcd4" }}>Full Stack Developer</strong> specializing in building modern, responsive web applications.
</p>
            <p>A passionate B.Tech engineering student driven by creativity and innovation.<br></br>
🔹 I specialize in frontend development and love building sleek, responsive user interfaces using full stack.<br></br>
🔹 With a growing interest in full stack and AI/ML, I’m crafting my future one project at a time.</p>



            <a
  href="/Jassu_Resume.pdf"
  download
  onMouseEnter={() => setIsHovered(true)}
  onMouseLeave={() => setIsHovered(false)}
  style={{
    ...buttonStyle,
    backgroundColor: isHovered ? "#009cb3" : "#00bcd4",
    padding: "8px 16px",       // smaller padding
    fontSize: "14px",          // smaller font size
    width: "fit-content",      // fit to text
    minWidth: "auto"           // no fixed width
  }}
>
  Download Resume
</a>

            
          </div>
        </section>


         


{/* ......................................................................ABOUT SECTION....................................................*/}


 
  <section id="about" style={aboutContainer}> 
  <div style={aboutWrapper}>
    <div
  style={aboutImageWrapper}
  onMouseEnter={(e) => (e.currentTarget.firstChild.style.transform = "scale(1.05)")}
  onMouseLeave={(e) => (e.currentTarget.firstChild.style.transform = "scale(1)")}
>
  <img src="/Jassu1.jpg" alt="Jassu About" style={aboutImage} />
</div>

    <div style={aboutTextBox}>
      <h2 style={aboutHeading}>About Me</h2>
      <p style={aboutPara}>
        I’m <strong style={{ color: "#00ffff" }}>Peddinti Jaswanth Kumar</strong>, a Computer Science and Engineering student at SRKR Engineering College with a CGPA of 7.7 and a strong drive for <span style={{ color: "#00ffff" }}>Full Stack Development</span> and <span style={{ color: "#00ffff" }}>AI/ML</span>.
      </p>
      <p style={aboutPara}>
        I've interned as a <strong>Data Analyst at Henotic Solutions</strong>, developed intelligent ML tools, and contributed to scalable web systems at <strong>Blackbuck Engineers</strong> using <span style={{ color: "#00ffff" }}>Django</span>, <span style={{ color: "#00ffff" }}>HTML</span>, and <span style={{ color: "#00ffff" }}>JavaScript</span>. At <strong>Hexart</strong>, I led a deep learning model for shrimp seed detection.
      </p>
      <p style={aboutPara}>
        My core skills include <span style={{ color: "#00ffff" }}>React</span>, <span style={{ color: "#00ffff" }}>Python</span>, <span style={{ color: "#00ffff" }}>C++</span>, and experience with <span style={{ color: "#00ffff" }}>GCP</span>. I’m driven to craft impactful software by blending precision and creativity.
      </p>
      <a href="/Resume.pdf" download style={resumeButton}>Download Resume</a>
    </div>
  </div>
</section>


{/*........................................................PROJECT SECTION................................................................*/}
<section id="projects" style={projectsShowcaseSection}>
  <h2 style={projectsHeading}>My Projects</h2>
  <div style={projectsImageGrid}>
    {[
      {
        id: 1,
        link: "https://github.com/Jaswanth781/marine-debris",
        image: "/project1.jpg",
        alt: "Marine Debris Detection",
      },
      {
        id: 2,
        link: "https://github.com/Jaswanth781/jassu",
        image: "/project2.jpg",
        alt: "Music Streaming App",
      },
      {
        id: 3,
        link: "https://github.com/Jaswanth781/appointment-booker",
        image: "/project3.jpg",
        alt: "Portfolio Website",
      },
    ].map((project, i) => (
      <a
        key={i}
        href={project.link}
        target="_blank"
        rel="noreferrer"
        style={projectCard}
      >
        <img
          src={project.image}
          alt={project.alt}
          style={projectImageStyle}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.boxShadow =
              "0 0 25px rgba(0, 188, 212, 0.7)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow =
              "0 0 20px rgba(0,0,0,0.2)";
          }}
        />
      </a>
    ))}
  </div>
</section>

{/*.........................................................INTERNSHIP SECTION...........................................................*/}
<section id="internships" style={internshipSection}>
  <h2 style={internshipHeading}>Internships</h2>
  <div style={internshipContainer}>
    {["intern1", "intern2", "intern3", "intern4", "intern5", "intern6"].map((img, index) => (
      <div key={index} style={internshipCard}>
        <a href={`/${img}_certificate.pdf`} target="_blank" rel="noopener noreferrer">
          <img
            src={`/${img}.jpg`}
            alt={`Internship ${index + 1}`}
            style={internshipImage}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 0 25px rgba(0, 188, 212, 0.7)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 0 20px rgba(0,0,0,0.2)";
            }}
          />
        </a>
        <p style={internshipLabel}>Internship {index + 1}</p>
      </div>
    ))}
  </div>
</section>





{/*........................................................................SKILL SECTION.........................................*/}
 <section id="skills" style={skillsSection}>
  <h2 style={skillsHeading}>My <span style={{ color: "#00bcd4" }}>Skills</span></h2>
  <div style={skillsWrapper}>
    {/* Technical Skills */}
    <div style={skillsCategory}>
      <h3 style={skillsCategoryTitle}>Technical Skills</h3>
      <div style={skillsGrid}>
        {["C++", "Java", "Python", "HTML", "CSS", "JavaScript", "React", "Django", "MySQL", "Cloud"].map((skill, index) => (
  <div
    key={index}
    style={{ ...skillCard }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "scale(1.08)";
      e.currentTarget.style.boxShadow = "0 0 15px rgba(0, 188, 212, 0.6)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "scale(1)";
      e.currentTarget.style.boxShadow = "0 0 8px rgba(0, 188, 212, 0.3)";
    }}
  >
    {skill}
  </div>
))}



      </div>
    </div>

    {/* Professional Skills */}
    <div style={skillsCategory}>
      <h3 style={skillsCategoryTitle}>Professional Skills</h3>
      <div style={skillsGrid}>
        {["Problem Solving", "Teamwork", "Creativity", "Communication", "Adaptability"].map((skill, index) => (
  <div
    key={index}
    style={{ ...skillCard }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "scale(1.08)";
      e.currentTarget.style.boxShadow = "0 0 15px rgba(0, 188, 212, 0.6)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "scale(1)";
      e.currentTarget.style.boxShadow = "0 0 8px rgba(0, 188, 212, 0.3)";
    }}
  >
    {skill}
  </div>
))}

      </div>
    </div>
  </div>
</section>






     
{/*........................................................CONTACT SECTION..............................................................*/}
<section id="contact" style={contactSection}>
  <div style={contactWrapper}>

    {/* LEFT SIDE */}
    <div style={contactLeft}>
      <h2 style={contactHeading}>Contact <span style={{ color: "#00bcd4" }}>Me</span></h2>
      <p style={contactSubheading}>Let's Work Together</p>
      <p style={contactText}>
        I’d love to collaborate on something cool. Reach out to me for internships, projects, or freelance work.
      </p>
      <p style={contactInfo}><i className="fas fa-envelope"></i> peddintijassu@gmail.com</p>
      <p style={contactInfo}><i className="fas fa-phone"></i> +91 7815859963</p>
      <div style={socialRow}>
        {/* GitHub */}
<a href="https://github.com/Jaswanth781" target="_blank" rel="noreferrer" className="social-icon">
  <img 
    src="https://cdn-icons-png.flaticon.com/512/733/733553.png" 
    alt="GitHub" 
    style={{ width: "24px", height: "24px" }} 
  />
</a>


{/* LinkedIn */}
<a href="https://www.linkedin.com/in/peddintijaswanth/" target="_blank" rel="noreferrer" className="social-icon">
  <img src="https://cdn-icons-png.flaticon.com/512/174/174857.png" alt="LinkedIn" style={{ width: "24px", height: "24px" }} />
</a>

{/* WhatsApp */}
<a href="https://wa.me/7815859963" target="_blank" rel="noreferrer" className="social-icon">
  <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" style={{ width: "24px", height: "24px" }} />
</a>

                <a href="https://leetcode.com/u/jaswanth_1/" target="_blank" rel="noreferrer" className="social-icon"> 
  <img src="https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png" alt="LeetCode" style={{ width: "24px", height: "24px" }} />
</a>

      </div>
    </div>

    {/* RIGHT FORM */}
    <form
      style={contactForm}
      onSubmit={(e) => {
        e.preventDefault();
        let valid = true;

        if (!name) { setNameError("Name is required"); valid = false; }
        else { setNameError(""); }

        if (!email) { setEmailError("Email is required"); valid = false; }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setEmailError("Invalid email"); valid = false; }
        else { setEmailError(""); }

        if (!subject) { setSubjectError("Subject is required"); valid = false; }
        else { setSubjectError(""); }

        if (!message) { setMessageError("Message is required"); valid = false; }
        else { setMessageError(""); }
if (valid) {
  console.log("Name:", name);
  console.log("Email:", email);
  console.log("Subject:", subject);
  console.log("Message:", message);
  alert(`Submitted:\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${message}`);

  // ✅ Clear the form fields
  setName("");
  setEmail("");
  setSubject("");
  setMessage("");
}

      }}
    >
      <input type="text" placeholder="Enter Your Name" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
      {nameError && <span style={{ color: "red", fontSize: "0.8rem" }}>{nameError}</span>}

      <input type="email" placeholder="Enter Your Email" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
      {emailError && <span style={{ color: "red", fontSize: "0.8rem" }}>{emailError}</span>}

      <input type="text" placeholder="Enter Your Subject" value={subject} onChange={(e) => setSubject(e.target.value)} style={inputStyle} />
      {subjectError && <span style={{ color: "red", fontSize: "0.8rem" }}>{subjectError}</span>}

      <textarea placeholder="Enter Your Message" rows="4" value={message} onChange={(e) => setMessage(e.target.value)} style={textareaStyle}></textarea>
      {messageError && <span style={{ color: "red", fontSize: "0.8rem" }}>{messageError}</span>}

      <button type="submit" style={{ ...submitButton, backgroundColor: "#00bcd4", cursor: "pointer" }}>Submit</button>
    </form>
  </div>
</section>
<footer style={{ 
  background: "#111", 
  color: "#999", 
  textAlign: "center", 
  padding: "1rem 0", 
  marginTop: "2rem" 
}}>
  © 2025 Peddinti Jaswanth Kumar | All Rights Reserved
</footer>




      </div>
    </>
  );
}












// ✅ STYLES
const homeContainer = {
  display: "flex",
  flexWrap: "wrap",
  height: "85vh",
  alignItems: "center",
  justifyContent: "center",
  padding: "2rem",
  gap: "4rem",
  background: "black",
  color: "white"
};

const imageContainer = {
  flex: "1",
  display: "flex",
  justifyContent: "center"
};

const imageStyle = {
  width: "300px",
  height: "300px",
  borderRadius: "50%",
  objectFit: "cover",
  boxShadow: "0 0 20px rgba(241, 212, 212, 0.4)",
  transition: "transform 0.3s ease, box-shadow 0.3s ease"
};

const socialContainer = {
  marginTop: "1.5rem",
  display: "flex",
  gap: "1rem"
};

const textContainer = {
  flex: "1",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  gap: "0.3rem", // 🔥 smaller gap between lines
  lineHeight: "1.3"
};

const buttonStyle = {
  marginTop: "1rem",
  padding: "0.8rem 1.5rem",
  fontSize: "1rem",
  backgroundColor: "#00bcd4",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  textAlign: "center",
  textDecoration: "none",
  display: "inline-block",
  transition: "all 0.3s ease"
};


const aboutContainer = {
  backgroundColor: "black",
  padding: "4rem 2rem",
  color: "#fff",
  minHeight: "65vh",
};

const aboutImageWrapper = {
  display: "inline-block",
  transition: "transform 0.3s ease-in-out",
};


const aboutWrapper = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "center",
  gap: "2rem"
};



const aboutImage = {
  width: "100%",
  maxWidth: "300px",
  height: "400px",
  objectFit: "cover",
  borderRadius: "12px",
  boxShadow: "0 0 20px rgba(0, 255, 255, 0.3)",
  transition: "transform 0.3s ease-in-out",
};


const aboutTextBox = {
  flex: "2",
  minWidth: "300px",
  maxWidth: "700px"
};

const aboutHeading = {
  fontSize: "2.2rem",
  marginBottom: "1.5rem",
  color: "#00ffff"
};

const aboutPara = {
  fontSize: "1.1rem",
  lineHeight: "1.7",
  marginBottom: "1rem",
  color: "#ccc"
};

const resumeButton = {
  display: "inline-block",
  marginTop: "1.5rem",
  padding: "0.8rem 1.5rem",
  backgroundColor: "#00ffff",
  color: "#1e1e1e",
  fontWeight: "bold",
  textDecoration: "none",
  borderRadius: "8px",
  boxShadow: "0 0 10px rgba(0, 255, 255, 0.4)",
  transition: "all 0.3s ease-in-out",
};


const projectsShowcaseSection = {
  padding: "4rem 2rem",
  backgroundColor: "black",
  color: "#fff",
  minHeight: "65vh"
};

const projectsHeading = {
  textAlign: "center",
  fontSize: "2rem",
  color: "#00bcd4",
  marginBottom: "2rem"
};

const projectsImageGrid = {
  display: "flex",
  justifyContent: "center",
  flexWrap: "wrap",
  gap: "2rem",
  marginTop: "2rem"
};

const projectCard = {
  width: "300px",
  borderRadius: "12px",
  overflow: "hidden",
  backgroundColor: "#121212",
  boxShadow: "0 0 20px rgba(0,0,0,0.3)",
  transition: "transform 0.3s ease"
};

const projectImageStyle = {
  width: "100%",
  height: "200px",
  objectFit: "cover",
  borderRadius: "12px",
  boxShadow: "0 0 20px rgba(0,0,0,0.2)",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  cursor: "pointer"
};





// Add hover effect in inline style via onMouseEnter / Leave

const internshipSection = {
  padding: "4rem 2rem",
  backgroundColor: "black",
  color: "#fff",
  minHeight: "50vh",
};

const internshipHeading = {
  textAlign: "center",
  fontSize: "2.2rem",
  color: "#00bcd4",
  marginBottom: "2rem",
  fontWeight: "bold",
};

const internshipContainer = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "2rem",
};

const internshipCard = {
  width: "260px",
  backgroundColor: "#2a2a2a",
  borderRadius: "12px",
  padding: "1rem",
  textAlign: "center",
  boxShadow: "0 0 15px rgba(0,0,0,0.3)",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
};

const internshipImage = {
  width: "100%",
  borderRadius: "10px",
  boxShadow: "0 0 20px rgba(0,0,0,0.2)",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  cursor: "pointer",
};

const internshipLabel = {
  color: "#ccc",
  marginTop: "0.75rem",
  fontSize: "1rem",
};
const contactSection = {
  backgroundColor: "black",
  padding: "4rem 3rem",
  color: "#fff",
  minHeight: "50vh",
};

const contactWrapper = {
  display: "flex",
  flexWrap: "wrap",
  gap: "3rem",
  justifyContent: "center",
  alignItems: "flex-start"
};

const contactLeft = {
  flex: "1",
  minWidth: "280px"
};

const contactHeading = {
  fontSize: "2rem",
  marginBottom: "0.5rem"
};

const contactSubheading = {
  fontSize: "1.2rem",
  fontWeight: "bold",
  color: "#ccc"
};

const contactText = {
  fontSize: "1rem",
  margin: "1rem 0",
  color: "#ddd"
};

const contactInfo = {
  fontSize: "1rem",
  margin: "0.5rem 0",
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
  color: "#ccc"
};

const socialRow = {
  display: "flex",
  gap: "1rem",
  marginTop: "1rem"
};



const contactForm = {
  flex: "1",
  minWidth: "300px",
  display: "flex",
  flexDirection: "column",
  gap: "1rem"
};

const inputStyle = {
  padding: "0.8rem",
  borderRadius: "5px",
  border: "none",
  background: "#eaeaea",
  fontSize: "1rem"
};

const textareaStyle = {
  padding: "0.8rem",
  borderRadius: "5px",
  border: "none",
  background: "#eaeaea",
  fontSize: "1rem",
  resize: "vertical"
};

const submitButton = {
  padding: "1rem",
  background: "#00bcd4",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  fontWeight: "bold",
  cursor: "pointer",
  fontSize: "1rem",
  transition: "0.3s ease"
};
// ==== Skills Styles ====
const skillsSection = {
  padding: "4rem 2rem",
  backgroundColor: "black",
  color: "#fff",
  minHeight: "67vh",
};

const skillsHeading = {
  textAlign: "center",
  fontSize: "2.5rem",
  marginBottom: "3rem",
  letterSpacing: "1px",
  fontWeight: "bold",
};

const skillsWrapper = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "4rem",
};

const skillsCategory = {
  flex: "1",
  minWidth: "320px",
};

const skillsCategoryTitle = {
  fontSize: "1.8rem",
  color: "#00bcd4",
  marginBottom: "1.5rem",
  textAlign: "center",
};

const skillsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
  gap: "1rem",
};

const skillCard = {
  padding: "0.8rem 1.2rem",
  borderRadius: "10px",
  background: "#1a1a1a",
  border: "1px solid #00bcd4",
  textAlign: "center",
  fontSize: "1rem",
  fontWeight: "500",
  color: "#fff",
  boxShadow: "0 0 8px rgba(0, 188, 212, 0.3)",
  transition: "all 0.3s ease",
  cursor: "pointer",
};

// Add hover style via JS if needed

export default App;  