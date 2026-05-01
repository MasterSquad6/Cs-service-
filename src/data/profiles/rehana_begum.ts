import { CustomerProfile, TreeScenarioNode } from './types';

export const rehana_begum: CustomerProfile = {
  id: "rehana-100",
  name: "Rehana Begum",
  phone: "01944663300",
  initials: "RB",
  color: "bg-green-800",
  orderHistory: [
    { id: "ORD-100", status: "Delivered", date: "2024-04-26", items: ["Diabetes Medicine Pack"], total: "৳৩৫০০" }
  ],
  issueType: "Damage",
  mood: "worried",
  tailMessage: "ওষুধের মেয়াদ শেষ হয়ে গেছে ভাই!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। বাবা আমি আপনাদের থেকে কালকে সুগারের ওষুধগুলো নিলাম।" ,
      "আজ সকালে খাওয়ার আগে দেখি বক্সের ওপর এক্সপায়ারি ডেট এপ্রিল ২০২৪ লেখা।" ,
      "মানে তো এ মাসেই মেয়াদ শেষ হয়ে গেছে। এটা কি খাওয়া ঠিক হবে?",
      "আপনারা কি মেয়াদওয়ালা ফ্রেশ ফাইল দিতে পারবেন?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম আম্মা। এপ্রিল ২০২৪ মানে ৩০ এপ্রিল পর্যন্ত মেয়াদ আছে।", label: "মেয়াদ বিষয়ক ক্লারিফিকেশন", next: getStep2() },
      { text: "অত্যন্ত দুঃখিত আম্মা, আমাদের স্টকে মিস্টেক হয়েছে। এখনই লোক পাঠাচ্ছি।", label: "ইমারজেন্সি রিপ্লেসমেন্ট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "মেয়াদ থাকলেও তো বাবা ভয়ের কথা। আমার শরীর এমনিতেই ভালো না।" ,
      "আপনারা কি নতুন ফাইল পাঠালে আগের টা কি নিয়ে যাবেন?" ,
      "পরের বার থেকে যেন এমন না হয়।" ,
      "ধন্যবাদ বাবা।"
    ],
    replies: [
      { text: "জি আম্মা একদম নতুন ব্যাচের ওষুধ নিয়ে রাইডার ১ ঘণ্টার মধ্যে পৌঁছাবে।", label: "১ ঘণ্টায় নতুন ব্যাচ", next: getStep3() },
      { text: "জি আগের ওষুধ টা রাইডার কে দিয়ে দিবেন। আপনার সুস্বাস্থ্য কামনা করছি।", label: "পুরান ওষুধ ব্যাক ও দোয়া", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ১ ঘণ্টা আমি অপেক্ষা করছি। রাইডারকে একটু জলদি আসতে বোলো।" ,
      "টাকা কি আগের টাতেই হবে নাকি বেশি লাগবে?",
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আম্মা পেমেন্ট আগেরটাই। কোনো অতিরিক্ত টাকা লাগবে না। ধন্যবাদ।", label: "নো এক্সট্রা চার্জ", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে বাবা।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
