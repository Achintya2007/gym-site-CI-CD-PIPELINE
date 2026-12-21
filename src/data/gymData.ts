export type ProgramCategory = 'Strength' | 'Conditioning' | 'Mobility';

export interface ProgramSpec {
  label: string;
  value: string;
}

export interface TrainingProgram {
  id: string;
  title: string;
  category: ProgramCategory;
  duration: string;
  groupSize: string;
  coach: string;
  image: string;
  alt: string;
  summary: string;
  description: string;
  equipment: string;
  weeklySplit: string[];
  outcome: string;
  specs: ProgramSpec[];
}

export type Weekday = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat';

export interface ScheduleSession {
  id: string;
  day: Weekday;
  time: string;
  title: string;
  category: ProgramCategory;
  coach: string;
  level: string;
  duration: string;
  spotsLeft: number;
}

export interface CoachProfile {
  initials: string;
  name: string;
  role: string;
  credentials: string;
  specialty: string;
  bio: string;
}

export interface MembershipTier {
  id: string;
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export const HERO_MEDIA = {
  src: '/src/assets/images/gym_hero_floor_1797831496546.jpg',
  alt: 'Ironworks strength gym interior with matte black squat racks, calibrated iron plates, and directional warm spotlights',
  caption: 'Main Rack Hall · 16 calibrated competition stations · Open 05:30 to 22:30',
};

export const FLOOR_MEDIA = {
  src: '/src/assets/images/gym_dumbbells_rack_1797831496772.jpg',
  alt: 'Row of knurled steel dumbbells neatly arranged on a matte black steel rack',
  caption: 'Free-weight wing · Knurled steel dumbbells from 4 kg to 60 kg',
};

export const PROOF_METRICS = [
  { value: '14,000 sq ft', label: 'Training floor, platforms & turf' },
  { value: '16', label: 'Calibrated competition squat racks' },
  { value: '1:8', label: 'Maximum coach-to-lifter ratio' },
  { value: '32+', label: 'Coached sessions every week' },
];

export const PROGRAMS: TrainingProgram[] = [
  {
    id: 'barbell-foundations',
    title: 'Barbell Foundations',
    category: 'Strength',
    duration: '60 min',
    groupSize: 'Max 8 lifters',
    coach: 'Arjun Kulkarni',
    image: '/src/assets/images/gym_barbell_strength_1797831495435.jpg',
    alt: 'Matte black barbell loaded with cast iron plates on a dark oak deadlift platform',
    summary:
      'Progressive squat, bench press, deadlift, and overhead press blocks tracked over 12-week cycles.',
    description:
      'Built for lifters who want measurable strength without guesswork. Every session starts with movement prep, moves into a coached primary compound lift at prescribed percentages, and finishes with targeted accessory work tailored to weak points.',
    equipment: 'Power racks, calibrated kg plates, deadlift bars, specialty handles',
    weeklySplit: [
      'Day 1: Competition back squat and horizontal push accessories',
      'Day 2: Bench press volume and upper-back hypertrophy',
      'Day 3: Deadlift mechanics, hip hinge work, and loaded carries',
    ],
    outcome: 'Members average +28 kg on their 3-lift total within the first 16 weeks.',
    specs: [
      { label: 'Head Coach', value: 'Arjun Kulkarni' },
      { label: 'Session Length', value: '60 min' },
      { label: 'Experience', value: 'All levels' },
      { label: 'Cycle Length', value: '12 weeks' },
    ],
  },
  {
    id: 'metabolic-conditioning',
    title: 'Turf & Engine',
    category: 'Conditioning',
    duration: '50 min',
    groupSize: 'Max 10 lifters',
    coach: 'Meera Rao',
    image: '/src/assets/images/gym_conditioning_turf_1797831497101.jpg',
    alt: 'Indoor black conditioning turf lane with a matte steel prowler sled and neatly lined kettlebells',
    summary:
      'High-output sled pushes, kettlebell intervals, and rowing paces programmed for real work capacity.',
    description:
      'Forget random circuits that leave you exhausted without progress. Turf & Engine rotates between aerobic base intervals, lactic threshold blocks, and explosive sled sprints so heart-rate recovery improves measurably month over month.',
    equipment: 'Prowler sleds, Concept2 rowers, ski ergs, cast iron kettlebells',
    weeklySplit: [
      'Zone 2 pacing blocks with ergometer splits tracked weekly',
      'Heavy sled pushes paired with loaded farmer carries',
      'Short anaerobic repeatability intervals with timed rest',
    ],
    outcome: 'Average 500m row split drops by 9 seconds over 10 weeks of attendance.',
    specs: [
      { label: 'Head Coach', value: 'Meera Rao' },
      { label: 'Session Length', value: '50 min' },
      { label: 'Intensity', value: 'Scaled per heart rate' },
      { label: 'Group Cap', value: '10 athletes' },
    ],
  },
  {
    id: 'olympic-lifting',
    title: 'Olympic Weightlifting',
    category: 'Strength',
    duration: '75 min',
    groupSize: 'Max 6 lifters',
    coach: 'Nikhil Subramanian',
    image: '/src/assets/images/gym_olympic_lifting_1797831496066.jpg',
    alt: 'Clean Olympic weightlifting platform with slate and black competition bumper plates and chalk stand',
    summary:
      'Technical coaching on the snatch, clean, and jerk using video feedback and pull variations.',
    description:
      'Small-group sessions capped at six athletes ensure every lift receives direct eye-line feedback. We break down receiving positions, bar path speed, and front squat strength on dedicated hardwood-and-rubber lifting platforms.',
    equipment: 'Competition needle-bearing bars, kg bumper plates, pulling blocks',
    weeklySplit: [
      'Snatch technical complexes, hang positions, and overhead stability',
      'Clean & jerk footwork, split timing, and heavy front squats',
      'Barbell velocity pulls and positional pauses',
    ],
    outcome: 'Dedicated platform coaching for both first-time lifters and national qualifiers.',
    specs: [
      { label: 'Head Coach', value: 'Nikhil Subramanian' },
      { label: 'Session Length', value: '75 min' },
      { label: 'Experience', value: 'Beginner to competitive' },
      { label: 'Group Cap', value: '6 athletes' },
    ],
  },
  {
    id: 'mobility-recovery',
    title: 'Mobility & Reset',
    category: 'Mobility',
    duration: '45 min',
    groupSize: 'Max 10 lifters',
    coach: 'Meera Rao',
    image: '/src/assets/images/gym_mobility_studio_1797831494334.jpg',
    alt: 'Minimalist gym recovery studio with dark timber wall bars, cork mats, and warm perimeter lighting',
    summary:
      'Loaded joint mobility, thoracic decompression, and breath-led cooldowns built specifically for lifters.',
    description:
      'Designed as the counterweight to heavy barbell work. Sessions combine end-range hip and shoulder strength, Swedish stall-bar decompression, and controlled breathing to restore range of motion under tension.',
    equipment: 'Timber stall bars, cork mats, gymnastic rings, density rollers',
    weeklySplit: [
      'Hip internal rotation and ankle dorsiflexion drills for deeper squats',
      'Thoracic extension and scapular control for overhead pressing',
      'Parasympathetic down-regulation breathing to close the week',
    ],
    outcome: 'Helps members maintain pain-free training continuity across heavy blocks.',
    specs: [
      { label: 'Head Coach', value: 'Meera Rao' },
      { label: 'Session Length', value: '45 min' },
      { label: 'Intensity', value: 'Restorative / Active' },
      { label: 'Studio', value: 'Quiet Room 02' },
    ],
  },
];

export const WEEKDAYS: Weekday[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const CLASS_SCHEDULE: ScheduleSession[] = [
  { id: 'mon-1', day: 'Mon', time: '06:00', title: 'Barbell Foundations', category: 'Strength', coach: 'Arjun K.', level: 'All levels', duration: '60 min', spotsLeft: 3 },
  { id: 'mon-2', day: 'Mon', time: '07:30', title: 'Turf & Engine', category: 'Conditioning', coach: 'Meera R.', level: 'Scaled', duration: '50 min', spotsLeft: 4 },
  { id: 'mon-3', day: 'Mon', time: '18:00', title: 'Olympic Weightlifting', category: 'Strength', coach: 'Nikhil S.', level: 'Intermediate', duration: '75 min', spotsLeft: 2 },
  { id: 'mon-4', day: 'Mon', time: '19:30', title: 'Mobility & Reset', category: 'Mobility', coach: 'Meera R.', level: 'All levels', duration: '45 min', spotsLeft: 6 },

  { id: 'tue-1', day: 'Tue', time: '06:30', title: 'Turf & Engine', category: 'Conditioning', coach: 'Meera R.', level: 'All levels', duration: '50 min', spotsLeft: 5 },
  { id: 'tue-2', day: 'Tue', time: '08:00', title: 'Barbell Foundations', category: 'Strength', coach: 'Arjun K.', level: 'All levels', duration: '60 min', spotsLeft: 2 },
  { id: 'tue-3', day: 'Tue', time: '18:30', title: 'Barbell Foundations', category: 'Strength', coach: 'Arjun K.', level: 'All levels', duration: '60 min', spotsLeft: 1 },
  { id: 'tue-4', day: 'Tue', time: '20:00', title: 'Mobility & Reset', category: 'Mobility', coach: 'Meera R.', level: 'All levels', duration: '45 min', spotsLeft: 5 },

  { id: 'wed-1', day: 'Wed', time: '06:00', title: 'Olympic Weightlifting', category: 'Strength', coach: 'Nikhil S.', level: 'All levels', duration: '75 min', spotsLeft: 3 },
  { id: 'wed-2', day: 'Wed', time: '07:30', title: 'Barbell Foundations', category: 'Strength', coach: 'Arjun K.', level: 'All levels', duration: '60 min', spotsLeft: 4 },
  { id: 'wed-3', day: 'Wed', time: '18:00', title: 'Turf & Engine', category: 'Conditioning', coach: 'Meera R.', level: 'High output', duration: '50 min', spotsLeft: 2 },
  { id: 'wed-4', day: 'Wed', time: '19:15', title: 'Mobility & Reset', category: 'Mobility', coach: 'Meera R.', level: 'All levels', duration: '45 min', spotsLeft: 7 },

  { id: 'thu-1', day: 'Thu', time: '06:30', title: 'Barbell Foundations', category: 'Strength', coach: 'Arjun K.', level: 'All levels', duration: '60 min', spotsLeft: 3 },
  { id: 'thu-2', day: 'Thu', time: '08:00', title: 'Turf & Engine', category: 'Conditioning', coach: 'Meera R.', level: 'Scaled', duration: '50 min', spotsLeft: 6 },
  { id: 'thu-3', day: 'Thu', time: '18:00', title: 'Olympic Weightlifting', category: 'Strength', coach: 'Nikhil S.', level: 'All levels', duration: '75 min', spotsLeft: 2 },
  { id: 'thu-4', day: 'Thu', time: '19:30', title: 'Barbell Foundations', category: 'Strength', coach: 'Arjun K.', level: 'All levels', duration: '60 min', spotsLeft: 4 },

  { id: 'fri-1', day: 'Fri', time: '06:00', title: 'Turf & Engine', category: 'Conditioning', coach: 'Meera R.', level: 'All levels', duration: '50 min', spotsLeft: 3 },
  { id: 'fri-2', day: 'Fri', time: '07:30', title: 'Olympic Weightlifting', category: 'Strength', coach: 'Nikhil S.', level: 'Intermediate', duration: '75 min', spotsLeft: 2 },
  { id: 'fri-3', day: 'Fri', time: '17:30', title: 'Barbell Foundations', category: 'Strength', coach: 'Arjun K.', level: 'All levels', duration: '60 min', spotsLeft: 5 },
  { id: 'fri-4', day: 'Fri', time: '19:00', title: 'Mobility & Reset', category: 'Mobility', coach: 'Meera R.', level: 'All levels', duration: '45 min', spotsLeft: 6 },

  { id: 'sat-1', day: 'Sat', time: '07:30', title: 'Team Conditioning', category: 'Conditioning', coach: 'Meera R.', level: 'All levels', duration: '60 min', spotsLeft: 4 },
  { id: 'sat-2', day: 'Sat', time: '09:00', title: 'Open Platform Clinic', category: 'Strength', coach: 'Nikhil S.', level: 'All levels', duration: '90 min', spotsLeft: 3 },
  { id: 'sat-3', day: 'Sat', time: '11:00', title: 'Mobility & Reset', category: 'Mobility', coach: 'Meera R.', level: 'All levels', duration: '45 min', spotsLeft: 8 },
];

export const COACHES: CoachProfile[] = [
  {
    initials: 'AK',
    name: 'Arjun Kulkarni',
    role: 'Head of Strength',
    credentials: 'CSCS · 9 years coaching',
    specialty: 'Powerlifting & hypertrophy cycles',
    bio: 'Leads programming across all 12-week barbell blocks and coaches lifters preparing for their first local meet through national totals.',
  },
  {
    initials: 'MR',
    name: 'Meera Rao',
    role: 'Conditioning & Mobility Lead',
    credentials: 'EXOS-XPS · FRCms',
    specialty: 'Energy systems & joint longevity',
    bio: 'Designs our Turf & Engine progressions and Mobility & Reset sessions to keep heavy lifters moving fast and pain-free.',
  },
  {
    initials: 'NS',
    name: 'Nikhil Subramanian',
    role: 'Olympic Lifting Coach',
    credentials: 'IWLF Level 2 · Former state medalist',
    specialty: 'Snatch, clean & jerk mechanics',
    bio: 'Specializes in bar-path video diagnostics and teaching technically sound overhead positions to athletes of every starting level.',
  },
];

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'open-floor',
    name: 'Open Floor',
    monthlyPrice: 3800,
    annualPrice: 3200,
    description: 'Full access to competition racks, free weights, turf lane, and recovery room.',
    features: [
      'Unlimited access 05:30–22:30, Mon–Sat',
      'All 16 calibrated racks & Olympic platforms',
      'Baseline movement screening on signup',
      'Digital workout log and rack booking',
    ],
  },
  {
    id: 'coached',
    name: 'Coached',
    monthlyPrice: 6400,
    annualPrice: 5400,
    description: 'Complete floor access plus unlimited small-group classes every week.',
    features: [
      'Everything in Open Floor membership',
      'Unlimited Barbell, Turf, Lifting & Mobility classes',
      'Quarterly 1-on-1 strength & body-comp review',
      '2 complimentary guest passes per month',
    ],
    highlighted: true,
  },
  {
    id: 'performance',
    name: 'Performance',
    monthlyPrice: 12500,
    annualPrice: 10600,
    description: 'Custom programming written for your schedule with dedicated weekly 1-on-1 coaching.',
    features: [
      'Everything in Coached membership',
      '2 private coaching sessions every week',
      'Custom nutrition targets and macro review',
      'Dedicated gear locker and laundry service',
    ],
  },
];
