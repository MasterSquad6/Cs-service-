import { CustomerProfile, TreeScenarioNode } from './types';

export const abul_kalam: CustomerProfile = {
  id: "kalam-093",
  name: "Abul Kalam",
  phone: "01788331122",
  initials: "AK",
  color: "bg-orange-700",
  orderHistory: [
    { id: "ORD-093", status: "Inquiry", date: "2024-04-27", items: ["Solar Panel 200W"], total: "৳১২০০০" }
  ],
  issueType: "Sales",
  mood: "curious",
  tailMessage: "বজ্রপাতে সোলার প্যানেল ফেটে গেলে কি রিপ্লেসমেন্ট আছে?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের ২০০ ওয়াট এর সোলার প্যানেল টা নিতে চাই।" ,
      "আমাদের এলাকাতে অনেক বজ্রপাত হয়। এটার কি কোনো সেফটি গ্লাস আছে?",
      "২০ বছরের ওয়ারেন্টি কিভাবে ক্লেইম করতে হবে? আপনাদের শপ কি পার্মানেন্ট?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই। এটি টেম্পার্ড গ্লাস যুক্ত এবং অনেক শক্তপোক্ত।", label: "টেম্পার্ড গ্লাস প্রোটেকশন", next: getStep2() },
      { text: "২০ বছরের রিপ্লেসমেন্ট ওয়ারেন্টি প্রযোজ্য যদি উৎপাদন জনিত সমস্যা হয়।", label: "ওয়ারেন্টি ক্লারিটি", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "উৎপাদন জনিত সমস্যা মানে কি ফাটলে বদলে দিবেন না?" ,
      "সোলার প্যানেলের সাথে কি কন্ট্রোলার ফ্রি দিবেন?",
      "ঢাকার বাইরে কুরিয়ার চার্জ কত লাগবে আমার গ্রামের বাসায় পাঠালে?",
      "ডিটেইলস টা জানাবেন ভাই।"
    ],
    replies: [
      { text: "ঢাকাই বাইরে কুরিয়ার চার্জ ৫০০ টাকা। কন্ট্রোলারের জন্য আলাদা ৮০০ টাকা।", label: "চার্জ ও কন্ট্রোলার প্রাইস", next: getStep3() },
      { text: "প্রাকৃতিক দুর্যোগে কোনো ওয়ারেন্টি থাকে না ভাই, এটি সব কোম্পানির নিয়ম।", label: "দুর্যোগে নো ওয়ারেন্টি", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা কন্ট্রোলার ছাড়াই প্যানেল টা অর্ডার করছি।" ,
      "আগামীকাল শনিবারে কি পাঠাতে পারবেন?",
      "পেমেন্ট কি অগ্রিম করতে হবে?" ,
      "ধন্যবাদ ভাই।"
    ],
    replies: [
      { text: "জ্বি ৫০০ টাকা বুকিং চার্জ দিলেই আমরা কুরিয়ার করে দিবো কাল। ধন্যবাদ।", label: "৫০০ টাকা বুকিং কনফার্ম", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে খোদা হাফেজ ভাই।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
