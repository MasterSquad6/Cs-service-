import { CustomerProfile, TreeScenarioNode } from './types';

export const arif_hossain: CustomerProfile = {
  id: "arif-042",
  name: "Arif Hossain",
  phone: "01855667799",
  initials: "AH",
  color: "bg-blue-700",
  orderHistory: [
    { id: "ORD-042", status: "Delivered", date: "2024-04-26", items: ["Blue de Chanel 100ml"], total: "৳১৫৫০০" }
  ],
  issueType: "Wrong Product",
  mood: "polite",
  tailMessage: "পারফিউমটা মনে হয় মিস্টেক হয়েছে অর্ডারের সাথে।",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। আমি ব্লু ডি চ্যানেল অর্ডার করেছিলাম ১০০ এমএল।",
      "কিন্তু আপনাদের ডেলিভারি ম্যান আমাকে দিয়েছেন 'Allure Homme'!",
      "আমি কি এটা এক্সচেঞ্জ করতে পারি?",
      "বক্সটা আমি এখনও খুলিনি।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। আমাদের মিস্টেক হয়েছে, আমরা দুঃখিত। এখনই বদলাচ্ছি", label: "এক্সচেঞ্জ সাপোর্ট", next: getStep2() },
      { text: "যেহেতু বক্স ইনটেক আছে, আমরা কালই সঠিকটা পৌঁছে দিবো", label: "ইনটেক বক্স কনফার্ম", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে ভাই। আপনাদের রাইডার কি আবার বাসায় আসবে?",
      "নাকি আমাকে আপনাদের অফিসে গিয়ে দিয়ে আসতে হবে?",
      "আমার অফিস বনানীতে, ওখানে আসলে ভালো হয়।" ,
      "কাল কখন আসতে পারে?"
    ],
    replies: [
      { text: "রাইডার আপনার বনানী অফিসে গিয়ে এক্সচেঞ্জ করে দিয়ে আসবে", label: "অফিসে এক্সচেঞ্জ", next: getStep3() },
      { text: "বিকেল ৩টার পর রাইডার আপনার সাথে কন্টাক্ট করবে", label: "বিকেল ৩টায় কল", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ধন্যবাদ। ৩টায় হলে ভালো হয়।" ,
      "আপনাদের কাছে কি আর কোনো প্রিমিয়াম পারফিউম আছে?",
      "মেনু টা কি দেখতে পারি?",
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি আমাদের ওয়েবসাইটে প্রিমিয়াম কালেকশন আপডেট করা আছে। ধন্যবাদ।", label: "ওয়েবসাইট লিংক", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "পাবো তাহলে।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
