// What visitors might type → the start of the reply they should get.
// Run: npx tsx scripts/check-chat.ts
import { getResponse } from "../components/chat/responses";

const CASES: [string, string][] = [
  ["hi", "Online and fully"], ["hello there", "Online and fully"],
  ["hi, show me your projects", "Nine active"], ["which projects use python", "Nine active"],
  ["who is saachi", "OPERATOR PROFILE"], ["about", "OPERATOR PROFILE"],
  ["what does she study", "Saachi studies"], ["what's her major?", "Saachi studies"],
  ["is she hiring", "Direct contact"], ["email", "Direct contact"], ["resume", "Resume available"],
  ["where does she work", "WORK HISTORY"], ["research", "WORK HISTORY"], ["coreweave", "WORK HISTORY"],
  ["machine learning", "Operator skill"], ["skills?", "Operator skill"],
  ["tell me about query", "QUERY"], ["q&a", "QUERY"], ["studysync", "STUDYSYNC"], ["stellar", "STELLAR"], ["bin sentinel", "BIN SENTINEL"],
  ["party", "I didn't quite"], ["this thing", "I didn't quite"], ["startup", "I didn't quite"], ["when does she graduate", "I didn't quite"],
  ["red alert", "RED ALERT"], ["reset", "RETURNING"], ["thanks!", "My pleasure"],
];

const bad = CASES.filter(([q, want]) => !getResponse(q).response.startsWith(want));
bad.forEach(([q, want]) => console.log(`FAIL "${q}": wanted "${want}", got "${getResponse(q).response.slice(0, 40)}"`));
console.log(bad.length ? `${bad.length} failed` : `All ${CASES.length} chat checks passed`);
process.exit(bad.length ? 1 : 0);
