import { CustomerProfile, TreeScenarioNode } from './types';

export const sabrina_islam_v2: CustomerProfile = {
  id: "sabrina-149",
  name: "Sabrina Islam",
  phone: "01944112288",
  initials: "SI",
  color: "bg-purple-500",
  orderHistory: [
    { id: "ORD-149", status: "Delivered", date: "2024-04-26", items: ["Skin Whitening Cream"], total: "৳৮৫০" }
  ],
  issueType: "Feedback",
  mood: "polite",
  tailMessage: "ক্রিম টা অনেক স্যুট করছে আপু, রেজাল্ট ভালোই!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। আপু আপনাদের ক্রিম টা ২ সপ্তাহ ইউজ করলাম।" ,
      "আমার স্কিন এর ডার্ক স্পট গুলো হালকা হচ্ছে দেখা যাচ্ছে।" ,
      "আপনারা কি নেক্সট অর্ডারে স্পেশাল কোনো ডিসকাউন্ট দিবেন?",
      "ধন্যবাদ ভালো প্রোডাক্ট দেওয়ার জন্য।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। জি আপু রিপিট কাস্টমার হিসেবে ১০% কুপন দিচ্ছি।", label: "১০% রিপিট কাস্টমার কুপন", next: getStep2() },
      { text: "ধন্যবাদ ফিডব্যাক এর জন্য। আমরা প্রিমিয়াম হার্বাল প্রোডাক্ট নিশ্চিত করি।", label: "হার্বাল কোয়ালিটি কনফার্ম", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "কুপন টা কি ইনবক্স এ দিবেন? আমি ফেসওয়াশ অর্ডার করবো ভাবছি।" ,
      "আপনারা কি ঢাকার বাইরে রেডএক্স দিয়ে পাঠাতে পারেন?",
      "পেমেন্ট কি অগ্রিম করতে হবে?" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি আপু রেডএক্স দিয়ে ২ দিন লাগবে। ফুল ক্যাশ অন ডেলিভারি পাবেন।", label: "ফুল ক্যাশ অন ডেলিভারি ২ দিন", next: getStep3() },
      { text: "কুপন কোড: 'PREMIUM10' আমাদের সাইটে ইউজ করতে পারেন আপু।", label: "কুপন কোড ডেলিভারি", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা আমি অর্ডার ডিটেইলস চ্যাটে দিচ্ছি পাঠায়েন।" ,
      "সার্ভিস টা বেশ ফাস্ট মনে হচ্ছে।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু থ্যাংক ইউ। আপনার অর্ডার কনফার্ম হয়েছে। ধন্যবাদ।", label: "অর্ডার কনফার্ম ও শেষ", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "থ্যাংক ইউ আপু।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
