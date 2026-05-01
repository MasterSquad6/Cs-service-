import { CustomerProfile, TreeScenarioNode } from './types';

export const mahfuz_alam: CustomerProfile = {
  id: "mahfuz-148",
  name: "Mahfuz Alam",
  phone: "01844220011",
  initials: "MA",
  color: "bg-slate-800",
  orderHistory: [
    { id: "ORD-148", status: "Inquiry", date: "2024-04-27", items: ["Electric Drill Kit"], total: "৳৩২০০" }
  ],
  issueType: "Sales",
  mood: "curious",
  tailMessage: "ড্রিল টা কি আরসিসি ওয়ালে ফুটো করতে পারবে ভাই?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের ড্রিল মেশিন কিট টা দেখলাম।" ,
      "এটা কি ঘরোয়া কাজের জন্য নাকি প্রফেশনাল ইউজ করা যাবে?",
      "ওয়ারেন্টি কি কোনো পার্টস এর নাকি মোটরের?",
      "ঢাকা শহরে কি কিস্তিতে পাওয়া যাবে?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। জি ভাই এটি ঘরোয়া এবং হালকা প্রফেশনাল কাজে সেরা।", label: "ইউজ কেস ক্লারিফিকেশন", next: getStep2() },
      { text: "মোটর ও কার্বন ব্রাশে আমরা ৬ মাসের ওয়ারেন্টি দিচ্ছি ভাই।", label: "৬ মাস মোটর ওয়ারেন্টি", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "কিস্তির সুবিধা কি আছে বিকাশ দিয়ে?" ,
      "হোম ডেলিভারি কি আজ বিকেলে সম্ভব বনানীতে?" ,
      "জানান দ্রুত।"
    ],
    replies: [
      { text: "জি ভাই বিকাশে পেমেন্ট করলে ১০% ডিসকাউন্ট ইনভয়েসে অ্যাড হবে আজ।", label: "বিকাশ ১০% অফার ড্রিল", next: getStep3() },
      { text: "আজ বিকেলেই রাইডার গিয়ে ডেলিভারি দিয়ে আসবে ফ্রি তে ভাই।", label: "বনানী ফ্রি হোম ড্রপ", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা আমি অর্ডার করছি পেজ থেকে।" ,
      "৫টায় আসলে ভালো। রাইডারকে আগে কল দিতে বইলেন।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই ৫টায় রাইডার আপনার গেটে কল দিবে। ধন্যবাদ সাথে থাকার জন্য।", label: "৫টা গেট কল ও বিদায়", next: getStep4() }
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
