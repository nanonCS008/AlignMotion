export interface Exercise {
  id: string;
  name: string;
  order: number;
  duration: string;
  durationSec: number;
  category: string;
  cues: string[];
  videoSrc: string;
  setup: string;
  steps: string[];
  breatheCue: string;
  doTips: string[];
  avoidTips: string[];
  safetyNote: string;
}

export const exercises: Exercise[] = [
  {
    id: "shoulder-rolls",
    name: "Shoulder Rolls",
    order: 1,
    duration: "30s",
    durationSec: 30,
    category: "Upper Body",
    cues: ["Gentle", "Seated OK", "Warmup"],
    videoSrc: "/videos/01-shoulder-rolls.mp4",
    setup:
      "Sit or stand tall with arms relaxed at your sides and chin gently tucked.",
    steps: [
      "Slowly lift both shoulders toward your ears.",
      "Roll them backward, gently squeezing shoulder blades.",
      "Lower shoulders down and slightly forward to complete the circle.",
      "Perform 5 rolls backward, then 5 rolls forward.",
    ],
    breatheCue: "Inhale as shoulders rise; exhale as they roll down.",
    doTips: [
      "Keep movements slow and controlled",
      "Maintain relaxed neck throughout",
    ],
    avoidTips: [
      "Do not force the range if you feel pinching",
      "Avoid shrugging aggressively toward ears",
    ],
    safetyNote:
      "Stop if you feel sharp pain, tingling, or numbness in your shoulders or arms.",
  },
  {
    id: "arm-circles",
    name: "Arm Circles",
    order: 2,
    duration: "30s",
    durationSec: 30,
    category: "Upper Body",
    cues: ["Mobility", "Standing", "Progressive"],
    videoSrc: "/videos/02-arm-circles.mp4",
    setup:
      "Stand with feet shoulder-width apart, arms extended out to the sides at shoulder height.",
    steps: [
      "Begin making small forward circles with both arms.",
      "Gradually increase the circle size over 5 repetitions.",
      "Reverse direction and repeat with gradually smaller circles.",
      "Return arms to your sides and shake them gently.",
    ],
    breatheCue:
      "Breathe naturally throughout; avoid holding your breath.",
    doTips: [
      "Keep your core lightly engaged for stability",
      "Start with small circles and progress only as comfortable",
    ],
    avoidTips: [
      "Do not swing arms forcefully",
      "Avoid locking your elbows at full extension",
    ],
    safetyNote:
      "Reduce the range of motion if you feel any shoulder discomfort or clicking.",
  },
  {
    id: "wall-slides",
    name: "Wall Slides",
    order: 3,
    duration: "45s",
    durationSec: 45,
    category: "Upper Body",
    cues: ["Wall Required", "Posture", "Controlled"],
    videoSrc: "/videos/03-wall-slides.mp4",
    setup:
      "Stand with your back flat against a wall, feet about 6 inches from the base.",
    steps: [
      "Place arms against the wall in a goalpost position (elbows at 90°).",
      "Slowly slide your arms upward, keeping contact with the wall.",
      "Extend as high as comfortable without arching your back.",
      "Slowly return to the starting position.",
      "Repeat 8 times at a steady pace.",
    ],
    breatheCue: "Inhale as arms slide up; exhale as they return down.",
    doTips: [
      "Keep your lower back pressed gently against the wall",
      "Focus on smooth, continuous movement",
    ],
    avoidTips: [
      "Do not arch your lower back away from the wall",
      "Avoid forcing arms beyond a comfortable overhead range",
    ],
    safetyNote:
      "If you cannot maintain wall contact with your arms, reduce the range. Stop if sharp pain occurs.",
  },
  {
    id: "heel-slides",
    name: "Heel Slides",
    order: 4,
    duration: "40s",
    durationSec: 40,
    category: "Lower Body",
    cues: ["Lying Down", "Knee Friendly", "Gentle"],
    videoSrc: "/videos/04-heel-slides.mp4",
    setup:
      "Lie on your back on a firm surface with both knees bent and feet flat.",
    steps: [
      "Slowly slide one heel along the surface, straightening your leg.",
      "Pause briefly at full extension without locking your knee.",
      "Slide the heel back to the starting bent position.",
      "Alternate legs for 5 repetitions each side.",
    ],
    breatheCue: "Exhale as you extend; inhale as you return.",
    doTips: [
      "Keep your lower back neutral against the surface",
      "Move at a pace that feels controlled and comfortable",
    ],
    avoidTips: [
      "Do not press your lower back flat or arch it excessively",
      "Avoid jerky or rapid sliding motions",
    ],
    safetyNote:
      "If you experience knee pain during extension, reduce the range. Consult a professional if pain persists.",
  },
  {
    id: "seated-leg-extensions",
    name: "Seated Leg Extensions",
    order: 5,
    duration: "40s",
    durationSec: 40,
    category: "Lower Body",
    cues: ["Seated", "Quad Focus", "Steady"],
    videoSrc: "/videos/05-seated-leg-extensions.mp4",
    setup:
      "Sit on a sturdy chair with feet flat on the floor and back supported.",
    steps: [
      "Slowly extend one leg until it is roughly parallel with the floor.",
      "Hold at the top for 2 seconds, keeping your thigh on the chair.",
      "Lower the leg back down in a controlled manner.",
      "Complete 6 repetitions, then switch legs.",
    ],
    breatheCue: "Exhale as you extend the leg; inhale as you lower it.",
    doTips: [
      "Engage your thigh muscles gently at the top",
      "Use a controlled tempo — no swinging",
    ],
    avoidTips: [
      "Do not lock your knee aggressively at full extension",
      "Avoid leaning your torso backward",
    ],
    safetyNote:
      "Reduce the height of extension if you feel strain behind your knee. Stop if sharp discomfort occurs.",
  },
  {
    id: "hip-marches",
    name: "Hip Marches",
    order: 6,
    duration: "35s",
    durationSec: 35,
    category: "Hip & Core",
    cues: ["Seated", "Core Light", "Rhythmic"],
    videoSrc: "/videos/06-hip-marches.mp4",
    setup:
      "Sit upright on a chair with feet flat and hands resting on your thighs.",
    steps: [
      "Lift your right knee toward your chest in a marching motion.",
      "Lower it back down with control.",
      "Repeat with the left knee.",
      "Alternate for 10 total marches (5 per side) at a comfortable pace.",
    ],
    breatheCue:
      "Breathe in rhythm with the movement — exhale as the knee lifts.",
    doTips: [
      "Keep your back tall and avoid slouching",
      "Lift only as high as comfortable",
    ],
    avoidTips: [
      "Do not lean backward to lift the knee higher",
      "Avoid stamping the foot down on return",
    ],
    safetyNote:
      "If you feel hip pinching at the top of the movement, reduce the height of the lift.",
  },
  {
    id: "seated-knee-lifts",
    name: "Seated Knee Lifts",
    order: 7,
    duration: "35s",
    durationSec: 35,
    category: "Hip & Core",
    cues: ["Seated", "Stability", "Hold"],
    videoSrc: "/videos/07-seated-knee-lifts.mp4",
    setup:
      "Sit on a firm chair, feet hip-width apart, hands gripping the sides of the seat.",
    steps: [
      "Slowly raise one knee 3–4 inches off the chair.",
      "Hold for 3 seconds, keeping your torso steady.",
      "Lower the foot back to the floor.",
      "Perform 5 lifts per side, alternating.",
    ],
    breatheCue: "Exhale as you lift; inhale as you lower.",
    doTips: [
      "Focus on keeping your trunk still — the work is in the hip",
      "Grip the chair lightly for balance if needed",
    ],
    avoidTips: [
      "Do not lean to one side to help lift the leg",
      "Avoid holding your breath during the hold",
    ],
    safetyNote:
      "Skip this exercise if you have acute hip flexor pain. Reduce hold time if fatigued.",
  },
  {
    id: "hip-circles",
    name: "Hip Circles",
    order: 8,
    duration: "30s",
    durationSec: 30,
    category: "Hip & Core",
    cues: ["Standing", "Mobility", "Fluid"],
    videoSrc: "/videos/08-hip-circles.mp4",
    setup:
      "Stand with feet hip-width apart, hands on your hips, knees slightly soft.",
    steps: [
      "Begin rotating your hips in a slow clockwise circle.",
      "Keep the motion smooth and controlled, not jerky.",
      "Complete 5 circles clockwise.",
      "Reverse direction for 5 counterclockwise circles.",
    ],
    breatheCue: "Breathe naturally throughout the movement.",
    doTips: [
      "Keep the circles moderate in size",
      "Engage your core lightly to support your lower back",
    ],
    avoidTips: [
      "Do not whip your hips aggressively",
      "Avoid locking your knees during the movement",
    ],
    safetyNote:
      "Reduce the circle size if you feel lower back strain. Use a wall for balance if needed.",
  },
  {
    id: "pendulum-swings",
    name: "Pendulum Swings",
    order: 9,
    duration: "35s",
    durationSec: 35,
    category: "Lower Body",
    cues: ["Standing", "Balance", "Dynamic"],
    videoSrc: "/videos/09-pendulum-swings.mp4",
    setup:
      "Stand beside a wall or chair for support, weight on one leg, other leg relaxed.",
    steps: [
      "Gently swing the free leg forward and backward like a pendulum.",
      "Keep the swing controlled — let gravity assist, not force.",
      "Perform 8 swings, then switch to the other leg.",
      "Optionally add gentle side-to-side swings for 5 per leg.",
    ],
    breatheCue: "Breathe naturally; exhale on the forward swing.",
    doTips: [
      "Hold onto support for balance throughout",
      "Keep the standing knee slightly bent",
    ],
    avoidTips: [
      "Do not swing so high that you lose balance",
      "Avoid rotating your pelvis excessively",
    ],
    safetyNote:
      "Always use a stable support. Stop if you feel sharp hip or knee pain during the swing.",
  },
  {
    id: "mini-squats",
    name: "Mini Squats",
    order: 10,
    duration: "40s",
    durationSec: 40,
    category: "Lower Body",
    cues: ["Standing", "Functional", "Strength"],
    videoSrc: "/videos/10-mini-squats.mp4",
    setup:
      "Stand with feet shoulder-width apart, toes pointing slightly outward. Use a chair behind you for safety.",
    steps: [
      "Slowly bend your knees to lower your hips a few inches — like sitting back slightly.",
      "Keep your chest lifted and weight in your heels.",
      "Pause at the bottom for 1 second.",
      "Push through your heels to stand back up.",
      "Repeat 8 times at a controlled pace.",
    ],
    breatheCue: "Inhale as you lower; exhale as you stand.",
    doTips: [
      "Think 'sit back' rather than 'bend down'",
      "Only go as low as you feel stable and comfortable",
    ],
    avoidTips: [
      "Do not let your knees travel forward past your toes",
      "Avoid rounding your back at any point",
    ],
    safetyNote:
      "Keep a chair behind you to sit into if you lose balance. Stop if you feel knee or back pain.",
  },
];

export const demoRoutineOrder = [
  "shoulder-rolls",
  "arm-circles",
  "wall-slides",
  "heel-slides",
  "seated-leg-extensions",
  "hip-marches",
  "seated-knee-lifts",
  "hip-circles",
  "pendulum-swings",
  "mini-squats",
];

export function getDemoRoutine(): Exercise[] {
  return demoRoutineOrder
    .map((id) => exercises.find((e) => e.id === id))
    .filter((e): e is Exercise => e !== undefined);
}

export function getExerciseById(id: string): Exercise | undefined {
  return exercises.find((e) => e.id === id);
}

export const categories = Array.from(new Set(exercises.map((e) => e.category)));
