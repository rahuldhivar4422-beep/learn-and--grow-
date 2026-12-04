export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
        background: "#f8fafc",
        color: "#0f172a",
      }}
    >
      <header
        style={{
          background: "#ffffff",
          borderBottom: "1px solid #e2e8f0",
          padding: "18px 6%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
        }}
      >
        <div
          style={{
            fontSize: "25px",
            fontWeight: "800",
            color: "#2563eb",
          }}
        >
          LEARN & GROW
        </div>

        <nav
          style={{
            display: "flex",
            gap: "25px",
            alignItems: "center",
          }}
        >
          <a href="#" style={{ color: "#334155", textDecoration: "none" }}>
            Home
          </a>
          <a href="#courses" style={{ color: "#334155", textDecoration: "none" }}>
            Courses
          </a>
          <a href="#about" style={{ color: "#334155", textDecoration: "none" }}>
            About
          </a>
          <a href="#contact" style={{ color: "#334155", textDecoration: "none" }}>
            Contact
          </a>

          <button
            style={{
              background: "#2563eb",
              color: "#ffffff",
              border: "none",
              borderRadius: "10px",
              padding: "12px 22px",
              fontSize: "16px",
              fontWeight: "600",
            }}
          >
            Login
          </button>
        </nav>
      </header>

      <section
        style={{
          textAlign: "center",
          padding: "90px 6% 70px",
          background:
            "linear-gradient(135deg, #eff6ff 0%, #ffffff 50%, #f0fdf4 100%)",
        }}
      >
        <p
          style={{
            color: "#2563eb",
            fontSize: "18px",
            fontWeight: "700",
            letterSpacing: "2px",
          }}
        >
          WELCOME TO
        </p>

        <h1
          style={{
            fontSize: "clamp(42px, 8vw, 76px)",
            margin: "15px 0",
            fontWeight: "900",
            letterSpacing: "-2px",
          }}
        >
          LEARN & GROW
        </h1>

        <h2
          style={{
            fontSize: "clamp(24px, 4vw, 38px)",
            fontWeight: "600",
            margin: "15px 0 25px",
          }}
        >
          Learn, Grow and Be Liberated 📚✨🕊️
        </h2>

        <p
          style={{
            maxWidth: "750px",
            margin: "0 auto",
            fontSize: "18px",
            lineHeight: "1.8",
            color: "#475569",
          }}
        >
          A simple and structured learning platform where students can learn
          concepts, access notes, complete homework, practice quizzes, and
          track their learning progress.
        </p>

        <div
          style={{
            marginTop: "35px",
            display: "flex",
            justifyContent: "center",
            gap: "15px",
            flexWrap: "wrap",
          }}
        >
          <button
            style={{
              background: "#2563eb",
              color: "#ffffff",
              border: "none",
              borderRadius: "12px",
              padding: "16px 30px",
              fontSize: "17px",
              fontWeight: "700",
            }}
          >
            Explore Courses
          </button>

          <button
            style={{
              background: "#ffffff",
              color: "#2563eb",
              border: "2px solid #2563eb",
              borderRadius: "12px",
              padding: "14px 30px",
              fontSize: "17px",
              fontWeight: "700",
            }}
          >
            Student Login
          </button>
        </div>
      </section>

      <section
        id="courses"
        style={{
          padding: "70px 6%",
          background: "#ffffff",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "36px", marginBottom: "15px" }}>
          Everything Students Need
        </h2>

        <p style={{ color: "#64748b", fontSize: "17px" }}>
          Learn systematically. Practice regularly. Track your progress.
        </p>

        <div
          style={{
            marginTop: "40px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "22px",
            maxWidth: "1100px",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          {[
            ["📚", "Courses", "Structured learning for every subject."],
            ["🎥", "Lectures", "Concept-focused lessons and explanations."],
            ["📝", "Notes & Homework", "Study material and regular practice."],
            ["🧠", "Quizzes & Tests", "Practice and check your understanding."],
          ].map(([icon, title, description]) => (
            <div
              key={title}
              style={{
                padding: "28px 20px",
                border: "1px solid #e2e8f0",
                borderRadius: "18px",
                background: "#f8fafc",
              }}
            >
              <div style={{ fontSize: "40px" }}>{icon}</div>
              <h3 style={{ fontSize: "22px", margin: "15px 0 10px" }}>
                {title}
              </h3>
              <p style={{ color: "#64748b", lineHeight: "1.6" }}>
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="about"
        style={{
          padding: "70px 6%",
          textAlign: "center",
          background: "#f1f5f9",
        }}
      >
        <h2 style={{ fontSize: "36px" }}>Our Vision</h2>

        <p
          style={{
            maxWidth: "750px",
            margin: "20px auto",
            color: "#475569",
            fontSize: "18px",
            lineHeight: "1.8",
          }}
        >
          LEARN & GROW is being built as a complete digital learning space
          where teaching, learning resources, practice, assessment, and
          progress can exist in one organized platform.
        </p>
      </section>

      <footer
        id="contact"
        style={{
          padding: "30px 6%",
          textAlign: "center",
          background: "#0f172a",
          color: "#ffffff",
        }}
      >
        <p>© 2026 LEARN & GROW. All rights reserved.</p>
        <p style={{ color: "#94a3b8" }}>
          Learn, Grow and Be Liberated 📚✨🕊️
        </p>
      </footer>
    </main>
  );
}
