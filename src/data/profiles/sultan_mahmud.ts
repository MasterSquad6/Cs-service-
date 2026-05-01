import { CustomerProfile, TreeScenarioNode } from './types';

export const sultan_mahmud: CustomerProfile = {
  id: "sultan-091",
  name: "Sultan Mahmud",
  phone: "01700998844",
  initials: "SM",
  color: "bg-gray-700",
  orderHistory: [
    { id: "ORD-091", status: "Delivered", date: "2024-04-26", items: ["Smartwatch Series 8"], total: "৳৪৫০০" }
  ],
  issueType: "Technical",
  mood: "neutral",
  tailMessage: "বাংলা ফন্ট সাপোর্ট করছে না কেন ভাই?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই স্মার্টওয়াচ টা ওভারঅল ভালো।" ,
      "কিন্তু ফোনে মেসেজ আসলে এখানে বাংলা লেখা গুলা সব বক্স বক্স হয়ে আসতেছে।" ,
      "এটার কি কোনো বাংলা ফার্মওয়্যার আপডেট আছে?" ,
      "নাকি এটা শুধু ইংলিশ সাপোর্ট করবে?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই। অ্যাপ থেকে ‘Fonts’ অপশন টা আপডেট করুন।", label: "ফন্ট আপডেট চেক", next: getStep2() },
      { text: "বাংলা ফন্ট এই মডেলে ডিফল্ট নেই, তবে কাস্টম অ্যাপ দিয়ে সম্ভব।", label: "কাস্টম অ্যাপ সাজেস্ট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আমি তো ‘FitCloudPro’ অ্যাপ ইউজ করতেছি ওখানে তো অপশন নাই।" ,
      "বাংলা মেসজ দেখা টা খুব জরুরি ছিল ভাই।" ,
      "আপনারা কি সফটওয়্যার ফ্ল্যাশ করে দিতে পারবেন? শপ এ নিয়ে আসলে?",
      "আপনার অফিসের লেকেশন টা কোথায়?"
    ],
    replies: [
      { text: "জ্বি আমাদের বনানী শোরুমে আনলে আমরা ১ ঘণ্টায় বাংলা আপডেট করে দিবো।", label: "শোরুম বাংলা আপডেট", next: getStep3() },
      { text: "আপনি ফোনের নোটিফিকেশন সেটিংসে ফন্ট স্টাইল ডিফল্ট করে ট্রাই করুন।", label: "ডিফল্ট ফন্ট ট্রাই", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ডিফল্ট ফন্ট দিয়েছি তাও হচ্ছে না ভাই।" ,
      "কাল বিকেলে আসছি তাহলে বনানীতে।" ,
      "ধন্যবাদ হেল্প করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই অবশ্যই আসবেন। দেখা হবে ইনশাআল্লাহ। ধন্যবাদ।", label: "অপেক্ষা করছি ও শেষ", next: getStep4() }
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
