import React, { useState } from 'react';
import './App.css';

const INITIAL_JOBS = [
  { id: 1, title: "Frontend Developer", company: "Zolo Tech", location: "Bangalore", salary: "₹8-12 LPA", category: "Tech", type: "Remote", description: "Build and maintain user-facing features using React. You will work closely with our design team to ship accessible, pixel-perfect interfaces. Strong knowledge of HTML, CSS, and JavaScript required." },
  { id: 2, title: "Product Manager", company: "FinEdge", location: "Mumbai", salary: "₹15-20 LPA", category: "Management", type: "Hybrid", description: "Define product roadmaps, work with engineering teams, and drive OKRs. 3+ years of PM experience in fintech preferred. Strong analytical and communication skills are a must." },
  { id: 3, title: "UI/UX Designer", company: "Designly", location: "Remote", salary: "₹6-9 LPA", category: "Design", type: "Remote", description: "Create wireframes, prototypes, and final designs for web and mobile products. Proficiency in Figma required. A solid portfolio is essential." },
  { id: 4, title: "Backend Engineer", company: "CloudBase", location: "Hyderabad", salary: "₹12-18 LPA", category: "Tech", type: "Onsite", description: "Design and maintain scalable REST APIs using Node.js and PostgreSQL. Experience with microservices architecture is a plus." },
  { id: 5, title: "Data Analyst", company: "Insightify", location: "Chennai", salary: "₹7-11 LPA", category: "Data", type: "Hybrid", description: "Analyse business data using Python and SQL. Create dashboards in Tableau or Power BI. Communicate findings clearly to non-technical stakeholders." },
  { id: 6, title: "Marketing Intern", company: "BrandCo", location: "Delhi", salary: "₹15-25k/mo", category: "Marketing", type: "Onsite", description: "Assist with social media management, email campaigns, and content creation. Freshers welcome. Good writing skills required." },
];

const CATEGORIES = ["All", "Tech", "Design", "Management", "Data", "Marketing"];
const TYPES = ["All", "Remote", "Hybrid", "Onsite"];

function Navbar({ page, setPage, user }) {
  return (
    <nav className="navbar">
      <div className="nav-logo" onClick={() => setPage("home")}>HireHub</div>
      <div className="nav-links">
        <button className={`nav-btn ${page === "jobs" ? "active" : ""}`} onClick={() => setPage("jobs")}>Browse Jobs</button>
        <button className={`nav-btn ${page === "post" ? "active" : ""}`} onClick={() => setPage("post")}>Post a Job</button>
        <button className={`nav-btn ${page === "dashboard" ? "active" : ""}`} onClick={() => setPage("dashboard")}>Dashboard</button>
        <button className={`nav-btn cta ${page === "login" ? "active" : ""}`} onClick={() => setPage("login")}>
          {user ? user.name.split(" ")[0] : "Login"}
        </button>
      </div>
    </nav>
  );
}


function Home({ setPage }) {
  const [q, setQ] = useState("");

  function handleSearch(e) {
    e.preventDefault();
    setPage("jobs");
  }

  return (
    <div className="page">
      <div className="hero">
        <h1>Find work that<br />actually excites you.</h1>
        <p>Browse curated jobs. Apply in one click. Land your next role.</p>
        <form className="search-bar" onSubmit={handleSearch}>
          <input
            placeholder="Search job title…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
        <div className="stats">
          <div><div className="stat-num">6+</div><div className="stat-lbl">Open Roles</div></div>
          <div><div className="stat-num">5+</div><div className="stat-lbl">Companies</div></div>
          <div><div className="stat-num">3</div><div className="stat-lbl">Work Types</div></div>
        </div>
      </div>
    </div>
  );
}

function JobCard({ job, appliedIds, apply, openJob }) {
  const done = appliedIds.includes(job.id);
  return (
    <div className="job-card">
      <div className="job-info" onClick={() => openJob(job)}>
        <h3>{job.title}</h3>
        <div className="job-meta">{job.company} · {job.location}</div>
        <div className="job-tags">
          <span className="tag">{job.category}</span>
          <span className={`tag ${job.type === "Remote" ? "remote" : ""}`}>{job.type}</span>
        </div>
      </div>
      <div className="job-right">
        <div className="salary">{job.salary}</div>
        <button
          className={`apply-btn ${done ? "applied" : ""}`}
          onClick={(e) => { e.stopPropagation(); apply(job.id); }}
        >
          {done ? "✓ Applied" : "Apply"}
        </button>
      </div>
    </div>
  );
}

function Jobs({ jobs, appliedIds, apply, openJob }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [typ, setTyp] = useState("All");

  const filtered = jobs.filter((j) => {
    const matchQ = j.title.toLowerCase().includes(q.toLowerCase()) || j.company.toLowerCase().includes(q.toLowerCase());
    const matchCat = cat === "All" || j.category === cat;
    const matchTyp = typ === "All" || j.type === typ;
    return matchQ && matchCat && matchTyp;
  });

  return (
    <div className="page">
      <div className="filters">
        <input placeholder="Search jobs…" value={q} onChange={(e) => setQ(e.target.value)} />
        {CATEGORIES.map((c) => (
          <button key={c} className={`filter-btn ${cat === c ? "active" : ""}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="filters" style={{ marginBottom: "20px" }}>
        {TYPES.map((t) => (
          <button key={t} className={`filter-btn ${typ === t ? "active" : ""}`} onClick={() => setTyp(t)}>{t}</button>
        ))}
      </div>
      {filtered.length === 0
        ? <div className="no-results">No jobs match your search.</div>
        : <div className="job-grid">
            {filtered.map((job) => (
              <JobCard key={job.id} job={job} appliedIds={appliedIds} apply={apply} openJob={openJob} />
            ))}
          </div>
      }
    </div>
  );
}

function Detail({ job, appliedIds, apply, goBack }) {
  if (!job) return null;
  const done = appliedIds.includes(job.id);
  return (
    <div className="page">
      <button className="back-btn" onClick={goBack}>← Back to Jobs</button>
      <div className="detail-card">
        <div className="detail-header">
          <h2>{job.title}</h2>
          <div className="meta">{job.company} · {job.location}</div>
          <div className="job-tags">
            <span className="tag">{job.category}</span>
            <span className={`tag ${job.type === "Remote" ? "remote" : ""}`}>{job.type}</span>
          </div>
        </div>
        <div className="detail-section">
          <h4>Salary</h4>
          <p>{job.salary}</p>
        </div>
        <div className="detail-section">
          <h4>About the Role</h4>
          <p>{job.description}</p>
        </div>
        <button
          className={`detail-apply-btn ${done ? "applied" : ""}`}
          onClick={() => apply(job.id)}
        >
          {done ? "✓ Applied" : "Apply Now"}
        </button>
      </div>
    </div>
  );
}

function PostJob({ jobs, setJobs, setPage }) {
  const [form, setForm] = useState({ title: "", company: "", location: "", salary: "", category: "Tech", type: "Remote", description: "" });
  const [success, setSuccess] = useState(false);

  function update(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title || !form.company) return;
    const newJob = { ...form, id: Date.now() };
    setJobs((prev) => [newJob, ...prev]);
    setSuccess(true);
    setForm({ title: "", company: "", location: "", salary: "", category: "Tech", type: "Remote", description: "" });
    setTimeout(() => setSuccess(false), 4000);
  }

  return (
    <div className="page">
      <div className="form-card">
        <h2>Post a Job</h2>
        {success && <div className="success-msg">✓ Job posted! It's now live on the listings.</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Job Title</label>
            <input type="text" placeholder="e.g. Frontend Developer" value={form.title} onChange={(e) => update("title", e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Company</label>
            <input type="text" placeholder="e.g. Acme Corp" value={form.company} onChange={(e) => update("company", e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Location</label>
            <input type="text" placeholder="e.g. Bangalore / Remote" value={form.location} onChange={(e) => update("location", e.target.value)} />
          </div>
          <div className="form-group">
            <label>Salary</label>
            <input type="text" placeholder="e.g. ₹10-15 LPA" value={form.salary} onChange={(e) => update("salary", e.target.value)} />
          </div>
          <div className="form-group">
            <label>Category</label>
            <select value={form.category} onChange={(e) => update("category", e.target.value)}>
              {["Tech", "Design", "Management", "Data", "Marketing"].map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Work Type</label>
            <select value={form.type} onChange={(e) => update("type", e.target.value)}>
              {["Remote", "Hybrid", "Onsite"].map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea placeholder="Describe the role and requirements…" value={form.description} onChange={(e) => update("description", e.target.value)} />
          </div>
          <button type="submit" className="submit-btn">Post Job</button>
        </form>
      </div>
    </div>
  );
}

function Dashboard({ jobs, appliedIds }) {
  const applied = jobs.filter((j) => appliedIds.includes(j.id));
  return (
    <div className="page">
      <div className="section-title">My Dashboard</div>
      <div className="section-sub">{applied.length} application{applied.length !== 1 ? "s" : ""} so far</div>
      {applied.length === 0
        ? <div className="empty-state">You haven't applied to any jobs yet. Browse listings and hit Apply!</div>
        : applied.map((j) => (
            <div className="applied-card" key={j.id}>
              <div>
                <h4>{j.title}</h4>
                <p>{j.company} · {j.location}</p>
              </div>
              <span className="badge">Applied</span>
            </div>
          ))
      }
    </div>
  );
}

function Login({ user, setUser, setPage }) {
  const [form, setForm] = useState({ name: "", email: "", pass: "" });

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setUser({ name: form.name, email: form.email });
    setPage("dashboard");
  }

  function logout() {
    setUser(null);
  }

  return (
    <div className="login-wrap">
      <div className="login-card">
        {user ? (
          <div className="login-user-display">
            <div className="avatar">{user.name[0].toUpperCase()}</div>
            <div style={{ fontWeight: 600, fontSize: "16px" }}>{user.name}</div>
            <div style={{ color: "var(--muted)", fontSize: "13px", marginTop: "4px" }}>{user.email}</div>
            <br />
            <button className="logout-btn" onClick={logout}>Log out</button>
          </div>
        ) : (
          <>
            <h2>Welcome back</h2>
            <p>Sign in to track your applications.</p>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} required />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password" placeholder="••••••••" value={form.pass} onChange={(e) => setForm((f) => ({ ...f, pass: e.target.value }))} />
              </div>
              <button type="submit" className="submit-btn">Sign In</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

function App() {
  const [page, setPage] = useState("home");
  const [selectedJob, setSelectedJob] = useState(null);
  const [appliedIds, setAppliedIds] = useState([]);
  const [user, setUser] = useState(null);
  const [jobs, setJobs] = useState(INITIAL_JOBS);

  function apply(id) {
    if (!user) { setPage("login"); return; }
    if (!appliedIds.includes(id)) setAppliedIds((prev) => [...prev, id]);
  }

  function openJob(job) { setSelectedJob(job); setPage("detail"); }
  function goBack() { setPage("jobs"); setSelectedJob(null); }

  return (
    <>
      <Navbar page={page} setPage={setPage} user={user} />
      {page === "home"      && <Home setPage={setPage} />}
      {page === "jobs"      && <Jobs jobs={jobs} appliedIds={appliedIds} apply={apply} openJob={openJob} />}
      {page === "detail"    && <Detail job={selectedJob} appliedIds={appliedIds} apply={apply} goBack={goBack} />}
      {page === "post"      && <PostJob jobs={jobs} setJobs={setJobs} setPage={setPage} />}
      {page === "dashboard" && <Dashboard jobs={jobs} appliedIds={appliedIds} />}
      {page === "login"     && <Login user={user} setUser={setUser} setPage={setPage} />}
    </>
  );
}

export default App;
