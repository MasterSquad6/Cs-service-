import { CustomerProfile, TreeScenarioNode } from './types';

export const nadiya_rahman: CustomerProfile = {
  id: "nadiya-104",
  name: "Nadiya Rahman",
  phone: "01511229988",
  initials: "NR",
  color: "bg-fuchsia-600",
  orderHistory: [
    { id: "ORD-104", status: "Delivered", date: "2024-04-26", items: ["Silk Saree Blue"], total: "৳৩৫০০" }
  ],
  issueType: "Damage",
  mood: "upset",
  tailMessage: "শাড়িতে ইস্ত্রির পোড়া দাগ কেন ভাই?",
  tree: {
    customer: [
      "ভাই শাড়িটা তো খুব সুন্দর কিন্তু আঁচলের কাছে একটু পোড়া দাগের মতো দেখা যাচ্ছে।" ,
      "এটা কি আপনারা চেক করে পাঠান নাই? দামী শাড়ি এমন হলে তো খুব খারাপ লাগে।" ,
      "কাল আমার বোনের বিয়ে। আমি এখন এটা কি করবো?",
      "আপনারা কি বদলে দিতে পারবেন আজকেই?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত আপু, হয়তো প্যাক করার সময় আইরনে সামান্য টাচ লেগেছিল। বদলে দিচ্ছি।", label: "আইরন ড্যামেজ এক্সিকিউটিভ", next: getStep2() },
      { text: "আপনি কি শাড়ির পোড়া জায়গার একটা পরিষ্কার ছবি দিবেন প্লিজ?", label: "ছবির রিকোয়েস্ট শাড়ি", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "ছবি এখনই দিচ্ছি দেখেন। এটা কিন্তু বেশ বড় একটা দাগ।" ,
      "আমার বিয়ে কাল ভোরে। আজকে সন্ধ্যার মধ্যে কি রাইডার আসবে?" ,
      "উত্তরা আবদুল্লাহপুর লোকেশন।" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি আপু আমাদের লোক ৫টার মধ্যে গিয়ে শাড়িটা বদলে ফ্রেশ পিস দিয়ে আসবে।", label: "৫টার মধ্যে এক্সচেঞ্জ", next: getStep3() },
      { text: "আপনি খুব বিপদে আছেন বুঝতে পারছি। আমরা কুরিয়ার না করে রাইডার পাঠাচ্ছি।", label: "স্পেশাল রাইডার সার্ভিস", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ধন্যবাদ অনেক উপকার হবে। ৫টার মধ্যে আসলে আমি নিশ্চিন্তে থাকতে পারবো।" ,
      "আপনার সার্ভিস টা ভালো যদি কথাটা রাখতে পারেন।" ,
      "ওকে।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু রাইডার রওনা দিয়ে দিছে ল্যাব থেকে। ধন্যবাদ।", label: "রাইডার ডিসপ্যাচ কনফার্ম", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "থ্যাংক ইউ।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
