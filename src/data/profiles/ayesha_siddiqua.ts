import { CustomerProfile, TreeScenarioNode } from './types';

export const ayesha_siddiqua: CustomerProfile = {
  id: "ayesha-010",
  name: "Ayesha Siddiqua",
  phone: "01511223344",
  initials: "AS",
  color: "bg-indigo-500",
  orderHistory: [
    { id: "ORD-010", status: "Delivered", date: "2024-04-22", items: ["Pressure Cooker"], total: "৳2800" }
  ],
  issueType: "Damaged",
  mood: "angry",
  tailMessage: "অপেক্ষায় থাকলাম সমাধানের জন্য।",
  tree: {
    customer: [
      "ভাই, আমি প্রেসার কুকার টা আজকে পেয়েছি।",
      "কিন্তু দেখি কুকার এর হ্যান্ডেল টা ভেঙে আছে!",
      "এটা তো রান্নার সময় অনেক রিস্কি হবে।",
      "আপনারা কি চেক করার আগে চেক করেন না?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত আপু, রাইডারের হয়তো হাত থেকে পড়ে গিয়েছিল", label: "শিপিং ড্যামেজ", next: getStep2() },
      { text: "আমাদের প্যাকেজিং হয়তো পর্যাপ্ত ছিল না, আমরা আন্তরিকভাবে ক্ষমা চাইছি", label: "প্যাকিং ইস্যু", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "পড়লেই ভেঙে যাবে এমন কুকার কি ভালো কোয়ালিটির হবে?",
      "আমি তো মেহমানদের জন্য এটা কিনেছিলাম কালকের জন্য।",
      "এখন আমি কি করবো?",
      "আপনারা কি আজকেই এটাকে পাল্টে দিতে পারবেন?"
    ],
    replies: [
      { text: "আপনি কি ভাঙা হ্যান্ডেলের একটা ছবি দিতে পারবেন?", label: "ছবি রিকোয়েস্ট", next: getStep3() },
      { text: "আমরা দ্রুত চেক করে আপনাকে কনফার্ম করছি", label: "দ্রুত চেক", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ছবি আমি দিচ্ছি এখনই দেখেন চ্যাটে।",
      "ছবি তো পাঠালাম, দেখেন হ্যান্ডেলের ওখানের স্ক্রু ও খোলা।",
      "আমাকে কি পুরো কুকার টাই চেঞ্জ করে দিবেন?",
      "তাড়াতাড়ি কিছু একটা করেন।"
    ],
    replies: [
      { text: "জ্বি আপু, পুরো ২.৫ লিটারের নতুন সেটই আপনার কাছে যাবে", label: "ফুল সেট রিপ্লেসমেন্ট", next: getStep4() },
      { text: "আমরা শুধু ড্যামেজ কুকার টা নিয়ে নিবো এবং ফ্রেশ পিস দিবো", label: "নতুন পিস", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা নতুন টা কি আজ আসবে?",
      "আমি কিন্তু পেমেন্ট রাইডার কে দিয়ে দিছি।",
      "কালকে আমাকে অনুষ্ঠান এ রান্না করতে হবে।",
      "রাইডার কতক্ষণের মধ্যে আসবে?"
    ],
    replies: [
      { text: "আমরা স্পেশাল ডেলিভারি টিমের মাধ্যমে আজ বিকেলেই পাঠাচ্ছি", label: "আজ বিকেলে", next: getStep5() },
      { text: "কাল সকাল ১০টার মধ্যে আপনি নতুন কুকারটি পেয়ে যাবেন", label: "কাল সকাল ১০টা", next: getStep5() }
    ]
  };
}

function getStep5(): TreeScenarioNode {
  return {
    customer: [
      "আজ বিকেলেই পাঠালে অনেক ভালো হয়।",
      "আপনাদের থেকে কোনো এক্সট্রা টাকা কি রাইডার নিবে?",
      "আমি কি আবার কুরিয়ার চার্জ দিবো?",
      "আমার তো অনেক লস হচ্ছে টাইম।"
    ],
    replies: [
      { text: "না সব সার্ভিস চার্জ ফ্রি, আপনাকে এক টাকাও দিতে হবে না", label: "সম্পূর্ণ ফ্রি", next: getStep6() },
      { text: "আপনার ওল্ড পার্সেলটি দিয়ে দিবেন আর নতুনাটা রেখে দিবেন", label: "এক্সচেঞ্জ পলিসি", next: getStep6() }
    ]
  };
}

function getStep6(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে। এবার যেন প্রপারলি বাবল র‍্যাপ এবং শক্ত কার্টন থাকে।",
      "আমি আর কোনো রিস্ক নিতে চাই না।",
      "আপনাদের শপ কোথায়? আমি নিজেই যেতাম।"
    ],
    replies: [
      { text: "আমাদের শপ এলিফ্যান্ট রোডে, আপনি চাইলে আসতে পারেন", label: "শপ অ্যাড্রেস", next: getStep7() },
      { text: "চিন্তা করবেন না, আমি পার্সেলটি ডাবল চেক করে দিচ্ছি", label: "ডাবল চেক", next: getStep7() }
    ]
  };
}

function getStep7(): TreeScenarioNode {
  return {
    customer: [
      "এলিফ্যান্ট রোড তো আমার বাসা থেকে দূরে। রাইডার ই আসুক।",
      "ধন্যবাদ সার্ভিস টিমের জন্য।",
      "রিপ্লেসমেন্ট হলে আমি আরও একটা জিনিস কিনবো আপনাদের থেকে।"
    ],
    replies: [
      { text: "জ্বি আপু, পরবর্তী কেনাকাটায় আপনি স্পেশাল কুপন কোড পাবেন", label: "পরবর্তীতে ছাড়", next: getStep8() },
      { text: "ধন্যবাদ আপু আমাদের উপরে আস্থা রাখার জন্য", label: "ধন্যবাদ আপু", next: getStep8() }
    ]
  };
}

function getStep8(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা দেখা যাবে। আসসালামু আলাইকুম।",
      "Chat Ended."
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। ভালো থাকবেন।", label: "বিদায় ১", next: getStep9() }
    ]
  };
}

function getStep9(): TreeScenarioNode {
  return {
    customer: [
      "হুঁ। থ্যাংক ইউ।",
      "Chat Ended."
    ],
    replies: []
  };
}
