// api/classes.js
// Vercel serverless function — this becomes a live endpoint at
// /api/classes once deployed. It plays the role a PHP or database-backed
// endpoint would on the final site: handing back class schedule data as
// JSON for the frontend to render and for Coach (the AI booking assistant)
// to search through.
//
// Swapping this hard-coded array for a real database later (Supabase,
// etc.) only requires changing what's inside this function — the
// frontend fetch calls stay exactly the same.

const classes = [
  { id: 1, name: "Strength Foundations", goal: "Strength", day: "Mon / Wed / Fri", time: "6:00 AM", trainer: "Jax Rivera", spots: 4 },
  { id: 2, name: "Metcon Circuit", goal: "Weight loss", day: "Tue / Thu", time: "5:30 PM", trainer: "Dana Cole", spots: 7 },
  { id: 3, name: "Mobility & Recovery", goal: "Mobility", day: "Sat", time: "9:00 AM", trainer: "Marcus Lee", spots: 10 },
  { id: 4, name: "Powerlifting Lab", goal: "Strength", day: "Mon / Thu", time: "7:00 PM", trainer: "Jax Rivera", spots: 3 },
  { id: 5, name: "HIIT Express", goal: "Weight loss", day: "Mon-Fri", time: "12:15 PM", trainer: "Dana Cole", spots: 6 },
];

export default function handler(req, res) {
  res.status(200).json({ success: true, classes });
}
