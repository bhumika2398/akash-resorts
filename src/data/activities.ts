// Every activity the resort listed, each with a picture and a short line.
// "act-" pictures are mood photography, not taken at the resort (see photo-credits.json).
import type { MediaId } from "./media";

export type ActivityGroup = "ropes" | "games" | "water";

export interface Activity {
  name: string;
  group: ActivityGroup;
  image: MediaId;
  line: string;
  /** Set when it is charged extra. */
  addon?: string;
}

export const activityGroups: readonly { id: ActivityGroup; label: string; line: string }[] = [
  { id: "ropes", label: "Rope course", line: "Included in every package, strung between the palms." },
  { id: "games", label: "Games and pool", line: "Included in every package. Bring your teams." },
  { id: "water", label: "Water and trail", line: "Added to any package, with the price on request." },
];

export const activities: readonly Activity[] = [
  { name: "Ziplining", group: "ropes", image: "act-zipline", line: "Clip in and glide along the line through the trees." },
  { name: "Multi-vine", group: "ropes", image: "act-vine", line: "Step from one hanging rung to the next." },
  { name: "Ladder walk", group: "ropes", image: "rope-bridge", line: "Cross plank by plank with the garden underneath." },
  { name: "Hanging bridge", group: "ropes", image: "act-hanging-bridge", line: "A swaying walkway that asks for steady feet." },
  { name: "Burma bridge", group: "ropes", image: "act-burma-bridge", line: "One line for your feet, two for your hands." },
  { name: "High beam", group: "ropes", image: "act-beam", line: "Hold your balance up above the ground." },
  { name: "Thrilling adventures", group: "ropes", image: "act-thrill", line: "More challenges along the course." },
  { name: "Cricket", group: "games", image: "act-cricket", line: "Pick sides and play out in the open." },
  { name: "Badminton", group: "games", image: "act-badminton", line: "Quick rallies under the trees." },
  { name: "Throwball", group: "games", image: "act-throwball", line: "A team game everyone can join." },
  { name: "Volleyball", group: "games", image: "act-volleyball", line: "Serve, set and play on into the evening." },
  { name: "Pool access", group: "games", image: "pool-wide", line: "Cool off in the blue-tiled pool among the palms." },
  { name: "Pool activities", group: "games", image: "act-swim", line: "Games and fun in the water." },
  { name: "Boating", group: "water", image: "act-boating", addon: "boating", line: "A slow ride out on the lake." },
  { name: "Kayaking", group: "water", image: "act-kayaking", addon: "kayaking", line: "Paddle yourself across the water." },
  { name: "Banana boat ride", group: "water", image: "act-banana", addon: "banana-boat", line: "Hold on together as the boat is towed." },
  { name: "Standing ride", group: "water", image: "act-standing", addon: "standing-ride", line: "Take the water on your feet." },
  { name: "Speedboat", group: "water", image: "act-speedboat", addon: "speedboat", line: "A fast run with spray on your face." },
  { name: "Jet ski", group: "water", image: "act-jetski", addon: "jet-ski", line: "Open water, throttle and spray." },
  { name: "Trekking", group: "water", image: "act-trekking", addon: "trekking", line: "Walk out into the green country around." },
];
