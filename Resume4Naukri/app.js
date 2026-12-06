const form = document.querySelector("#resume-form");
const preview = document.querySelector("#resume-preview");
const templateSelect = document.querySelector("#template-select");
const paymentNote = document.querySelector("#payment-note");
const storageKey = "resume4naukri-draft-v1";
let selectedPlan = "basic";
let lastGeneratedSummary = "";
let photoPreviewUrl = "";

const roleSummaryLibrary = [
  { match: ["python"], label: "Python Programmer", lines: [
    "Entry-level Python programmer interested in practical software development.",
    "Building Python knowledge through regular coding practice and small projects.",
    "Enjoys breaking requirements into clear, manageable programming steps.",
    "Interested in automation, data handling, and useful application features.",
    "Values readable code, accuracy, and thoughtful problem solving.",
    "Open to learning tools, feedback, and established team workflows.",
    "Personal projects can demonstrate skills, curiosity, and steady progress.",
    "Seeking an opportunity to contribute and grow as a Python programmer."
  ] },
  { match: ["data analyst", "data analytics", "business analyst"], label: "Data Analyst", lines: [
    "Entry-level data analyst candidate interested in turning data into useful insights.",
    "Building skills in spreadsheets, SQL, and clear data presentation.",
    "Enjoys checking information carefully before drawing conclusions.",
    "Interested in dashboards, reporting, and answering business questions.",
    "Approaches analysis with curiosity, structure, and attention to detail.",
    "Can explain findings in simple language for different audiences.",
    "Projects can show practical analysis and a willingness to learn.",
    "Seeking a role to support informed decisions and keep developing."
  ] },
  { match: ["sql", "database"], label: "SQL Developer", lines: [
    "Entry-level SQL developer candidate focused on reliable data work.",
    "Building knowledge of queries, tables, joins, and database fundamentals.",
    "Interested in retrieving and organizing information for real business needs.",
    "Pays attention to accuracy, clear naming, and careful validation.",
    "Enjoys investigating data questions with a step-by-step approach.",
    "Open to learning database tools and team coding practices.",
    "Practice projects can demonstrate query logic and steady improvement.",
    "Seeking an opportunity to contribute and grow in database development."
  ] },
  { match: ["frontend", "front-end", "web developer", "web designer"], label: "Web Developer", lines: [
    "Entry-level web developer candidate interested in useful digital experiences.",
    "Building skills in HTML, CSS, JavaScript, and responsive layouts.",
    "Enjoys turning design ideas into clear, accessible web pages.",
    "Pays attention to details across desktop and mobile screens.",
    "Interested in clean structure, helpful interactions, and fast pages.",
    "Open to feedback and learning modern web development practices.",
    "Projects can show practical ability and care for the user experience.",
    "Seeking a role to contribute and grow as a web developer."
  ] },
  { match: ["full stack", "full-stack"], label: "Full-Stack Developer", lines: [
    "Entry-level full-stack developer candidate interested in complete web applications.",
    "Building understanding of both browser interfaces and server-side logic.",
    "Enjoys connecting user needs with practical technical solutions.",
    "Interested in APIs, databases, and clear application workflows.",
    "Values readable code, reliable behavior, and careful testing.",
    "Open to learning tools across the development stack.",
    "Projects can demonstrate curiosity and end-to-end problem solving.",
    "Seeking an opportunity to contribute and grow in full-stack development."
  ] },
  { match: ["software developer", "software engineer", "programmer"], label: "Software Developer", lines: [
    "Entry-level software developer candidate focused on practical problem solving.",
    "Builds programming knowledge through consistent practice and personal projects.",
    "Enjoys turning clear requirements into reliable software features.",
    "Interested in maintainable code, testing, and useful product improvements.",
    "Works through technical challenges with patience and structured thinking.",
    "Open to feedback and collaboration with developers and stakeholders.",
    "Projects can highlight learning, initiative, and technical interests.",
    "Seeking a role to contribute and develop as a software professional."
  ] },
  { match: ["java"], label: "Java Developer", lines: [
    "Entry-level Java developer candidate interested in dependable software systems.",
    "Building knowledge of Java syntax, object-oriented ideas, and problem solving.",
    "Enjoys writing organized code for clearly defined requirements.",
    "Interested in application development, APIs, and database-connected software.",
    "Values readable code, testing, and continuous improvement.",
    "Open to learning frameworks and established development workflows.",
    "Practice projects can demonstrate Java skills and steady progress.",
    "Seeking an opportunity to contribute and grow as a Java developer."
  ] },
  { match: ["accountant", "accounting", "accounts executive"], label: "Accountant", lines: [
    "Entry-level accounting candidate interested in accurate financial record keeping.",
    "Builds familiarity with bookkeeping, documentation, and routine account tasks.",
    "Approaches figures carefully and checks work for consistency.",
    "Interested in supporting reconciliations, invoices, and financial reports.",
    "Values confidentiality, organization, and responsible handling of records.",
    "Open to learning accounting software and company procedures.",
    "Coursework and practice tasks can show preparation for the role.",
    "Seeking an opportunity to contribute and grow in accounting."
  ] },
  { match: ["customer support", "customer service", "support executive"], label: "Customer Support", lines: [
    "Customer support candidate focused on clear and respectful communication.",
    "Enjoys listening carefully and understanding what a customer needs.",
    "Aims to explain information in a calm, straightforward way.",
    "Interested in resolving questions and keeping accurate service notes.",
    "Values patience, empathy, and consistent follow-through.",
    "Open to learning support tools, products, and escalation processes.",
    "Can contribute a helpful attitude in team-based service environments.",
    "Seeking a role to support customers and keep building service skills."
  ] },
  { match: ["sales", "business development"], label: "Sales Executive", lines: [
    "Sales candidate interested in understanding customer needs and offering suitable solutions.",
    "Comfortable communicating clearly and building professional relationships.",
    "Interested in product learning, follow-ups, and organized lead management.",
    "Approaches conversations with curiosity and a customer-first mindset.",
    "Values reliability, preparation, and consistent follow-through.",
    "Open to learning sales tools, targets, and team processes.",
    "Projects or activities can demonstrate initiative and communication skills.",
    "Seeking an opportunity to contribute and grow in a sales role."
  ] },
  { match: ["digital marketing", "marketing", "seo", "social media"], label: "Digital Marketer", lines: [
    "Entry-level digital marketing candidate interested in audience-focused communication.",
    "Building knowledge of content, social platforms, and campaign fundamentals.",
    "Enjoys creating clear messages for a defined audience.",
    "Interested in SEO, campaign reporting, and learning from performance data.",
    "Values thoughtful research, consistency, and responsible brand communication.",
    "Open to learning marketing tools and adapting to changing platforms.",
    "Sample work can demonstrate writing, creativity, and practical learning.",
    "Seeking a role to contribute and grow in digital marketing."
  ] },
  { match: ["teacher", "tutor", "educator"], label: "Teacher", lines: [
    "Teaching candidate interested in helping learners build confidence and understanding.",
    "Values clear explanations, patience, and a supportive classroom environment.",
    "Interested in planning lessons around learner needs and learning goals.",
    "Encourages questions, participation, and steady progress.",
    "Pays attention to preparation, feedback, and classroom organization.",
    "Open to learning new teaching methods and school processes.",
    "Coursework or practice teaching can highlight subject preparation.",
    "Seeking an opportunity to support learners and grow as an educator."
  ] },
  { match: ["graphic designer", "visual designer", "ui/ux", "ui ux", "ux designer"], label: "Designer", lines: [
    "Design candidate interested in creating clear and useful visual experiences.",
    "Enjoys exploring layout, typography, color, and visual hierarchy.",
    "Interested in understanding the audience before shaping a design.",
    "Values thoughtful details, accessibility, and consistency across screens.",
    "Open to feedback and refining ideas through iteration.",
    "Portfolio projects can show process, decisions, and visual range.",
    "Comfortable learning tools that support collaborative design work.",
    "Seeking a role to contribute and grow as a designer."
  ] },
  { match: ["mechanical engineer", "mechanical technician"], label: "Mechanical Engineer", lines: [
    "Mechanical engineering candidate interested in practical design and production work.",
    "Builds knowledge of engineering principles through study and applied tasks.",
    "Enjoys understanding how components work together in a system.",
    "Pays attention to measurements, safety, and technical documentation.",
    "Interested in design, maintenance, quality, or manufacturing processes.",
    "Open to learning industry tools and standard procedures.",
    "Projects or training can demonstrate technical curiosity and preparation.",
    "Seeking an opportunity to contribute and grow in engineering."
  ] }
];

function makeRoleSummary(title, yearsExperience = "") {
  const normalized = title.trim().toLowerCase();
  if (!normalized) return null;
  const profile = roleSummaryLibrary.find(item => item.match.some(term => normalized.includes(term)));
  const cleanTitle = title.trim();
  const lines = profile ? profile.lines : [
    `${cleanTitle} focused on delivering clear, reliable work.`,
    "Brings an organized approach to responsibilities and details.",
    "Values practical problem solving and clear communication.",
    "Adapts strengths and relevant experience to team priorities."
  ];
  const professionalLines = lines
    .map(line => line.replace(/^Entry-level\s+/i, ""))
    .map(line => line.replace(/ candidate interested in /i, " focused on "))
    .map(line => line.replace(/ candidate focused on /i, " focused on "))
    .filter(line => !/building|coursework|projects can demonstrate|practice projects|seeking an opportunity|open to learning|preparing for/i.test(line))
    .slice(0, 4);
  const experienceLead = Number(yearsExperience) > 0
    ? `${Number(yearsExperience)} ${Number(yearsExperience) === 1 ? "year" : "years"} of experience in ${cleanTitle}.`
    : "";
  return [experienceLead, ...professionalLines].filter(Boolean).join(" ");
}

function generateRoleSummary(force = false) {
  const summaryField = form.elements.namedItem("summary");
  const role = form.elements.namedItem("role").value;
  if (!role.trim()) {
    document.querySelector("#summary-status").textContent = "Enter a job title first.";
    return;
  }
  if (!force && summaryField.value.trim() && summaryField.value !== lastGeneratedSummary) return;
  if (force && summaryField.value.trim() && summaryField.value !== lastGeneratedSummary && !window.confirm("Replace your current summary with a new role-based draft? You can edit it again afterward.")) return;
  lastGeneratedSummary = makeRoleSummary(role, form.elements.namedItem("years_experience").value);
  summaryField.value = lastGeneratedSummary;
  document.querySelector("#summary-status").textContent = `Paragraph draft for “${role.trim()}” — review and personalize it.`;
  updatePreview();
}

function valuesFromForm() {
  return Object.fromEntries([...new FormData(form).entries()].filter(([, value]) => typeof value === "string"));
}

function setText(selector, value, fallback = "") {
  const node = preview.querySelector(selector);
  if (node) node.textContent = value.trim() || fallback;
}

function fillLines(selector, value, fallback) {
  const node = preview.querySelector(selector);
  if (!node) return;
  node.replaceChildren();
  const lines = value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  (lines.length ? lines : [fallback]).forEach(line => {
    const item = document.createElement("p");
    item.textContent = line;
    node.append(item);
  });
}

function updatePreview() {
  const data = valuesFromForm();
  setText('[data-out="name"]', data.name, "Your name");
  setText('[data-out="role"]', data.role.toUpperCase(), "YOUR JOB TITLE");
  setText('[data-out="email"]', data.email);
  setText('[data-out="phone"]', data.phone);
  setText('[data-out="location"]', data.location);
  const photo = document.querySelector("#preview-photo");
  photo.hidden = !photoPreviewUrl;
  if (photoPreviewUrl) photo.src = photoPreviewUrl;
  const fullSummary = [data.summary, data.summary_extra].map(item => item.trim()).filter(Boolean).join(" ");
  setText('[data-out="summary"]', fullSummary, "Your tailored professional summary will appear here.");
  fillLines('[data-out="experience"]', data.experience, "Add a project, internship, or work experience.");
  fillLines('[data-out="education"]', data.education, "Add your qualification, institute, and year.");

  const skillNode = preview.querySelector('[data-out="skills"]');
  skillNode.replaceChildren();
  const skills = data.skills.split(",").map(skill => skill.trim()).filter(Boolean);
  (skills.length ? skills : ["Your skills"]).forEach(skill => {
    const chip = document.createElement("span");
    chip.textContent = skill;
    skillNode.append(chip);
  });

  [["links", data.links], ["certificates", data.certificates], ["languages", data.languages]].forEach(([key, value]) => {
    const block = preview.querySelector(`[data-block="${key}"]`);
    block.classList.toggle("is-empty", !value.trim());
    if (key === "certificates") fillLines(`[data-out="${key}"]`, value, "");
    else setText(`[data-out="${key}"]`, value);
  });

  try { localStorage.setItem(storageKey, JSON.stringify(data)); } catch { /* Storage can be disabled by the browser. */ }
}

document.querySelector("#photo-input").addEventListener("change", event => {
  const file = event.target.files[0];
  if (!file) {
    photoPreviewUrl = "";
    updatePreview();
    return;
  }
  if (!file.type.startsWith("image/")) {
    window.alert("Please choose an image file.");
    event.target.value = "";
    return;
  }
  if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl);
  photoPreviewUrl = URL.createObjectURL(file);
  updatePreview();
});

function choosePlan(plan) {
  selectedPlan = plan;
  const amount = plan === "premium" ? "₹49" : "₹1";
  paymentNote.textContent = `${plan === "premium" ? "Premium includes all three styles" : "Basic includes the Clear style"}. Payment setup is not connected yet, so this preview will not charge you. The planned price is ${amount}, one time.`;
  if (plan === "basic" && ["editorial", "bold"].includes(templateSelect.value)) {
    templateSelect.value = "basic";
    preview.className = "resume-preview template-basic";
  }
}

form.addEventListener("input", updatePreview);
form.elements.namedItem("role").addEventListener("blur", () => generateRoleSummary());
document.querySelector("#generate-summary").addEventListener("click", () => generateRoleSummary(true));
document.querySelector("#preview-button").addEventListener("click", () => {
  updatePreview();
  preview.scrollIntoView({ behavior: "smooth", block: "center" });
});

document.querySelectorAll("[data-plan]").forEach(link => {
  link.addEventListener("click", () => choosePlan(link.dataset.plan));
});

templateSelect.addEventListener("change", () => {
  const style = templateSelect.value;
  preview.className = `resume-preview template-${style}`;
  if (style !== "basic") choosePlan("premium");
  else choosePlan("basic");
});

document.querySelector("#download-button").addEventListener("click", async event => {
  const button = event.currentTarget;
  button.disabled = true;
  paymentNote.textContent = "Connecting to Razorpay Test Mode…";
  try {
    const orderResponse = await fetch("/api/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: selectedPlan })
    });
    const order = await orderResponse.json();
    if (!orderResponse.ok) throw new Error(order.error || "Could not start checkout.");
    await loadRazorpayCheckout();

    const checkout = new Razorpay({
      key: order.keyId,
      amount: order.amount,
      currency: order.currency,
      name: "Resume4Naukri",
      description: `${selectedPlan === "premium" ? "Premium" : "Basic"} resume PDF`,
      order_id: order.orderId,
      prefill: {
        name: form.elements.namedItem("name").value.trim(),
        email: form.elements.namedItem("email").value.trim(),
        contact: form.elements.namedItem("phone").value.trim()
      },
      theme: { color: "#17172e" },
      handler: async result => {
        paymentNote.textContent = "Verifying payment with the server…";
        try {
          const verifyResponse = await fetch("/api/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              orderId: result.razorpay_order_id,
              paymentId: result.razorpay_payment_id,
              signature: result.razorpay_signature,
              plan: selectedPlan
            })
          });
          const verification = await verifyResponse.json();
          if (!verifyResponse.ok || !verification.verified) throw new Error(verification.error || "Payment verification failed.");
          paymentNote.textContent = "Test payment verified. The print dialog will open so you can choose Save as PDF.";
          window.print();
        } catch (error) {
          paymentNote.textContent = `${error.message} Please check the Razorpay Test Mode payment record.`;
        }
      },
      modal: { ondismiss: () => { paymentNote.textContent = "Checkout closed. No resume PDF was prepared."; } }
    });
    checkout.open();
  } catch (error) {
    paymentNote.textContent = `${error.message} Check that this site is deployed with its payment functions and Test Mode secrets.`;
  } finally {
    button.disabled = false;
    paymentNote.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
});

function loadRazorpayCheckout() {
  if (window.Razorpay) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = resolve;
    script.onerror = () => reject(new Error("Razorpay Checkout could not be loaded."));
    document.head.append(script);
  });
}

document.querySelector("#print-preview").addEventListener("click", () => window.print());

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
  if (saved) {
    Object.entries(saved).forEach(([key, value]) => {
      const field = form.elements.namedItem(key);
      if (field) field.value = value;
    });
  }
} catch { /* Ignore an unavailable or invalid local draft. */ }

updatePreview();
