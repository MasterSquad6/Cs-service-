import { CustomerProfile, TreeScenarioNode } from './types';

export const fatima_khatun: CustomerProfile = {
  id: "fatima-047",
  name: "Fatima Khatun",
  phone: "01911223344",
  initials: "FK",
  color: "bg-rose-500",
  orderHistory: [
    { id: "ORD-047", status: "Delivered", date: "2024-04-26", items: ["Rice Cooker 2.8L"], total: "৳৪৫০০" }
  ],
  issueType: "Wrong Product",
  mood: "angry",
  tailMessage: "ভুল সাইজের রাইস কুকার পাঠাইছেন!",
  tree: {
    customer: [
      "ভাই আমি আপনাদের থেকে ২.৮ লিটারের রাইস কুকার অর্ডার করলাম।",
      "আপনারা ডেলিভারি দিছেন ১.৫ লিটারের টা!",
      "ডেলিভারি স্লিপ এ কিন্তু ২.৮ লিটার ই লেখা।" ,
      "টাকা তো আমি বেশি টাই পে করলাম। এটা কেন হলো?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত ম্যাম, গোডাউন থেকে প্যাক করতে মিস্টেক হয়েছে।", label: "প্যাকিং মিস্টেক", next: getStep2() },
      { text: "আমরা আজ বিকেলের মধ্যেই সঠিক টা পাঠিয়ে দিচ্ছি।", label: "বিকেলেই ডেলিভারি", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আজ বিকেলেই লাগবে ভাই। বাসায় মেহমান আসবে।" ,
      "ছোট টা কি রাইডার নিয়ে যাবে এখনই?",
      "রাইডার তো চলে গেছে টাকা নিয়ে।",
      "পার্থক্য টাকা টা ফেরত দিবেন কিভাবে?"
    ],
    replies: [
      { text: "রাইডার বড় টা নিয়ে আসবে এবং ২.৮ লিটার টা হ্যান্ডওভার করবে।", label: "বড় টা হ্যান্ডওভার", next: getStep3() },
      { text: "কোনো পার্থক্য টাকা লাগবে না, আমরা ভুল স্বীকার করছি। ধন্যবাদ।", label: "ভুল সমর্থন", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে ৪টার আগে পাঠায়েন।" ,
      "আপনাদের সার্ভিসে একটু কেয়ারফুল হওয়া উচিত ছিল।",
      "ধন্যবাদ রেসপন্স করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ইনশাআল্লাহ ৪টার আগেই পৌঁছাবে। আবারো অনেক দুঃখিত। ধন্যবাদ।", label: "৪টার ডেডলাইন", next: getStep4() }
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
