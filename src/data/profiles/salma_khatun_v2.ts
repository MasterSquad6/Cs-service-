import { CustomerProfile, TreeScenarioNode } from './types';

export const salma_khatun_v2: CustomerProfile = {
  id: "salma-156",
  name: "Salma Khatun",
  phone: "01999223344",
  initials: "SK",
  color: "bg-green-700",
  orderHistory: [
    { id: "ORD-156", status: "Delivered", date: "2024-04-26", items: ["Organic Mustard Oil 2L"], total: "৳৪৫০" }
  ],
  issueType: "Feedback",
  mood: "polite",
  tailMessage: "তেল টা অনেক খাঁটি বাবা, ঝাঁঝ অনেক বেশি!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। বাবা আপনাদের তেলের মান অনেক ভালো ছিল।" ,
      "আমার মেজো মেয়ে বলছে একদম গ্রামের ঘানি ভাঙা তেলের মতো স্বাদ পাওয়া যাচ্ছে।" ,
      "আপনারা কি ৫ লিটারের জার স্টকে আছে বর্তমানে?" ,
      "ধন্যবাদ ভালো প্রোডাক্ট দেওয়ার জন্য বাবা।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম আম্মা। জি ৫ লিটার স্টকে আছে। এখনই অর্ডার নিবো?", label: "৫ লিটার লভ্যতা চেক আম্মা", next: getStep2() },
      { text: "ধন্যবাদ আম্মা ফিডব্যাকের জন্য। আমরা প্রিমিয়াম সরিষার তেল নিশ্চিত করি।", label: "সরিষার তেল প্রমোট আম্মা", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "১ টা ৫ লিটার আর ১ টা ২ লিটার অর্ডার করছি তাহলে।" ,
      "ঢাকার বাইরে পাঠাতে কি অগ্রিম টাকা দিতে হবে বাবা?",
      "শুভকামনা বাবা।" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "আম্মা ওনার্স কাস্টমার হিসেবে আজ ডেলিভারি ফ্রি থাকবে ঢাকার বাইরেও।", label: "ফ্রি আউটসাইড শিপিং আম্মা", next: getStep3() },
      { text: "জি আম্মা ৫০০ টাকা অগ্রিম বিকাশ করলেই হবে, বাকিটা হাতে পেয়ে দিবেন।", label: "৫০০ অগ্রিম পেমেন্ট আম্মা", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা আমি বিকাশ করে দিচ্ছি বাবা ১০ মিনিট এ।" ,
      "সার্ভিস টা সবসময় এমন ভালো রেখো।" ,
      "ধন্যবাদ বাবা।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি আম্মা অবশ্যই আমাদের সার্ভিস কোয়ালিটি নিয়ে চিন্তা করবেন না। ধন্যবাদ।", label: "ধন্যবাদ ও শুভকামনা আম্মা", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে বাবা।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
