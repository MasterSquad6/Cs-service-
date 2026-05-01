import { CustomerProfile, TreeScenarioNode } from './types';

export const mahbubur_rahman: CustomerProfile = {
  id: "mahbub-089",
  name: "Mahbubur Rahman",
  phone: "01788114400",
  initials: "MR",
  color: "bg-blue-700",
  orderHistory: [
    { id: "ORD-089", status: "Delivered", date: "2024-04-26", items: ["Backpack"], total: "৳১৫০০" }
  ],
  issueType: "Payment",
  mood: "stressed",
  tailMessage: "ডেলিভারি ম্যান ৫০০ টাকা বেশি নিয়ে নিছে ভাই!",
  tree: {
    customer: [
      "হ্যালো ভাই। আপনাদের ডেলিভারি ম্যান মাত্র আমার প্যাকেট টা দিয়ে গেল।" ,
      "আমার টোটাল বিল ছিল ১৫০০ টাকা কিন্তু উনি বললেন ২০০০ টাকা।" ,
      "আমিও খেয়াল না করে ২০০০ টাকা দিয়ে দিয়েছি কিন্তু রিসিটে ১৫০০ লেখা।" ,
      "উনার নাম্বার টা কি দিবেন? উনি তো কল রিসিভ করতেছে না।"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত ভাই, এটা রাইডারের ভুল। অতিরিক্ত ৫০০ টাকা আমরা এখনই দিচ্ছি", label: "৫০০ টাকা রিফান্ড এখনই", next: getStep2() },
      { text: "রাইডারের নাম কি মাহাদি? আমি এখনই উনাকে কল দিয়ে ব্যাক করতে বলছি।", label: "রাইডার মাহাদি চেক", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "জানি না নাম কি। ওবার থেকে আসছিল মনে হয়।" ,
      "ভাই এই টাকা কি আপনারা বিকাশে পাঠিয়ে দিবেন?" ,
      "খুব ফালতু একটা সিস্টেম। ডেলিভারি চার্জ তো অলরেডি অ্যাড করা ছিলই।" ,
      "দ্রুত ব্যবস্থা নেন ভাই।"
    ],
    replies: [
      { text: "জি ভাই দয়া করে আপনার বিকাশ নাম্বার দিন। আমরা ১০ মিনিটের মধ্যে পাঠাচ্ছি", label: "১০ মিনিটে বিকাশ", next: getStep3() },
      { text: "আমরা এই অভিযোগ টা ওবার কাস্টমার কেয়ার এ পাঠিয়ে দিয়েছি।", label: "ওবার অভিযোগ রিকোয়েস্ট", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আমার বিকাশ নাম্বার ০১৭৮৮-xxxxxx।" ,
      "টাকা আসলে আমাদের নক দিয়েন।" ,
      "আপনাদের থেকে নেক্সট এ কিছু নিতে ভয় লাগবে ভাই।" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি ভাই ১০ মিনিটেই টাকা পৌঁছাবে। আবারো ক্ষমা চেয়ে নিচ্ছি। ধন্যবাদ।", label: "১০ মিনিট রিফান্ড কনফার্ম", next: getStep4() }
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
