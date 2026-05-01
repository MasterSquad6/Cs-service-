import { CustomerProfile, TreeScenarioNode } from './types';

export const nusrat_jahan_mimi: CustomerProfile = {
  id: "nusrat-129",
  name: "Nusrat Jahan Mimi",
  phone: "01955331188",
  initials: "NJM",
  color: "bg-red-500",
  orderHistory: [
    { id: "ORD-129", status: "Inquiry", date: "2024-04-27", items: ["Cotton Saree Green"], total: "৳১২৫০" }
  ],
  issueType: "Sales",
  mood: "neutral",
  tailMessage: "শাড়ির কালার টা কি একদম ছবির মতো টকটকে সবুজ?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই গ্রিন কালার শাড়ি টা স্টকে আছে কি?" ,
      "ছবিতে অনেক ব্রাইট লাগছে কিন্তু রিয়েল এ কেমন হবে? রিয়েল পিক দিবেন?" ,
      "ডেলিভারি দিতে কয় দিন লাগবে উত্তরায়?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। জি আপু রিয়েল পিক ইনবক্সে দিচ্ছি। ৪ ঘণ্টায় ডেলিভারি।", label: "৪ ঘণ্টা ইন-সিটি ডেলিভারি", next: getStep2() },
      { text: "জি আপু কালার সেম। শাড়ি টা খুব গর্জিয়াস, ঈদ এর কালেকশন।", label: "ঈদ কালেকশন কনফার্ম", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "রিয়েল পিক টা ভালো লাগছে। আমি ৪ পিস অর্ডার করলে কি ডিসকাউন্ট পাবো?",
      "পেমেন্ট কি ক্যাশ অন ডেলিভারি করা যাবে নাকি অগ্রিম দিতে হবে?" ,
      "আপনার অফিসের লেকেশন টা কোথায়?" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি আপু ৪ পিসে ১০% ডিসকাউন্ট এবং হোম ডেলিভারি ফ্রি থাকবে।", label: "১০% ডিসকাউন্ট ও ফ্রি শিপিং", next: getStep3() },
      { text: "ঢাকার মধ্যে ফুল ক্যাশ অন ডেলিভারি নিতে পারবেন আপু। নো প্রবলেম।", label: "ফুল ক্যাশ অন ডেলিভারি", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা আমি অর্ডার ডিটেইলস চ্যাটে দিচ্ছি পাঠায়েন।" ,
      "সার্ভিস টা বেশ ফাস্ট মনে হচ্ছে।" ,
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু থ্যাংক ইউ। আপনার অর্ডার কনফার্ম হয়েছে। ধন্যবাদ।", label: "অর্ডার কনফার্ম ও শেষ", next: getStep4() }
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
