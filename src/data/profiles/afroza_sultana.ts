import { CustomerProfile, TreeScenarioNode } from './types';

export const afroza_sultana: CustomerProfile = {
  id: "afroza-082",
  name: "Afroza Sultana",
  phone: "01822334455",
  initials: "AS",
  color: "bg-pink-700",
  orderHistory: [
    { id: "ORD-082", status: "Delivered", date: "2024-04-26", items: ["Cooking Oil 5L"], total: "৳৮৫০" }
  ],
  issueType: "Feedback",
  mood: "angry",
  tailMessage: "ডেলিভারি ম্যানের ব্যবহার খুবই খারাপ ছিল!",
  tree: {
    customer: [
      "হ্যালো, আমি আপনাদের থেকে নিয়মিত তেল কিনি কিন্তু আজকের ডেলিভারিতে খুব বিরক্ত হলাম।",
      "আপনাদের ডেলিভারি ম্যান খুব দুর্ব্যবহার করেছেন।" ,
      "উনার কাছে ভাঙতি ছিল না তাই উনি আমাকেই দোকান থেকে ভাঙতি আনতে বললেন!",
      "এটা কি আপনাদের পলিসি?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত ম্যাম, আমরা ড্রাইভের বিরুদ্ধে ব্যবস্থা নিচ্ছি।", label: "ব্যবস্থা নেওয়ার আশ্বাস", next: getStep2() },
      { text: "উনার নাম বা ফোন নাম্বারটা কি একটু বলতে পারবেন আমরা চেক করার জন্য?", label: "রাইডার ডিটেইলস জিজ্ঞাসা", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "উনার ফোন নাম্বার হলো ০১৮০০-xxxxxx।" ,
      "উনি তো এমনকি বাসার ভেতরে ঢুকতেও রাজি ছিলেন না।" ,
      "সার্ভিস যদি এমন হয় তবে তো আপনাদের ছেড়ে দিতে হবে।",
      "কি করবেন আপনারা এখন?"
    ],
    replies: [
      { text: "আমরা উনাকে আমাদের ডেলিভারি প্যানেল থেকে ব্যান করছি ম্যাম।", label: "প্যানেল থেকে ব্যান", next: getStep3() },
      { text: "আপনার নেক্সট ডেলিভারিতে আমরা কোনো চার্জ নিব না компенсаশন হিসেবে।", label: "ফ্রি ডেলিভারি অফার", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ফ্রি ডেলিভারি লাগবে না, মানুষটার সাথে যেন কথা বলেন যেন আর কারো সাথে এমন না হয়।" ,
      "তেলটা ভালো ছিল তাই ভাবলাম জানাই।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি অবশ্যই ম্যাম, ফিডব্যাকের জন্য ধন্যবাদ। আবারো দুঃখিত।", label: "ধন্যবাদ ও শেষ", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
