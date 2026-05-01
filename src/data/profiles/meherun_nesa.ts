import { CustomerProfile, TreeScenarioNode } from './types';

export const meherun_nesa: CustomerProfile = {
  id: "meherun-090",
  name: "Meherun Nesa",
  phone: "01511223344",
  initials: "MN",
  color: "bg-amber-600",
  orderHistory: [
    { id: "ORD-090", status: "Delivered", date: "2024-04-26", items: ["Organic Mustard Oil 2L"], total: "৳১২৫০" }
  ],
  issueType: "Damage",
  mood: "frustrated",
  tailMessage: "তেল তো প্যাকেটের ভেতরে সব ভিজে আছে ভাই!",
  tree: {
    customer: [
      "ভাই আপনাদের থেকে সরিষার তেল নিলাম কিন্তু প্যাকেট হাত দিতেই তেল লেগে গেল।" ,
      "মনে হচ্ছে বোতল টা ফেটে গেছে বা ক্যাপ লুজ ছিল।" ,
      "বক্স টার অর্ধেক তেলের ঝাঝালো গন্ধে ভরে আছে।" ,
      "এটা কি আপনারা বদলে দিবেন? নাকি কুইরিয়ার থেকে সমস্যা হইছে?"
    ],
    replies: [
      { text: "দুঃখিত ম্যাম, ট্রানজিটে হয়তো প্রেসার লেগে লিক হয়েছে। বদলে দিচ্ছি।", label: "লিক এক্সচেঞ্জ আশ্বাস", next: getStep2() },
      { text: "তেল কি অর্ধেকের বেশি পরে গেছে? দয়া করে একটি ছবি দিবেন কি?", label: "ছবির রিকোয়েস্ট তেল", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "ছবি দিচ্ছি দেখেন পুরো ড্রায়ার ভিজে গেছে।" ,
      "আমি কি এই তেল টা ইউজ করতে পারবো নাকি আপনাদের লোক আসবে?" ,
      "আমার রান্নায় ব্যবহার করতে হবে আজই।" ,
      "নতুন টা কবে দিবেন?"
    ],
    replies: [
      { text: "আজ বিকেলের মধ্যেই নতুন ১ লিটার তেল আমরা বাসায় পাঠিয়ে দিবো ইনশাআল্লাহ।", label: "বিকেলেই ডেলিভারি লিটার", next: getStep3() },
      { text: "আপনি চাইলে এটা ইউজ করতে পারেন, আমরা অতিরিক্ত তেলের মূল্য রিফান্ড দিবো।", label: "মূল্য রিফান্ড অপশন", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "রিফান্ড লাগবে না ভাই। নতুন ফ্রেশ বোতল ই লাগবে।" ,
      "বিকেল ৪টার দিকে রাইডার পাঠায়েন।" ,
      "ধন্যবাদ ব্যবস্থা নেওয়ার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ম্যাম ঠিক ৪টায় রাইডার গেটে কল দিবে। ধন্যবাদ।", label: "৪টা ডেডলাইন কনফার্ম", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
