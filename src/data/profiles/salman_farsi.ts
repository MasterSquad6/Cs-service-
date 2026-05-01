import { CustomerProfile, TreeScenarioNode } from './types';

export const salman_farsi: CustomerProfile = {
  id: "salman-073",
  name: "Salman Farsi",
  phone: "01944551100",
  initials: "SF",
  color: "bg-emerald-700",
  orderHistory: [
    { id: "ORD-073", status: "Delivered", date: "2024-04-26", items: ["Yoga Mat Premium"], total: "৳১২০০" }
  ],
  issueType: "Feedback",
  mood: "frustrated",
  tailMessage: "ম্যাট টা অনেক পিচ্ছিল ভাই!",
  tree: {
    customer: [
      "ভাই আপনাদের থেকে প্রিমিয়াম ইয়োগা ম্যাট টা নিলাম আজ।" ,
      "ব্যায়াম করার সময় পা একদম পিচ্ছিল হয়ে যাচ্ছে।" ,
      "আপনাদের তো লেখা ছিল ‘Anti-Skid’!" ,
      "টাকা টা কি ফেরত দিবে?"
    ],
    replies: [
      { text: "ভাই ম্যাটের ওপরের ফিনিশিং টা নতুন অবস্থায় একটু স্মুথ থাকে, কয়েকদিন ইউজ করলে ঠিক হবে", label: "ইউজ করতে উপদেশ", next: getStep2() },
      { text: "আপনি কি ম্যাট টা সমান ফ্লোরে বিছিয়েছেন? অনেক সময় ফ্লোরের জন্য পিচ্ছিল লাগে", label: "ফ্লোর চেক কোশ্চেন", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "না ভাই আমি ডেইলি ইয়োগা করি, এটার গ্রিপ একদম ই ভালো না।" ,
      "আমি কি এটা বদলে রাবার ফিনিশ টা নিতে পারি?",
      "এটার দাম তো একই দেখলাম সাইটে।" ,
      "কাল কি রাইডার আসবে?"
    ],
    replies: [
      { text: "ঠিক আছে ভাই, আপনি রাবার ফিনিশ টা এক্সচেঞ্জ করে নিতে পারবেন।", label: "এক্সচেঞ্জ কনফার্ম", next: getStep3() },
      { text: "দুঃখিত এক্সচেঞ্জ এর জন্য আলাদা ডেলিভারি চার্জ প্রযোজ্য হবে ভাই।", label: "চার্জ প্রযোজ্য", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ডেলিভারি চার্জ কেন নিবেন? প্রোডাক্ট তো আমি খুশি না।" ,
      "আচ্ছা ৫০ টাকা নিয়েন ভাই। শুধু বদলে দেন।" ,
      "কাল সকাল এর দিকে পাঠায়েন।" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "ঠিক আছে ভাই, কাস্টমার স্যাটিসফ্যাকশন আমাদের কাছে মেইন। কাল পাঠাচ্ছি।", label: "কাস্টমার ফার্স্ট আশ্বাস", next: getStep4() }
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
