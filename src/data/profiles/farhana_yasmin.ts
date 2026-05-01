import { CustomerProfile, TreeScenarioNode } from './types';

export const farhana_yasmin: CustomerProfile = {
  id: "farhana-008",
  name: "Farhana Yasmin",
  phone: "01888776655",
  initials: "FY",
  color: "bg-rose-400",
  orderHistory: [
    { id: "ORD-808", status: "Returned", date: "2024-04-18", items: ["Cotton Saree"], total: "৳3500" }
  ],
  issueType: "Refund",
  mood: "angry",
  tailMessage: "ধন্যবাদ, দেখবো মেসেজ আসে কি না।",
  tree: {
    customer: [
      "ভাই, ১০ দিন হয়ে গেলো শাড়িটা রিটার্ন করেছি।",
      "কিন্তু এখনো টাকা ব্যাক পাইনি কেন?",
      "আপনারা তো বলেছিলেন ৩ দিনের মধ্যে হবে।",
      "আমি কি এই টাকার চিন্তা ছেড়ে দিবো?"
    ],
    replies: [
      { text: "দুঃখিত আপু, আপনার পার্সেলটি আমাদের ওয়্যারহাউজে পৌঁছাতে দেরি হয়েছে", label: "ওয়্যারহাউজে দেরি", next: getStep2() },
      { text: "আসলে আপনার রিটার্ন রিকোয়েস্টটি কোয়ালিটি কন্ট্রোল টিমের কাছে ছিল", label: "কিউসি চেক", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "ওয়্যারহাউজে দেরি হলে সেটা আপনাদের কুরিয়ারের সমস্যা।",
      "আমার কি দোষ সেখানে?",
      "আমি কি এখন আবার কুরিয়ারে যাবো?",
      "টাকাটা কালকের মধ্যে না আসলে আমি অফিসে আসবো।"
    ],
    replies: [
      { text: "আমি এমার্জেন্সি রিফান্ড ভাউচার জেনারেট করছি আপনার জন্য", label: "ভাউচার জেনারেট", next: getStep3() },
      { text: "আগামী ১২ ঘণ্টার মধ্যে টাকা আপনার একাউন্টে পৌঁছে যাবে", label: "১২ ঘণ্টা সময়", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "এর আগেও এমন ১২ ঘণ্টার কথা বলেছিলেন।",
      "আমি তো বিকাশে দিয়েছি টাকাটা।",
      "সার্ভিস চার্জ কি আবার আমার থেকে কাটবেন?"
    ],
    replies: [
      { text: "না আপু, আমরা পুরো ৩৯০০ টাকাই (কুরিয়ার চার্জ সহ) ফেরত দিবো", label: "পুরো রিফান্ড", next: getStep4() },
      { text: "কোনো অ্যাডিশনাল চার্জ দিতে হবে না", label: "চার্জহীন", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা দেখা যাক। ট্রানজেকশন কি এখনই হবে?",
      "আমার নাম্বার ০১৮৮৮৭৭৬৬৫৫।",
      "রিফান্ড হলে কি কোনো কনফার্মেশন পাবেন?"
    ],
    replies: [
      { text: "জ্বি আমি এখনই রিকোয়েস্ট সাবমিট করছি আপনাকে মেসেজ করে দেওয়া হবে", label: "অনলাইন প্রসেস", next: getStep5() },
      { text: "আপনি চাইলে আপনার ব্যাংক একাউন্টেও আমরা দিতে পারি", label: "ব্যংক ট্রান্সফার", next: getStep5() }
    ]
  };
}

function getStep5(): TreeScenarioNode {
  return {
    customer: [
      "ব্যাংকে দিলে ৩ দিন লাগবে আবার। বিকাশেই দিন।",
      "ডেলিভারি বয় এর ব্যবহার ও অনেক খারাপ ছিল।",
      "মাঝপথে পার্সেল ডেলিভারি না দিয়ে বলে ওটা অফিসে রেখে দিছি।"
    ],
    replies: [
      { text: "আমরা এই ডেলিভারি এজেন্টের বিরুদ্ধে ব্যবস্থা নিচ্ছি", label: "এজেন্ট রিপোর্ট", next: getStep6() },
      { text: "অত্যন্ত দুঃখিত এমন ব্যবহারের জন্য, আমরা আরও সতর্ক থাকবো", label: "আন্তরিক দুঃখ প্রকাশ", next: getStep6() }
    ]
  };
}

function getStep6(): TreeScenarioNode {
  return {
    customer: [
      "ব্যবস্থা নিলেই ভালো। অনেক ভোগান্তি দিয়েছেন আমাকে।",
      "নেক্সট অর্ডারে কি অফার দিবেন বলেন?",
      "আমি তো আপনার ড্রেস ও পছন্দ করেছিলাম।"
    ],
    replies: [
      { text: "আপনার নাম্বারে একটি ৫০০ টাকার গিফট কার্ড পাঠিয়ে দিবো", label: "৫০০ টাকা গিফট", next: getStep7() },
      { text: "পরের অর্ডারে আপনি ১৫% ফ্ল্যাট ডিসকাউন্ট পাবেন", label: "১৫% অফার", next: getStep7() }
    ]
  };
}

function getStep7(): TreeScenarioNode {
  return {
    customer: [
      "৫০০ টাকার গিফট কার্ড দিয়ে কি কেনা যাবে?",
      "আমি কি সব প্রোডাক্টে এটা ইউজ করতে পারবো?",
      "ধন্যবাদ সার্ভিস টিমের জন্য।"
    ],
    replies: [
      { text: "জ্বি ৩০০ টাকার উপরে কেনাকাটা করলে এটা ব্যবহারযোগ্য", label: "ন্যূনতম অর্ডার", next: getStep8() },
      { text: "যেকোনো প্রোডাক্টে আপনি এটি প্রোমো কোড হিসেবে দিতে পারবেন", label: "যেকোনো প্রোডাক্ট", next: getStep8() }
    ]
  };
}

function getStep8(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে। টাকাটা যেন সকালে পাই।",
      "ধন্যবাদ ভাই হেল্পের জন্য।",
      "আসসালামু আলাইকুম।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম আপু। ভালো থাকবেন।", label: "বিদায় ১", next: getStep9() }
    ]
  };
}

function getStep9(): TreeScenarioNode {
  return {
    customer: [
      "ধন্যবাদ।",
      "Chat Ended."
    ],
    replies: []
  };
}
