// McKinsey-style White Papers, Executive Briefs & Playbooks for Indian K-12 Leaders

export const INSIGHT_CATEGORIES = [
  'All',
  'Finance & Control',
  'Academics & NEP',
  'Technology',
  'Growth & Ops',
]

export const INSIGHTS = [
  {
    id: 'plugging-fee-leakage',
    type: 'White Paper',
    category: 'Finance & Control',
    date: 'December 2026',
    readTime: '4 min read',
    author: 'QuantumLeap EdTech Strategy Practice',
    metric: '1.8–3.2%',
    metricLabel: 'Avg. annual fee leakage recoverable',
    title: 'Plugging the Silent 3% Leak: Why Indian K-12 Trusts Lose Crores to Fragmented Fee Ops',
    excerpt:
      'Most school trusts focus intensely on new admissions while overlooking unauthorized concessions, delayed collections, and GST classification errors draining 2–4% of annual tuition revenue.',
    keyTakeaways: [
      'A 1,200-student school charging ₹60,000/yr silently loses ₹13–22 Lakhs annually to unlogged waivers, missed late fines, and slow cash-collection cycles.',
      'Segregating RTE Sec. 12(1)(c) state receivables from parent bad-debt aging immediately sharpens real working-capital visibility.',
      'Native SAC 999293/999294 vs. itemized HSN store GST (0% books 4901 / 5–12% uniforms) paired with Advance Fee Liability & balanced Tally Prime XML saves 12+ clerk hours per week.',
    ],
    sections: [
      {
        heading: 'The Blind Spot in K-12 Trust P&Ls',
        paragraphs: [
          'Across hundreds of Indian private K-12 schools running ₹5–50 Crore in annual fee pools, Trustees spend disproportionate energy debating fee hikes and marketing budgets. Yet the single highest-margin lever sits inside everyday billing operations: eliminating silent fee leakage. When legacy ERPs, spreadsheets, and Tally Prime operate in disconnected silos, trustees see only total bank deposits—not what should have been collected.',
          'Three quiet forces drive the leak. First, counter-level discretion: verbal sibling concessions, waived late fines, and adjusted transport slabs rarely pass through an immutable approval workflow. Second, receivables distortion: Right to Education (RTE) Section 12(1)(c) reimbursements owed by state governments routinely sit inside the same overdue list as defaulting parent accounts, masking true collection health. Third, timing drag: clumsy portal logins and manual cheque cycles push Days Sales Outstanding (DSO) outward by 20–35 days, sacrificing meaningful treasury float.',
        ],
      },
      {
        heading: 'Why GST Compliance & Tally Sync Break Trust',
        paragraphs: [
          'Indian school accounting carries strict legal nuance. Core education and school bus transport fees are GST-exempt under SAC 999293 and 999294, settled directly into charitable Trust or Society bank accounts. Ancillary store sales follow exact HSN tax slabs—printed textbooks (HSN 4901) are 0% Exempt, uniforms (6205/6203) and notebooks (4820) fall under 5% or 12% GST—routed through separate commercial entities rather than a blunt flat 18% rate. When systems mingle these lines on one receipt, accountants spend weeks manually reversing and re-typing vouchers into Tally Prime before every quarterly audit.',
          'Modern schools treat the fee ledger as a statutory double-entry system from day one. Partial payments follow deterministic allocation rules (bounce receivable clearing, fine, exempt tuition, transport, then Advance Fee Liability for overpayments), approved waivers emit balanced Credit Notes, bounced cheques trigger sequential Journal reversal vouchers instead of silent deletions, and every receipt exports to Tally Prime XML with zero balance variance.',
        ],
      },
      {
        heading: 'A Practical 3-Step Trustee Diagnostic',
        bullets: [
          'Quantify your unapproved waiver rate: Compare gross fee-schedule entitlement against net billed invoices over the past two quarters; anything above 0.5% without Trustee sign-off represents immediate recoverable cash.',
          'Isolate RTE and scholarship receivables: Track state-portal claims separately by quarter so collection teams focus WhatsApp nudges strictly on actionable parent balances.',
          'Adopt frictionless UPI split settlement: Moving parents from cash queues and cheque drop-boxes to 15-second, combined-sibling UPI links typically cuts collection follow-up calls by over 40% while improving cash predictability.',
        ],
      },
      {
        heading: 'The Governance Dividend Beyond Cash',
        paragraphs: [
          'Schools that close the 3% leak rarely stop at treasury gains. Once every discount, reversal, and RTE claim leaves an immutable timestamped trail, internal friction between the Principal’s office, accounts counter, and Trustee board evaporates. Quarterly audits shift from two-week spreadsheet reconciliations into 30-minute exception reviews—freeing leadership bandwidth to focus on pedagogy, faculty retention, and multi-branch expansion.',
        ],
      },
    ],
  },
  {
    id: 'three-horizon-kpis',
    type: 'Executive Brief',
    category: 'Academics & NEP',
    date: 'December 2026',
    readTime: '4 min read',
    author: 'QuantumLeap Academic Systems Desk',
    metric: '3 Horizons',
    metricLabel: 'Leading · Trajectory · Value-Add',
    title: 'Beyond Raw Ranks: Designing 3-Horizon Student & Teacher KPIs That Actually Raise Outcomes',
    excerpt:
      'Class rank tables expose failure after exams are already over. Leading schools pair short-term habits, medium-term trajectory, and multi-year learning value-add—without punishing teachers.',
    keyTakeaways: [
      'Lagging board scores alone arrive too late to rescue struggling learners; daily leading indicators flag risk 6–10 weeks earlier.',
      'Evaluating faculty on raw class scores penalizes teachers assigned weaker sections; fair systems measure learning value-add delta vs. baseline.',
      'Private self-coaching views turn compliance metrics—like NEP 2020’s 50-hour PD mandate—into motivating personal growth habits.',
    ],
    sections: [
      {
        heading: 'Why Traditional Marksheets Fail as Management Tools',
        paragraphs: [
          'For decades, school leadership reviews have revolved around a single static snapshot: end-of-term percentage ranks. While useful for board reporting, raw rankings are lagging indicators. By the time a Grade 9 or Grade 12 student drops from 78% to 61% on a Pre-Board sheet, months of missed homework, slipping attendance streaks, and unresolved concept gaps have already compounded.',
          'Under India’s National Education Policy (NEP) 2020, Holistic Progress Cards (HPC) call for continuous, 360-degree tracking spanning cognitive mastery, peer feedback, co-scholastic growth, and student self-reflection. Turning that ambition into operational reality requires organizing metrics across three distinct time horizons—each driving a different intervention.',
        ],
      },
      {
        heading: 'The 3-Horizon K-12 Performance Framework',
        bullets: [
          'Short-Term (7–30 Days · Leading Habits): Tracks attendance streaks, homework completion, 30-day quiz averages, teacher on-time attendance submission (before 8:30 AM), and marks turnaround SLA. These metrics are 100% controllable inside the current week.',
          'Medium-Term (Term / Quarter · Trajectory): Measures score delta vs. prior term, competency mastery, co-scholastic ratings, syllabus pacing %, PTM attendance, and Parent NPS. This is where Principals reallocate peer mentors or rebalance substitution loads.',
          'Long-Term (1–3 Years · Outcomes & Value-Add): Captures longitudinal student growth index (base 100), board readiness, retention risk, multi-year learning portfolios, and faculty learning value-add alongside NEP’s 50-hour annual PD target and TET verification.',
        ],
      },
      {
        heading: 'Protecting Teacher Morale While Raising Rigor',
        paragraphs: [
          'The fastest way to kill an analytics rollout in an Indian school is turning teacher dashboards into public league tables. High-performing schools separate coaching from compliance. Every educator receives a private My KPIs cockpit showing their personal trend against school targets, paired with actionable micro-habits and a single-click My Classes view covering every section they teach.',
          'When teachers experience data as a calm personal assistant—backed by strict DPDP Act 2023 guardrails against external student profiling—early parent check-ins happen weeks before report cards lock, and measurable learning gains follow naturally.',
        ],
      },
      {
        heading: 'Putting It Into Practice Next Monday',
        paragraphs: [
          'Start small rather than boiling the ocean. Give each class teacher a single morning habit: submit attendance before 8:30 AM and review just two flagged "Watch / Needs Support" learners every Friday afternoon. Pair one 5-minute parent WhatsApp check-in with one concrete study target. Across a 1,200-student campus, that lightweight cadence consistently lifts term-on-term mastery deltas without adding a single hour of weekly paperwork, turning NEP 2020 compliance into genuine academic momentum.',
        ],
      },
    ],
  },
  {
    id: 'right-sizing-cloud-economics',
    type: 'White Paper',
    category: 'Technology',
    date: 'November 2026',
    readTime: '4 min read',
    author: 'QuantumLeap Architecture Office',
    metric: '4.6× Lower',
    metricLabel: 'Stage 1 AWS cost vs. Day-1 EKS/MSK',
    title: 'Right-Sizing School Cloud Economics: Why Over-Engineering AWS Kills Early EdTech SaaS',
    excerpt:
      'School ERP traffic surges 100× at 8:00 AM and on result days while idling overnight. Here is how Java 21, Apache Kafka, Docker, and PostgreSQL RLS keep infra under ₹35–55/student/year.',
    keyTakeaways: [
      'Deploying full EKS + Provisioned MSK + Multi-AZ NAT Gateways on Day 1 burns ~₹33.8L/yr—4.6× more than a lean Stage 1 stack (~₹7.3L/yr).',
      'Java 21 Virtual Threads + Apache Kafka buffering absorb 100× classroom bursts without inflating baseline compute.',
      'ARR-gated evolution moves identical Docker containers cleanly from EC2 → ECS Fargate → EKS Graviton with zero application rewrite.',
    ],
    sections: [
      {
        heading: 'The Hidden Unit-Economics Trap in Indian EdTech',
        paragraphs: [
          'Indian K-12 SaaS operates at disciplined per-student pricing—typically ₹200 to ₹450 per student per year. That pricing unlocks massive market adoption across Tier-1, Tier-2, and Tier-3 schools, but it leaves zero room for undisciplined cloud bills. A startup that blindly adopts "big-tech" defaults—managed Kubernetes clusters, provisioned multi-broker Kafka clusters, redundant NAT gateways, and enterprise observability SaaS—easily incurs ₹2.8 Lakhs/month (~₹33.8 Lakhs/year) before closing its fifteenth school.',
          'Yet school workloads have a uniquely predictable shape: near-silent overnight, intense 100× spikes between 7:55 AM and 8:35 AM (attendance, bus GPS pings, WhatsApp alerts) and during board result releases. Designing for peak bursts with low idle cost is an architecture problem, not a spending problem.',
        ],
      },
      {
        heading: 'Why Java 21 + Kafka + Docker Still Wins—When Staged',
        paragraphs: [
          'Enterprise-grade stacks remain ideal for accounting and multi-tenant ERPs, provided teams embrace right-sizing. Java 21 with Spring Boot 3.4 Virtual Threads handles thousands of concurrent I/O-bound attendance submissions and UPI webhooks using 30–40% less memory than older Java runtimes. Pairing it with a Spring Modulith architecture keeps seven clean bounded contexts inside one deployable container—avoiding premature microservice network hops.',
          'Apache Kafka acts as the system’s shock absorber: paired with the PostgreSQL Transactional Outbox pattern, teachers receive an instant confirmation while Kafka drains WhatsApp alerts, PDF generation, and Tally XML queueing smoothly at external API rate limits. And pre-rendering bulk marksheet PDFs onto Amazon S3 behind CloudFront ensures exam result day costs virtually zero extra database CPU.',
        ],
      },
      {
        heading: 'Revenue-Gated Infrastructure Triggers',
        bullets: [
          'Stage 1 Lean (5–15 schools, ~₹61K/mo): 2× Graviton EC2 nodes running Docker, containerized KRaft Kafka (no Zookeeper), Single-AZ RDS Postgres, and self-hosted Grafana/Loki/Prometheus.',
          'Stage 2 Growth (40–60 schools, ~₹2.25L/mo): Triggered above 30 schools—moves identical Docker images to ECS Fargate autoscaling, AWS MSK, Multi-AZ RDS + PgBouncer, and ElastiCache Redis.',
          'Stage 3 Scale (150–250 schools, ~₹7.0L/mo): EKS Graviton Spot + On-Demand, Aurora Postgres with trust sharding, and ap-south-2 Hyderabad warm DR—driving unit cloud cost under ₹30/student/year.',
        ],
      },
      {
        heading: 'Avoiding the Four Quiet AWS Billing Traps',
        paragraphs: [
          'Beyond cluster sizing, disciplined FinOps focuses on four recurring leakages in Mumbai (ap-south-1): managed NAT Gateway per-GB charges (offset via VPC Gateway Endpoints for S3), cross-AZ Kafka replication traffic, idle provisioned MSK brokers, and high-cardinality third-party observability bills. Reviewing one weekly metric—AWS cost per active student per year—keeps engineering and finance perfectly aligned while guaranteeing 80%+ gross margins as the school network scales nationally.',
        ],
      },
    ],
  },
  {
    id: '48-hour-switching-blueprint',
    type: 'Playbook',
    category: 'Growth & Ops',
    date: 'November 2026',
    readTime: '3 min read',
    author: 'QuantumLeap Implementation Team',
    metric: '48 Hours',
    metricLabel: 'Excel / legacy ERP to live shadow run',
    title: 'The 48-Hour Switching Blueprint: Replacing Legacy School ERPs Without Disrupting April Admissions',
    excerpt:
      'Principals rarely stay on clunky software out of loyalty—they stay out of fear. How AI-assisted CSV migration, sibling detection, and a ₹19,999 CRM wedge eliminate switching paralysis.',
    keyTakeaways: [
      'The #1 blocker in K-12 SaaS sales is never price—it is fear of corrupting fee balances or stalling staff during the April admission rush.',
      'Running a low-risk ₹19,999/yr Admissions CRM wedge between October and March earns trust before touching the legacy ERP.',
      'Parallel CA shadow runs and WhatsApp magic-link parent activation condense 8-week ERP rollouts into one focused weekend.',
    ],
    sections: [
      {
        heading: 'Why Schools Tolerate Software They Dislike',
        paragraphs: [
          'Ask ten Indian school Principals how satisfied they are with their current ERP and seven will mention clunky screens, sluggish support tickets, or broken mobile apps. Yet most renew anyway every March. The reason is asymmetric risk: if a new system miscalculates sibling discounts, breaks Tally exports, or fails to send attendance alerts during opening week, parents complain directly to the Chairman—not the software vendor.',
          'Legacy vendors rely on that inertia, routinely quoting 4–8 week onboarding timelines filled with rigid Excel formatting templates. Turning switching speed into a product capability flips the entire sales dynamic.',
        ],
      },
      {
        heading: 'Inside the 48-Hour Go-Live Engine',
        bullets: [
          'Hours 0–12 (Ingest & AI Clean): Accept raw Entab, Fedena, NextOS, or messy Excel CSV exports—handling quoted commas, inconsistent ₹ symbols, and unformatted phone numbers. An RFC-4180 parser normalizes +91 numbers, isolates RTE flags, and auto-detects sibling families by shared guardian phone.',
          'Hours 12–24 (Tally Balance Proof): Opening balances and fee heads reconcile directly against the school Chartered Accountant’s Tally Prime ledger until variance reads exactly ₹0.00.',
          'Hours 24–36 (Shadow Run): Print five real-looking GST-exempt and taxable sample receipts, test 10-second offline attendance on two teachers’ phones, and capture formal Principal sign-off.',
          'Hours 36–48 (5-Minute Parent Launch): Dispatch a single WhatsApp magic-link blast to onboard thousands of parents simultaneously while capturing DPDP Act 2023 verifiable consent.',
        ],
      },
      {
        heading: 'Sequencing Sales to the Indian Academic Calendar',
        paragraphs: [
          'Winning schools requires respecting the calendar. Between October and December, administrators plan growth rather than ERP replacements—making a standalone ₹19,999/yr Admissions CRM wedge effortless to approve. Counsellors capture WhatsApp and walk-in enquiries, automate brochure drips, and track campus tours without altering their legacy ledger.',
          'Once the school experiences zero-training design firsthand, executing the 48-hour parallel shadow run in February and flipping the full OS switch on April 1 becomes an obvious, de-risked decision.',
        ],
      },
      {
        heading: 'Training Zero-Tech Staff in 15 Minutes Flat',
        paragraphs: [
          'Speed fails if staff resist the screen. Winning rollouts mirror the mental models Indian schools already trust: Tally-style keyboard shortcuts (F2 working date, F8 fee counter, F9 daybook) let veteran accountants clear parent queues without lifting their hands from the keyboard, while teachers get three oversized mobile taps that work even in basement classrooms with zero cellular signal. When day-one users feel faster immediately, adoption sticks permanently.',
        ],
      },
    ],
  },
]
