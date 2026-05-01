import { CustomerProfile, TreeScenarioNode } from './types';

export const zakir_hossain: CustomerProfile = {
  id: "zakir-005",
  name: "Zakir Hossain",
  phone: "01555667788",
  initials: "ZH",
  color: "bg-red-500",
  orderHistory: [
    { id: "ORD-505", status: "Out of Stock", date: "2024-04-22", items: ["Smart Watch Z1"], total: "৳3200" }
  ],
  issueType: "Stock Out",
  mood: "neutral",
  tailMessage: "ধন্যবাদ ভাই, ভেবে জানাবো।",
  tree: {
    customer: [
      "ভাই, আমি একটা স্মার্ট ওয়াচ অর্ডার করেছিলাম ৩ দিন আগে।",
      "আজকে হঠাৎ স্ট্যাটাস দেখাচ্ছে 'Out of Stock'!",
      "অর্ডার করার সময় তো স্টকে ছিল।",
      "তাহলে আপনারা এখন স্টকে নেই কেন বলছেন?"
    ],
    replies: [
      { text: "দুঃখিত ভাই, একই সময়ে অনেকগুলো অর্ডার আসায় সিস্টেমে একটু মিসম্যাচ হয়েছে", label: "সিস্টেম মিসম্যাচ", next: getStep2() },
      { text: "আসলে প্রোডাক্টটি আমাদের কোয়ালিটি চেকে ফেইল করেছে তাই পাঠাতে পারছি না", label: "কোয়ালিটি চেক ইস্যু", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "তাহলে আমাকে আগে কেন জানালেন না?",
      "আমি তো গিফট দেওয়ার জন্য এটা নিয়েছিলাম।",
      "অন্য কোনো কালার কি এভেইলেবল আছে?",
      "নাকি আমাকে রিফান্ড করে দিবেন?"
    ],
    replies: [
      { text: "ব্ল্যাক কালারটা নেই, তবে ব্লু কালারটা এখন স্টকে আছে", label: "ব্লু কালার এভেইলেবল", next: getStep3() },
      { text: "আপনি চাইলে আমরা এখনই রিফান্ড প্রসেস শুরু করতে পারি", label: "রিফান্ড করুন", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ব্লু কালারটা দেখতে কেমন? কোনো ছবি কি পাঠানো সম্ভব?",
      "সিলভার কালারটা কি আসবে না সামনে?",
      "যদি এক সপ্তাহ কয়েট করি তাহলে কি পাবো?"
    ],
    replies: [
      { text: "সিলভার কালারটা আসতে ১০-১৫ দিন লাগতে পারে", label: "সময় লাগবে", next: getStep4() },
      { text: "ব্লু কালারের ছবি আমি এখনই চ্যাটে দিচ্ছি", label: "ছবি দিচ্ছি", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ছবিটা তো দেখলাম, ব্লু কালারটাও মোটামুটি ভালো।",
      "আমি কি এই কালারটা নিলে কোনো অফার পাবো?",
      "আপনারা তো আমার দেরি করিয়ে দিলেন অনেক।"
    ],
    replies: [
      { text: "অবশ্যই ভাই, এই কালারটা নিলে আপনি ৫০০ টাকা ডিসকাউন্ট পাবেন", label: "৳৫০০ ডিসকাউন্ট", next: getStep5() },
      { text: "আমরা আপনাকে ১ বছরের পরিবর্তে ২ বছরের ওয়ারেন্টি দিবো", label: "এপিক ওয়ারেন্টি", next: getStep5() }
    ]
  };
}

function getStep5(): TreeScenarioNode {
  return {
    customer: [
      "৫০০ টাকা ডিসকাউন্ট দিলে আমি ব্লু টাই নিয়ে নেই।",
      "তাহলে এই অর্ডারের টাকা তো কি হবে?",
      "আমি কি নতুন করে অর্ডার করবো?"
    ],
    replies: [
      { text: "না ভাই, আমি এখান থেকেই অর্ডারটি এডিট করে পাঠিয়ে দিচ্ছি", label: "অর্ডার এডিট", next: getStep6() },
      { text: "আমি ডিফারেন্স অ্যামাউন্টটা আপনার বিকাশে পাঠিয়ে দিচ্ছি ও অর্ডার আপডেট করছি", label: "বিকাশ রিফান্ড", next: getStep6() }
    ]
  };
}

function getStep6(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ঠিক আছে। ক্যাশ অন ডেলিভারি দিবো নাকি?",
      "আমি অলরেডি ৩২০০ টাকা পেমেন্ট করে দিয়েছি অনলাইনে।",
      "বিকাশ টাকা পাঠালে কোন নাম্বারে আসবে?"
    ],
    replies: [
      { text: "আপনার যে নাম্বার থেকে পেমেন্ট এসেছে সেখানেই ৫০০ টাকা যাবে", label: "সেম নাম্বার বিকাশ", next: getStep7() },
      { text: "জ্বি ভাই, বাকি টাকা রাইডার আপনাকে ফেরত দিয়ে আসবে", label: "রাইডার টাকা দিবে", next: getStep7() }
    ]
  };
}

function getStep7(): TreeScenarioNode {
  return {
    customer: [
      "বিকাশে দিলেই ভালো হয়। আমার নাম্বার ০১৫৫৫৬৬৭৭৮৮।",
      "তাহলে ওটা কালকের মধ্যে পাঠায় দিয়েন।",
      "রিফান্ডটা এখনই কি পাবো?"
    ],
    replies: [
      { text: "জ্বি আমি এখনই রিকোয়েস্ট সাবমিট করছি, ১০ মিনিটের মধ্যে চলে যাবে", label: "১০ মিনিটে রিফান্ড", next: getStep8() },
      { text: "কাল দুপুরের মধ্যে আপনি টাকা এবং প্রোডাক্ট দুইটাই পাবেন", label: "কাল দুপুরে", next: getStep8() }
    ]
  };
}

function getStep8(): TreeScenarioNode {
  return {
    customer: [
      "অনেক ধন্যবাদ ভাই। ব্যবহার অনেক ভালো আপনাদের।",
      "আশা করি স্মার্ট ওয়াচটা ভালো হবে।",
      "আসসালামু আলাইকুম।"
    ],
    replies: [
      { text: "আপনাকেও ধন্যবাদ ভাই। আসসালামু আলাইকুম।", label: "বিদায় ১", next: getStep9() }
    ]
  };
}

function getStep9(): TreeScenarioNode {
  return {
    customer: [
      "খুদা হাফেজ।",
      "Chat Ended."
    ],
    replies: []
  };
}
