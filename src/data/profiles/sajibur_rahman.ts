import { CustomerProfile, TreeScenarioNode } from './types';

export const sajibur_rahman: CustomerProfile = {
  id: "sajib-116",
  name: "Sajibur Rahman",
  phone: "01711228899",
  initials: "SR",
  color: "bg-emerald-800",
  orderHistory: [
    { id: "ORD-116", status: "Delivered", date: "2024-04-26", items: ["Organic Coffee Beans"], total: "৳৭৫০" }
  ],
  issueType: "Wrong Product",
  mood: "neutral",
  tailMessage: "ভাই কফি টা তো ডার্ক রোস্ট হওয়ার কথা ছিল কিন্তু এটা তো লাইট!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই কফি বিনস টা হাতে পেলাম।" ,
      "আমি ডার্ক রোস্ট অর্ডার দিয়েছিলাম কিন্তু প্যাকেট খুলে দেখি এটা মিডিয়াম বা লাইট রোস্ট।" ,
      "কালার দেখেই বোঝা যাচ্ছে এটা ডার্ক না।" ,
      "আপনারা কি এটা বদলে ডার্ক টা দিতে পারবেন কালকে আর শপ খোলা আছে?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। জি ভাইয়া কালই ল্যাব থেকে ডার্ক রোস্ট পাঠানো হবে।", label: "ডার্ক রোস্ট এক্সচেঞ্জ", next: getStep2() },
      { text: "ডার্ক রোস্ট এই মুহূর্তে স্টকে আউট ভাই, রিফান্ড করে দিবো কি বিকাশে?", label: "আউট অফ স্টক রিফান্ড", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আমি ২ দিন ওয়েট করতে পারবো যদি স্টক এ আসে কাল।" ,
      "রিফান্ড লাগবে না কফি টাই লাগবে। আপনাদের বিনস অনেক ভালো।" ,
      "ডেলিভারি চার্জ কি আবার দিতে হবে?",
      "ধন্যবাদ ভাই।"
    ],
    replies: [
      { text: "জি ভাই স্টক কাল সকালেই ঢুকবে। শিপিং চার্জ একদম ফ্রি আমাদের মিস্টেক।", label: "শিপিং ফ্রি স্টক আশ্বাস", next: getStep3() },
      { text: "রাইডার আজই বিকেলে যাবে পেমেন্ট ফেরত নিতে যদি বদলে না পারেন।", label: "ব্যাক ট্র‍্যাকিং আশ্বাস", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ওকে আমি অর্ডার ক্যান্সেল করছি না। কাল বিকালের মধ্যে পাঠায়েন।" ,
      "ধানমন্ডি ১৫ নাম্বারে রাইডার আসলে কল দিতে বইলেন।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই ৪টার মধ্যেই রাইডার কনফার্ম করে কল দিবে। ধন্যবাদ।", label: "৪টা ডেডলাইন ও বিদায়", next: getStep4() }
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
