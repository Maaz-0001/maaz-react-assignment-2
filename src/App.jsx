
import "./index.css";

// Task 2: JavaScript variables
const name = "Ali Khan";
const profession = "Frontend Developer";
const experience = 2;

// Task 3 & 7: Three developers' data
const developers = [
  {
    id: 1,
    name: "Ali Khan",
    profession: "Frontend Developer",
    experience: 2,
    bio: "I love building beautiful and responsive websites.",
    image: "https://i.pravatar.cc/300?img=12",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    id: 2,
    name: "Sara Ahmed",
    profession: "React Developer",
    experience: 3,
    bio: "I enjoy creating interactive web applications.",
    image: "https://i.pravatar.cc/300?img=47",
    skills: ["JavaScript", "React", "Git", "Bootstrap"],
  },
  {
    id: 3,
    name: "Usman Ali",
    profession: "UI Developer",
    experience: 1,
    bio: "I am passionate about clean and modern UI designs.",
    image: "https://i.pravatar.cc/300?img=13",
    skills: ["HTML", "CSS", "Tailwind", "Figma"],
  },
];

// Reusable Functional Component
function ProfileCard({ developer }) {
  return (
    <div className="profile-card">

      <img
        src={developer.image}
        alt={developer.name}
        className="profile-image"
      />

      <h2
        className="profile-name"
        style={{ color: "#2563eb" }}
      >
        {developer.name}
      </h2>

      <h3>{developer.profession}</h3>

      <p>{developer.bio}</p>

      <p>
        Experience: {developer.experience} years
      </p>

      <h3>Skills</h3>

      <ul className="skills-list">
        {developer.skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>

      <button
        className="contact-button"
        onClick={() =>
          alert("Contact " + developer.name)
        }
      >
        Contact Me
      </button>

    </div>
  );
}

// Main App Component
function App() {
  return (
    <>
      <header className="header">
        <h1>Developer Profiles</h1>
        <p>Meet Our Professional Developers</p>
      </header>

      <main className="profiles-container">
        {developers.map((developer) => (
          <ProfileCard
            key={developer.id}
            developer={developer}
          />
        ))}
      </main>

      {/* JSX Expression Example */}
      <footer className="footer">
        <p>
          Example: {name} is a {profession}
          with {experience} years of experience.
        </p>
      </footer>
    </>
  );
}

export default App;
