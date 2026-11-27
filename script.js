const projects = window.projectsData || [];

const experience = [
  {
    title: 'Software Developer Intern',
    org: 'Clio',
    date: 'Sep 2026 – Present',
    points: [
      'Cut database queries <strong>62%</strong> in a high-traffic Rails/MySQL transaction-matching pipeline by reusing loaded records and batching lookups, lowering production p95 latency <strong>33%</strong>.',
      'Rewrote bulk ledger updates under MySQL row locks from per-record ORM writes to batched SQL, taking p95 from <strong>~4.5s to ~2.1s</strong>; deadlocks now roll back the whole operation to keep the ledger consistent.',
      'Eliminated N+1 queries across five shared code paths with association preloading: <strong>99%</strong> fewer queries and worst-case load time down from <strong>10.5s to 1.3s</strong>.',
      'Built a resumable <strong>Sidekiq</strong> job framework with claim-based batching, per-record outcomes, and live <strong>ActionCable</strong> updates, moving an 8.7s p99 bulk action off the request path.',
      'Extended a backward-compatible <strong>Protobuf/Kafka</strong> event contract across two services to carry audit metadata, with cross-repo compatibility tests and legacy fallbacks.'
    ]
  },
  {
    title: 'Software Engineering Co-op',
    org: 'Forward Security',
    date: 'Jan 2026 – Jul 2026',
    points: [
      'Rebuilt a legacy CLI reporting tool as a self-service <strong>Next.js</strong> and <strong>Docker</strong> platform, cutting report generation time <strong>85%</strong>.',
      'Refactored the pipeline to turn raw XLSX assessment data into audit-ready deliverables, validated against <strong>OWASP ASVS/MASVS</strong>.',
      'Automated multi-arch Docker builds and releases to Azure Container Registry through GitHub Actions, gated by Pytest regression suites.',
      'Added OpenGrep, Gitleaks, and Grype to CI/CD for code, secret, and container-vulnerability scanning.'
    ]
  }
];

const links = [
  { label: 'GitHub', href: 'https://github.com/mthwtsng' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mthwtsng/' },
  { label: 'matthewtseng.ca', href: 'https://matthewtseng.ca' }
];

const stack = [
  'Python', 'Java', 'Rust', 'Ruby', 'JavaScript', 'TypeScript', 'SQL', 'C',
  'Ruby on Rails', 'Spring Boot', 'React', 'Next.js', 'FastAPI', 'Sidekiq',
  'MySQL', 'PostgreSQL', 'MongoDB', 'DynamoDB', 'Redis', 'Kafka',
  'Docker', 'AWS', 'GCP', 'Azure', 'Linux', 'GitHub Actions',
  'Pandas', 'NumPy', 'Pytest'
];

const contact = [
  { label: 'Email', value: 'mthwtsng@gmail.com', href: 'mailto:mthwtsng@gmail.com' },
  { label: 'Location', value: 'Vancouver, BC' }
];

const seeking = 'Backend, security tooling, infrastructure, and full-stack software engineering internships or co-ops.';

const workingOn = 'Improving performance and reliability of Rails/MySQL systems at Clio, and refining my systems projects with clearer architecture and telemetry.';

const linkIcons = {
  GitHub: `
    <svg viewBox="0 0 24 24" aria-hidden="true" class="h-4 w-4 fill-current">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.41 7.86 10.94.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.11-3.2.69-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.69.08-.69 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.69 1.25 3.35.95.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.27-5.24-5.67 0-1.25.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.14 1.18a10.9 10.9 0 0 1 5.72 0c2.18-1.49 3.14-1.18 3.14-1.18.62 1.58.23 2.75.11 3.04.73.81 1.18 1.84 1.18 3.09 0 4.41-2.7 5.38-5.27 5.66.41.36.78 1.08.78 2.18 0 1.57-.01 2.83-.01 3.22 0 .3.2.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/>
    </svg>
  `,
  LinkedIn: `
    <svg viewBox="0 0 24 24" aria-hidden="true" class="h-4 w-4 fill-current">
      <path d="M4.98 3.5A2.48 2.48 0 1 0 5 8.46 2.48 2.48 0 0 0 4.98 3.5ZM3 9.5h4v11H3Zm7 0h3.83v1.5h.05c.53-1.01 1.84-2.08 3.79-2.08 4.05 0 4.8 2.67 4.8 6.13v6.45h-4v-5.72c0-1.36-.03-3.1-1.89-3.1-1.89 0-2.18 1.47-2.18 3v5.82h-4Z"/>
    </svg>
  `,
  'matthewtseng.ca': `
    <svg viewBox="0 0 24 24" aria-hidden="true" class="h-4 w-4 stroke-current" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="9"></circle>
      <path d="M3 12h18"></path>
      <path d="M12 3a14.5 14.5 0 0 1 0 18"></path>
      <path d="M12 3a14.5 14.5 0 0 0 0 18"></path>
    </svg>
  `
};

document.addEventListener('DOMContentLoaded', () => {
  renderList('#experience-list', experience, renderExperienceItem);
  renderList('#projects-list', projects, renderProjectItem);
  renderLinks('#links-list', links);
  renderStack('#stack-list', stack);
  renderContact('#contact-list', contact);

  const seekingNode = document.querySelector('#seeking');
  if (seekingNode) seekingNode.textContent = seeking;

  const workingOnNode = document.querySelector('#working-on');
  if (workingOnNode) workingOnNode.textContent = workingOn;
});

function renderList(containerSelector, items, renderer) {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  container.innerHTML = items.map(renderer).join('');
}

function bulletList(points) {
  return `<ul class="bullets">${points.map(p => `<li>${p}</li>`).join('')}</ul>`;
}

const chipClass = 'border border-neutral-200 px-2 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-600';

function renderExperienceItem(item) {
  return `<article class="border-b border-neutral-200 py-4 last:border-b-0"><div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between"><div class="space-y-1"><h3 class="text-sm font-medium text-neutral-900">${item.title}</h3><p class="text-sm text-neutral-600">${item.org}</p></div><p class="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500 sm:text-right">${item.date}</p></div>${bulletList(item.points)}</article>`;
}

function renderProjectItem(project) {
  const projectLink = project.githubUrl && project.githubUrl !== '#'
    ? `<a href="${project.githubUrl}" target="_blank" rel="noreferrer" class="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500 transition hover:text-neutral-900">GitHub</a>`
    : '<span class="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-400">Private</span>';

  const tech = project.stack.split(', ').map(t => `<span class="${chipClass}">${t}</span>`).join('');

  return `<article class="border-b border-neutral-200 py-4 last:border-b-0"><div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between"><h3 class="text-sm font-medium text-neutral-900">${project.title}</h3>${projectLink}</div>${bulletList(project.points)}<div class="mt-3 flex flex-wrap gap-2">${tech}</div></article>`;
}

function renderLinks(containerSelector, items) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  container.innerHTML = items.map(item => {
    const icon = linkIcons[item.label] || linkIcons['matthewtseng.ca'];
    return `<a href="${item.href}" target="_blank" rel="noreferrer" class="portfolio-link group flex items-center justify-between gap-3 border-b border-neutral-200 pb-3 text-neutral-700 transition hover:text-neutral-900 last:border-b-0 last:pb-0"><span class="flex items-center gap-3"><span class="portfolio-link__icon text-neutral-500 transition group-hover:text-neutral-900">${icon}</span><span class="portfolio-link__label text-sm">${item.label}</span></span><span class="portfolio-link__arrow font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-400 transition group-hover:text-neutral-700">Open</span></a>`;
  }).join('');
}

function renderStack(containerSelector, items) {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  container.innerHTML = items.map(item => `<span class="${chipClass}">${item}</span>`).join('');
}

function renderContact(containerSelector, items) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  container.innerHTML = items.map(item => {
    const value = item.href
      ? `<a href="${item.href}" class="text-neutral-700 transition hover:text-neutral-900">${item.value}</a>`
      : `<span class="text-neutral-700">${item.value}</span>`;
    return `<div class="flex items-start justify-between gap-4 border-b border-neutral-200 pb-2 last:border-b-0 last:pb-0"><span class="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">${item.label}</span><div class="text-right text-sm">${value}</div></div>`;
  }).join('');
}
