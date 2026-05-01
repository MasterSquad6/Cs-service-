import { CustomerProfile, TreeScenarioNode } from './types';

export const fahima_chowdhury: CustomerProfile = {
  id: "fahima-127",
  name: "Fahima Chowdhury",
  phone: "01300991122",
  initials: "FC",
  color: "bg-teal-600",
  orderHistory: [
    { id: "ORD-127", status: "Delivered", date: "2024-04-26", items: ["Organic Hair Oil 200ml"], total: "৳৬৫০" }
  ],
  issueType: "Damage",
  mood: "frustrated",
  tailMessage: "তেল তো সব প্যাকেটের ভেতর পরে মাখামাখি হয়ে আছে!",
  tree: {
    customer: [
      "ভাই এই মাত্র আপনাদের তেলের বোতল টা পেলাম কিন্তু পুরো কুরিয়ার প্যাক ভিজে।" ,
      "বোতলের মুখ টা ঠিক মতো লাগানো ছিল না মনে হয়।" ,
      "অর্ধেক তেল পরে ড্রয়ার এ পরে গেছে।" ,
      "এটা কি আপনারা বদলে দিবেন?"
    ],
    replies: [
      { text: "দুঃখিত আপু, ট্রানজিটে ধাক্কা লেগে ক্যাপ লুজ হয়ে থাকতে পারে। বদলে দিচ্ছি।", label: "ক্যাপ লুজ ও এক্সচেঞ্জ", next: getStep2() },
      { text: "তেল কি বেশি পরে গেছে? দয়া করে একটি ছবি ইনবক্স করবেন কি?", label: "ছবির রিকোয়েস্ট অয়েল", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "ছবি এখনই দিচ্ছি দেখেন। তেল একদম সব প্যাকেট জুবজুবে।" ,
      "আজ বিকেলের মধ্যে কি লোক পাঠিয়ে নতুন টা দিতে পারবেন?",
      "আমার কাল গ্রামে যেতে হবে।" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি আপু ৫টার মধ্যে নতুন ১টি বোতল আপনার বাসায় পৌঁছে যাবে।", label: "৫টার মধ্যে হোম ডেলিভারি", next: getStep3() },
      { text: "আমরা এই তেলের পরিমাণের মূল্য বিকাশে রিফান্ড করে দিচ্ছি আপু।", label: "মূল্য রিফান্ড অপশন", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "রিফান্ড লাগবে না আমি তেল টাই নিতে চাই কালকের জন্য।" ,
      "রাইডার আসার আগে কল দিতে বইলেন।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু রাইডার রওনা দিয়ে দিছে। আপনি ফ্রেশ একটা পাবেন। ধন্যবাদ।", label: "রাইডার ডিসপ্যাচ ও শেষ", next: getStep4() }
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
