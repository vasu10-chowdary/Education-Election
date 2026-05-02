/**
 * data-faqs.js — Embedded FAQ data (no fetch needed)
 */
'use strict';

var FAQ_DATA = [
  {
    id: "faq1",
    category: "Registration",
    question: "How do I register to vote for the first time?",
    answer: "To register as a first-time voter: 1) Visit <strong>voters.eci.gov.in</strong> (NVSP portal) or the Voter Helpline App. 2) Fill <strong>Form 6</strong> with your personal details. 3) Upload required documents (proof of age and address). 4) Submit online or at your local Electoral Registration Office (ERO). 5) You'll receive your EPIC (Voter ID) by post or you can download an e-EPIC. <br><br>📌 <em>You can also register offline by submitting Form 6 at your local BLO or ERO office.</em>"
  },
  {
    id: "faq2",
    category: "Registration",
    question: "What documents are needed for voter registration?",
    answer: "For voter registration (Form 6), you need: <ul><li><strong>Proof of Age</strong>: Birth certificate, School leaving certificate, or Passport</li><li><strong>Proof of Address</strong>: Aadhaar card, Utility bills (electricity/water), Bank passbook, or Rent agreement</li><li><strong>Recent Passport-size photograph</strong></li></ul>Note: If you have Aadhaar, it can serve as both age and address proof."
  },
  {
    id: "faq3",
    category: "Registration",
    question: "Can I vote if I am not in my home city on election day?",
    answer: "Currently, voters must vote at their registered polling booth. However, the Election Commission is piloting <strong>Remote Voting</strong> for migrant workers in some states. Until this is fully implemented, options include: <ul><li><strong>Postal Ballot</strong>: Available for election duty staff, armed forces, senior citizens (85+), and persons with disabilities</li><li><strong>Transfer of Voter Registration</strong>: If you've moved, update your address via Form 8A to your new location before elections</li></ul>"
  },
  {
    id: "faq4",
    category: "Registration",
    question: "How do I check if my name is on the voter list?",
    answer: "You can check your voter registration status by: <ul><li>Visiting <strong>electoralsearch.eci.gov.in</strong></li><li>Using the <strong>Voter Helpline App</strong> on your phone</li><li>Calling the <strong>National Voter Helpline: 1950</strong></li><li>Visiting your local ERO/BLO office</li></ul>Search using your name and address, or by your EPIC number."
  },
  {
    id: "faq5",
    category: "Eligibility",
    question: "Who is eligible to vote in India?",
    answer: "You are eligible to vote in India if you: <ul><li>Are a <strong>citizen of India</strong></li><li>Are <strong>18 years of age</strong> or older (as of January 1 of the qualifying year)</li><li>Are ordinarily a <strong>resident</strong> of the electoral roll area</li><li>Are <strong>not disqualified</strong> by law (e.g., not of unsound mind, not convicted of electoral offences)</li></ul>"
  },
  {
    id: "faq6",
    category: "Eligibility",
    question: "Can NRIs (Non-Resident Indians) vote?",
    answer: "Yes! Overseas Electors (NRIs who have NOT acquired citizenship of another country) can register to vote under <strong>Section 20A of the Representation of the People Act, 1950</strong>. However, they must be <strong>physically present</strong> in India at their registered polling booth to vote — there is no provision for postal or online voting for NRIs currently."
  },
  {
    id: "faq7",
    category: "Voting Process",
    question: "What happens inside a polling booth on election day?",
    answer: "Inside a polling booth: <ol><li>Show your Voter ID or alternative photo ID to the Polling Officer</li><li>Your name is verified against the electoral roll</li><li>Your left index finger is marked with <strong>indelible ink</strong> (to prevent double voting)</li><li>You sign/put thumb impression in the register</li><li>You are given a voter slip and proceed to the EVM</li><li>Press the button next to your chosen candidate on the EVM</li><li>A <strong>VVPAT slip</strong> is displayed for 7 seconds confirming your vote</li><li>You hear a beep confirming the vote has been recorded</li></ol>"
  },
  {
    id: "faq8",
    category: "Voting Process",
    question: "What are the alternative documents accepted instead of Voter ID?",
    answer: "The Election Commission accepts <strong>12 alternative photo ID documents</strong>: <ul><li>Aadhaar Card</li><li>MNREGA Job Card</li><li>Passbooks with photo issued by Bank/Post Office</li><li>Health Insurance Smart Card (Labour Ministry)</li><li>Driving License</li><li>PAN Card</li><li>Smart Card issued by RGI under NPR</li><li>Indian Passport</li><li>Pension document with photo</li><li>Service Identity Cards with photo (Central/State Govt, PSU, Public Ltd Co)</li><li>Official Identity Cards with photo for MPs/MLAs/MLCs</li><li>Unique Disability ID (UDID) Card</li></ul>"
  },
  {
    id: "faq9",
    category: "EVM & VVPAT",
    question: "Is voting on an EVM safe and tamper-proof?",
    answer: "EVMs are designed with multiple security features: <ul><li><strong>Standalone machines</strong>: Not connected to the internet or any network</li><li><strong>One-time programmable chip</strong>: Cannot be reprogrammed after manufacturing</li><li><strong>Physical security</strong>: Sealed with numbered tags, stored in strong rooms under CCTV</li><li><strong>Candidate/party scrutiny</strong>: All parties can inspect EVMs before elections (First Level Check)</li><li><strong>VVPAT verification</strong>: Physical paper trail for auditing votes</li></ul>The Supreme Court has upheld the validity of EVMs multiple times."
  },
  {
    id: "faq10",
    category: "EVM & VVPAT",
    question: "What happens if I press the wrong button on the EVM?",
    answer: "Once you press a button on the EVM, <strong>the vote is recorded and cannot be changed</strong>. The EVM locks until the next voter is authorized. There is no option to go back or redo your vote. This is why it's important to check the candidate's name and symbol carefully before pressing. The VVPAT slip shown for 7 seconds is your confirmation."
  },
  {
    id: "faq11",
    category: "NOTA",
    question: "What is NOTA and does it have any power?",
    answer: "NOTA (None Of The Above) allows you to reject all candidates on the ballot. If you vote NOTA, it is counted separately. <br><br><strong>Current status</strong>: Even if NOTA gets the most votes, the candidate with the highest valid votes (excluding NOTA) still wins. NOTA currently has <em>no legal power to cancel an election</em>. However, some High Courts and the Supreme Court have discussions ongoing about giving NOTA more significance. In Nagaland (2018), NOTA got the highest votes in one constituency but the election still proceeded normally."
  },
  {
    id: "faq12",
    category: "Election Bodies",
    question: "What is the difference between the Election Commission of India and State Election Commissions?",
    answer: "<ul><li><strong>Election Commission of India (ECI)</strong>: Constitutional body (Article 324) that conducts elections to Parliament (Lok Sabha, Rajya Sabha) and State Legislatures (Vidhan Sabha, Vidhan Parishad)</li><li><strong>State Election Commissions (SECs)</strong>: Separate constitutional bodies (Article 243K) that conduct elections to Panchayats and Municipal bodies in each state</li></ul>They are independent of each other."
  },
  {
    id: "faq13",
    category: "Model Code of Conduct",
    question: "What is the Model Code of Conduct and why does it matter?",
    answer: "The Model Code of Conduct (MCC) is a set of guidelines the Election Commission issues to political parties, candidates, and the ruling government the moment election dates are announced. Key restrictions include: <ul><li>No announcement of new government schemes or projects</li><li>No use of government resources for campaign activities</li><li>No hate speech or religious/caste-based appeals</li><li>No voter bribery</li><li>No campaigning within 48 hours of polling (Silent Period)</li></ul>Violations can lead to campaign bans or legal action."
  },
  {
    id: "faq14",
    category: "Results",
    question: "How are votes counted and results declared?",
    answer: "On Counting Day: <ol><li><strong>Postal ballots are counted first</strong></li><li>EVM counting begins — each EVM is opened round by round</li><li>Each round = votes from a specific polling booth</li><li>Results are continuously displayed on ECI's website and TV channels</li><li>The candidate with the most votes (First Past The Post system) wins</li><li>The <strong>Returning Officer</strong> declares the result and issues a certificate of election</li></ol>Results for all 543 Lok Sabha seats are usually declared within one day."
  },
  {
    id: "faq15",
    category: "Results",
    question: "What is the First Past The Post (FPTP) system?",
    answer: "India uses the <strong>First Past The Post (FPTP)</strong> or plurality voting system for Lok Sabha and State Assembly elections. This means: <ul><li>The candidate who gets the <strong>most votes wins</strong> — even if they don't get a majority (>50%)</li><li>Example: If Candidate A gets 35%, B gets 30%, C gets 25%, D gets 10% — Candidate A wins with just 35%</li></ul>This is different from proportional representation systems used in some other countries."
  },
  {
    id: "faq16",
    category: "Voter Rights",
    question: "Is voting compulsory in India?",
    answer: "No, voting is <strong>not compulsory</strong> at the national level in India. However, <strong>Gujarat</strong> and <strong>Nagaland</strong> are examples of states that have enacted laws making voting compulsory for local body elections. For national and state elections, voting is a <em>right</em>, not a legal obligation — but it is considered a civic duty."
  },
  {
    id: "faq17",
    category: "Voter Rights",
    question: "What should I do if my name is missing from the voter list on election day?",
    answer: "If your name is missing on election day: <ul><li>You <strong>cannot vote</strong> at that election without being on the electoral roll</li><li>Contact the <strong>Booth Level Officer</strong> or <strong>ERO</strong> immediately</li><li>You can check your roll status at <strong>voters.eci.gov.in</strong></li></ul>To prevent this: Always check your voter registration status 2-4 weeks before election day and ensure your details (address, age) are correct."
  },
  {
    id: "faq18",
    category: "Special Voters",
    question: "How do senior citizens and persons with disabilities vote?",
    answer: "The Election Commission provides special facilities: <ul><li><strong>Postal Ballot</strong>: Citizens aged 85+ and persons with benchmark disabilities can apply for postal ballot (Form 12D)</li><li><strong>Accessible Polling Stations</strong>: All booths must be on ground floor with ramps and wheelchairs</li><li><strong>Companion Assistance</strong>: PWDs can bring a companion (of their choice) to assist inside the voting compartment</li><li><strong>Transport</strong>: Some states provide transport assistance for elderly/disabled voters</li></ul>"
  },
  {
    id: "faq19",
    category: "Election Security",
    question: "What happens if election malpractice or booth capturing occurs?",
    answer: "Election malpractices are serious offences under the Representation of the People Act: <ul><li><strong>Booth Capturing</strong>: Cognizable offence, punishable with 1-3 years imprisonment</li><li><strong>Voter Impersonation</strong>: Up to 1 year imprisonment or fine</li><li><strong>Bribery of voters</strong>: Up to 1 year imprisonment</li></ul>You can report any malpractice by calling the <strong>Election Commission Helpline: 1950</strong> or through the cVIGIL app, which allows citizens to report violations with photo/video evidence in real-time."
  },
  {
    id: "faq20",
    category: "E-EPIC",
    question: "What is an e-EPIC and how is it different from the physical Voter ID?",
    answer: "The <strong>e-EPIC (Electronic Electoral Photo Identity Card)</strong> is a digital version of the Voter ID card in PDF format. Key facts: <ul><li>Introduced in January 2021</li><li>Can be downloaded from the NVSP portal or Voter Helpline App</li><li>Accepted as valid ID for voting (recognized as official document)</li><li>Can be stored on your phone and shown digitally</li><li>Has the same information as the physical card but is more convenient</li></ul>It's especially useful if you've lost your physical card or for new voters awaiting physical delivery."
  }
];
