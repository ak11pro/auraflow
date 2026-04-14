import { u as useNavigate, b as useInternetIdentity, r as reactExports, j as jsxRuntimeExports, e as cn } from "./index-72IJiV0A.js";
import { G as GlowIcon } from "./AnimatedIcon-CKwjUXeO.js";
import { c as createLucideIcon, R as ROUTES, D as Dumbbell, a as BottomNav } from "./BottomNav-Bf5OJ_Ex.js";
import { G as GlassCard } from "./GlassCard-BJRmFd11.js";
import { f as fitnessApi } from "./api-DcEjDksj.js";
import { A as ArrowLeft } from "./arrow-left-CIpu66Ye.js";
import { T as TrendingUp } from "./trending-up-BcHYRniu.js";
import { C as ChevronRight } from "./chevron-right-UIIUc9Bk.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode);
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const WORKOUT_PLANS = {
  fat_loss: [
    {
      day: "Mon",
      focus: "HIIT Cardio",
      isRest: false,
      exercises: [
        {
          name: "Burpees",
          sets: 4,
          reps: "10",
          muscles: "Full Body",
          icon: "🏃",
          instructions: [
            "Stand feet shoulder-width apart",
            "Drop hands to floor, jump feet back to plank",
            "Do a push-up, jump feet forward",
            "Jump up with arms overhead"
          ]
        },
        {
          name: "Mountain Climbers",
          sets: 3,
          reps: "45s",
          muscles: "Core & Cardio",
          icon: "⛰️",
          instructions: [
            "Start in a high plank position",
            "Drive one knee toward chest quickly",
            "Alternate legs rapidly while keeping hips level",
            "Maintain tight core throughout"
          ]
        },
        {
          name: "Jump Squats",
          sets: 4,
          reps: "15",
          muscles: "Legs",
          icon: "🦵",
          instructions: [
            "Stand with feet hip-width apart",
            "Lower into a squat position",
            "Explode upward into a jump",
            "Land softly and repeat immediately"
          ]
        },
        {
          name: "High Knees",
          sets: 3,
          reps: "60s",
          muscles: "Cardio",
          icon: "🏃",
          instructions: [
            "Stand in place, jog on the spot",
            "Drive each knee up to hip height",
            "Pump arms in sync with legs",
            "Keep a fast, consistent pace"
          ]
        }
      ]
    },
    {
      day: "Tue",
      focus: "Upper Body",
      isRest: false,
      exercises: [
        {
          name: "Push-ups",
          sets: 4,
          reps: "15",
          muscles: "Chest",
          icon: "💪",
          instructions: [
            "Place hands slightly wider than shoulders",
            "Keep body in a straight line from head to heels",
            "Lower chest to just above floor",
            "Press back up fully extending arms"
          ]
        },
        {
          name: "Tricep Dips",
          sets: 3,
          reps: "12",
          muscles: "Triceps",
          icon: "💪",
          instructions: [
            "Use a sturdy chair or bed edge",
            "Grip with hands, legs extended forward",
            "Bend elbows and lower your body",
            "Push back up without locking elbows"
          ]
        },
        {
          name: "Pike Push-ups",
          sets: 3,
          reps: "10",
          muscles: "Shoulders",
          icon: "🏋️",
          instructions: [
            "Form an inverted V with your body",
            "Hands wider than shoulders",
            "Bend elbows and lower head toward floor",
            "Push back to starting V position"
          ]
        }
      ]
    },
    { day: "Wed", focus: "Active Rest", isRest: true, exercises: [] },
    {
      day: "Thu",
      focus: "Core Burn",
      isRest: false,
      exercises: [
        {
          name: "Crunches",
          sets: 4,
          reps: "25",
          muscles: "Abs",
          icon: "🔥",
          instructions: [
            "Lie on back, knees bent, feet flat",
            "Hands behind head (don't pull neck)",
            "Curl shoulders off floor using abs",
            "Lower slowly — don't drop"
          ]
        },
        {
          name: "Plank",
          sets: 3,
          reps: "60s",
          muscles: "Core",
          icon: "💎",
          instructions: [
            "Forearms flat, elbows under shoulders",
            "Body straight from head to heels",
            "Squeeze glutes and core tight",
            "Breathe steadily — don't hold breath"
          ]
        },
        {
          name: "Leg Raises",
          sets: 3,
          reps: "15",
          muscles: "Lower Abs",
          icon: "🦵",
          instructions: [
            "Lie flat, hands under lower back",
            "Keep legs straight as you raise to 90°",
            "Lower slowly without touching floor",
            "Keep core engaged throughout"
          ]
        },
        {
          name: "Russian Twists",
          sets: 3,
          reps: "20",
          muscles: "Obliques",
          icon: "🌀",
          instructions: [
            "Sit with knees bent, lean back 45°",
            "Lift feet slightly off ground",
            "Clasp hands and rotate side to side",
            "Touch floor beside each hip"
          ]
        }
      ]
    },
    {
      day: "Fri",
      focus: "Lower Body",
      isRest: false,
      exercises: [
        {
          name: "Squats",
          sets: 4,
          reps: "20",
          muscles: "Quads & Glutes",
          icon: "🦵",
          instructions: [
            "Feet shoulder-width apart, toes out 30°",
            "Keep chest up, back straight",
            "Lower until thighs are parallel",
            "Drive through heels to stand"
          ]
        },
        {
          name: "Lunges",
          sets: 3,
          reps: "12 each",
          muscles: "Legs",
          icon: "🏃",
          instructions: [
            "Step forward with one leg",
            "Lower back knee toward floor",
            "Front thigh parallel to ground",
            "Push back to start with front heel"
          ]
        },
        {
          name: "Glute Bridges",
          sets: 3,
          reps: "20",
          muscles: "Glutes",
          icon: "🍑",
          instructions: [
            "Lie on back, knees bent",
            "Feet flat, hip-width apart",
            "Drive hips up, squeeze glutes at top",
            "Lower slowly and repeat"
          ]
        }
      ]
    },
    { day: "Sat", focus: "Stretch & Mobility", isRest: true, exercises: [] },
    { day: "Sun", focus: "Rest & Recover", isRest: true, exercises: [] }
  ],
  muscle_gain: [
    {
      day: "Mon",
      focus: "Push Day",
      isRest: false,
      exercises: [
        {
          name: "Push-ups",
          sets: 5,
          reps: "15",
          muscles: "Chest",
          icon: "💪",
          instructions: [
            "Place hands slightly wider than shoulders",
            "Keep body in a straight line",
            "Lower chest to just above floor",
            "Explode back up"
          ]
        },
        {
          name: "Diamond Push-ups",
          sets: 4,
          reps: "12",
          muscles: "Triceps & Inner Chest",
          icon: "💎",
          instructions: [
            "Form diamond shape with thumbs and index fingers",
            "Lower chest toward hands",
            "Press up fully",
            "Keep elbows close to body"
          ]
        },
        {
          name: "Pike Push-ups",
          sets: 4,
          reps: "12",
          muscles: "Shoulders",
          icon: "🏋️",
          instructions: [
            "Inverted V shape with your body",
            "Lower head toward ground",
            "Press back up powerfully",
            "Feel the shoulder burn"
          ]
        },
        {
          name: "Wide Push-ups",
          sets: 3,
          reps: "15",
          muscles: "Outer Chest",
          icon: "🦅",
          instructions: [
            "Hands wider than 2x shoulder width",
            "Elbows flare outward",
            "Squeeze chest at top",
            "Slow negative on the way down"
          ]
        }
      ]
    },
    {
      day: "Tue",
      focus: "Pull Day",
      isRest: false,
      exercises: [
        {
          name: "Doorframe Rows",
          sets: 4,
          reps: "12",
          muscles: "Back",
          icon: "🚪",
          instructions: [
            "Hold a doorframe at chest height",
            "Lean back at 45°, feet closer to door",
            "Pull chest toward hands",
            "Squeeze shoulder blades together"
          ]
        },
        {
          name: "Superman Hold",
          sets: 3,
          reps: "20",
          muscles: "Lower Back",
          icon: "🦸",
          instructions: [
            "Lie face down on floor",
            "Arms extended forward",
            "Lift arms and legs simultaneously",
            "Hold 2 sec, lower slowly"
          ]
        },
        {
          name: "Reverse Snow Angels",
          sets: 3,
          reps: "15",
          muscles: "Upper Back",
          icon: "❄️",
          instructions: [
            "Lie face down, arms at sides",
            "Lift arms and sweep above head",
            "Keep arms off ground throughout",
            "Control the movement both ways"
          ]
        }
      ]
    },
    { day: "Wed", focus: "Active Rest", isRest: true, exercises: [] },
    {
      day: "Thu",
      focus: "Legs Power",
      isRest: false,
      exercises: [
        {
          name: "Jump Squats",
          sets: 5,
          reps: "12",
          muscles: "Quads",
          icon: "🦵",
          instructions: [
            "Squat down to parallel",
            "Explode upward with maximum force",
            "Land softly, absorbing impact",
            "Immediately descend into next rep"
          ]
        },
        {
          name: "Bulgarian Split Squats",
          sets: 4,
          reps: "10 each",
          muscles: "Quads & Glutes",
          icon: "🏋️",
          instructions: [
            "Rear foot elevated on chair",
            "Front foot forward enough to squat",
            "Lower back knee toward floor",
            "Drive up through front heel"
          ]
        },
        {
          name: "Calf Raises",
          sets: 4,
          reps: "25",
          muscles: "Calves",
          icon: "🦶",
          instructions: [
            "Stand on edge of a step",
            "Heels hanging off the edge",
            "Rise up on toes maximally",
            "Lower heels below step level"
          ]
        }
      ]
    },
    {
      day: "Fri",
      focus: "Core Strength",
      isRest: false,
      exercises: [
        {
          name: "Plank",
          sets: 4,
          reps: "60s",
          muscles: "Full Core",
          icon: "💎",
          instructions: [
            "Forearms on ground, elbows under shoulders",
            "Back flat, no sagging or piking",
            "Brace as if expecting a punch",
            "Breathe steadily"
          ]
        },
        {
          name: "Dragon Flags",
          sets: 3,
          reps: "8",
          muscles: "Core",
          icon: "🐉",
          instructions: [
            "Lie on bench or floor, hold edge above head",
            "Raise legs and hips into a straight plank",
            "Lower body as one unit slowly",
            "Stop just before touching floor"
          ]
        },
        {
          name: "Ab Wheel Rollouts",
          sets: 3,
          reps: "10",
          muscles: "Deep Abs",
          icon: "⚙️",
          instructions: [
            "Kneel holding a rolled towel or hands",
            "Roll forward keeping core tight",
            "Extend as far as controllable",
            "Pull back to start using abs"
          ]
        }
      ]
    },
    { day: "Sat", focus: "Stretch & Recovery", isRest: true, exercises: [] },
    { day: "Sun", focus: "Rest Day", isRest: true, exercises: [] }
  ],
  six_pack: [
    {
      day: "Mon",
      focus: "Upper Abs",
      isRest: false,
      exercises: [
        {
          name: "Crunches",
          sets: 5,
          reps: "30",
          muscles: "Upper Abs",
          icon: "🔥",
          instructions: [
            "Lie on back, knees bent, feet flat",
            "Hands behind head lightly",
            "Exhale and curl up using abs",
            "Inhale on the way down"
          ]
        },
        {
          name: "Bicycle Crunches",
          sets: 4,
          reps: "20 each",
          muscles: "Obliques",
          icon: "🚴",
          instructions: [
            "Lie on back, hands behind head",
            "Bring knee toward opposite elbow",
            "Extend other leg straight",
            "Alternate in pedaling motion"
          ]
        },
        {
          name: "Plank",
          sets: 4,
          reps: "60s",
          muscles: "Full Core",
          icon: "💎",
          instructions: [
            "Forearms on ground",
            "Body perfectly straight",
            "Squeeze core hard throughout",
            "No movement allowed"
          ]
        }
      ]
    },
    {
      day: "Tue",
      focus: "Lower Abs",
      isRest: false,
      exercises: [
        {
          name: "Leg Raises",
          sets: 5,
          reps: "20",
          muscles: "Lower Abs",
          icon: "🦵",
          instructions: [
            "Lie flat, arms at sides",
            "Raise legs to 90° keeping them straight",
            "Lower slowly without touching floor",
            "Use abs to control the descent"
          ]
        },
        {
          name: "Flutter Kicks",
          sets: 4,
          reps: "30s",
          muscles: "Lower Abs",
          icon: "🌊",
          instructions: [
            "Lie on back, hands under butt",
            "Legs 6 inches off floor",
            "Alternate kicking up and down",
            "Keep core braced the entire time"
          ]
        },
        {
          name: "Reverse Crunches",
          sets: 4,
          reps: "20",
          muscles: "Lower Abs",
          icon: "🔄",
          instructions: [
            "Lie on back, legs at 90°",
            "Lift hips off floor curling knees to chest",
            "Pause and squeeze abs at top",
            "Lower hips slowly"
          ]
        }
      ]
    },
    { day: "Wed", focus: "Active Rest", isRest: true, exercises: [] },
    {
      day: "Thu",
      focus: "Obliques",
      isRest: false,
      exercises: [
        {
          name: "Russian Twists",
          sets: 5,
          reps: "20",
          muscles: "Obliques",
          icon: "🌀",
          instructions: [
            "Sit with knees bent, lean back 45°",
            "Lift feet off ground",
            "Rotate torso fully side to side",
            "Move slowly for maximum contraction"
          ]
        },
        {
          name: "Side Plank",
          sets: 3,
          reps: "45s each",
          muscles: "Side Core",
          icon: "📐",
          instructions: [
            "Lie on side, forearm on ground",
            "Lift hips forming a straight line",
            "Stack feet or stagger for balance",
            "Hold with glutes squeezed"
          ]
        }
      ]
    },
    {
      day: "Fri",
      focus: "Full Core Blast",
      isRest: false,
      exercises: [
        {
          name: "Mountain Climbers",
          sets: 4,
          reps: "45s",
          muscles: "Core & Cardio",
          icon: "⛰️",
          instructions: [
            "High plank position",
            "Drive alternating knees to chest",
            "Move fast for cardio, slow for strength",
            "Keep hips level"
          ]
        },
        {
          name: "V-ups",
          sets: 4,
          reps: "15",
          muscles: "Full Abs",
          icon: "✌️",
          instructions: [
            "Lie flat, arms extended overhead",
            "Simultaneously lift legs and torso",
            "Touch toes at the top",
            "Lower fully and repeat"
          ]
        }
      ]
    },
    { day: "Sat", focus: "Cardio + Stretch", isRest: true, exercises: [] },
    { day: "Sun", focus: "Rest Day", isRest: true, exercises: [] }
  ],
  chest_focus: [
    {
      day: "Mon",
      focus: "Chest Power",
      isRest: false,
      exercises: [
        {
          name: "Standard Push-ups",
          sets: 5,
          reps: "20",
          muscles: "Mid Chest",
          icon: "💪",
          instructions: [
            "Shoulder-width hand placement",
            "Body straight, core tight",
            "Touch chest to floor",
            "Full lockout at top"
          ]
        },
        {
          name: "Wide Push-ups",
          sets: 4,
          reps: "15",
          muscles: "Outer Chest",
          icon: "🦅",
          instructions: [
            "Hands 2x shoulder width",
            "Elbows point outward",
            "Lower until chest 1 inch from floor",
            "Squeeze chest hard at top"
          ]
        },
        {
          name: "Diamond Push-ups",
          sets: 4,
          reps: "12",
          muscles: "Inner Chest & Triceps",
          icon: "💎",
          instructions: [
            "Index fingers and thumbs form diamond",
            "Keep elbows close to body",
            "Lower nose to diamond",
            "Press up contracting triceps"
          ]
        },
        {
          name: "Incline Push-ups",
          sets: 3,
          reps: "20",
          muscles: "Lower Chest",
          icon: "📈",
          instructions: [
            "Hands on elevated surface (chair/bed)",
            "Body at 45° decline angle",
            "Lower chest to the surface",
            "Feel stretch in lower pec"
          ]
        }
      ]
    },
    {
      day: "Tue",
      focus: "Shoulder & Arms",
      isRest: false,
      exercises: [
        {
          name: "Pike Push-ups",
          sets: 4,
          reps: "15",
          muscles: "Shoulders",
          icon: "🏋️",
          instructions: [
            "Form inverted V",
            "Head between arms",
            "Lower crown toward floor",
            "Press back up"
          ]
        },
        {
          name: "Tricep Dips",
          sets: 4,
          reps: "15",
          muscles: "Triceps",
          icon: "🪑",
          instructions: [
            "Use chair or bed edge",
            "Fingers forward, arms straight",
            "Lower by bending elbows to 90°",
            "Press back up"
          ]
        }
      ]
    },
    { day: "Wed", focus: "Active Rest", isRest: true, exercises: [] },
    {
      day: "Thu",
      focus: "Chest Volume",
      isRest: false,
      exercises: [
        {
          name: "Pseudo Planche Push-ups",
          sets: 4,
          reps: "10",
          muscles: "Chest & Shoulders",
          icon: "🔥",
          instructions: [
            "Lean forward in push-up position",
            "Hands point backward slightly",
            "Lower very slowly (3 sec)",
            "Press back up explosively"
          ]
        },
        {
          name: "Archer Push-ups",
          sets: 3,
          reps: "8 each",
          muscles: "Unilateral Chest",
          icon: "🏹",
          instructions: [
            "Wide hand placement",
            "Shift weight over one arm",
            "Lower body toward the bent-arm side",
            "Other arm stays extended for balance"
          ]
        }
      ]
    },
    {
      day: "Fri",
      focus: "Chest Finisher",
      isRest: false,
      exercises: [
        {
          name: "Push-up Drop Set",
          sets: 3,
          reps: "Max",
          muscles: "Full Chest",
          icon: "⚡",
          instructions: [
            "Start with standard push-ups to failure",
            "Drop immediately to knees, continue",
            "No rest between variations",
            "Track total reps per set"
          ]
        }
      ]
    },
    { day: "Sat", focus: "Mobility Work", isRest: true, exercises: [] },
    { day: "Sun", focus: "Rest Day", isRest: true, exercises: [] }
  ],
  endurance: [
    {
      day: "Mon",
      focus: "Cardio Base",
      isRest: false,
      exercises: [
        {
          name: "Jumping Jacks",
          sets: 4,
          reps: "60s",
          muscles: "Full Body",
          icon: "⭐",
          instructions: [
            "Stand upright, feet together",
            "Jump while spreading legs shoulder-width",
            "Raise arms overhead simultaneously",
            "Jump back to start and repeat"
          ]
        },
        {
          name: "High Knees",
          sets: 4,
          reps: "60s",
          muscles: "Cardio & Core",
          icon: "🏃",
          instructions: [
            "Jog in place lifting knees to hip height",
            "Pump arms for momentum",
            "Maintain an upright posture",
            "Increase pace over time"
          ]
        }
      ]
    },
    { day: "Tue", focus: "Rest", isRest: true, exercises: [] },
    { day: "Wed", focus: "Circuit", isRest: false, exercises: [] },
    { day: "Thu", focus: "Rest", isRest: true, exercises: [] },
    { day: "Fri", focus: "Endurance Run", isRest: false, exercises: [] },
    { day: "Sat", focus: "Rest", isRest: true, exercises: [] },
    { day: "Sun", focus: "Rest", isRest: true, exercises: [] }
  ],
  flexibility: [
    {
      day: "Mon",
      focus: "Full Body Stretch",
      isRest: false,
      exercises: [
        {
          name: "Cat-Cow Stretch",
          sets: 3,
          reps: "10 cycles",
          muscles: "Spine",
          icon: "🐱",
          instructions: [
            "On hands and knees, wrists under shoulders",
            "Inhale: drop belly, lift head (cow)",
            "Exhale: round spine, tuck chin (cat)",
            "Flow smoothly between positions"
          ]
        }
      ]
    },
    { day: "Tue", focus: "Rest", isRest: true, exercises: [] },
    { day: "Wed", focus: "Hip Mobility", isRest: false, exercises: [] },
    { day: "Thu", focus: "Rest", isRest: true, exercises: [] },
    { day: "Fri", focus: "Shoulder Mobility", isRest: false, exercises: [] },
    { day: "Sat", focus: "Rest", isRest: true, exercises: [] },
    { day: "Sun", focus: "Yoga Flow", isRest: false, exercises: [] }
  ],
  general: [
    {
      day: "Mon",
      focus: "Full Body",
      isRest: false,
      exercises: [
        {
          name: "Push-ups",
          sets: 3,
          reps: "15",
          muscles: "Chest",
          icon: "💪",
          instructions: [
            "Shoulder-width hands",
            "Body straight",
            "Lower and press up",
            "Full range of motion"
          ]
        },
        {
          name: "Squats",
          sets: 3,
          reps: "20",
          muscles: "Legs",
          icon: "🦵",
          instructions: [
            "Feet shoulder-width apart",
            "Back straight, chest up",
            "Lower to parallel",
            "Drive up through heels"
          ]
        },
        {
          name: "Plank",
          sets: 3,
          reps: "45s",
          muscles: "Core",
          icon: "💎",
          instructions: [
            "Forearms on floor",
            "Straight line from head to heels",
            "Squeeze core",
            "Breathe steadily"
          ]
        }
      ]
    },
    { day: "Tue", focus: "Rest", isRest: true, exercises: [] },
    { day: "Wed", focus: "Cardio", isRest: false, exercises: [] },
    { day: "Thu", focus: "Rest", isRest: true, exercises: [] },
    { day: "Fri", focus: "Full Body", isRest: false, exercises: [] },
    { day: "Sat", focus: "Rest", isRest: true, exercises: [] },
    { day: "Sun", focus: "Rest", isRest: true, exercises: [] }
  ]
};
const HEIGHT_STRETCHES = [
  {
    name: "Hanging Spine Decompression",
    duration: "60s",
    desc: "Hang from bar or doorframe to decompress vertebrae and improve posture.",
    emoji: "🏋️",
    steps: [
      "Grip a stable bar at arm's reach",
      "Let your body hang freely",
      "Relax shoulders and core",
      "Hold for 30–60 seconds"
    ]
  },
  {
    name: "Cobra Stretch",
    duration: "45s",
    desc: "Extend spine and stretch chest to counteract forward hunch.",
    emoji: "🐍",
    steps: [
      "Lie face down, palms under shoulders",
      "Press up lifting chest off floor",
      "Keep hips on ground",
      "Hold and breathe deeply"
    ]
  },
  {
    name: "Cat-Cow Flow",
    duration: "2 min",
    desc: "Rhythmic spinal mobility that lengthens and decompresses the spine.",
    emoji: "🐱",
    steps: [
      "On hands and knees, spine neutral",
      "Inhale — drop belly, lift head (Cow)",
      "Exhale — round spine, tuck chin (Cat)",
      "Flow for 10–15 cycles"
    ]
  },
  {
    name: "Wall Angel",
    duration: "2 min",
    desc: "Corrects rounded shoulders and improves thoracic extension.",
    emoji: "😇",
    steps: [
      "Stand with back flat against wall",
      "Arms bent at 90°, pressed to wall",
      "Slide arms overhead without losing contact",
      "Return slowly — 10 reps"
    ]
  }
];
const LOOKSMAX_SECTIONS = [
  {
    title: "Jawline Exercises",
    emoji: "💎",
    exercises: [
      {
        name: "Mewing",
        desc: "Rest your tongue flat against the roof of your mouth. Maintain this 24/7 to reshape jaw and cheekbones over months.",
        steps: [
          "Place tongue flat on the palate (roof of mouth)",
          "Lips closed, teeth lightly touching",
          "Breathe through your nose",
          "Maintain the position at all times — even sleeping"
        ]
      },
      {
        name: "Chin Tucks",
        desc: "Corrects forward head posture and defines the jawline.",
        steps: [
          "Stand or sit tall, shoulders back",
          "Gently tuck chin straight back (not down)",
          "Feel the stretch at back of neck",
          "Hold 3s, repeat 15 times"
        ]
      },
      {
        name: "Jaw Chewing Exercise",
        desc: "Strengthens masseter muscles for a more defined jaw.",
        steps: [
          "Bite down firmly and hold for 5 seconds",
          "Release and relax jaw completely",
          "Repeat 15–20 times per session",
          "Do 2–3 sessions per day"
        ]
      }
    ]
  },
  {
    title: "Face Posture Training",
    emoji: "👤",
    exercises: [
      {
        name: "Facial Yoga — Cheek Lifter",
        desc: "Lifts cheekbones and reduces nasolabial folds.",
        steps: [
          "Open mouth and form an 'O' shape",
          "Smile to lift cheeks upward",
          "Place index fingers on cheeks",
          "Hold 30 seconds, repeat 3x"
        ]
      },
      {
        name: "Eye Area Exercise",
        desc: "Reduces under-eye puffiness and lifts the eye area.",
        steps: [
          "Place index fingers under eyebrows",
          "Lift brows upward while closing eyes",
          "Hold tension for 3 seconds",
          "Release slowly, repeat 10 times"
        ]
      }
    ]
  }
];
function OnboardingForm({ onSubmit }) {
  const [height, setHeight] = reactExports.useState("");
  const [weight, setWeight] = reactExports.useState("");
  const [goal, setGoal] = reactExports.useState("muscle_gain");
  const GOALS = [
    {
      value: "fat_loss",
      label: "Fat Loss",
      emoji: "🔥",
      desc: "Burn fat & get lean"
    },
    {
      value: "muscle_gain",
      label: "Muscle Gain",
      emoji: "💪",
      desc: "Build muscle mass"
    },
    {
      value: "six_pack",
      label: "Six Pack",
      emoji: "⚡",
      desc: "Core strength & abs"
    },
    {
      value: "chest_focus",
      label: "Chest Builder",
      emoji: "🏋️",
      desc: "Chest & upper body"
    },
    {
      value: "general",
      label: "Stay Fit",
      emoji: "🌟",
      desc: "Overall wellness"
    }
  ];
  function handleSubmit(e) {
    e.preventDefault();
    const h = Number(height);
    const w = Number(weight);
    if (h >= 100 && h <= 250 && w >= 30 && w <= 300) {
      onSubmit(h, w, goal);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 flex flex-col gap-5 pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { padding: "lg", "data-ocid": "fitness-onboarding-hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "w-16 h-16 rounded-2xl flex items-center justify-center animate-breathing",
          style: {
            background: "linear-gradient(135deg, oklch(0.62 0.22 270 / 0.3), oklch(0.68 0.21 188 / 0.3))",
            boxShadow: "0 0 20px oklch(0.62 0.22 270 / 0.3)"
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Dumbbell,
            {
              className: "w-8 h-8",
              style: { color: "oklch(0.62 0.22 270)" }
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold font-display text-foreground", children: "Build Your AI Plan" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body mt-1", children: "Tell us about yourself and we'll create a personalized workout" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "flex flex-col gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "md", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground mb-3", children: "Body Measurements" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "height-input",
                className: "text-xs text-muted-foreground font-body",
                children: "Height (cm)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "height-input",
                type: "number",
                value: height,
                onChange: (e) => setHeight(e.target.value),
                placeholder: "170",
                min: 100,
                max: 250,
                className: "px-4 py-3 rounded-2xl text-sm text-foreground font-body outline-none",
                style: {
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)"
                },
                "data-ocid": "fitness-height-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "weight-input",
                className: "text-xs text-muted-foreground font-body",
                children: "Weight (kg)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "weight-input",
                type: "number",
                value: weight,
                onChange: (e) => setWeight(e.target.value),
                placeholder: "70",
                min: 30,
                max: 300,
                className: "px-4 py-3 rounded-2xl text-sm text-foreground font-body outline-none",
                style: {
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)"
                },
                "data-ocid": "fitness-weight-input"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "md", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground mb-3", children: "Your Goal" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: GOALS.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setGoal(g.value),
            className: cn(
              "flex items-center gap-3 p-3 rounded-2xl transition-all text-left",
              goal === g.value ? "border-primary/40" : "border-transparent"
            ),
            style: goal === g.value ? {
              background: "linear-gradient(135deg, oklch(0.62 0.22 270 / 0.2), oklch(0.68 0.21 188 / 0.2))",
              border: "1px solid oklch(0.62 0.22 270 / 0.4)"
            } : {
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.06)"
            },
            "data-ocid": `goal-${g.value}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: g.emoji }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: g.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: g.desc })
              ] }),
              goal === g.value && /* @__PURE__ */ jsxRuntimeExports.jsx(
                CircleCheck,
                {
                  className: "w-5 h-5 ml-auto flex-shrink-0",
                  style: { color: "oklch(0.62 0.22 270)" }
                }
              )
            ]
          },
          g.value
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "submit",
          className: "btn-primary w-full",
          disabled: !height || !weight,
          "data-ocid": "generate-plan-btn",
          children: "Generate My AI Plan ✨"
        }
      )
    ] })
  ] });
}
function FitnessPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const principalId = (identity == null ? void 0 : identity.getPrincipal().toString()) ?? "guest";
  const todayIdx = (/* @__PURE__ */ new Date()).getDay() === 0 ? 6 : (/* @__PURE__ */ new Date()).getDay() - 1;
  const [activeTab, setActiveTab] = reactExports.useState(todayIdx);
  const [expandedExercise, setExpandedExercise] = reactExports.useState(null);
  const [completedExercises, setCompletedExercises] = reactExports.useState(
    /* @__PURE__ */ new Set()
  );
  const [activeSection, setActiveSection] = reactExports.useState("plan");
  const [savedGoal, setSavedGoal] = reactExports.useState(() => {
    const plan = fitnessApi.getPlan(principalId);
    return (plan == null ? void 0 : plan.goal) ?? null;
  });
  const [savedHeight, setSavedHeight] = reactExports.useState(null);
  const hasPlan = savedGoal !== null;
  function handleOnboardingSubmit(h, _w, g) {
    setSavedHeight(h);
    const plan = {
      id: `plan_${Date.now()}`,
      goal: g === "chest_focus" ? "general" : g,
      weeks: [],
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    fitnessApi.savePlan(principalId, plan);
    setSavedGoal(g);
  }
  const planKey = savedGoal ?? "general";
  const weekPlan = hasPlan ? WORKOUT_PLANS[planKey] ?? WORKOUT_PLANS.general : [];
  const todayPlan = weekPlan[activeTab];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-dvh pb-24",
      style: {
        background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)"
      },
      "data-ocid": "fitness-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 pt-6 pb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => navigate({ to: ROUTES.HOME }),
              className: "w-8 h-8 rounded-full flex items-center justify-center",
              style: { background: "rgba(255,255,255,0.06)" },
              "aria-label": "Go back",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 text-muted-foreground" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold font-display text-foreground", children: "Fitness 💪" }),
          hasPlan && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setSavedGoal(null),
              className: "ml-auto text-xs font-body px-3 py-1.5 rounded-full transition-all active:scale-95",
              style: {
                background: "rgba(255,255,255,0.06)",
                color: "rgba(255,255,255,0.5)"
              },
              "data-ocid": "reset-plan-btn",
              children: "New Plan"
            }
          )
        ] }),
        !hasPlan ? /* @__PURE__ */ jsxRuntimeExports.jsx(OnboardingForm, { onSubmit: handleOnboardingSubmit }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex gap-1 p-1 rounded-2xl",
              style: { background: "rgba(255,255,255,0.04)" },
              children: ["plan", "stretches", "looksmax"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveSection(s),
                  className: "flex-1 py-2 rounded-xl text-xs font-semibold font-display capitalize transition-all",
                  style: activeSection === s ? {
                    background: "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                    color: "white",
                    boxShadow: "0 0 12px oklch(0.62 0.22 270 / 0.3)"
                  } : { color: "rgba(255,255,255,0.45)" },
                  "data-ocid": `section-tab-${s}`,
                  children: s === "plan" ? "Workout Plan" : s === "stretches" ? "Height & Stretch" : "Looksmax"
                },
                s
              ))
            }
          ) }),
          activeSection === "plan" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 flex flex-col gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { padding: "md", "data-ocid": "plan-header", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(GlowIcon, { animation: "breathing", size: "lg", variant: "primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Dumbbell, { className: "w-6 h-6 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: savedGoal === "fat_loss" ? "🔥 Fat Loss Plan" : savedGoal === "muscle_gain" ? "💪 Muscle Gain Plan" : savedGoal === "six_pack" ? "⚡ Six Pack Plan" : savedGoal === "chest_focus" ? "🏋️ Chest Builder Plan" : "🌟 General Fitness Plan" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  savedHeight ? `${savedHeight}cm · ` : "",
                  "7-day program"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                TrendingUp,
                {
                  className: "w-4 h-4 flex-shrink-0",
                  style: { color: "oklch(0.62 0.22 270)" }
                }
              )
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 overflow-x-auto scrollbar-none pb-1", children: DAYS.map((day, i) => {
              const dayPlan = weekPlan[i];
              const isToday = i === todayIdx;
              const isRest = (dayPlan == null ? void 0 : dayPlan.isRest) ?? false;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveTab(i),
                  className: "flex-shrink-0 flex flex-col items-center gap-1 w-14 py-2.5 rounded-2xl transition-all active:scale-95",
                  style: activeTab === i ? {
                    background: "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                    boxShadow: "0 0 16px oklch(0.62 0.22 270 / 0.4)"
                  } : isToday ? {
                    background: "rgba(124,77,255,0.15)",
                    border: "1px solid oklch(0.62 0.22 270 / 0.3)"
                  } : { background: "rgba(255,255,255,0.05)" },
                  "data-ocid": `day-tab-${day.toLowerCase()}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-xs font-bold font-display",
                        style: {
                          color: activeTab === i ? "white" : isToday ? "oklch(0.62 0.22 270)" : "rgba(255,255,255,0.5)"
                        },
                        children: day
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-1.5 h-1.5 rounded-full",
                        style: {
                          background: isRest ? "rgba(255,255,255,0.2)" : activeTab === i ? "white" : "oklch(0.68 0.21 188)"
                        }
                      }
                    )
                  ]
                },
                day
              );
            }) }),
            todayPlan && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: todayPlan.focus }),
                todayPlan.isRest && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-xs px-3 py-1 rounded-full font-body",
                    style: {
                      background: "rgba(0,229,255,0.1)",
                      color: "oklch(0.68 0.21 188)"
                    },
                    children: "Rest Day 😌"
                  }
                )
              ] }),
              todayPlan.isRest ? /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { padding: "lg", "data-ocid": "rest-day-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3 text-center py-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl animate-float", children: "😌" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: "Rest & Recover" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: "Your muscles grow during rest. Hydrate well, sleep deeply, and prepare for tomorrow's session." })
              ] }) }) : todayPlan.exercises.map((ex) => {
                const isExpanded = expandedExercise === ex.name;
                const isDone = completedExercises.has(ex.name);
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  GlassCard,
                  {
                    hover: true,
                    onClick: () => setExpandedExercise(isExpanded ? null : ex.name),
                    "data-ocid": `exercise-${ex.name.toLowerCase().replace(/\s+/g, "-")}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 text-2xl animate-breathing",
                            style: {
                              background: isDone ? "rgba(0,229,255,0.15)" : "linear-gradient(135deg, oklch(0.62 0.22 270 / 0.2), oklch(0.68 0.21 188 / 0.2))",
                              border: isDone ? "1px solid rgba(0,229,255,0.3)" : "1px solid oklch(0.62 0.22 270 / 0.2)"
                            },
                            children: isDone ? "✅" : ex.icon
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: cn(
                                "text-sm font-semibold font-display",
                                isDone ? "text-muted-foreground line-through" : "text-foreground"
                              ),
                              children: ex.name
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: ex.muscles })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "span",
                            {
                              className: "text-sm font-bold font-display",
                              style: { color: "oklch(0.62 0.22 270)" },
                              children: [
                                ex.sets,
                                "×",
                                ex.reps
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            ChevronRight,
                            {
                              className: cn(
                                "w-4 h-4 text-muted-foreground transition-transform duration-200",
                                isExpanded && "rotate-90"
                              )
                            }
                          )
                        ] })
                      ] }),
                      isExpanded && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "mt-4 pt-4 animate-fade-up",
                          style: {
                            borderTop: "1px solid rgba(255,255,255,0.06)"
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold font-display text-muted-foreground mb-2 uppercase tracking-wide", children: "How to perform" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "flex flex-col gap-2 mb-4", children: ex.instructions.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "li",
                              {
                                className: "flex gap-2 text-sm font-body text-foreground/80",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "span",
                                    {
                                      className: "w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold font-display",
                                      style: {
                                        background: "oklch(0.62 0.22 270 / 0.2)",
                                        color: "oklch(0.62 0.22 270)"
                                      },
                                      children: i + 1
                                    }
                                  ),
                                  step
                                ]
                              },
                              `step-${ex.name}-${i}`
                            )) }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "button",
                              {
                                type: "button",
                                onClick: (e) => {
                                  e.stopPropagation();
                                  setCompletedExercises((prev) => {
                                    const next = new Set(prev);
                                    if (next.has(ex.name)) next.delete(ex.name);
                                    else next.add(ex.name);
                                    return next;
                                  });
                                },
                                className: "w-full py-2.5 rounded-xl text-sm font-semibold font-display transition-all active:scale-95",
                                style: isDone ? {
                                  background: "rgba(0,229,255,0.1)",
                                  color: "oklch(0.68 0.21 188)",
                                  border: "1px solid rgba(0,229,255,0.2)"
                                } : {
                                  background: "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                                  color: "white",
                                  boxShadow: "0 0 16px oklch(0.62 0.22 270 / 0.3)"
                                },
                                "data-ocid": `log-exercise-${ex.name.toLowerCase().replace(/\s+/g, "-")}`,
                                children: isDone ? "✅ Logged" : "Log Exercise"
                              }
                            )
                          ]
                        }
                      )
                    ]
                  },
                  ex.name
                );
              }),
              !todayPlan.isRest && todayPlan.exercises.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { padding: "sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground", children: "Today's Progress" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      className: "text-xs font-bold font-display",
                      style: { color: "oklch(0.62 0.22 270)" },
                      children: [
                        completedExercises.size,
                        "/",
                        todayPlan.exercises.length
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-2 rounded-full overflow-hidden",
                    style: { background: "rgba(255,255,255,0.06)" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "h-full rounded-full transition-all duration-500",
                        style: {
                          width: `${completedExercises.size / todayPlan.exercises.length * 100}%`,
                          background: "linear-gradient(90deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
                          boxShadow: "0 0 8px oklch(0.62 0.22 270 / 0.4)"
                        }
                      }
                    )
                  }
                )
              ] })
            ] })
          ] }),
          activeSection === "stretches" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 flex flex-col gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { padding: "md", "data-ocid": "height-hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl animate-float", children: "📏" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: "Height Maximizing Stretches" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Decompress your spine & improve posture daily" })
              ] })
            ] }) }),
            HEIGHT_STRETCHES.map((stretch) => {
              const isExp = expandedExercise === stretch.name;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                GlassCard,
                {
                  hover: true,
                  glow: "primary",
                  onClick: () => setExpandedExercise(isExp ? null : stretch.name),
                  "data-ocid": `stretch-${stretch.name.toLowerCase().replace(/\s+/g, "-")}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-2xl animate-breathing",
                          style: { display: "inline-block" },
                          children: stretch.emoji
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: stretch.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: stretch.desc })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-xs px-2 py-1 rounded-full font-body flex-shrink-0",
                          style: {
                            background: "rgba(124,77,255,0.15)",
                            color: "oklch(0.62 0.22 270)"
                          },
                          children: stretch.duration
                        }
                      )
                    ] }),
                    isExp && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "mt-4 pt-4 animate-fade-up",
                        style: {
                          borderTop: "1px solid rgba(255,255,255,0.06)"
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "flex flex-col gap-2", children: stretch.steps.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "li",
                          {
                            className: "flex gap-2 text-sm font-body text-foreground/80",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "span",
                                {
                                  className: "w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold",
                                  style: {
                                    background: "oklch(0.62 0.22 270 / 0.2)",
                                    color: "oklch(0.62 0.22 270)"
                                  },
                                  children: i + 1
                                }
                              ),
                              step
                            ]
                          },
                          `stretch-step-${stretch.name}-${i}`
                        )) })
                      }
                    )
                  ]
                },
                stretch.name
              );
            })
          ] }),
          activeSection === "looksmax" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 flex flex-col gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { padding: "md", "data-ocid": "looksmax-hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl animate-float", children: "✨" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: "Looksmaxxing Program" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Jaw structure · Face training · Posture correction" })
              ] })
            ] }) }),
            LOOKSMAX_SECTIONS.map((section) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-semibold font-display text-muted-foreground uppercase tracking-wider flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: section.emoji }),
                " ",
                section.title
              ] }),
              section.exercises.map((ex) => {
                const isExp = expandedExercise === `looksmax-${ex.name}`;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  GlassCard,
                  {
                    hover: true,
                    glow: "primary",
                    onClick: () => setExpandedExercise(
                      isExp ? null : `looksmax-${ex.name}`
                    ),
                    "data-ocid": `looksmax-${ex.name.toLowerCase().replace(/\s+/g, "-")}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-display text-foreground", children: ex.name }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body line-clamp-1", children: ex.desc })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          ChevronRight,
                          {
                            className: cn(
                              "w-4 h-4 text-muted-foreground flex-shrink-0 transition-transform duration-200",
                              isExp && "rotate-90"
                            )
                          }
                        )
                      ] }),
                      isExp && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "mt-4 pt-4 animate-fade-up",
                          style: {
                            borderTop: "1px solid rgba(255,255,255,0.06)"
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground/70 font-body mb-3", children: ex.desc }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "flex flex-col gap-2", children: ex.steps.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "li",
                              {
                                className: "flex gap-2 text-sm font-body text-foreground/80",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "span",
                                    {
                                      className: "w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold",
                                      style: {
                                        background: "oklch(0.62 0.22 270 / 0.2)",
                                        color: "oklch(0.62 0.22 270)"
                                      },
                                      children: i + 1
                                    }
                                  ),
                                  step
                                ]
                              },
                              `looksmax-step-${ex.name}-${i}`
                            )) })
                          ]
                        }
                      )
                    ]
                  },
                  ex.name
                );
              })
            ] }, section.title))
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(BottomNav, {})
      ]
    }
  );
}
export {
  FitnessPage as default
};
