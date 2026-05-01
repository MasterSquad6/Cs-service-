import { CustomerProfile, TreeScenarioNode } from './types';

export const nadia_sultana: CustomerProfile = {
  id: "nadia-016",
  name: "Nadia Sultana",
  phone: "01333445588",
  initials: "NS",
  color: "bg-purple-600",
  orderHistory: [
    { id: "ORD-016", status: "Cancelled", date: "2024-04-10", items: ["Silk Pajama Set"], total: "৳1800" }
  ],
  issueType: "Refund",
  mood: "neutral",
  tailMessage: "ধন্যবাদ ভাই হেল্প করার জন্য।",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। আমি আমার রিফান্ড নিয়ে কথা বলতে চাচ্ছিলাম।",
      "পাজামা সেট টা অর্ডার করার পর আমি ১০ তারিখেই ক্যান্সেল করেছি।",
      "আজকে ১৬ দিন হয়ে গেছে কিন্তু টাকা টা ব্যাক আসেনি।",
      "এসএসএল কমার্স থেকে কি পেমেন্ট গেটওয়ের সমস্যা হচ্ছে?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম আপু, আপনি কি বিকাশ এ পেমেন্ট করেছিলেন?", label: "বিকাশ পেমেন্ট কোয়েরি", next: getStep2() },
      { text: "আসলে এসএসএল কমার্স থেকে ৭-১০ কর্মদিবস লাগে টাকা ব্যাক দিতে", label: "এসএসএল পেমেন্ট টাইম", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "হ্যাঁ বিকাশ এই ছিল। ১০ কর্মদিবস তো গত সপ্তাহেই শেষ হয়ে গেছে।",
      "আমার ব্যাংক ডিটেইলস কি লাগবে নাকি বিকাশেই পাঠিয়ে দিবেন?",
      "আমি কি কাস্টমার কেয়ার এ সরাসরি কল দিবো?"
    ],
    replies: [
      { text: "না কল দেওয়ার প্রয়োজন নেই, আমি ম্যানুয়ালি চেক করছি এখনই", label: "ম্যানুয়াল চেকিং", next: getStep3() },
      { text: "বিকাশ থেকেই আপনার রিকোয়েস্টটি পেন্ডিং দেখাচ্ছে", label: "বিকাশ পেন্ডিং", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "পেন্ডিং থাকলে আপনারা বিকাশ এর সাথে কথা বলুন।",
      "১৮০০ টাকা তো আমার জন্য অনেক গুরুত্বপূর্ণ।",
      "আজ বিকেলের মধ্যে টাকা না আসলে আমি রিফান্ড কমপ্লেন করব।"
    ],
    replies: [
      { text: "আমি এমার্জেন্সি রিফান্ড ভাউচার দিয়ে আপনার পেমেন্ট সাকসেস করছি", label: "ভাউচার জেনারেট", next: getStep4() },
      { text: "আগামী ২ ঘণ্টার মধ্যে আপনি টাকা ব্যাক পাবেন ইনশাআল্লাহ", label: "২ ঘণ্টা ডেডলাইন", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "২ ঘণ্টার কথা কিন্তু আগে বলেছিলেন এক সাপোর্ট এজেন্ট।",
      "টাকাটা আসলে আমাকে কি মেসেজ দিবেন না কি আমি বিকাশ চেক করবো?",
      "আপনাদের কনফার্মেশন কোড টা কি আছে এখন?"
    ],
    replies: [
      { text: "আপনার ট্র্যাকিং আইডি হলো RF-556, বিকাশ চেক করলেই হবে", label: "রিফান্ড আইডি কনফার্ম", next: getStep5() },
      { text: "বিকাশ থেকে অটোমেটিক ক্যাশব্যাক মেসেজ চলে যাবে আপনার ফোনে", label: "বিকাশ অটো মেসেজ", next: getStep5() }
    ]
  };
}

function getStep5(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা দেখা যাক ২ ঘণ্টা পর কী হয়।",
      "সার্ভিস রেন্ডার করার জন্য ধন্যবাদ।",
      "আপনাদের থেকে নেক্সট অর্ডার করলে কি এই রিফান্ড এর জন্য ডিলে হবে না তো?"
    ],
    replies: [
      { text: "না নেক্সট টাইম আমরা আরও সচেতন থাকবো। ধন্যবাদ ফিডব্যাকের জন্য।", label: "সচেতনতা আশ্বস্তকরণ", next: getStep6() },
      { text: "আমরা আমাদের পেমেন্ট সিস্টেম আরও ফাস্ট করার ট্রাই করছি", label: "সিস্টেম আপগ্রেড সাপোর্ট", next: getStep6() }
    ]
  };
}

function getStep6(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে ভাই। আসসালামু আলাইকুম।",
      "Chat Ended."
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই। ভালো থাকবেন।", label: "বিদায় ১", next: getStep7() }
    ]
  };
}

function getStep7(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ভাই।",
      "Chat Ended."
    ],
    replies: []
  };
}
