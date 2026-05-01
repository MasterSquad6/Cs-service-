import { CustomerProfile, TreeScenarioNode } from './types';

export const azim_uddin: CustomerProfile = {
  id: "azim-118",
  name: "Azim Uddin",
  phone: "01788112233",
  initials: "AU",
  color: "bg-amber-700",
  orderHistory: [
    { id: "ORD-118", status: "Delivered", date: "2024-04-26", items: ["Organic Dried Mango 500g"], total: "৳৪৫০" }
  ],
  issueType: "Feedback",
  mood: "polite",
  tailMessage: "ভাই আমের আমসত্ত্ব টা অনেক মিষ্টি এবং ফ্রেশ ছিল!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের আমসত্ত্ব টা খেয়ে আম্মু খুব খুশি হয়েছে।" ,
      "একদম ঝাঝালো খাঁটি ফ্লেভার পাওয়া যাচ্ছে।" ,
      "বাচ্চাদের জন্যও কি এটা সেফ হবে? না কি কোনো প্রিজারভেটিভ আছে?" ,
      "থ্যাংক ইউ ভালো প্রোডাক্ট দেওয়ার জন্য।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। এটি একদম ১০০% ন্যাচারাল ভাই, নো প্রিজারভেটিভ।", label: "১০০% ন্যাচারাল ক্লারিটি", next: getStep2() },
      { text: "ধন্যবাদ ভাই ফিডব্যাক এর জন্য। আপনাদের এই খুশির রিয়েকশন টাই আমাদের ইনকাম।", label: "ধন্যবাদ ও আন্তরিকতা", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "এখন কি ১ কেজি অর্ডার করলে কোনো ডিসকাউন্ট পাওয়া যাবে?" ,
      "ঢাকার মধ্যে ডেলিভারি চার্জ কত ভাই?",
      "নেক্সট অর্ডার টা কি কাল সকালে পাঠানো সম্ভব?" ,
      "ধন্যবাদ হেল্প করার জন্য।"
    ],
    replies: [
      { text: "জি ভাই বড় অর্ডারে আমরা ডেলিভারি চার্জ ফ্রি করে দেবো ইনশাআল্লাহ।", label: "বড় অর্ডারে ফ্রি শিপিং", next: getStep3() },
      { text: "কাল সকাল ১০টার রাইডারে আপনার পার্সেল টা দিয়ে দিচ্ছি সরাসরি। ধন্যবাদ।", label: "সকাল ১০টা লজিস্টিক কনফার্ম", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ১ কেজি কনফার্ম করছি তাহলে বিকাশে পেমেন্ট দিচ্ছি।" ,
      "ভালো কোয়ালিটি রক্ষা করবেন সবসময়।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি ভাই আমরা কোয়ালিটিতে জিরো টলারেন্স নীতি মানি। ধন্যবাদ আমাদের সাথে থাকার জন্য।", label: "কোয়ালিটি গ্যারান্টি ও শেষ", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
