import { CustomerProfile, TreeScenarioNode } from './types';

export const sumona_islam: CustomerProfile = {
  id: "sumona-102",
  name: "Sumona Islam",
  phone: "01955443322",
  initials: "SI",
  color: "bg-rose-500",
  orderHistory: [
    { id: "ORD-102", status: "Delivered", date: "2024-04-26", items: ["Foundation", "Lipstick"], total: "৳১৮৫০" }
  ],
  issueType: "Wrong Product",
  mood: "annoyed",
  tailMessage: "শেডটা তো একদম ডার্ক পাঠাইছেন ভাই!",
  tree: {
    customer: [
      "হ্যালো। আমি আপনাদের থেকে মেবেলিন ফাউন্ডেশন নিয়েছিলাম ১২০ শেড।" ,
      "কিন্তু আপনারা পাঠিয়ে দিয়েছেন ৩১০ শেড, এটা তো অনেক ডার্ক আমার জন্য।" ,
      "ছবিতে দেখলাম একটা আর হাতে পেলাম অন্যটা।" ,
      "এটা কি চেঞ্জ করে দেওয়া যাবে কালকে?"
    ],
    replies: [
      { text: "দুঃখিত আপু, স্টোরে মেবি স্টিকার ভুল হয়েছিল। কালই বদলে দিচ্ছি আমরা।", label: "স্টিকার মিস্টেক ও এক্সচেঞ্জ", next: getStep2() },
      { text: "আমরা কি আমাদের স্টোর থেকে আপনাকে কল ব্যাক করবো ডিটেইলস চেক করতে?", label: "কল ব্যাক সাপোর্ট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আমি তো ইনভয়েস চেক করেই বললাম। ভুল আপনাদের দিক থেকেই হয়েছে।" ,
      "রাইডার কি আমার এখান থেকে নিয়ে যাবে নাকি আমাকে কুরিয়ার করতে হবে?" ,
      "আপনাদের বনানী ব্রাঞ্চে কি এটা এভেইলঅ্যাবল আছে?",
      "খুব ইম্পর্টেন্ট ছিল উইকেন্ডের জন্য।"
    ],
    replies: [
      { text: "জি আপু রাইডার কাল সকালেই আপনার লোকেশন থেকে কালেক্ট করে এক্সচেঞ্জ দিবে।", label: "রাইডার কালেকশন আশ্বাস", next: getStep3() },
      { text: "আপনি চাইলে বনানী ব্রাঞ্চে গিয়ে ইনভয়েস দেখালে সাথে সাথে বদলে পাবেন।", label: "ইন-স্টোর এক্সচেঞ্জ", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "বনানী যেতে পারবো না, অফিসে বিজি থাকবো।" ,
      "রাইডার পাঠায়েন ১০টার মধ্যে।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু রাইডার অবশ্যই ১০টায় কল দিবে। আবারো দুঃখিত। ধন্যবাদ।", label: "১০টা ডেডলাইন কনফার্ম", next: getStep4() }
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
