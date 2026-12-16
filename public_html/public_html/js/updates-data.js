/**
 * NEXUS Academy — Home Page Updates (News & Upcoming Events)
 * ------------------------------------------------------------
 * Add new notices, news, workshops, or upcoming events at the
 * top of `NEXUS_UPDATES`. They automatically appear in the
 * Home page University-style Updates board and Live Ticker.
 *
 * Fields:
 *  - category: "news" | "event" | "workshop"
 *  - badge: Short pill label (e.g. "Notice", "Upcoming Event", "Workshop")
 *  - title: Headline shown in ticker & cards
 *  - date: Full date string (e.g. "Jan 18, 2027")
 *  - month: 3-letter month for calendar box (e.g. "JAN")
 *  - day: Day number for calendar box (e.g. "18")
 *  - time: (Optional) Event schedule string
 *  - location: (Optional) Venue / audience
 *  - summary: Short preview text
 *  - details: Full bulletin text shown in the "Read Bulletin" popup
 *  - featured: true highlights the item & shows it in the ticker
 *  - ctaText: (Optional) Action button label
 *  - ctaHref: (Optional) Relative link from root (e.g. "contact/", "programs/placement/")
 */
window.NEXUS_UPDATES = [
  {
    id: "placement-bootcamp-jan-2027",
    category: "event",
    badge: "Upcoming Event",
    title: "Placement Readiness & Mock Interview Bootcamp",
    date: "Jan 18, 2027",
    month: "JAN",
    day: "18",
    time: "9:30 AM – 4:30 PM",
    location: "NEXUS Training Hub · Kerala",
    summary:
      "Intensive full-day career clinic covering ATS-ready resumes, mock HR/technical interviews, and group discussions.",
    details:
      "Designed for final-year students and recent graduates preparing for campus and off-campus drives. Participants receive personalized resume feedback, two rounds of live mock interviews, and structured communication coaching.",
    featured: true,
    ctaText: "Reserve a Seat",
    ctaHref: "contact/index.html?program=College+Training+Programs#register"
  },
  {
    id: "campus-corporate-calendar-2027",
    category: "news",
    badge: "Official Notice",
    title: "2027 Campus & Corporate Training Calendar Now Open",
    date: "Dec 16, 2026",
    month: "DEC",
    day: "16",
    time: "",
    location: "Schools, Colleges & Corporates",
    summary:
      "Institutions and organizations can now book Q1–Q2 workshops for student life skills, leadership, and workplace productivity.",
    details:
      "NEXUS Academy is accepting institutional and corporate bookings for the 2027 academic and corporate calendar. Custom half-day, full-day, and multi-session tracks are available across Kerala and online.",
    featured: true,
    ctaText: "View All Programs",
    ctaHref: "programs/index.html"
  },
  {
    id: "effective-parenting-circle-jan-2027",
    category: "workshop",
    badge: "Workshop",
    title: "Effective Parenting: Emotional Intelligence & Teen Communication",
    date: "Jan 10, 2027",
    month: "JAN",
    day: "10",
    time: "10:30 AM – 1:00 PM",
    location: "Interactive Session · Open for Parents",
    summary:
      "Practical tools for positive discipline, empathetic listening, and supporting academic confidence without burnout.",
    details:
      "An interactive parent workshop focused on bridging communication gaps, managing screen habits constructively, and helping students handle exam pressure with emotional resilience.",
    featured: true,
    ctaText: "Enquire Now",
    ctaHref: "contact/index.html?program=Parenting+Programs#register"
  },
  {
    id: "new-brochure-release",
    category: "news",
    badge: "Announcement",
    title: "Updated NEXUS Academy Program Brochure Available for Download",
    date: "Dec 12, 2026",
    month: "DEC",
    day: "12",
    time: "",
    location: "Digital Resource",
    summary:
      "Download the latest PDF brochure outlining curriculum modules across Students, Placement, Corporate, and Parenting tracks.",
    details:
      "Share our updated program overview directly with school principals, placement cells, HR teams, or parent associations. Includes session formats and core skill outcomes.",
    featured: false,
    ctaText: "Open Brochure (PDF)",
    ctaHref: "assets/brochure.pdf"
  },
  {
    id: "student-confidence-lab-feb-2027",
    category: "event",
    badge: "Upcoming Event",
    title: "21st-Century Student Confidence & Stage Presence Lab",
    date: "Feb 06, 2027",
    month: "FEB",
    day: "06",
    time: "10:00 AM – 3:30 PM",
    location: "Student Cohort · Ages 14–21",
    summary:
      "Hands-on communication, critical thinking, and study mastery workshop helping students speak and lead with clarity.",
    details:
      "Participants practice structured speaking, active listening, goal planning, and practical memory techniques in small mentor-guided groups.",
    featured: true,
    ctaText: "Register Interest",
    ctaHref: "contact/index.html?program=School+Training+Programs#register"
  }
];
