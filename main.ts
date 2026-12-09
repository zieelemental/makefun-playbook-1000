// The First $1,000 Playbook — entry program.
// Writes one short, realistic plan (1-900 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN =
  "Sell AI lead follow-up to local service businesses. Build one agent that finds plumbers, dentists and roofers on Google Maps, writes each a short personal email offering to answer missed calls and quote requests within minutes, drafts the replies, and logs every response. Charge $250 per business for a two-week setup, paid by card or bank transfer before work starts. You need 4 clients: 4 x $250 = $1,000 gross. Expect 1 reply per 20 emails and 1 client per 4 replies, so 320 emails over 5 days gives about 16 replies and 4 clients. Startup cost: $0 on free tiers. Card fees take about 3% (~$30), leaving ~$970, so close a fifth client or sell a $300 monthly follow-on to clear $1,000. Start today: pick one trade, list 50 businesses, send the first 20 emails.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLAN, "utf8");
