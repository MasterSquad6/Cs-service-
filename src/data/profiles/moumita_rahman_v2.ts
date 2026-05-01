import { CustomerProfile, TreeScenarioNode } from './types';

export const moumita_rahman_v2: CustomerProfile = {
  id: "moumita-139",
  name: "Moumita Rahman",
  phone: "01944558800",
  initials: "MR",
  color: "bg-purple-600",
  orderHistory: [
    { id: "ORD-139", status: "Delivered", date: "2024-04-26", items: ["Cotton Hijab Pair"], total: "৳৭৫০" }
  ],
  issueType: "Wrong Product",
  mood: "neutral",
  tailMessage: "ইউজ করতে গিয়ে হিযাব এ একটা পিন এর দাগ ছিল ভাই!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই হিযাব গুলা হাতে পেলাম সুন্দর।" ,
      "কিন্তু নেভি ব্লু হিযাব এর একদম কোণায় একটা পিন এর দাগ ছিল মনে হয় স্টিকার এর পিন।" ,
      "ওটা খুলতে গিয়ে সুতা উঠে গেছে সামান্য।" ,
      "আপনারা কি এটা নেক্সট অর্ডারের সাথে বদলে দিবেন?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। অত্যন্ত দুঃখিত আপু, ওটা হয়তো স্টিকার মেকার এর ভুল।", label: "স্টিকার এরর ও সরি", next: getStep2() },
      { text: "জি আপু নেক্সট অর্ডারে আপনি এই হিযাব টা বদলে ফ্রেশ পিস পাবেন। কনফার্ম।", label: "নেক্সট অর্ডার এক্সচেঞ্জ", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "নেক্সট অর্ডার টা আমি ঈদের আগে করবো।" ,
      "আপনাদের থেকে নেক্সট অর্ডারে শিপিং ফ্রি পাওয়া যাবে কি?",
      "আপনার অফিসের লেকেশন টা কোথায়?" ,
      "ধন্যবাদ ভাই।"
    ],
    replies: [
      { text: "জি আপু ঈদ অর্ডারে আপনার জন্য ফ্রি হোম ডেলিভারি কনফার্ম থাকছে।", label: "ঈদ ফ্রি শিপিং কনফার্ম", next: getStep3() },
      { text: "অফিস বনানীতেই, আপনি চাইলে মেসেজ করে ঠিকানা নিতে পারেন। ধন্যবাদ।", label: "বনানী ঠিকানা ও শেষ", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ভাই আমি নেক্সট মাসে নক দিচ্ছি তাহলে।" ,
      "আপনাদের ক্যাটালগ টা অনেক সুন্দর।" ,
      "ধন্যবাদ হেল্প করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু অবশ্যই। ধন্যবাদ সাথে থাকার জন্য। ভালো থাকবেন।", label: "ধন্যবাদ ও শুভকামনা", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "থ্যাংক ইউ ভাই।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
