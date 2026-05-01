import { CustomerProfile, TreeScenarioNode } from './types';

export const ishan_khan: CustomerProfile = {
  id: "ishan-074",
  name: "Ishan Khan",
  phone: "01600114477",
  initials: "IK",
  color: "bg-indigo-700",
  orderHistory: [
    { id: "ORD-074", status: "Active", date: "2024-04-27", items: ["Gift Card 1000"], total: "৳১০০০" }
  ],
  issueType: "Gift Card",
  mood: "worried",
  tailMessage: "গিফট কার্ড টা কাজ করছে না ভাই।",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। আমি একটা গিফট কার্ড কিনলাম চেকআউটের সময় ইউজ করার জন্য।",
      "কোড টা দিলেই বলছে ‘Invalid Code’।" ,
      "আমি কি কোড টা এখানে কপি করে দিবো?",
      "১০ মিনিট ধরে ট্রাই করছি ভাই।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। কোড টা একটু ইনবক্স করেন আমি চেক দিচ্ছি", label: "কোড চেক ইনবক্স", next: getStep2() },
      { text: "আপনি কি কোড টা কপি করে পেস্ট করছেন নাকি হাতে লিখছেন?", label: "কপি-পেস্ট চেক", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "কোড হলো: GIFT10-XXXX" ,
      "আমি হাতেই লিখছি দেখে দেখে।" ,
      "আপনারা কি গিফট কার্ড টা রিনিউ করে দিতে পারবেন?",
      "দ্রুত করলে ভালো হয়।"
    ],
    replies: [
      { text: "আমি চেক করলাম, আপনার কোড এ ১২ এর জায়গায় ১০০ টাকা ছিল। সলভড।", label: "ভুল সংশোধন সলভড", next: getStep3() },
      { text: "ভাই আপনার কোড টাই ইমেইল এ ভুল গেছে, আমি নতুন কোড দিচ্ছি ইনবক্সে।", label: "নতুন কোড ইনবক্স", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "জি এবার কাজ করেছে! ১০০০ টাকা ডিসকাউন্ট এড হইছে।" ,
      "ধন্যবাদ ভাই হেল্প করার জন্য।" ,
      "এখনই অর্ডার কনফার্ম করছি।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি আপনার অর্ডার সাকসেসফুলি প্লেসড হয়েছে। ধন্যবাদ আমাদের শপে আসার জন্য।", label: "অর্ডার সাকসেস কনফার্ম", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "থ্যাংক ইউ ভাই।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
