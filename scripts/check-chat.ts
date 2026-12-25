// What visitors might type → the start of the reply they should get.
// Run: npx tsx scripts/check-chat.ts
import { getResponse } from "../components/chat/responses";
import { arhanReply } from "../lib/arhanChat";

const CASES: [string, string][] = [
  ["hi", "Online and fully"], ["hello there", "Online and fully"],
  ["hi, show me your projects", "Ten active"], ["which projects use python", "Ten active"],
  ["who is saachi", "OPERATOR PROFILE"], ["about", "OPERATOR PROFILE"],
  ["what does she study", "Saachi studies"], ["what's her major?", "Saachi studies"],
  ["is she hiring", "Direct contact"], ["email", "Direct contact"], ["resume", "Resume available"],
  ["where does she work", "WORK HISTORY"], ["research", "WORK HISTORY"], ["coreweave", "WORK HISTORY"],
  ["machine learning", "Operator skill"], ["skills?", "Operator skill"],
  ["tell me about query", "QUERY"], ["q&a", "QUERY"], ["studysync", "STUDYSYNC"], ["stellar", "STELLAR"], ["bin sentinel", "BIN SENTINEL"], ["coral", "CORAL"], ["notion planner", "NOTION-PLANNER"],
  ["party", "I didn't quite"], ["this thing", "I didn't quite"], ["startup", "I didn't quite"], ["when does she graduate", "I didn't quite"],
  ["red alert", "RED ALERT"], ["reset", "RETURNING"], ["thanks!", "My pleasure"],
];

// The same, on /arhan.
const ARHAN: [string, string][] = [
  ["hi", "Online and fully"], ["builds", "11 builds"], ["what has he built", "11 builds"], ["robotics", "FIRST ROBOTICS"], ["team 1899", "FIRST ROBOTICS"],
  ["lego league", "FIRST LEGO LEAGUE"], ["legos", "LEGO sets"], ["bugatti", "BUGATTI"], ["cello", "MINI CELLO"], ["internship", "Marketing and"],
  ["awards", "FIRST Robotics Competition"], ["community service", "1,100+"], ["clubs", "Leadership"], ["hobbies", "Off-duty"],
  ["what school", "Arhan Surana goes"], ["email", "No contact"], ["who is arhan", "OPERATOR PROFILE"], ["red alert", "RED ALERT"], ["asdf", "I didn't quite"],
];
const badArhan = ARHAN.filter(([q, want]) => !arhanReply(q).response.startsWith(want));
badArhan.forEach(([q, want]) => console.log(`FAIL arhan "${q}": wanted "${want}", got "${arhanReply(q).response.slice(0, 40)}"`));

const bad = CASES.filter(([q, want]) => !getResponse(q).response.startsWith(want));
bad.forEach(([q, want]) => console.log(`FAIL "${q}": wanted "${want}", got "${getResponse(q).response.slice(0, 40)}"`));
bad.push(...badArhan);
console.log(bad.length ? `${bad.length} failed` : `All ${CASES.length + ARHAN.length} chat checks passed`);
process.exit(bad.length ? 1 : 0);
