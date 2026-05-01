/**
 * Simulation Data and Logic for Human-like Customer Behavior
 */

export interface SimulationState {
  frustrationLevel: number;
  msgHistory: string[];
  hasHadNetworkInterruption: boolean;
  memory: {
    promisedDays?: string;
    promisedAmount?: string;
    promisedProduct?: string;
    lastAdminKeywords?: string[];
  };
  orderFacts: {
    status: string;
    daysSinceOrder: number;
    amountPaid: number;
    productName: string;
    id: string;
  };
}

export const OPENER_POOLS: Record<string, string[]> = {
  'Late Delivery': [
    "ভাই আমার parcel এখনো আসলো না কেন? ৩ দিন হয়ে গেছে delivery হওয়ার কথা ছিল!",
    "আসসালামু আলাইকুম। আমার অর্ডার টা তো ৫ দিন আগে করার কথা ছিল, এখনো পাই নাই।",
    "bhai amar order tar update ki? onek din hoye gelo.",
    "parcel koba asba? urgent lagba bhai.",
    "Good morning, আমার order টা এখনো রিসিভ করি নাই। একটু চেক করবেন?",
    "bhai delivery kine kisu bolen, 1 week hoye gelo.",
    "আমার টিশার্ট টা কি আজকে পাবো? অনেক লেট হচ্ছে।",
    "Hello? Delivery update please.",
    "bhai parcel ta kothay? app e to show korche na thik moto.",
    "আজকে ডেলিভারি হওয়ার কথা ছিল কিন্তু রাইডার কল দেয় নাই।",
    "bhai onek wait koresi r kothon?",
    "shunen, amar parcel ta ajkei lagbe.",
    "কালকে একটা প্রোগ্রাম আছে, ড্রেসটা না আসলে পোরবো কি?",
    "bhai tracking e ki dekhacche ami bujchi na.",
    "আমার অর্ডার টা কি ক্যান্সেল হয়ে গেছে? অনেক লেট।"
  ],
  'Wrong Product': [
    "আসসালামু আলাইকুম। আমি একটা নীল শাড়ি অর্ডার করেছিলাম কিন্তু লাল রঙের শাড়ি পেয়েছি।",
    "ভাইয়া, আমি সানগ্লাস অর্ডার করেছি কিন্তু এসেছে মাউস! এটা কেমন কথা?",
    "bhai wrong product pathaisen keno? ami to m size cheyesi kintu s ashche.",
    "আমি ফেসওয়াশ চেয়েছিলাম ড্রাই স্কিনের, আপনারা দিছেন অয়েলি স্কিনের টা।",
    "bhai product exchange kora lagbe, vul jinish ashche.",
    "Hello? Vul product delivery hoise amar kache.",
    "shunen, ami ja order disi ta paini.",
    "bhai shade 05 order koresilam kintu shade 07 ashche.",
    "আমি কি এটা ফেরত দিবো নাকি আপনারা লোক পাঠাবেন?",
    "ভুল প্রোডাক্ট এসেছে, টাকা কি ফেরত পাবো?",
    "bhai murgir kather table cheyechi kintu plastik er ta ashche keno?",
    "bhai quality onek kharap r chobi r sathe mil nai.",
    "আমার ড্রেসটার কালার একদম আলাদা এসেছে।",
    "bhai ami asole eita order kori nai.",
    "Good afternoon. I received the wrong item in my order."
  ],
  'Refund': [
    "আমার অর্ডারটা তো ক্যান্সেল হয়েছে কিন্তু টাকা এখনো ফেরত পাইনি।",
    "bhai refund kobe pabo? promise koresilen 3 din e hobe.",
    "টাকা ফেরত চাই ভাই, প্রোডাক্ট নিবো না আমি।",
    "refund processing e koto din lage?",
    "bhai amar kase message ashe nai refund er.",
    "shunen, ami refund er jonno apply koresi.",
    "bhai 10 din hoise kintu taka pai nai bkash e.",
    "আপনি কি চোর নাকি? টাকা নিলেন কিন্তু অর্ডার ক্যান্সেল করে দিলেন!",
    "টাকা ফেরত না পেলে মামলা করবো কিন্তু।",
    "bhai amar taka ta please ferot den urgent.",
    "refund kobe diben sudhu bolen.",
    "finance team ki reply disse na?",
    "bhai order cancel korsi 2 din age.",
    "Hi, I want a refund for my last order.",
    "bhai amr kache refund er kono update nai."
  ],
  'Damaged': [
    "ভাইয়া, বোতলটা হাতে পাওয়ার পর দেখলাম মুখটা ফাটা। কি করা যায়?",
    "হেডফোনটার একপাশে সাউন্ড আসছে না। বক্সটা একটু ছেঁড়া ছিল পাওয়ার সময়।",
    "bhai product damaged ashche, pakaging kharap chilo.",
    "ঘড়িটা তো ভাঙা! আপনারা কি চেক করে পাঠান না?",
    "bhai power bank ta charge hocche na. nosto jinish diso naki??",
    "shunen, box khule dekhi vitorer jinish vanga.",
    "bhai glass gulo to shattered hoye ache.",
    "আমি কি এটা ফেরত পাঠাবো নাকি আপনারা লোক পাঠাবেন?",
    "bhai ami damaged product rakhbo na.",
    "Hello? My product arrived broken.",
    "bhai light ta jwolche na, defective ekta product diso.",
    "আমার পার্সেল টা ভিজে গেছে বৃষ্টির কারণে, ভেতরে সব নষ্ট।",
    "bhai electronic item eita, emne damaged hoile hobe?",
    "ভাই হাতল টা তো খুলেই গেলো হাতে নেওয়ার পর।",
    "damaged product er jonno exchange kora jabe?"
  ]
};

export const LANGUAGE_LEVELS = {
  CALM: [
    "bhai ektu update diben please 🙏",
    "ঠিক আছে wait করছি",
    "acha problem nai, ektu dekhen.",
    "dhonnabod bhai.",
    "ok, update janaben.",
    "bhai dekhen to koto homoy lagbe.",
    "thik ache dekchi.",
    "np, just jaldi den"
  ],
  IMPATIENT: [
    "bhai koto time lagbe?",
    "r kotokhon?",
    "update den please",
    "bhai 10 min hoise boltechen check koren.",
    "shunen, amar ektu তাড়া আছে।",
    "r kotodin?",
    "bhai seriously eituku check korte eto homoy lage?",
    "check hoise?"
  ],
  FRUSTRATED: [
    "bhai ki hocche??",
    "reply den",
    "kobe asbe shudhu bolen",
    "shunen ফালতু সার্ভিস আপনাদের।",
    "bhai seriously eita kisu holo?",
    "manush k eto wait koraen keno?",
    "ageo same kotha bolesilen.",
    "kono update e nai."
  ],
  ANGRY: [
    "BHAI REPLY DEN!!",
    "manager dao ekhon",
    "social media te dibo eta",
    "r wait korbo na",
    "চোর নাকি আপনারা?",
    "AMAR TAKA FEROT DEN!",
    "r bolbo na, ekhon action nibo.",
    "manager k call dite bolen."
  ]
};

export const WAIT_MESSAGES = [
  "ok",
  "thik ache 🙏",
  "sure, koto time?",
  "acha wait korchi",
  "r kotokhon lagbe bhai?",
  "age bolsilen 5 min, 10 min hoise",
  "ok ok",
  "waiting...",
  "hmm ok",
  "bhai taratari koren please",
  "ঠিক আছে দেখুন",
  "ok but fast koren",
  "sure sure",
  "got it",
  "r kotokhon bhai seriously??",
  "bhai app e to same kotha bolsilen",
  "ok wait korchi",
  "boltesen wait koren kintu kisu hocche na",
  "thik ache dekhen tahole"
];

export const DELAYED_EXCUSES = [
  "sorry net e chilo na",
  "ektu busy chilo",
  "bhai dekhsilam, reply dite deri hoise sorry",
  "connection problem chilo.",
  "net giyechilo sorry bhai.",
  "bhai onek message chilo tai deri holo."
];

export const TYPOS = (text: string) => {
  if (Math.random() > 0.8) {
    // Basic typo injection: double a letter or remove a letter
    return text.replace(/([a-z])\1/g, "$1").replace(/([a-z])/g, (m) => Math.random() > 0.95 ? m + m : m);
  }
  return text;
};
