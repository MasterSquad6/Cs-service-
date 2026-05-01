import { CustomerProfile, TreeScenarioNode } from './types';

export const shuvo_ahmed: CustomerProfile = {
  id: "shuvo-112",
  name: "Shuvo Ahmed",
  phone: "01700114400",
  initials: "SA",
  color: "bg-blue-600",
  orderHistory: [
    { id: "ORD-112", status: "Delivered", date: "2024-04-26", items: ["Gym T-shirt Dri-fit"], total: "৳৮৫০" }
  ],
  issueType: "Damage",
  mood: "angry",
  tailMessage: "ভাই শার্টের হাতায় ফুটো কেন?",
  tree: {
    customer: [
      "ভাই এই মাত্র আপনাদের রাইডার শার্ট টা দিয়ে গেল।" ,
      "আমি খুলে দেখি হাতের নিচের দিকে ছোট একটা ফুটো আছে মনে হয় ইঁদুরে কাটছে।" ,
      "অথবা কোনো পোকা এর ড্যামেজ এটা। এটা কি আপনারা জানতেন না?" ,
      "খুব বাজে একটা কাজ করছেন ভাই।"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত ভাই, হয়তো স্টোরে চেক করার সময় ওটা নজর এড়িয়েছে। বদলে দিচ্ছি।", label: "সরি ও এক্সচেঞ্জ আশ্বাস", next: getStep2() },
      { text: "ড্যামেজ টা কি খুব বড়? আমরা ওটার জন্য ১০০ টাকা রিফান্ড দিচ্ছি যদি ঠিক করা যায়।", label: "রিফান্ড বনাম ফিক্স", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "১০০ টাকা দিয়ে কি হবে? নতুন জিনিস কেন ছেড়া নিবো?" ,
      "রাইডার কি এখনও বাইরে আছে? উনি তো বলল উনি কিছু জানে না উনি জাস্ট রাইডার।" ,
      "আমি কি পেমেন্ট ফেরত পেতে পারি বিকাশে?",
      "আপনার অফিসের লেকেশন টা কোথায়?"
    ],
    replies: [
      { text: "জি ভাই শপ লোকেশন মিরপুর ২। আপনি রাইডার কে দিয়ে দিন, আমরা রিফান্ড দিচ্ছি।", label: "মিরপুর ২ ফ্রেট ই রিফান্ড", next: getStep3() },
      { text: "আমরা আজ বিকেলেই আপনার বাড়িতে নতুন ১টি পিস পৌঁছে দিবো ইনশাআল্লাহ।", label: "আজ বিকেলেই রিপ্লেসমেন্ট", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "বিকেলে পারবো না আমি অফিসে থাকবো। কালকে সকালে পাঠায়েন।" ,
      "সকাল ১০ টার মধ্যে যদি না আসে তবে অর্ডার ক্যান্সেল করে দিবেন।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই কাল সকাল ১০টায় রাইডার অবশ্যই আপনার লোকেশনে পৌঁছাবে। সরি।", label: "কাল ১০টা সরি বিদায়", next: getStep4() }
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
