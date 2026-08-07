export const student = {
  name: 'Anas',
  avatar: 'A',
  track: 'Frontend Development',
  currentDay: 12,
  totalDays: 60,
  currentStreak: 11,
  longestStreak: 11,
  completionPercent: 20,
  achievement: 'Consistency Starter',
  nextAchievement: 'Momentum Builder',
  nextAchievementAt: 15,
  githubUsername: 'anas-dev',
  linkedinUrl: 'linkedin.com/in/anas-dev',
  joinedDate: '2026-07-27',
};

export const todayTask = {
  day: 12,
  title: 'Build a Responsive Portfolio Section',
  subtitle: 'HTML, CSS & Flexbox/Grid',
  description:
    'Create a polished "About Me" or "Projects" section for your portfolio that looks great on mobile, tablet, and desktop. This is your chance to showcase what you have learned so far.',
  buildGoal:
    'A fully responsive portfolio section with at least 3 project cards, a brief bio, and social links — all styled with modern CSS.',
  difficulty: 'Intermediate',
  estimatedTime: '2–3 hours',
  tips: [
    'Start mobile-first: design for 390px, then add breakpoints at 768px and 1024px.',
    'Use CSS Grid for the project cards and Flexbox for the header/nav area.',
    'Keep spacing consistent with a 4px or 8px scale (e.g. gap-4, p-6).',
    'Test on real devices or Chrome DevTools device mode before submitting.',
  ],
  requirements: [
    { id: 1, text: 'Responsive layout that works at 390px, 768px, and 1024px', done: false },
    { id: 2, text: 'At least 3 project cards with title, description, and link', done: false },
    { id: 3, text: 'Bio section with name, role, and short introduction', done: false },
    { id: 4, text: 'Social links (GitHub + LinkedIn minimum)', done: false },
    { id: 5, text: 'Clean, accessible color contrast (WCAG AA)', done: false },
    { id: 6, text: 'Commit pushed to GitHub with descriptive message', done: false },
  ],
};

export const recentActivity = [
  { id: 1, day: 11, action: 'Completed', title: 'CSS Animations & Transitions', time: 'Yesterday, 9:42 PM', status: 'done' },
  { id: 2, day: 10, action: 'Completed', title: 'JavaScript DOM Manipulation', time: '2 days ago', status: 'done' },
  { id: 3, day: 9, action: 'Completed', title: 'Event Listeners & Forms', time: '3 days ago', status: 'done' },
  { id: 4, day: 8, action: 'Completed', title: 'Arrays & Objects Deep Dive', time: '4 days ago', status: 'done' },
];

export const challengeDays = [
  { day: 10, title: 'DOM Manipulation', status: 'completed' },
  { day: 11, title: 'CSS Animations', status: 'completed' },
  { day: 12, title: 'Portfolio Section', status: 'current' },
  { day: 13, title: 'API Fetch Basics', status: 'upcoming' },
  { day: 14, title: 'Async JavaScript', status: 'upcoming' },
];

export const tracks = [
  {
    id: 'frontend',
    name: 'Frontend Development',
    description: 'HTML, CSS, JavaScript, React — build beautiful interfaces.',
    icon: '🎨',
    days: 60,
    students: '2.4k',
    popular: true,
  },
  {
    id: 'backend',
    name: 'Backend Development',
    description: 'Node.js, APIs, databases — power apps from the server.',
    icon: '⚙️',
    days: 60,
    students: '1.8k',
  },
  {
    id: 'fullstack',
    name: 'Full Stack',
    description: 'End-to-end projects combining frontend and backend skills.',
    icon: '🚀',
    days: 60,
    students: '3.1k',
    popular: true,
  },
  {
    id: 'mobile',
    name: 'Mobile Development',
    description: 'React Native & cross-platform mobile app fundamentals.',
    icon: '📱',
    days: 60,
    students: '980',
  },
];

export const howItWorks = [
  {
    step: 1,
    title: 'Pick your track',
    description: 'Choose Frontend, Backend, Full Stack, or Mobile — each with 60 curated daily challenges.',
  },
  {
    step: 2,
    title: 'Complete daily tasks',
    description: 'Every day you get a focused coding task with clear requirements and helpful tips.',
  },
  {
    step: 3,
    title: 'Submit proof of work',
    description: 'Push your code to GitHub and share a LinkedIn post documenting what you built.',
  },
  {
    step: 4,
    title: 'Build your streak',
    description: 'Stay consistent to unlock achievements, climb leaderboards, and grow your portfolio.',
  },
];

export const benefits = [
  { icon: '🔥', title: 'Daily streaks build discipline', description: 'Small daily wins compound into real skill over 60 days.' },
  { icon: '📈', title: 'Portfolio-ready projects', description: 'Every submission adds to a body of work recruiters can see.' },
  { icon: '🤝', title: 'Public accountability', description: 'GitHub commits and LinkedIn posts keep you honest and visible.' },
  { icon: '🏆', title: 'Achievements & milestones', description: 'Earn badges like "Consistency Starter" and "Momentum Builder".' },
];

export const dashboardStates = {
  active: {
    label: 'Active streak',
    streak: 11,
    missedDay: false,
    message: 'You are on a roll! Keep going to hit 15 days for your next badge.',
  },
  firstDay: {
    label: 'First day',
    streak: 0,
    missedDay: false,
    message: 'Welcome! Complete today\'s task to start your streak.',
  },
  missed: {
    label: 'Missed day',
    streak: 0,
    missedDay: true,
    message: 'You missed yesterday. Complete today\'s task to restart your streak.',
  },
  emptyProfile: {
    label: 'Empty profile',
    streak: 11,
    missedDay: false,
    message: 'Connect GitHub and LinkedIn to unlock proof-of-work tracking.',
    emptyProfile: true,
  },
};

export const challenges = {
  12: todayTask,
};

export function getChallenge(day) {
  return challenges[day] || {
    ...todayTask,
    day,
    title: `Day ${day} Challenge`,
    description: 'Challenge details for this day.',
  };
}
