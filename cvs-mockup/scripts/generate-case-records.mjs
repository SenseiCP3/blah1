// Generates fake CaseRecordType records into src/data/caseRecords.ts.
//
// Usage (from cvs-mockup/):
//   node scripts/generate-case-records.mjs              # 50 records, random seed
//   node scripts/generate-case-records.mjs 50 12345     # 50 records, fixed seed (repeatable)

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DRUG_LIST_PATH = resolve(ROOT, 'src/data/fakeControlledDrugsList.txt');
const OUTPUT_PATH = resolve(ROOT, 'src/data/caseRecords.ts');

const count = Number(process.argv[2] ?? 50);
const seed = Number(process.argv[3] ?? Date.now());

// Small seeded PRNG (mulberry32) so a given seed always produces the same data.
let state = seed >>> 0;
function random() {
  state = (state + 0x6d2b79f5) >>> 0;
  let t = state;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const randInt = (min, max) => min + Math.floor(random() * (max - min + 1));
const pick = (items) => items[randInt(0, items.length - 1)];
const digits = (n) => Array.from({ length: n }, () => randInt(0, 9)).join('');
const upper = (n) => Array.from({ length: n }, () => String.fromCharCode(65 + randInt(0, 25))).join('');

const DISNEY_CHARACTERS = [
  'Mickey Mouse', 'Minnie Mouse', 'Donald Duck', 'Daisy Duck', 'Goofy', 'Pluto',
  'Simba', 'Nala', 'Mufasa', 'Scar', 'Timon', 'Pumbaa', 'Elsa', 'Anna', 'Olaf',
  'Ariel', 'Belle', 'Jasmine', 'Aladdin', 'Moana', 'Maui', 'Woody', 'Buzz Lightyear',
  'Jessie', 'Stitch', 'Cinderella', 'Snow White', 'Tinker Bell', 'Peter Pan',
  'Captain Hook', 'Mulan', 'Pocahontas', 'Rapunzel', 'Tiana', 'Merida', 'Baymax',
  'Mike Wazowski', 'Sulley', 'Nemo', 'Dory', 'Lightning McQueen', 'Remy', 'Wall-E',
];

// C-II drugs in the dummy list. Anything not listed is treated as non-C2.
const C2_DRUG_PREFIXES = [
  'OXYCODONE', 'HYDROMORPHONE', 'METHADONE', 'FENTANYL', 'MORPHINE',
  'HYDROCODONE', 'AMPHET', 'METHYLPHENIDATE', 'METHAMPHETAMINE',
];

const TRACKING_INFO_VALUES = ['RGM', 'BLAH'];
const ROOT_CAUSE_SAMPLES = ['CMK label mismatch', 'Wrong NDC keyed', 'Dispensing error at fill', 'Packaging mix-up'];
const CMBE_CODE_SAMPLES = ['CM01', 'CM07', 'CM12', 'CM19'];
const PACKET_INFO_SAMPLES = ['Packet mailed Nov 3', 'Awaiting member signature', 'Packet returned, resend', 'Packet complete'];
const SHORT_NOTE_SAMPLES = ['Called member, awaiting callback.', 'Left voicemail.', 'Carrier contacted.', 'Reship approved by RPh.'];
const LONG_NOTE_SAMPLES = [
  'Member reports package never arrived. Carrier trace requested and reship approved pending review.',
  'Pharmacist reviewed the dispensing record. Waiting on the DEA form before proceeding.',
  'Shipment damaged in transit. Photos attached to the case and reship placed on hold.',
];

const RESHIP_STATUS_CODES = ['S', 'C', 'F'];
const RESHIP_TYPE_CODES = ['RL', 'DB', 'RD', 'WA'];
const CASE_STATUS_CODES = ['AR', 'RA', 'RD', 'FU'];

// Drug lines look like "OXYCODONE TAB 5MG" or "MORPHINE ER CAP 30MG".
function parseDrug(line) {
  const match = line.match(/^(.*?)\s+(?:ER\s+)?(?:TAB|CAP|TDS|INJ|SOLN)\b/);
  const drugName = match ? match[1] : line.split(' ')[0];
  const isC2 = C2_DRUG_PREFIXES.some((prefix) => drugName.startsWith(prefix));
  return { drugName, drugLabel: line, isC2 };
}

const drugs = readFileSync(DRUG_LIST_PATH, 'utf8')
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter(Boolean)
  .map(parseDrug);

const now = Date.now();
const DAY = 24 * 60 * 60 * 1000;
const isoDateTime = (ms) => new Date(Math.min(ms, now)).toISOString();
const isoDate = (ms) => new Date(ms).toISOString().slice(0, 10);

function makeRecord() {
  const drug = pick(drugs);

  const receivedMs = now - randInt(0, 90) * DAY - randInt(0, 86400) * 1000;
  const reshipMs = receivedMs + randInt(0, 5) * DAY;
  const lastUpdateMs = reshipMs + randInt(0, 10) * DAY;

  const caseStatus = pick(CASE_STATUS_CODES);
  const reshipType = pick(RESHIP_TYPE_CODES);
  const dispensed = randInt(1, 120);

  let followUpDate = null;
  if (caseStatus === 'FU') {
    followUpDate = isoDate(now + randInt(1, 45) * DAY);
  } else if (random() < 0.3) {
    followUpDate = isoDate(now + randInt(1, 45) * DAY);
  }

  return {
    receivedDateTime: isoDateTime(receivedMs),
    origOrderNum: digits(8),
    originalOrderUnitCost: random() < 0.3 ? null : Number((randInt(100, 50000) / 100).toFixed(2)),
    site: upper(3),
    clientName: pick(DISNEY_CHARACTERS),
    clientCode: upper(1) + digits(4),
    isC2: drug.isC2,
    reshipOrderNum: digits(8),
    followUpDate,
    relatedReshipOrderId: digits(8),
    assignee: pick(DISNEY_CHARACTERS),
    patientName: pick(DISNEY_CHARACTERS),
    rxNumber: digits(7),
    drugName: drug.drugName,
    drugNDC: randInt(10000000000, 99999999999),
    drugLabel: drug.drugLabel,
    drugDispensedQty: dispensed,
    drugDamagedQty: randInt(0, Math.min(dispensed, 10)),
    reshipStatus: pick(RESHIP_STATUS_CODES),
    reshipType,
    reshipDateTime: isoDateTime(reshipMs),
    lastUpdateDate: isoDateTime(lastUpdateMs),
    caseStatus,
    trackingInfo: pick(TRACKING_INFO_VALUES),
    // Carrier date only applies to LIT (RGM Lost In Transit) cases.
    carrierDeemedLossDate: reshipType === 'RL' ? isoDate(now - randInt(0, 30) * DAY) : null,
    rootCauseCmkError: random() < 0.5 ? pick(ROOT_CAUSE_SAMPLES) : null,
    cmbeCode: random() < 0.6 ? pick(CMBE_CODE_SAMPLES) : null,
    policeReport: random() < 0.2,
    packetInfo: random() < 0.6 ? pick(PACKET_INFO_SAMPLES) : null,
    shortNote: random() < 0.6 ? pick(SHORT_NOTE_SAMPLES) : null,
    longNote: random() < 0.4 ? pick(LONG_NOTE_SAMPLES) : null,
    deaNumber: upper(2) + digits(7),
    deaForm: random() < 0.5,
    draftStatus: random() < 0.5,
    rphTrackingNumber: random() < 0.6 ? digits(10) : null,
  };
}

const records = Array.from({ length: count }, makeRecord);

const header = `// AUTO-GENERATED by scripts/generate-case-records.mjs (seed ${seed}, ${count} records).
// Do not edit by hand; re-run the script to regenerate.
import type { CaseRecordType } from '../types/caseRecord';

export const CASE_RECORDS: CaseRecordType[] = [
`;
const body = records
  .map((record) => '  ' + JSON.stringify(record, null, 2).replace(/\n/g, '\n  ') + ',')
  .join('\n');
writeFileSync(OUTPUT_PATH, header + body + '\n];\n');

console.log(`Wrote ${records.length} records (seed ${seed}) to ${OUTPUT_PATH}`);
