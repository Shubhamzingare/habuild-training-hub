window.QUESTIONS = [
  // ─── MOBILE POD (Questions 1–10) ───────────────────────────────────────────
  {
    id: 1,
    pod: 'mobile',
    week: 'Apr 14 2026',
    question: 'Which app was made available to download on the Google Play Store in the April 14 sprint?',
    options: ['Nidra App', 'Walk App', 'YE App', 'TV App'],
    correct: 1,
    explanation: 'The Walk App was made available to download on the Play Store as part of the April 14 sprint deliverables. The other apps listed were not the ones newly published to the store in this sprint.'
  },
  {
    id: 2,
    pod: 'mobile',
    week: 'Apr 14 2026',
    question: 'What new login method was shipped for the TV app in this sprint?',
    options: ['OTP login via SMS', 'Email and password login', 'QR code login', 'Biometric login'],
    correct: 2,
    explanation: 'QR login was shipped for the TV app in this sprint, handled by Pooja Vishnoi and Himanshu Soni. This allows users to log in to the TV app by scanning a QR code.'
  },
  {
    id: 3,
    pod: 'mobile',
    week: 'Apr 14 2026',
    question: 'What was the Jailbroken check on the YE App, and what change was made to it in this sprint?',
    options: [
      'It verified user subscriptions; it was made mandatory',
      'It restricted content if the device was compromised; it was removed',
      'It blocked downloads on rooted devices; it was enhanced',
      'It checked for screen recording; it was disabled for paid users'
    ],
    correct: 1,
    explanation: 'Previously, if a user\'s mobile was identified as compromised (jailbroken), the YE App would restrict content from being shown. In this sprint, that check was removed so all users can access content regardless of device status.'
  },
  {
    id: 4,
    pod: 'mobile',
    week: 'Apr 14 2026',
    question: 'A member writes in saying "I tried to download a poster using the Habuild App on my Android phone and the app crashed." What is the correct response?',
    options: [
      'Ask them to reinstall the app as this is a known permanent limitation on Android',
      'Tell them to use the iOS version instead, as Android does not support poster downloads',
      'Let them know this bug was fixed in the April 14 sprint update; ask them to update the app',
      'Escalate immediately as no fix is available yet'
    ],
    correct: 2,
    explanation: 'The crash on downloading posters via the Habuild App on Android was listed as a fixed bug in the April 14 sprint deliverables. The member should update their app to get the fix.'
  },
  {
    id: 5,
    pod: 'mobile',
    week: 'Apr 14 2026',
    question: 'An international member reports that their app is showing sessions at the wrong time. What is the current status of this issue?',
    options: [
      'It has been fully fixed and deployed to production',
      'It is a known issue with no planned fix',
      'Backend engineers are currently working on fixing the timezone issue',
      'Members need to manually set their timezone in app settings'
    ],
    correct: 2,
    explanation: 'According to the April 14 sprint update, the timezone issue for international users is actively being fixed by backend engineers. It has not yet been fully resolved, so members should be informed it is being worked on.'
  },
  {
    id: 6,
    pod: 'mobile',
    week: 'Apr 14 2026',
    question: 'Which new app feature was shipped by Himanshu Soni in the April 14 sprint (separate from the TV app)?',
    options: ['Dark mode for the YE App', 'Water reminder app', 'Step counter integration', 'Sleep tracking feature'],
    correct: 1,
    explanation: 'Himanshu Soni shipped the Water reminder app as part of the April 14 sprint deliverables, in addition to working on the QR login for the TV app.'
  },
  {
    id: 7,
    pod: 'mobile',
    week: 'Apr 14 2026',
    question: 'Which tool is planned to be integrated for marketing purposes in the next sprint?',
    options: ['Firebase Analytics', 'Appsflyer', 'Mixpanel', 'Amplitude'],
    correct: 1,
    explanation: 'Appsflyer for Marketing is listed under the "What\'s next?" section of the Mobile & TV Pod demo, indicating it is planned for an upcoming sprint.'
  },
  {
    id: 8,
    pod: 'mobile',
    week: 'Apr 14 2026',
    question: 'Which two new challenge programs are planned to be supported on the app in upcoming sprints?',
    options: [
      'Yoga Everyday English and Nidra Challenge',
      'Strong Everyday and Yoga Everyday Hindi',
      'Walk Everyday and Strong Everyday',
      'Yoga Everyday Hindi and Nidra Challenge'
    ],
    correct: 1,
    explanation: 'The "What\'s next?" roadmap lists Strong Everyday and Yoga Everyday Hindi as the two new challenges planned to be supported on the app in upcoming sprints.'
  },
  {
    id: 9,
    pod: 'mobile',
    week: 'Apr 14 2026',
    question: 'An FAQ web portal is planned for which set of apps in the upcoming sprints?',
    options: [
      'YE App, Walk App, and TV App',
      'Walk App, Nidra App, and Strong Everyday App',
      'YE App, Walk App, and Nidra App',
      'TV App, YE App, and Nidra App'
    ],
    correct: 2,
    explanation: 'The upcoming roadmap mentions an FAQ web portal specifically for the YE App, Walk App, and Nidra App — these are the three apps called out in the "What\'s next?" section.'
  },
  {
    id: 10,
    pod: 'mobile',
    week: 'Apr 14 2026',
    question: 'What feature is planned alongside the FAQ web portal and the new challenge support in upcoming sprints?',
    options: [
      'Live chat support integration',
      'Referral & Gifting Flow',
      'Push notification redesign',
      'Multi-language video captions'
    ],
    correct: 1,
    explanation: 'The Referral & Gifting Flow is listed in the "What\'s next?" section of the Mobile & TV Pod demo, alongside Appsflyer integration and support for new challenges.'
  },

  // ─── BEETU POD (Questions 11–20) ───────────────────────────────────────────
  {
    id: 11,
    pod: 'beetu',
    week: 'Apr 14 2026',
    question: 'What sprint dates does the Beetu Release Update cover?',
    options: [
      '15th March – 31st March',
      '1st April – 14th April',
      '6th April – 14th April',
      '1st March – 14th April'
    ],
    correct: 1,
    explanation: 'The Beetu Release Update explicitly covers the sprint from 1st April to 14th April 2026, as stated in the slide header.'
  },
  {
    id: 12,
    pod: 'beetu',
    week: 'Apr 14 2026',
    question: 'When a user contacts Beetu about their payment and Beetu cannot find it using the registered number, what does Beetu do next?',
    options: [
      'Immediately escalate to the support team without asking anything further',
      'Ask the user to confirm their number or share a payment screenshot, then re-check',
      'Ask the user to make the payment again and check after 24 hours',
      'Send the user a payment link to retry the transaction'
    ],
    correct: 1,
    explanation: 'When Beetu cannot find a payment using the registered number, it asks the user to confirm their number or share a payment screenshot, then re-checks. Only if payment is still not found is the request escalated to the support team.'
  },
  {
    id: 13,
    pod: 'beetu',
    week: 'Apr 14 2026',
    question: 'The Payment Confirmation improvement and Smarter Payment Screenshot Handling features are currently in which environment?',
    options: ['Live in Production', 'Live in Staging', 'In Development', 'Rolled back'],
    correct: 1,
    explanation: 'Both the Easier Payment Confirmation and the Smarter Payment Screenshot Handling features are listed as "Live in Staging" — they are not yet in production as of this sprint.'
  },
  {
    id: 14,
    pod: 'beetu',
    week: 'Apr 14 2026',
    question: 'What types of screenshots can Beetu now identify in the Smarter Payment Screenshot Handling update?',
    options: [
      'Only payment screenshots',
      'Payment and ID card screenshots',
      'Food, Payment, and other screenshot types',
      'QR codes and payment receipts only'
    ],
    correct: 2,
    explanation: 'The Smarter Payment Screenshot Handling update enables Beetu to identify different types of screenshots including Food, Payment, and others, and uses these details to verify payment success.'
  },
  {
    id: 15,
    pod: 'beetu',
    week: 'Apr 14 2026',
    question: 'After the Link Access feature was enabled for old paid users, what did the answer rate for old paid users change to (from Apr 6–13)?',
    options: ['0.3%', '5.2%', '10.8%', '87.1%'],
    correct: 2,
    explanation: 'Before the update (Apr 1–5), the answer rate for old paid users was 0.3%. After enabling link keyword support (Apr 6–13), the answer rate jumped to 10.8%.'
  },
  {
    id: 16,
    pod: 'beetu',
    week: 'Apr 14 2026',
    question: 'After the Link Access update for old paid users, how many unique users were served per day (Apr 6–13)?',
    options: ['~23', '~57', '~840', '~1,807'],
    correct: 2,
    explanation: 'After enabling link access for old paid users (Apr 6–13), unique users served per day rose to approximately 840, compared to just ~23 before the update.'
  },
  {
    id: 17,
    pod: 'beetu',
    week: 'Apr 14 2026',
    question: 'In the Nutrition Analysis Phase 3 update, which user profile attribute is currently LIVE and actively being used (not just logged for future use)?',
    options: ['Medical conditions', 'Dietary preferences', 'Allergies', 'Fitness goals'],
    correct: 2,
    explanation: 'Nutrition Analysis Phase 3 tracks diet, allergies, medical conditions, goals, and region — but only allergies are live and actively used now. The rest are being logged for future use.'
  },
  {
    id: 18,
    pod: 'beetu',
    week: 'Apr 14 2026',
    question: 'A member asks: "I sent Beetu a food photo but the caption I wrote was slightly different from what I actually ate. Which did Beetu use?" What is the correct answer?',
    options: [
      'Beetu always uses the caption and ignores the image',
      'Beetu always uses the image and ignores the caption',
      'Beetu uses the caption, but will prioritise the image if the caption and image are completely different',
      'Beetu asks the user to confirm which is correct before analysing'
    ],
    correct: 2,
    explanation: 'Beetu gives priority to the caption, but when the image is completely different from the description, Beetu uses the image for analysis instead — ensuring accurate meal tracking.'
  },
  {
    id: 19,
    pod: 'beetu',
    week: 'Apr 14 2026',
    question: 'What was Beetu\'s uptime for the period 6th–12th April according to the Tech Metrics slide?',
    options: ['95%', '98.5%', '99.9%', '100%'],
    correct: 3,
    explanation: 'The Tech Metrics slide (data as of 13th April, covering 6th–12th April) shows Beetu\'s uptime was 100% with 0% errors on 5xx responses.'
  },
  {
    id: 20,
    pod: 'beetu',
    week: 'Apr 14 2026',
    question: 'What is Beetu\'s response latency at the p99 level for the 6th–12th April period?',
    options: ['5 seconds', '10 seconds', '16 seconds', '23 seconds'],
    correct: 3,
    explanation: 'According to the Tech Metrics slide, Beetu\'s response latency was 23 seconds at p99 and 16 seconds at p90 for the 6th–12th April period.'
  },

  // ─── EXPERIENCE POD (Questions 21–30) ──────────────────────────────────────
  {
    id: 21,
    pod: 'experience',
    week: 'Apr 14 2026',
    question: 'According to the DAU Metrics (Mar 15–29), approximately how many overall active paid users were recorded on March 28, 2026?',
    options: ['443,233', '461,173', '489,304', '499,235'],
    correct: 3,
    explanation: 'The DAU Metrics chart shows the active users line reached 499,235 on March 28, 2026 — the highest point shown in the Mar 15–29 period before the data ends.'
  },
  {
    id: 22,
    pod: 'experience',
    week: 'Apr 14 2026',
    question: 'What happened to Weekly Active Users (WAU) in the week of March 29 – April 4, 2026 compared to the prior weeks?',
    options: [
      'WAU continued its steady trend around 400,000',
      'WAU dropped sharply to approximately 118,558',
      'WAU jumped to above 500,000',
      'WAU data was unavailable for that week'
    ],
    correct: 1,
    explanation: 'The Weekly Active Users chart shows a sharp drop in the week of March 29–April 4, 2026, falling to approximately 118,558 from the ~377,436 seen the prior week. This is a partial week effect shown at the end of the chart.'
  },
  {
    id: 23,
    pod: 'experience',
    week: 'Apr 14 2026',
    question: 'According to the "Members Attending 3+ Sessions" chart (Feb 1–Mar 29), approximately how many members attended 3 or more sessions per week as of February 1, 2026?',
    options: ['249,423', '310,322', '330,984', '341,846'],
    correct: 3,
    explanation: 'The 3+ days of attendance per week chart shows 341,846 members at the start of the period on February 1, 2026, which was the highest point before gradually declining over the weeks.'
  },
  {
    id: 24,
    pod: 'experience',
    week: 'Apr 14 2026',
    question: 'What was the average number of sessions per user per week for most of the Feb 1–Mar 22 period?',
    options: ['Between 1 and 2', 'Between 2 and 3', 'Between 4.4 and 4.8', 'Between 6 and 7'],
    correct: 2,
    explanation: 'The Average Sessions per User per Week chart shows values consistently between approximately 4.47 and 4.71 sessions per week across the Feb 1–Mar 22 period, reflecting strong weekly engagement.'
  },
  {
    id: 25,
    pod: 'experience',
    week: 'Apr 14 2026',
    question: 'What does the User-level Language Support feature do for Hindi-speaking members?',
    options: [
      'Translates all yoga session videos into Hindi',
      'Shows payment pages, dashboard, and daily reminders in Hindi based on their language preference',
      'Allows members to send WhatsApp messages in Hindi to the support team',
      'Automatically enrolls Hindi speakers into the Yoga Everyday Hindi challenge'
    ],
    correct: 1,
    explanation: 'The User-level Language Support feature stores each member\'s language preference and uses it to show payment pages, the dashboard, and daily reminders in Hindi — making the experience more comfortable for Hindi-speaking members.'
  },
  {
    id: 26,
    pod: 'experience',
    week: 'Apr 14 2026',
    question: 'Which language codes are now supported for the Paid Hindi Journey feature?',
    options: ['[en, hi]', '[en-hi, hi, en]', '[hi, mr, bn]', '[en, hi, ta]'],
    correct: 1,
    explanation: 'The Paid Hindi Journey slide specifies language support for each member as [en-hi, hi, en]. This allows the system to identify and serve the correct language experience to each user.'
  },
  {
    id: 27,
    pod: 'experience',
    week: 'Apr 14 2026',
    question: 'A member on the Hindi Journey says they received their session reminder in English. What should you tell them?',
    options: [
      'Hindi reminders are only sent to members who manually request them',
      'Language-based reminders are only available for YE App users, not WhatsApp',
      'Schedulers for Hindi messages including session reminders have been added; ask them to confirm their language preference is set to Hindi',
      'Hindi reminders are only supported for water reminders, not session reminders'
    ],
    correct: 2,
    explanation: 'The Paid Hindi Journey update added schedulers for Hindi messages including session reminders, water reminders, and 9PM combined messages. Members on the Hindi Journey should be receiving Hindi notifications.'
  },
  {
    id: 28,
    pod: 'experience',
    week: 'Apr 14 2026',
    question: 'What improvement was made to the Transition screen for members joining sessions?',
    options: [
      'Members are now redirected to a Habuild in-app video player instead of YouTube',
      'Members are now redirected to the YouTube app instead of a YouTube webview',
      'The transition screen now shows live class attendance count',
      'The transition screen was removed and members join directly'
    ],
    correct: 1,
    explanation: 'The Fix Transition Screen task by Adesh changed the behaviour so members are redirected to the YouTube app from the transition screen, instead of opening a YouTube webview — providing a better experience.'
  },
  {
    id: 29,
    pod: 'experience',
    week: 'Apr 14 2026',
    question: 'Who can now update the content and configuration of the Transition screen and Renewal screen?',
    options: [
      'Only engineers, via a code deployment',
      'The ops team, through the Admin Panel',
      'Support agents, via the CRM dashboard',
      'Content is fixed and cannot be changed without a release'
    ],
    correct: 1,
    explanation: 'The Admin Control for Transition screen + Renewal Screen task (by Adesh) allows the ops team to update the content and configuration of these screens through the Admin Panel, enabling quick changes for announcements or occasion wishes.'
  },
  {
    id: 30,
    pod: 'experience',
    week: 'Apr 14 2026',
    question: 'The SE (Strong Everyday) Free + Paid Journey update included separate buy pages for different user types. Who receives payment-related updates, and how?',
    options: [
      'Only new users receive updates; existing users check the app for status',
      'All users receive email notifications for payment updates',
      'Both new and existing users have separate buy pages, and all payment-related updates are sent via WhatsApp',
      'Payment updates are sent via SMS to all users regardless of journey type'
    ],
    correct: 2,
    explanation: 'The SE Free + Paid Journey Scheduler Changes implemented separate buy pages for new and existing users for Strength Everyday enrollment, and enabled WhatsApp-based communication for all payment-related updates.'
  }
];
