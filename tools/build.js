// Generates the static Tupitheta pages. Edit content here, then run: node tools/build.js
const fs = require('fs');
const path = require('path');
const out = process.argv[2] || path.join(__dirname, '..');

const WA_NUM = '263771116216';
const WA = (msg) => `https://wa.me/${WA_NUM}?text=${encodeURIComponent(msg)}`;
const FORM = 'https://forms.gle/A3jJinfyP5EBayRC7';
const EMAIL = 'tupitheta@gmail.com';
const IG = 'https://www.instagram.com/tupitheta/';
const SITE = 'https://tupitheta.github.io';

const icon = {
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3c-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  form: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>',
};

const nav = (current) => {
  const item = (href, label) =>
    `<li><a href="${href}"${current === href ? ' aria-current="page"' : ''}>${label}</a></li>`;
  return `<a class="skip" href="#main">Skip to content</a>
<nav class="nav" aria-label="Main">
  <div class="wrap nav__inner">
    <a class="brand" href="index.html" aria-label="Tupitheta home">
      <span class="brand__pi" aria-hidden="true">π</span>
      <span class="brand__text"><span class="brand__name">TUPITHETA</span><span class="brand__tag">Concepts explained clearer.</span></span>
    </a>
    <button class="nav__toggle" aria-label="Menu" aria-expanded="false" aria-controls="nav-links">☰</button>
    <ul class="nav__links" id="nav-links">
      ${item('index.html', 'Home')}
      ${item('courses.html', 'Courses')}
      ${item('about.html', 'About')}
      ${item('contact.html', 'Contact')}
      <li class="nav__cta"><a class="btn btn--gold btn--sm" href="${FORM}" target="_blank" rel="noopener">Free pilot lesson</a></li>
    </ul>
  </div>
</nav>`;
};

const cta = `<section class="cta">
  <div class="wrap cta__inner">
    <div>
      <h2>Your success is <em>our goal.</em></h2>
      <p>Your first lesson is free. Let's see if we're the right fit.</p>
    </div>
    <div class="cta__actions">
      <a class="btn btn--gold" href="${FORM}" target="_blank" rel="noopener">Sign up →</a>
      <a class="btn btn--line btn--on-dark" href="${WA('Hi Tupitheta! I would like to book a free pilot lesson.')}" target="_blank" rel="noopener">${icon.wa} WhatsApp us</a>
    </div>
  </div>
</section>`;

const footer = `<footer class="footer">
  <div class="wrap footer__inner">
    <a class="brand" href="index.html" aria-label="Tupitheta home">
      <span class="brand__pi" aria-hidden="true">π</span>
      <span class="brand__text"><span class="brand__name">TUPITHETA</span><span class="brand__tag">Think about it!</span></span>
    </a>
    <ul class="footer__links">
      <li><a href="courses.html">Courses</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="contact.html">Contact</a></li>
      <li><a href="${IG}" target="_blank" rel="noopener">@tupitheta</a></li>
    </ul>
    <small>© <span data-year>2026</span> The Tupitheta Tutoring Group</small>
  </div>
</footer>`;

const page = ({ file, title, desc, body }) => {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <meta name="theme-color" content="#181818">
  <link rel="canonical" href="${SITE}/${file === 'index.html' ? '' : file}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:image" content="${SITE}/preview.png">
  <meta property="og:url" content="${SITE}/${file === 'index.html' ? '' : file}">
  <meta property="og:type" content="website">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Oswald:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/site.css">
  <script src="js/site.js" defer></script>
</head>
<body>
${nav(file)}
<main id="main">
${body}
</main>
${cta}
${footer}
</body>
</html>
`;
  fs.writeFileSync(path.join(out, file), html);
};

const symbols = (list) => `<div class="band__symbols" aria-hidden="true">${list
  .map(([s, top, left, delay, cls]) => `<span${cls ? ` class="${cls}"` : ''} style="top:${top}%;left:${left}%;animation-delay:${delay}s">${s}</span>`)
  .join('')}</div>`;

/* ---------------- Course data ---------------- */
const courses = [
  {
    id: 'a-level-maths',
    badges: ['Open now', 'Most popular'],
    title: 'AS & A Level Mathematics',
    desc: 'Pure Mathematics, Statistics and Mechanics, built up from first principles so that every method makes sense before it is drilled. We work through past papers mark by mark, so you learn exactly what examiners reward.',
    topics: ['Calculus', 'Algebra & functions', 'Trigonometry', 'Statistics', 'Mechanics', 'Past-paper practice'],
    specs: [
      ['Syllabus', 'Cambridge (CIE) 9709'],
      ['Level', 'AS, A2 or full A Level'],
      ['Format', '1-on-1, in person or online'],
      ['Online via', 'Google Meet + whiteboard'],
      ['Schedule', 'Arranged around you'],
      ['For examination', 'May/June & Oct/Nov series'],
      ['First lesson', 'Free pilot lesson'],
      ['Fee', 'On enquiry'],
    ],
    wa: 'Hi Tupitheta! I have a question about AS & A Level Mathematics.',
  },
  {
    id: 'computer-science',
    badges: ['Open now'],
    title: 'AS & A Level Computer Science',
    desc: 'From algorithms and data structures to system architecture. Theory papers are taught alongside hands-on programming, so you learn to think in solutions, not just memorise definitions.',
    topics: ['Algorithms', 'Pseudocode & programming', 'OOP', 'Data structures', 'Computer systems', 'Theory'],
    specs: [
      ['Syllabus', 'Cambridge (CIE) 9618'],
      ['Level', 'AS, A2 or full A Level'],
      ['Format', '1-on-1, in person or online'],
      ['Online via', 'Google Meet + screen share'],
      ['Schedule', 'Arranged around you'],
      ['For examination', 'May/June & Oct/Nov series'],
      ['First lesson', 'Free pilot lesson'],
      ['Fee', 'On enquiry'],
    ],
    wa: 'Hi Tupitheta! I have a question about AS & A Level Computer Science.',
  },
  {
    id: 'sat',
    badges: ['Open now', 'Our specialty'],
    title: 'SAT Preparation',
    desc: 'Strategy-first preparation for the digital SAT: timing, technique and the confidence to perform on test day. We diagnose where your points are hiding, then close the gaps section by section.',
    topics: ['Math', 'Reading', 'Writing', 'Test strategy', 'Timed practice'],
    specs: [
      ['Exam', 'Digital SAT (College Board)'],
      ['Sections', 'Math · Reading & Writing'],
      ['Format', '1-on-1, in person or online'],
      ['Online via', 'Google Meet'],
      ['Schedule', 'Planned back from your test date'],
      ['Starts with', 'Diagnostic & study plan'],
      ['First lesson', 'Free pilot lesson'],
      ['Fee', 'On enquiry'],
    ],
    wa: 'Hi Tupitheta! I have a question about SAT Preparation.',
  },
];

const courseCard = (c) => `<article class="course reveal" id="${c.id}">
  <div class="course__head">${c.badges.map((b, i) => `<span class="badge${i ? ' badge--ghost' : ''}">${b}</span>`).join('')}</div>
  <h3>${c.title}</h3>
  <p class="course__desc">${c.desc}</p>
  <ul class="course__topics">${c.topics.map((t) => `<li>${t}</li>`).join('')}</ul>
  <dl class="specs">${c.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
  <div class="course__actions">
    <a class="btn btn--gold" href="${FORM}" target="_blank" rel="noopener">Register →</a>
    <a class="btn btn--line" href="${WA(c.wa)}" target="_blank" rel="noopener">${icon.wa} Ask a question on WhatsApp</a>
  </div>
</article>`;

const faqs = [
  ['What subjects do you teach?', 'AS & A Level Mathematics and Computer Science (Cambridge), and SAT Preparation.'],
  ['Are lessons 1-on-1?', 'Yes. Lessons are 1-on-1 by default so that the pace and content fit you. Small group sessions can be arranged by agreement.'],
  ['How do online lessons work?', 'Online lessons run on Google Meet, with screen sharing and an interactive whiteboard. It works much like sitting together at a desk.'],
  ['Where do in-person lessons take place?', 'We come to you: your home, a library or a quiet café, wherever you learn best.'],
  ['How do I book the free pilot lesson?', `Fill in the <a href="${FORM}" target="_blank" rel="noopener">sign-up form</a>, message us on <a href="${WA('Hi Tupitheta! I would like to book a free pilot lesson.')}" target="_blank" rel="noopener">WhatsApp</a>, or email <a href="mailto:${EMAIL}">${EMAIL}</a>. The first lesson is free, with no obligation to continue.`],
  ['How much do lessons cost?', 'Fees depend on the course, level and how often you would like lessons. Get in touch and we will send you a quote. Your first lesson is free either way.'],
];
const faqBlock = `<div class="faq">${faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;

/* ---------------- Home ---------------- */
page({
  file: 'index.html',
  title: 'Tupitheta | 1-on-1 Tutoring for A Level Maths, Computer Science & SAT',
  desc: 'The Tupitheta Tutoring Group: 1-on-1 tutoring, in person or online, for AS & A Level Mathematics, Computer Science and SAT. Your first lesson is free.',
  body: `<section class="hero">
  <div class="wrap hero__grid">
    <div>
      <span class="eyebrow">The Tupitheta Tutoring Group</span>
      <h1 class="hero__title">Concepts<br>explained <em>clearer.</em></h1>
      <p class="hero__lede">1-on-1 tuition that builds confidence and clarity, in person or online, for <strong>AS &amp; A Level Mathematics</strong>, <strong>Computer Science</strong> and <strong>SAT</strong>.</p>
      <div class="hero__actions">
        <a class="btn btn--gold" href="courses.html">View courses →</a>
        <a class="btn btn--line" href="${FORM}" target="_blank" rel="noopener">Book a free pilot lesson</a>
      </div>
    </div>
    <div class="hero__card" aria-hidden="true"><span class="pi">π</span><span class="note">Think about it!</span></div>
  </div>
</section>

<section class="section section--paper">
  <div class="wrap">
    <span class="eyebrow">Our services</span>
    <h2>What we teach</h2>
    <p class="section__intro">Three subjects, taught carefully. Every concept is made clear before it is practised.</p>
    <div class="tiles">
      <a class="tile reveal" href="courses.html#a-level-maths"><span class="tile__icon">∫</span><h3>A Level Maths</h3><p>Pure, Statistics and Mechanics (CIE). Deep understanding, exam ready.</p><span class="tile__more">Course details →</span></a>
      <a class="tile reveal" href="courses.html#computer-science"><span class="tile__icon">&lt;/&gt;</span><h3>Computer Science</h3><p>Algorithms, programming and theory (CIE). Clear concepts, better results.</p><span class="tile__more">Course details →</span></a>
      <a class="tile reveal" href="courses.html#sat"><span class="tile__icon">Σ</span><h3>SAT</h3><p>Our specialty. Strategy, timing and practice for higher scores.</p><span class="tile__more">Course details →</span></a>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <span class="eyebrow">The Tupitheta difference</span>
    <h2>Why students choose us</h2>
    <div class="points">
      <div class="point reveal"><span class="point__n">01</span><h3>1-on-1 lessons</h3><p>Your tutor's full attention. No crowded groups, just a plan that fits your pace and your goals.</p></div>
      <div class="point reveal"><span class="point__n">02</span><h3>In person or online</h3><p>We travel to your home, a library or a café, or we meet on Google Meet with a shared whiteboard.</p></div>
      <div class="point reveal"><span class="point__n">03</span><h3>Exam-focused</h3><p>Past papers worked through mark by mark, so you know exactly what examiners are looking for.</p></div>
      <div class="point reveal"><span class="point__n">04</span><h3>Free pilot lesson</h3><p>Try a lesson at no cost and see if we're the right fit. <a href="${FORM}" target="_blank" rel="noopener">Book yours today.</a></p></div>
    </div>
  </div>
</section>`,
});

/* ---------------- Courses ---------------- */
page({
  file: 'courses.html',
  title: 'Courses | Tupitheta',
  desc: '1-on-1 courses in AS & A Level Mathematics (CIE 9709), A Level Computer Science (CIE 9618) and SAT Preparation, in person or online. First lesson free.',
  body: `<header class="band">
  ${symbols([['f(x)', 18, 62, 0], ['Σ', 28, 78, 1.5], ['∫', 58, 70, 3], ['π', 22, 90, 2, 'pi'], ['dy/dx', 66, 86, 4], ['θ', 74, 58, 5]])}
  <div class="wrap" style="position:relative">
    <span class="eyebrow">Enrolling now</span><br>
    <h1 class="band__title">Courses</h1>
    <p class="band__lede">Three 1-on-1 courses, taught in person or online, all built around your exam.</p>
  </div>
</header>

<section class="section">
  <div class="wrap">
    <div class="read prose">
      <p>Every course is <strong>1-on-1</strong>, so lessons move at your pace and focus on the topics you find hardest. You choose the setting: we can come to <strong>your home, a library or a café</strong>, or meet <strong>online on Google Meet</strong> with screen sharing and an interactive whiteboard.</p>
      <p>Your <strong>first lesson is a free pilot lesson</strong>. Let's see if we're the right fit before you commit to anything.</p>
    </div>
    <hr class="rule" style="margin-top:2.5rem">
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="wrap">
    <span class="eyebrow">Our method</span>
    <h2>How the courses are taught</h2>
    <p class="section__intro"><strong>Understand first, then practise.</strong> A method you understand is one you can still use under exam pressure.</p>
    <div class="points">
      <div class="point reveal"><span class="point__n">01</span><h3>Diagnose</h3><p>The pilot lesson finds where you are now and where the marks are being lost.</p></div>
      <div class="point reveal"><span class="point__n">02</span><h3>Explain clearly</h3><p>Each topic is built up from the idea behind it, with no "just memorise this".</p></div>
      <div class="point reveal"><span class="point__n">03</span><h3>Practise with purpose</h3><p>Exam-style questions and past papers, marked against the real mark scheme.</p></div>
      <div class="point reveal"><span class="point__n">04</span><h3>Track progress</h3><p>Regular check-ins so you, and your parents, can see the improvement.</p></div>
    </div>
  </div>
</section>

<section class="section section--paper">
  <div class="wrap">
    <span class="eyebrow">At a glance</span>
    <h2>Course overview</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Course</th><th>Syllabus / exam</th><th>Format</th><th>Schedule</th></tr></thead>
        <tbody>
          <tr><td><a href="#a-level-maths">AS &amp; A Level Mathematics</a></td><td>CIE 9709</td><td>1-on-1 · in person or online</td><td>Flexible, agreed with you</td></tr>
          <tr><td><a href="#computer-science">AS &amp; A Level Computer Science</a></td><td>CIE 9618</td><td>1-on-1 · in person or online</td><td>Flexible, agreed with you</td></tr>
          <tr><td><a href="#sat">SAT Preparation</a></td><td>Digital SAT</td><td>1-on-1 · in person or online</td><td>Planned back from your test date</td></tr>
        </tbody>
      </table>
    </div>
    <p class="foot-note">Times are agreed with each student, Central Africa Time (CAT, UTC+2). Small group sessions are available by agreement.</p>
  </div>
</section>

<section class="section" id="open">
  <div class="wrap">
    <span class="eyebrow">Open for enrolment</span>
    <h2>Choose your course</h2>
    <div class="courses">
      ${courses.map(courseCard).join('\n      ')}
    </div>
    <p class="callout">Your first lesson is a free pilot lesson, with no obligation to continue. Fees depend on level and lesson frequency. Ask us for a quote.</p>
  </div>
</section>

<section class="section section--paper" id="register">
  <div class="wrap">
    <span class="eyebrow">How to register</span>
    <h2>Getting started takes two minutes</h2>
    <div class="steps">
      <div class="step reveal"><span class="step__n">Step 1</span><h3>Fill in the sign-up form</h3><p>Tell us your subject, level, exam date and whether you'd prefer in-person or online lessons.</p><a class="link" href="${FORM}" target="_blank" rel="noopener">Open the sign-up form →</a></div>
      <div class="step reveal"><span class="step__n">Step 2</span><h3>Book your free pilot</h3><p>We'll get in touch to arrange a time for your free first lesson.</p><a class="link" href="${WA('Hi Tupitheta! I would like to book a free pilot lesson.')}" target="_blank" rel="noopener">Or message +263 77 111 6216 →</a></div>
      <div class="step reveal"><span class="step__n">Step 3</span><h3>Start learning</h3><p>Happy with the fit? We set a regular schedule and a plan that leads up to your exam.</p><a class="link" href="mailto:${EMAIL}">Questions? ${EMAIL} →</a></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <span class="eyebrow">FAQ</span>
    <h2>Common questions</h2>
    ${faqBlock}
  </div>
</section>`,
});

/* ---------------- About ---------------- */
page({
  file: 'about.html',
  title: 'About | Tupitheta',
  desc: 'About the Tupitheta Tutoring Group: 1-on-1 tutoring in Mathematics, Computer Science and SAT, built on one idea: concepts explained clearer.',
  body: `<header class="band">
  ${symbols([['π', 24, 80, 0, 'pi'], ['θ', 60, 70, 2], ['√x', 30, 62, 3], ['∞', 70, 88, 1]])}
  <div class="wrap" style="position:relative">
    <span class="eyebrow">Who we are</span><br>
    <h1 class="band__title">About</h1>
    <p class="band__lede">The Tupitheta Tutoring Group, where the motto is "Think about it!"</p>
  </div>
</header>

<section class="section">
  <div class="wrap read prose">
    <p class="lead">Most students who struggle with maths or computer science aren't missing ability. They're missing a clear explanation.</p>
    <p>Tupitheta was started to give one. Our name comes from <strong>π</strong> and <strong>θ</strong> (pi and theta), two symbols every student meets sooner or later. Our approach is simple: <strong>explain the concept clearly, then practise it until it sticks.</strong></p>
    <p>That is why every lesson is <strong>1-on-1</strong>. With one student, we can slow down where you need to, skip what you already know and keep asking you to <em>think about it</em> until the idea clicks.</p>
    <p>We teach <strong>AS &amp; A Level Mathematics</strong> and <strong>Computer Science</strong> (Cambridge) and <strong>SAT Preparation</strong>, in person or online.</p>
  </div>
</section>

<section class="section section--paper">
  <div class="wrap">
    <span class="eyebrow">What we believe</span>
    <h2>Our principles</h2>
    <div class="points">
      <div class="point reveal"><span class="point__n">01</span><h3>Clarity over speed</h3><p>Understanding comes first. Speed follows from it.</p></div>
      <div class="point reveal"><span class="point__n">02</span><h3>Confidence is built</h3><p>Small wins, lesson by lesson, until the hardest questions feel manageable.</p></div>
      <div class="point reveal"><span class="point__n">03</span><h3>Exams are a skill</h3><p>Knowing the content is half of it. Knowing how marks are awarded is the other half.</p></div>
      <div class="point reveal"><span class="point__n">04</span><h3>Your success is our goal</h3><p>That's why your first lesson is free: we'd rather earn your trust than ask for it.</p></div>
    </div>
  </div>
</section>`,
});

/* ---------------- Contact ---------------- */
page({
  file: 'contact.html',
  title: 'Contact | Tupitheta',
  desc: 'Contact the Tupitheta Tutoring Group by WhatsApp, email or Instagram, or sign up for a free pilot lesson.',
  body: `<header class="band">
  ${symbols([['π', 30, 82, 0, 'pi'], ['@', 62, 68, 2], ['✉', 24, 64, 1]])}
  <div class="wrap" style="position:relative">
    <span class="eyebrow">Get in touch</span><br>
    <h1 class="band__title">Contact</h1>
    <p class="band__lede">One message away. We usually reply the same day.</p>
  </div>
</header>

<section class="section">
  <div class="wrap">
    <div class="channels">
      <a class="channel reveal" href="${WA('Hi Tupitheta! I would like to find out more about your lessons.')}" target="_blank" rel="noopener"><span class="channel__icon">${icon.wa}</span><div><h3>WhatsApp</h3><p>Calls &amp; messages. The fastest way to reach us.</p><p class="value">+263 77 111 6216</p></div></a>
      <a class="channel reveal" href="${FORM}" target="_blank" rel="noopener"><span class="channel__icon">${icon.form}</span><div><h3>Sign-up form</h3><p>Register and book your free pilot lesson.</p><p class="value">forms.gle/A3jJinfyP5EBayRC7</p></div></a>
      <a class="channel reveal" href="mailto:${EMAIL}"><span class="channel__icon">${icon.mail}</span><div><h3>Email</h3><p>For detailed questions or quotes.</p><p class="value">${EMAIL}</p></div></a>
      <a class="channel reveal" href="${IG}" target="_blank" rel="noopener"><span class="channel__icon">${icon.ig}</span><div><h3>Instagram</h3><p>Tips, memes and updates. Follow along.</p><p class="value">@tupitheta</p></div></a>
    </div>
  </div>
</section>

<section class="section section--paper">
  <div class="wrap">
    <span class="eyebrow">FAQ</span>
    <h2>Before you message</h2>
    ${faqBlock}
  </div>
</section>`,
});

fs.writeFileSync(path.join(out, 'assets', 'favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#181818"/><text x="32" y="45" text-anchor="middle" font-family="Times New Roman, serif" font-size="40" fill="none" stroke="#e8105a" stroke-width="2.2">π</text></svg>`);

console.log('built', fs.readdirSync(out).filter((f) => f.endsWith('.html')));
