import { CustomerProfile, TreeScenarioNode } from './types';

export const tanvir_chowdhury: CustomerProfile = {
  id: "tanvir-103",
  name: "Tanvir Chowdhury",
  phone: "01311002233",
  initials: "TC",
  color: "bg-cyan-700",
  orderHistory: [
    { id: "ORD-103", status: "Inquiry", date: "2024-04-27", items: ["Smart TV 55 Inch"], total: "৳৪৫০০০" }
  ],
  issueType: "Sales",
  mood: "curious",
  tailMessage: "টিভি টা কি অরিজিনাল প্যানেল? গ্যারান্টি আছে তো?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই স্যামসাঙ এর ৫৫ ইঞ্চি টিভি টার প্রাইস কত পড়বে?" ,
      "আপনাদের পেজে একটা ডিসকাউন্ট কোড দেখলাম ‘EID500’, এটা কি এখনো কাজ করবে?",
      "অফিসিয়াল ওয়ারেন্টি কয় বছরের থাকে?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। জি ভাইয়া ‘EID500’ কাজ করবে। ওয়ারেন্টি ৫ বছরের।", label: "ডিসকাউন্ট ও ওয়ারেন্টি", next: getStep2() },
      { text: "ভাই এই টিভিটা এই মুহূর্তের বেস্ট সেলিং, প্যানেল একদম অরিজিনাল ওএলইডি।", label: "ওএলইডি কনফার্মেশন", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "ক্রেডিট কার্ডে কি ইএমআই সুবিধা পাওয়া যাবে?",
      "আর ডেলিভারি টা কি ঢাকার বাইরে চিটাগাং এ করা সম্ভব?",
      "টিভি টা কি আপনারা ইনস্টল করে দিবেন বাসায় এসে?" ,
      "ডিটেইলস টা বলুন।"
    ],
    replies: [
      { text: "জি ভাইয়া সিটি ব্যাংক ও ব্র্যাক ব্যাংক এ ১২ মাসের ইএমআই জিরো ইন্টারেস্ট এ আছে।", label: "১২ মাস জিরো ইএমআই", next: getStep3() },
      { text: "চিটাগাং এ কুরিয়ারে যাবে, ড্যামেজ রিস্ক আমাদের। আমাদের টেকনিশিয়ান ওখান থেকে যাবে।", label: "সিপিজি ডেলিভারি ও সেটআপ", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা সিটি ব্যাংক দিয়ে ট্রাই করছি। কার্ড লিমিট চেক করে নক দিচ্ছি।" ,
      "আপনাদের কাস্টমার সাপোর্ট অনেক ফাস্ট।" ,
      "থ্যাংক ইউ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই আপনি পেমেন্ট লিংক চাচ্ছেন? লিংকে ক্লিক করলেই বুকিং হয়ে যাবে।", label: "পেমেন্ট লিংক রিকোয়েস্ট", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "লিংক টা পাঠান।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
