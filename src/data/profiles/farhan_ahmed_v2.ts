import { CustomerProfile, TreeScenarioNode } from './types';

export const farhan_ahmed_v2: CustomerProfile = {
  id: "farhan-153",
  name: "Farhan Ahmed",
  phone: "01811224466",
  initials: "FA",
  color: "bg-blue-700",
  orderHistory: [
    { id: "ORD-153", status: "Delivered", date: "2024-04-26", items: ["Mens Wallet Leather"], total: "৳১২৫০" }
  ],
  issueType: "Feedback",
  mood: "polite",
  tailMessage: "মানিব্যাগটা একদম অরিজিনাল লেদার ভাই, চমৎকার!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই মানিব্যাগটা হাতে পেলাম। লোগো আর ফিনিশিংটা চমৎকার।" ,
      "আপনারা কি নেক্সট ইদে কোনো ডিসকাউন্ট দিবেন বেল্ট এর ওপর?",
      "আপনাদের থেকে আগে শার্ট নিয়েছিলাম ওটাও ভালো ছিল।",
      "ধন্যবাদ ভাই।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই। জ্বি ইদে আমরা লেদার বেল্টে ১৫% ক্যাশব্যাক রাখছি।", label: "১৫% ইদ ক্যাশব্যাক বেল্ট", next: getStep2() },
      { text: "ধন্যবাদ ভাই ফিডব্যাক এর জন্য। রিপিট কাস্টমার হিসেবে আপনি লয়্যালটি পয়েন্ট পাবেন।", label: "লয়্যালটি পয়েন্ট আপডেট বেল্ট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "লয়্যালটি পয়েন্ট কি করে ইউজ করবো ভাই?",
      "আপনারা কি ঢাকার বাইরে হোম ডেলিভারি দেন কুরিয়ার ছাড়া?",
      "আমার এক ফ্রেন্ড ওয়ালেট নিতে চাচ্ছে।",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "পয়েন্ট দিয়ে আপনি পরবর্তী কেনাকাটায় ৩% থেকে ১০% ডিসকাউন্ট নিতে পারবেন।", label: "পয়েন্ট ডিসকাউন্ট গাইড বেল্ট", next: getStep3() },
      { text: "ঢাকার বাইরে রেডএক্স দিয়ে হোম ডেলিভারি করি ভাই। কুরিয়ার অফিসে যাওয়ার দরকার নেই।", label: "হ্যান্ড ডেলিভারি ক্যুরিয়ার বেল্ট", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা আমি ফ্রেন্ড কে বলছি তাহলে আপনাদের পেজে নক দিতে।" ,
      "আপনাদের সার্ভিস সবসময় এমন ভালো রাখবেন।" ,
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি ভাই আমরা সব সময় কোয়ালিটি নিশ্চিত করার চেষ্টা করি। ধন্যবাদ।", label: "কোয়ালিটি কনফার্মেশন ও বিদায় বেল্ট", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "থ্যাংক ইউ।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
