export const DEMO_MEMBERS = [
  { name: 'Arjun Nair', plan: 'Pro Performance', batch: 'Morning', renewal: '18 Feb 2027', status: 'Active' },
  { name: 'Sneha Menon', plan: 'Elite Coaching', batch: 'Evening', renewal: '04 Jan 2027', status: 'Expiring' },
  { name: 'Rahul Krishnan', plan: 'Pro Performance', batch: 'Evening', renewal: '02 Jan 2027', status: 'Expiring' },
  { name: 'Divya Thomas', plan: 'Starter', batch: 'Midday', renewal: '29 Mar 2027', status: 'Active' },
  { name: 'Faisal Ahmed', plan: 'Starter', batch: 'Morning', renewal: '11 Feb 2027', status: 'Active' },
  { name: 'Meera Pillai', plan: 'Elite Coaching', batch: 'Evening', renewal: '05 Jan 2027', status: 'Expiring' },
  { name: 'Roshan Mathew', plan: 'Pro Performance', batch: 'Morning', renewal: 'Paused (2 wk)', status: 'Frozen' },
];

export const SCAN_POOL = [
  { name: 'Ashwin Kumar', zone: 'QR Verified · Gate 01', plan: 'Pro · Iron Floor' },
  { name: 'Kavya Nair', zone: 'QR Verified · Gate 02', plan: 'Elite · Turf Lab' },
  { name: 'Sandeep Raj', zone: 'QR Verified · Gate 01', plan: 'Starter · Cardio' },
  { name: 'Reshma Babu', zone: 'QR Verified · Gate 02', plan: 'Pro · Mobility' },
  { name: 'Midhun Lal', zone: 'QR Verified · Gate 01', plan: 'Elite · Iron Floor' },
];

export const INITIAL_REVENUE_BARS = [
  { month: 'Jan', val: '₹5.6L', height: '56%' },
  { month: 'Feb', val: '₹6.1L', height: '62%' },
  { month: 'Mar', val: '₹6.8L', height: '70%' },
  { month: 'Apr', val: '₹6.4L', height: '66%' },
  { month: 'May', val: '₹7.3L', height: '78%' },
  { month: 'Jun', val: '₹7.9L', height: '88%' },
  { month: 'Jul', val: '₹8.4L', height: '98%' },
];

export const INITIAL_INVOICES = [
  { id: '#INV-2084', name: 'Rahul Krishnan', desc: 'Annual Pro Renewal · Due in 2 days', amount: '₹23,988', paid: false },
  { id: '#INV-2085', name: 'Meera Pillai', desc: 'Monthly Elite Coaching · Pending UPI', amount: '₹4,499', paid: false },
  { id: '#INV-2086', name: 'Vishal Raj', desc: 'Quarterly Starter · Overdue 3 days', amount: '₹3,897', paid: false },
  { id: '#INV-2087', name: 'Ananya Das', desc: 'Annual Elite Plan · Paid via GPay', amount: '₹43,188', paid: true },
];

export const PROGRAMS = [
  {
    id: 'strength',
    tag: '01 · IRON FLOOR',
    meta: '60–75 MIN • ALL LEVELS',
    title: 'Strength & Hypertrophy',
    desc: 'Calibrated competition racks, olympic barbells, and tracked progressive-overload blocks logged straight to each member profile.',
    cta: 'Book a session',
    note: 'Strength & Hypertrophy',
    image: '/images/program-strength.jpg',
    alt: 'Matte black olympic barbell and calibrated plates in strength zone',
  },
  {
    id: 'hiit',
    tag: '02 · TURF LAB',
    meta: '45 MIN • HIGH INTENSITY',
    title: 'HIIT & Conditioning',
    desc: 'Coach-paced metabolic intervals with battle ropes, sled pushes, ski ergs, and live batch capacity limits inside the app.',
    cta: 'Book a session',
    note: 'HIIT & Conditioning',
    image: '/images/program-hiit.jpg',
    alt: 'Athlete performing battle rope waves on dark turf',
  },
  {
    id: 'coaching',
    tag: '03 · 1-ON-1',
    meta: '60 MIN • PERSONALIZED',
    title: 'Personal Coaching',
    desc: 'Dedicated coach assignment, custom nutrition macro splits, weekly check-ins, and body-composition metrics synced in real time.',
    cta: 'Match a coach',
    note: 'Personal Coaching',
    image: '/images/program-coaching.jpg',
    alt: 'Personal trainer guiding barbell squat form check',
  },
  {
    id: 'recovery',
    tag: '04 · RESET ZONE',
    meta: '30–40 MIN • RECOVERY',
    title: 'Mobility & Recovery',
    desc: 'Guided decompression, myofascial release, and dynamic flexibility sessions engineered to keep members lifting pain-free year round.',
    cta: 'Reserve studio',
    note: 'Mobility & Recovery',
    image: '/images/program-recovery.jpg',
    alt: 'Minimalist dark recovery and mobility studio',
  },
];

export const PLANS = [
  {
    id: 'Starter',
    tier: 'STARTER',
    monthly: '1,299',
    annual: '1,039',
    monthlyNote: 'Billed monthly · Pause anytime',
    annualNote: '₹12,468 billed yearly · Save ₹3,120',
    cta: 'Choose Starter',
    featured: false,
    features: [
      'Full strength & cardio floor access',
      'Smart QR entry & attendance history',
      'Monthly BMI & weight check-in',
      'Locker room & filtered hydration',
    ],
  },
  {
    id: 'Pro Performance',
    tier: 'PRO PERFORMANCE',
    monthly: '2,499',
    annual: '1,999',
    monthlyNote: 'Billed monthly · Best value',
    annualNote: '₹23,988 billed yearly · Save ₹6,000',
    cta: 'Join Pro Performance',
    featured: true,
    features: [
      'Everything in Starter tier',
      'Unlimited HIIT & mobility batches',
      'Bi-weekly coach form & program review',
      'Custom macro & diet tracking in portal',
      '2 guest passes every month',
    ],
  },
  {
    id: 'Elite Coaching',
    tier: 'ELITE COACHING',
    monthly: '4,499',
    annual: '3,599',
    monthlyNote: 'Billed monthly · Limited slots',
    annualNote: '₹43,188 billed yearly · Save ₹10,800',
    cta: 'Apply for Elite',
    featured: false,
    features: [
      'Everything in Pro Performance',
      '12 dedicated 1-on-1 coaching sessions',
      'Full recovery studio & compression access',
      'Priority batch booking & WhatsApp coach line',
      'Quarterly body-composition report',
    ],
  },
];

export const SCHEDULE_DATA = {
  MON: [
    { time: '06:00 AM', dur: '60 MIN', name: 'Powerlifting Foundations', coach: 'Coach Vikram Menon · Iron Floor', spots: 5 },
    { time: '07:30 AM', dur: '45 MIN', name: 'Metabolic Turf HIIT', coach: 'Coach Nisha Nair · Turf Lab', spots: 2 },
    { time: '06:00 PM', dur: '60 MIN', name: 'Upper Body Hypertrophy', coach: 'Coach Vikram Menon · Iron Floor', spots: 7 },
    { time: '07:30 PM', dur: '40 MIN', name: 'Spine & Hip Mobility', coach: 'Coach Pranav Das · Reset Zone', spots: 9 },
  ],
  TUE: [
    { time: '06:30 AM', dur: '45 MIN', name: 'Battle Ropes & Conditioning', coach: 'Coach Nisha Nair · Turf Lab', spots: 4 },
    { time: '08:00 AM', dur: '60 MIN', name: 'Lower Body Strength', coach: 'Coach Vikram Menon · Iron Floor', spots: 6 },
    { time: '05:30 PM', dur: '45 MIN', name: 'Core & Athletic Agility', coach: 'Coach Nisha Nair · Turf Lab', spots: 3 },
    { time: '07:00 PM', dur: '35 MIN', name: 'Recovery Stretch & Breathwork', coach: 'Coach Pranav Das · Reset Zone', spots: 10 },
  ],
  WED: [
    { time: '06:00 AM', dur: '60 MIN', name: 'Push-Pull Strength Block', coach: 'Coach Vikram Menon · Iron Floor', spots: 8 },
    { time: '07:30 AM', dur: '45 MIN', name: 'EMOM Engine Circuit', coach: 'Coach Nisha Nair · Turf Lab', spots: 2 },
    { time: '06:30 PM', dur: '60 MIN', name: 'Deadlift Technique Lab', coach: 'Coach Vikram Menon · Iron Floor', spots: 4 },
    { time: '08:00 PM', dur: '40 MIN', name: 'Myofascial Reset', coach: 'Coach Pranav Das · Reset Zone', spots: 6 },
  ],
  THU: [
    { time: '06:30 AM', dur: '45 MIN', name: 'Sled & Kettlebell HIIT', coach: 'Coach Nisha Nair · Turf Lab', spots: 5 },
    { time: '08:00 AM', dur: '60 MIN', name: 'Squat & Accessory Volume', coach: 'Coach Vikram Menon · Iron Floor', spots: 7 },
    { time: '06:00 PM', dur: '45 MIN', name: 'Athletic Conditioning', coach: 'Coach Nisha Nair · Turf Lab', spots: 3 },
    { time: '07:30 PM', dur: '40 MIN', name: 'Shoulder Bulletproofing', coach: 'Coach Pranav Das · Reset Zone', spots: 8 },
  ],
  FRI: [
    { time: '06:00 AM', dur: '60 MIN', name: 'Full-Body Barbell Complex', coach: 'Coach Vikram Menon · Iron Floor', spots: 4 },
    { time: '07:30 AM', dur: '45 MIN', name: 'Friday Burnout HIIT', coach: 'Coach Nisha Nair · Turf Lab', spots: 1 },
    { time: '06:00 PM', dur: '60 MIN', name: 'Hypertrophy Finisher', coach: 'Coach Vikram Menon · Iron Floor', spots: 6 },
    { time: '07:30 PM', dur: '40 MIN', name: 'Active Recovery Flow', coach: 'Coach Pranav Das · Reset Zone', spots: 9 },
  ],
  SAT: [
    { time: '07:00 AM', dur: '75 MIN', name: 'Open Barbell Workshop', coach: 'Coach Vikram Menon · Iron Floor', spots: 5 },
    { time: '08:45 AM', dur: '60 MIN', name: 'Team Turf Challenge', coach: 'Coach Nisha Nair · Turf Lab', spots: 4 },
    { time: '10:30 AM', dur: '45 MIN', name: 'Nutrition Q&A + Mobility', coach: 'Coach Pranav Das · Reset Zone', spots: 11 },
  ],
};

export const TRAINERS = [
  {
    name: 'Vikram Menon',
    exp: '9 YRS',
    role: 'Head Strength & Powerlifting Coach',
    tags: ['CSCS', 'Barbell Mechanics', 'Hypertrophy'],
    image: '/images/trainer-1.jpg',
    alt: 'Coach Vikram Menon, Head Strength Coach',
    note: 'Coach Vikram Menon (Strength)',
  },
  {
    name: 'Nisha Nair',
    exp: '7 YRS',
    role: 'HIIT & Metabolic Conditioning Lead',
    tags: ['ACE-CPT', 'Functional Turf', 'Fat Loss'],
    image: '/images/trainer-2.jpg',
    alt: 'Coach Nisha Nair, HIIT and Conditioning Lead',
    note: 'Coach Nisha Nair (HIIT)',
  },
  {
    name: 'Pranav Das',
    exp: '11 YRS',
    role: 'Mobility & Sports Nutrition Coach',
    tags: ['PN-L1', 'Rehab Prep', 'Macros'],
    image: '/images/trainer-3.jpg',
    alt: 'Coach Pranav Das, Mobility and Nutrition Specialist',
    note: 'Coach Pranav Das (Mobility & Nutrition)',
  },
];

export const TESTIMONIALS = [
  {
    chip: '-14 KG · 16 WKS',
    quote:
      '“Having my morning HIIT seat, nutrition check-ins, and renewal alerts in one clean portal made staying consistent effortless. Never missed a cycle since January.”',
    initials: 'AK',
    name: 'Akhil Krishna',
    role: 'Pro Performance Member',
  },
  {
    chip: '+35 KG DEADLIFT',
    quote:
      '“Coach Vikram tracks every training block cleanly. Walking into the iron floor knowing my exact weights and recovery status completely changed how I lift.”',
    initials: 'SR',
    name: 'Sreelakshmi Rao',
    role: 'Elite Coaching Member',
  },
  {
    chip: '94% RENEWAL RATE',
    quote:
      '“Before switching to GYM-ANU, we chased fees on paper registers every week. QR attendance and automated billing reminders saved us hours every single day.”',
    initials: 'MJ',
    name: 'Manoj Joseph',
    role: 'Operations Manager',
  },
];
