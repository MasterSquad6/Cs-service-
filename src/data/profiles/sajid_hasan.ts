import { CustomerProfile, TreeScenarioNode } from './types';

export const sajid_hasan: CustomerProfile = {
  id: "sajid-128",
  name: "Sajid Hasan",
  phone: "01788229900",
  initials: "SH",
  color: "bg-gray-800",
  orderHistory: [
    { id: "ORD-128", status: "Delivered", date: "2024-04-26", items: ["Laptop Bag Waterproof"], total: "৳১৮৫০" }
  ],
  issueType: "Wrong Product",
  mood: "angry",
  tailMessage: "ভাই ব্যাগের চেইন টা তো জ্যাম, টেনে খোলা যায় না!",
  tree: {
    customer: [
      "হ্যালো। মেলা থেকে ব্যাগ টা নিলাম আর বাসায় এনে দেখি চেইন টা আটকে আছে।" ,
      "অনেক জোরে টানলে চেইন ছিড়ে যাওয়ার ভয় লাগছে।" ,
      "এটা কি আপনারা চেক করে দেন না? দামী ব্যাগ এমন হলে তো চলে না।" ,
      "আমি কি এটা এক্সচেঞ্জ পাবো আজই?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত ভাই, নতুন ব্যাগের চেইন শুরুতে একটু টাইট থাকে। সাবান ঘষুন।", label: "সোপ হ্যাক সাজেস্ট", next: getStep2() },
      { text: "জি ভাইয়া চেইন ম্যালফাংশন করলে আমরা অবশ্যই বদলে দিচ্ছি। টেনশন করবেন না।", label: "নো টেনশন এক্সচেঞ্জ", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "সাবান দিয়ে কাজ হবে না ভাই চেইন টা ভেতরের কাপড় এর সাথে আটকে আছে।" ,
      "আমি কাল সকালে আপনাদের বনানী অফিসে এসে বদলে নিতে পারি?" ,
      "ইনভয়েস টা কি লাগবে?" ,
      "জানান জলদি।"
    ],
    replies: [
      { text: "জি অবশ্যই বনানী শোরুমে এসে ইনভয়েস দেখালেই এক্সচেঞ্জ পাবেন।", label: "বনানী শোরুম সেটেলমেন্ট", next: getStep3() },
      { text: "ইনভয়েস ছাড়াও নাম্বার দিয়ে হবে। আমরা রনি কে বলে রাখছি ভাই।", label: "রনি কন্টাক্ট কনফার্ম", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে আমি কাল দুপুর ১২টায় আসবো।" ,
      "রনিকে বলে রাইখেন যেন ঝামেলা না হয়।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই কাজ দ্রুত হয়ে যাবে। ধন্যবাদ আমাদের সাথে থাকার জন্য।", label: "অপেক্ষা করছি ও শেষ", next: getStep4() }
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
