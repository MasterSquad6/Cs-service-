import { CustomerProfile, TreeScenarioNode } from './types';

export const rafi_ahsan: CustomerProfile = {
  id: "rafi-105",
  name: "Rafi Ahsan",
  phone: "01844221155",
  initials: "RA",
  color: "bg-slate-700",
  orderHistory: [
    { id: "ORD-105", status: "Inquiry", date: "2024-04-27", items: ["Mechanical Keyboard RGB"], total: "৳৩৫০০" }
  ],
  issueType: "Technical",
  mood: "neutral",
  tailMessage: "কিবোর্ডের ব্লু সুইচ গুলো কি লাউড?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের কিবোর্ড এর কালেকশন গুলা দেখছিলাম।" ,
      "ব্লু সুইচ কি অফিসে ইউস করার জন্য ভালো হবে নাকি অনেক শব্দ করবে?" ,
      "রেড সুইচ এর সাথে কি প্রাইস ডিফারেন্স আছে?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। ব্লু সুইচ অনেক লাউড ভাই, অফিসের জন্য রেড সুইচ ভালো।", label: "সুইচ গাইডেন্স", next: getStep2() },
      { text: "প্রাইস একই থাকবে রেড আর ব্লু এর জন্য ভাই। আপনার চয়েস কোনটা?", label: "সেম প্রাইস কনফার্ম", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "রেড সুইচ একটা অর্ডার করছি। ডেলিভারি কি আজ হবে?" ,
      "আমি লালমাটিয়াতে আছি। শপ থেকে কি কেউ এসে দিয়ে যাবে?" ,
      "বিকাশ ক্যাশব্যাক কি আছে?" ,
      "জানাবেন ভাই।"
    ],
    replies: [
      { text: "লালমাটিয়াতে আজ বিকেল ৪টার দিকে রাইডার পার্সেল ডেলিভারি করবে ভাই।", label: "৪টা লালমাটিয়া ডেলিভারি", next: getStep3() },
      { text: "জি ভাই বিকাশে ১০% ক্যাশব্যাক অফার চলছে মার্চ মাস পর্যন্ত।", label: "বিকাশ ১০% ক্যাশব্যাক", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ওকে বিকাশ পেমেন্ট করে দিচ্ছি পেজ এর ইনস্ট্রাকশন দেখে।" ,
      "আপনাদের কিবোর্ড এর ওয়ারেন্টি কত দিনের?" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "কি-বোর্ড এর ১ বছরের রিপ্লেসমেন্ট ওয়ারেন্টি পাবেন ভাই। ধন্যবাদ।", label: "১ বছর ওয়ারেন্টি কনফার্ম", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
