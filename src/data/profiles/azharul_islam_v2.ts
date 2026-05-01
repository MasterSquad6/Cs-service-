import { CustomerProfile, TreeScenarioNode } from './types';

export const azharul_islam_v2: CustomerProfile = {
  id: "azhar-138",
  name: "Azharul Islam",
  phone: "01755112233",
  initials: "AI",
  color: "bg-emerald-700",
  orderHistory: [
    { id: "ORD-138", status: "Delivered", date: "2024-04-26", items: ["Organic Coffee 250g"], total: "৳৪৫০" }
  ],
  issueType: "Feedback",
  mood: "polite",
  tailMessage: "কফি টা অনেক ফ্রেশ ছিল ভাই, জাস্ট দারুন!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের কফি মেকার ও বিনস টা হাতে পেলাম আজ।" ,
      "কফি টা ডার্ক রোস্ট হওয়ার কারণে অনেক স্ট্রং এবং ফ্লেভার টা চমৎকার।" ,
      "আপনাদের কি ১ কেজির প্যাক স্টকে আছে এই মুহূর্তে?" ,
      "ধন্যবাদ ভালো প্রোডাক্ট দেওয়ার জন্য।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। জি ভাই ১ কেজি বিনস স্টকে আছে। অর্ডার কি নিবো?", label: "১ কেজি লভ্যতা চেক", next: getStep2() },
      { text: "ধন্যবাদ ভাই ফিডব্যাক এর জন্য। আমরা নেক্সট সপ্তাহে নতুন স্টক ছাড়ছি।", label: "নতুন স্টক প্রমোট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "১ কেজি অর্ডার করছি তাহলে। কোনো ডিসকাউন্ট হবে কি?" ,
      "ঢাকার বাইরে কুরিয়ার চার্জ কত লাগবে আমার গ্রামের বাসায় পাঠালে?",
      "পেমেন্ট কি অগ্রিম করতে হবে?" ,
      "ধন্যবাদ ভাই।"
    ],
    replies: [
      { text: "ভাই বড় অর্ডারে আমরা ডেলিভারি চার্জ ফ্রি করে দিচ্ছি ঢাকার বাইরেও।", label: "আউটসাইড ফ্রি শিপিং", next: getStep3() },
      { text: "জি ভাই পেমেন্ট ফুল এডভান্স করলে আমরা স্পেশাল গিফট হিসেবে ফ্লিটার দিবো ১ প্যাকেট।", label: "গিফট ফিল্টার অফার", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ফুল ক্যাশ পেমেন্ট করে দিচ্ছি বিকাশে।" ,
      "সার্ভিস টা সবসময় এমন ভালো রেখো।" ,
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি ভাই আমরা কোয়ালিটি রিকভার করার চেষ্টা করি সবসময়। ধন্যবাদ সাথে থাকার জন্য।", label: "ধন্যবাদ ও শেষ", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ভাই ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
