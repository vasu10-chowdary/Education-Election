/**
 * knowledge.js — Curated Indian Election Knowledge Base for ElectBot
 * Topics: Registration, Eligibility, Voting Process, Election Bodies, Results, NOTA, Rural, Polling Day
 */
'use strict';

var KNOWLEDGE_BASE = {
  registration: {
    keywords: ['register', 'registration', 'sign up', 'enroll', 'form 6', 'voter list', 'electoral roll', 'nvsp', 'epic', 'voter id', 'how to register', 'blo', 'ero'],
    beginner: "**How to Register as a Voter** 🗳️\n\nRegistering to vote in India is easy! Here's how:\n\n1. **Visit NVSP Portal** → Go to voters.eci.gov.in\n2. **Fill Form 6** → This is the new voter registration form\n3. **Upload Documents** → Proof of age + proof of address + your photo\n4. **Submit** → Online or at your local Electoral Registration Office\n5. **Get your Voter ID** → You'll receive your EPIC card by post or can download an e-EPIC\n\n📞 Need help? Call **National Voter Helpline: 1950**\n\n💡 **Tip for village residents**: Your Booth Level Officer (BLO) can visit your home to help you register! Ask at your Gram Panchayat office.",
    intermediate: "**Voter Registration — Complete Guide** 📋\n\nIndia's electoral roll is maintained under the **Representation of the People Act, 1950**.\n\n**Forms you need to know:**\n- **Form 6** → New registration\n- **Form 6A** → Overseas electors (NRIs)\n- **Form 7** → Objection to inclusion/deletion\n- **Form 8** → Correction of entries in electoral roll\n- **Form 8A** → Transposition (shifting from one part to another)\n\n**Key dates:** Registration drives are held especially before elections. The qualifying date is usually **January 1** of the year.\n\n**Booth Level Officer (BLO):** A local government employee assigned to each booth who helps maintain the electoral roll in your area.",
    advanced: "**Voter Registration — Legal Framework** ⚖️\n\nGoverned by the **Representation of the People Act, 1950** and **Registration of Electors Rules, 1960**.\n\n**Key provisions:**\n- Section 14–27: Preparation and revision of electoral rolls\n- Section 20: Ordinary residence criteria for enrollment\n- Section 20A: Overseas elector registration\n- **Annual Summary Revision** vs **Special Summary Revision** of rolls\n\n**Qualifying date (Section 14B):** January 1 of the year of revision. The 2021 amendment introduced quarterly updates with 4 qualifying dates per year.\n\n**ERONET:** Electoral Registration Officers use this platform to manage the digitized electoral roll."
  },
  eligibility: {
    keywords: ['eligible', 'eligibility', 'qualify', 'can i vote', 'who can vote', 'age', '18', 'citizen', 'nri', 'overseas', 'disqualify', 'criteria', 'requirements'],
    beginner: "**Am I Eligible to Vote?** ✅\n\nYou can vote in India if you meet ALL these conditions:\n\n✅ You are an **Indian citizen**\n✅ You are **18 years or older** (as of January 1 of the qualifying year)\n✅ You are a **resident** of the area you're registering in\n✅ Your name is on the **electoral roll** of that area\n\n**You CANNOT vote if:**\n❌ You are not an Indian citizen\n❌ You are under 18\n❌ You are declared of unsound mind by a court\n❌ You are disqualified for corrupt electoral practices\n\n🌍 **NRIs:** Indian citizens living abroad (who haven't taken foreign citizenship) can register as overseas voters!",
    intermediate: "**Voter Eligibility — Detailed Criteria** 📘\n\nUnder **Article 326** of the Constitution and the **RP Act, 1950**:\n\n**Positive qualifications:**\n- Indian citizenship\n- Age 18+ (on January 1 of qualifying year)\n- Ordinary residence in the constituency\n\n**Disqualifications (Section 16, RP Act 1950):**\n- Non-citizen\n- Unsound mind (declared by competent court)\n- Disqualified under RP Act or other laws relating to corrupt practices\n\n**Overseas voters (Section 20A):** NRIs holding Indian passports who haven't acquired foreign citizenship can register.",
    advanced: "**Voter Eligibility — Constitutional & Legal Analysis** ⚖️\n\n**Constitutional basis:** Article 326 guarantees universal adult franchise; Article 325 prohibits exclusion based on religion, race, caste, or sex.\n\n**Judicial interpretations:**\n- *Lal Babu Hussein v. Electoral Registration Officer (1995)*: SC held that ordinary residence must be genuine\n- *Union of India v. Association for Democratic Reforms (2002)*: Right to know candidates' background is part of voter's fundamental right\n\n**Note:** Voter eligibility ≠ Candidate eligibility. The latter has additional requirements including minimum age (25 for Lok Sabha, 30 for Rajya Sabha)."
  },
  voting: {
    keywords: ['how to vote', 'evm', 'vvpat', 'polling', 'booth', 'polling station', 'cast vote', 'voting process', 'election day', 'steps', 'indelible ink', 'ink', 'button', 'machine', 'ballot'],
    beginner: "**How to Vote on Election Day** 🗳️\n\nFollow these simple steps:\n\n1. **Find your Polling Booth** → Check your Voter ID card or visit voters.eci.gov.in\n2. **Carry your ID** → Voter ID card or any of 12 alternative photo IDs\n3. **Go to the booth** → Polling hours are usually 7 AM to 6 PM\n4. **Show your ID** → The officer will verify your name on the list\n5. **Get inked** → Your left index finger gets marked with indelible ink\n6. **Sign the register** → Confirm your identity\n7. **Enter the voting compartment** → Find your candidate's name and symbol on the EVM\n8. **Press the button** → Next to your chosen candidate. You'll hear a beep!\n9. **See the VVPAT slip** → A paper slip shows your vote for 7 seconds\n10. **Done!** → You've voted. Your vote is secret and secure 🎉\n\n💡 **Village voters**: Your polling booth is usually at the nearest government school or panchayat building. Ask your BLO if unsure!",
    intermediate: "**Voting Process — In-Depth Guide** 📘\n\n**EVM (Electronic Voting Machine):**\n- Two units: **Control Unit** (with Polling Officer) + **Balloting Unit** (in voting compartment)\n- Connected by a 5-meter cable\n- Powered by 6V alkaline battery — works even without electricity\n- Can record up to 2000 votes and support 64 candidates max\n\n**VVPAT (Voter Verifiable Paper Audit Trail):**\n- Shows the candidate name, serial number, and symbol for **7 seconds**\n- Slip drops into a sealed compartment (not given to voter)\n- Used for auditing: currently 5 EVMs per assembly segment are VVPAT-verified\n\n**Mock Poll:** Before actual voting begins, a mock poll of 50 votes is conducted in front of candidates' agents to verify EVM accuracy.",
    advanced: "**Voting Process — Technical & Legal Details** ⚖️\n\n**EVM Security architecture:**\n- **M3 EVMs** (current generation): have dynamic coding between CU and BU\n- **Self-diagnostic** capability; reject unauthorized access attempts\n- **One-time programmable** microcontroller chip\n- Certified by **Technical Expert Committee** comprising IIT professors\n\n**VVPAT Audit:** In *N. Chandrababu Naidu v. Union of India (2019)*, the Supreme Court increased VVPAT verification from 1 to 5 EVMs per assembly segment.\n\n**Conduct of Elections Rules, 1961:**\n- Rule 49M: Manner of voting\n- Rule 49O: Formal declaration of refusal to vote\n- Rule 57: Sealing of EVMs after poll"
  },
  bodies: {
    keywords: ['election commission', 'eci', 'chief election commissioner', 'returning officer', 'presiding officer', 'blo', 'state election', 'observer', 'district', 'commission', 'body', 'bodies', 'who conducts', 'administration'],
    beginner: "**Who Runs Elections in India?** 🏛️\n\nThe main body is the **Election Commission of India (ECI)**.\n\n🏛️ **Election Commission of India (ECI)**\n→ Top body that plans and controls all national & state elections\n→ Based in New Delhi\n→ Headed by the Chief Election Commissioner (CEC)\n\n👤 **Chief Election Commissioner**\n→ The head of ECI\n→ Has same status as a Supreme Court judge\n\n📋 **Returning Officer (RO)**\n→ Government officer assigned to each constituency\n→ Accepts nominations, oversees voting, declares results\n\n🏠 **Booth Level Officer (BLO)**\n→ Manages voter list updates in your local area\n→ Your first point of contact for voter registration help\n\n💡 **In villages**: The BLO is usually a local teacher or government worker. They visit homes to update voter lists!",
    intermediate: "**Election Administration — Detailed Structure** 📘\n\n**Election Commission of India:**\n- Multi-member body: 1 CEC + up to 2 Election Commissioners\n- Constitutional body under **Article 324**\n- Full autonomy over election schedule, code of conduct, staff transfers\n\n**Field Machinery:**\n- **Chief Electoral Officer (CEO)**: State-level officer\n- **District Election Officer (DEO)**: District Collector\n- **Electoral Registration Officer (ERO)**: Maintains the electoral roll\n- **Returning Officer (RO)**: One per constituency\n- **Presiding Officer**: In charge of individual polling station\n- **Polling Officers**: 3-4 per booth\n\n**Observers:** ECI deploys General Observers, Expenditure Observers, and Police Observers during elections.",
    advanced: "**Election Bodies — Constitutional & Legal Framework** ⚖️\n\n**Article 324:** Vests superintendence, direction, and control of elections in ECI.\n\n**Chief Election Commissioner and other Election Commissioners (Amendment) Act, 2023:**\n- New appointment process: Selection Committee = PM + Cabinet Minister + Leader of Opposition\n- Controversial — Opposition argues it undermines ECI independence\n\n**State Election Commissions (Article 243K):**\n- Separate from ECI; conduct Panchayat and Municipal elections\n- State Election Commissioners have security of tenure"
  },
  results: {
    keywords: ['count', 'counting', 'result', 'declare', 'winner', 'fptp', 'first past', 'majority', 'hung', 'coalition', 'tally', 'strong room', 'counting day', 'announcement'],
    beginner: "**How Are Election Results Declared?** 📊\n\n**Counting Day Process:**\n\n1. **Strong room opens** → EVMs are brought out under strict security\n2. **Postal ballots first** → Votes sent by mail are counted first\n3. **EVM rounds** → Each round, EVMs from specific booths are opened\n4. **Tally displayed** → Running totals shown on ECI website & TV\n5. **Winner declared** → The candidate with the most votes WINS!\n6. **Certificate issued** → Returning Officer gives the winner an election certificate\n\n**Who wins?** The candidate with the **most votes** wins — even without 50%. This is called **First Past The Post (FPTP)**.\n\n📺 **Watch live:** Results are displayed at results.eci.gov.in",
    intermediate: "**Vote Counting — Detailed Process** 📘\n\n**Counting Day Timeline:**\n- Usually 1-2 days after the last phase of voting\n- Begins at 8 AM typically\n- Counting done at designated Counting Centres\n\n**VVPAT Verification:**\n- 5 randomly selected EVMs per assembly segment verified against VVPAT slips\n- If mismatch found: VVPAT count prevails\n\n**FPTP**: Most votes wins — no need for absolute majority. A candidate can win with just 25-30% of votes in a multi-party contest.",
    advanced: "**Vote Counting — Legal & Technical Details** ⚖️\n\n**Legal framework:**\n- Conduct of Elections Rules, 1961: Rules 54-66 govern counting\n- Rule 63: Declaration of results, Form 20\n- Rule 66: Certificate of election (Form 22)\n\n**Recounting:** Under Rule 63A, a candidate can request recounting before result declaration.\n\n**Election Petition (Article 329 + RP Act 1951 Sections 80-122):** Must be filed within 45 days of result declaration in the High Court."
  },
  nota: {
    keywords: ['nota', 'none of the above', 'reject', 'none', 'abstain', 'no candidate'],
    beginner: "**What is NOTA?** 🚫\n\nNOTA stands for **\"None Of The Above\"**.\n\nIf you don't want to vote for ANY candidate, you can press the **NOTA button** on the EVM — it's the last option.\n\n**What happens?**\n- Your vote is counted separately as \"NOTA votes\"\n- The candidate with the most votes still WINS\n- NOTA currently cannot cancel an election\n\n**Why does NOTA exist?** It was introduced in **2013** after a Supreme Court ruling to allow citizens to express disapproval.\n\n💡 Your vote is still secret even if you press NOTA!",
    intermediate: "**NOTA — Background & Impact** 📘\n\n**Origin:** Introduced by Supreme Court in *PUCL v. Union of India (2013)*.\n\n**Electoral impact:**\n- In the 2019 General Election, NOTA received ~1.06% of votes nationally\n- In some state elections, NOTA has received more votes than the margin of victory\n\n**Nagaland controversy (2018):** In one constituency, NOTA got the highest votes but the 2nd-place candidate was declared winner.",
    advanced: "**NOTA — Constitutional & Comparative Analysis** ⚖️\n\n**Legal basis:** *PUCL v. Union of India, AIR 2014 SC 1*. SC held that the right to vote includes the right to negative vote under Article 19(1)(a) read with Article 21.\n\n**Global comparison:** Nevada (USA) has \"None of These Candidates\"; Colombia has \"Voto en Blanco\" which can trigger re-elections.\n\n**Reform proposals:** Law Commission's Report 255 (2015) recommended giving NOTA the power to trigger re-election."
  },
  rural: {
    keywords: ['rural', 'village', 'gram', 'panchayat', 'gaon', 'tehsil', 'mandal', 'taluk', 'block', 'sarpanch', 'gram sabha'],
    beginner: "**Voting in Rural Areas** 🌾\n\nIf you live in a village or rural area, here's what you need to know:\n\n🏠 **Finding Your Booth**: Your polling station is usually at the nearest government school, panchayat bhawan, or community hall. Ask your **Gram Pradhan/Sarpanch** or **BLO** (Booth Level Officer) for the exact location.\n\n📝 **Registration**: Your BLO can come to your home to help you register! You don't need to go anywhere.\n\n🚌 **Getting There**: On election day, special transport is often arranged. Check with your local administration.\n\n📞 **Help**: Call the **Voter Helpline 1950** — it's free and available in many languages.\n\n💡 **Remember**: You need your Voter ID card OR any one of 12 alternative IDs like Aadhaar, MGNREGA job card, or bank passbook with photo.",
    intermediate: "**Rural Election Infrastructure** 📘\n\n**Special provisions for rural areas:**\n- **Assured Minimum Facilities (AMF)**: ECI ensures every polling station has basic amenities including ramps, drinking water, shade, and toilets\n- **BLO System**: Each booth has a dedicated BLO who conducts door-to-door surveys to update voter rolls\n- **Transport**: District administration arranges transport in remote areas\n- **Mobile Registration**: Special drives are conducted in tribal and remote areas\n\n**Panchayat Elections** (conducted by State Election Commissions):\n- Gram Panchayat → Block/Taluk Panchayat → District/Zilla Panchayat\n- These are separate from Lok Sabha/Vidhan Sabha elections",
    advanced: "**Rural Electoral Governance** ⚖️\n\n**73rd Amendment (1992)**: Established three-tier Panchayati Raj institutions with mandatory elections every 5 years.\n\n**Key provisions for rural representation:**\n- Article 243D: Reservation of seats for SC/ST in Panchayats in proportion to population\n- Article 243D(3): Not less than 1/3 of total seats reserved for women\n- Article 243K: State Election Commission conducts Panchayat elections\n\n**Challenges**: Booth-level connectivity, voter awareness in tribal areas, and ensuring free and fair elections in remote constituencies."
  },
  pollingday: {
    keywords: ['polling day', 'election day', 'what to do', 'voting day', 'on the day', 'prepare', 'ready to vote', 'before voting'],
    beginner: "**Polling Day — Step by Step** 📋\n\n**Before you leave home:**\n✅ Check your Voter ID or alternative photo ID\n✅ Know your polling booth location\n✅ Wear comfortable clothes (you may need to wait in queue)\n\n**At the polling station:**\n1. Stand in the queue\n2. Show your ID to the officer\n3. Your finger gets inked\n4. Go to the EVM in the private booth\n5. Find your candidate's name and symbol\n6. Press the button — you'll hear a beep\n7. Check the VVPAT slip (7 seconds)\n8. Leave the booth — you're done! 🎉\n\n⏰ **Timing**: Usually 7 AM to 6 PM\n📞 **Problems?** Call **1950** immediately\n\n💡 **Tip**: No phones or cameras allowed inside the polling booth!",
    intermediate: "**Polling Day — Complete Guide** 📘\n\n**Timeline:**\n- **6:00 AM**: Polling staff arrives, sets up booth\n- **6:30 AM**: Mock poll of 50 votes conducted before agents\n- **7:00 AM**: Polling begins\n- **6:00 PM**: Polling ends (voters in queue at 6 PM can still vote)\n\n**Your rights:**\n- Free transport in many areas\n- Paid holiday from work\n- Right to vote even if in queue at closing time\n- Right to report violations via cVIGIL app\n\n**Prohibited:**\n- No phones/cameras in voting compartment\n- No campaigning within 100m of polling station\n- No alcohol served within 48 hours before polling",
    advanced: "**Polling Day — Legal Framework** ⚖️\n\n**Section 135A-C, RP Act 1951**: Offences at polling stations including booth capturing, impersonation.\n\n**Section 128**: Maintenance of secrecy of voting — breach is punishable.\n\n**Rule 49-MA**: VVPAT procedure; voter may inform Presiding Officer if VVPAT slip doesn't match intended vote.\n\n**Accessibility**: ECI's guidelines mandate ramps, Braille signage, wheelchairs, and companion assistance for disabled voters."
  }
};

// ─── Scenario Responses ───────────────────────────────────────────────────────

var SCENARIOS = [
  {
    trigger: /what (if|happens if) i (miss|missed|forgot|forget|can't make|cannot make|unable to)/i,
    response: "**What if I Miss Voting Day?** 😔\n\nUnfortunately, **there is no provision** to cast your vote after the polling day has passed.\n\n**However, here's what you CAN do:**\n\n✅ **Next time:** Apply for a **postal ballot** if eligible\n✅ **Stay registered:** Keep your voter registration current\n✅ **Plan ahead:** Note the election date and set reminders\n\n⚠️ **Prevention tip:** Check election dates at eci.gov.in!"
  },
  {
    trigger: /what (if|happens if) evm (fail|fails|break|broken|malfunction|error|tamper)/i,
    response: "**What if an EVM Malfunctions?** 🔧\n\n1. **Immediate replacement:** A reserve EVM is used\n2. **Mock poll re-run:** 50 votes tested on replacement\n3. **Time extension:** Voting time can be extended\n4. **VVPAT backup:** Paper trail remains for verification\n5. **Re-poll order:** ECI can order fresh poll if needed\n\nECI maintains ~5% reserve EVMs at each constituency."
  },
  {
    trigger: /what (if|happens if) (my name|name) (is not|isn't|not) (on|in) (the|voter|electoral)/i,
    response: "**What if My Name is Missing from the Voter List?** 😟\n\n**On Election Day:** If your name isn't on the electoral roll, you **cannot vote** that day.\n\n**Steps to take:**\n1. **Verify first:** Check at voters.eci.gov.in\n2. **Contact the BLO:** The Booth Level Officer can verify your status\n3. **File a complaint:** At the Returning Officer's office\n\n**To prevent this:**\n- Check your registration 2-4 weeks before election day\n- Ensure your address is current via Form 8\n- Call Voter Helpline **1950**"
  }
];

// ─── Quick Responses ──────────────────────────────────────────────────────────

var QUICK_RESPONSES = {
  greet: [
    "Hello! 👋 I'm **ElectBot**, your election education assistant. I can help you understand the Indian election process — from registration to results!\n\nWhat would you like to learn about today?",
    "Welcome to ElectBot! 🇮🇳 Ready to become an informed citizen? Ask me anything about Indian elections!",
    "Hi there! 👋 I'm ElectBot. Whether you're from a village or a city, I'm here to help you understand elections!"
  ],
  thanks: "You're welcome! 😊 Feel free to ask any other election-related questions. Try the **Quiz** to test your knowledge or check the **Resources** section!",
  unclear: "I'm not sure I understood that. You can ask me about:\n\n- 📝 Voter registration\n- ✅ Voting eligibility\n- 🗳️ How to vote (EVM/VVPAT)\n- 🏛️ Election bodies\n- 📊 Counting & results\n- 🚫 NOTA\n- 🌾 Rural voting\n- 📋 Polling day guide",
  bye: "Thank you for learning about elections with ElectBot! 🇮🇳\n\nRemember: **Every vote counts!**\n\n📌 Voter Helpline: **1950** | Portal: **voters.eci.gov.in**"
};

// ─── Intent Detection ─────────────────────────────────────────────────────────

function detectIntent(message) {
  var lower = message.toLowerCase();
  var topics = Object.keys(KNOWLEDGE_BASE);
  for (var i = 0; i < topics.length; i++) {
    var topic = topics[i];
    var data = KNOWLEDGE_BASE[topic];
    for (var k = 0; k < data.keywords.length; k++) {
      if (lower.indexOf(data.keywords[k]) !== -1) return topic;
    }
  }
  for (var s = 0; s < SCENARIOS.length; s++) {
    if (SCENARIOS[s].trigger.test(message)) return 'scenario:' + s;
  }
  return null;
}

function getResponse(topic, level) {
  if (topic.indexOf('scenario:') === 0) {
    var idx = parseInt(topic.split(':')[1]);
    return SCENARIOS[idx] ? SCENARIOS[idx].response : QUICK_RESPONSES.unclear;
  }
  var kb = KNOWLEDGE_BASE[topic];
  if (!kb) return QUICK_RESPONSES.unclear;
  return kb[level] || kb.beginner;
}
