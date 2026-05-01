import { CustomerProfile, TreeScenarioNode } from './types';

export const shakil_khan: CustomerProfile = {
  id: "shakil-125",
  name: "Shakil Khan",
  phone: "01755113322",
  initials: "SK",
  color: "bg-orange-800",
  orderHistory: [
    { id: "ORD-125", status: "Delayed", date: "2024-04-27", items: ["Dry Clean Service"], total: "৳৮৫০" }
  ],
  issueType: "Late Delivery",
  mood: "frustrated",
  tailMessage: "ভাই আমার কাপড় কাল ই দেওয়ার কথা ছিল, এখনও আসল না কেন?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই লন্ডি সার্ভিস থেকে লোক আসার কথা ছিল কাল বিকালে।" ,
      "এখন দুপুর ১২টা বেজে গেল কিন্তু কারোর খবর নাই।" ,
      "আমার ব্ল্যাংকুলেটটা খুব জরুরি ছিল আজ রাতের জন্য।" ,
      "কখন আসবে ডেলিভারি বয়?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। লজিস্টিক টিম বৃষ্টির কারণে দেরি করেছে। আসছি ১টায়।", label: "বৃষ্টির সমস্যা ও ১টা", next: getStep2() },
      { text: "দুঃখিত ভাই, রাইডারের এরিয়াই মিস্টেক হয়েছে। আধঘণ্টায় গেটে থাকবে।", label: "৩০ মিনিট ড্রপ টাইম", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      " আধঘণ্টায় না আসলে কিন্তু আমি অফিসে চলে যাবো।" ,
      "ফোন দিবেন আগে থেকে আসার।" ,
      "টাকা কি বিকাশে পে করা যাবে?" ,
      "জানাবেন ভাই।"
    ],
    replies: [
      { text: "জি ভাই বিকাশে পে করতে পারবেন। রাইডার গেটে গিয়ে কল দিবে।", label: "বিকাশ পেমেন্ট কনফার্ম", next: getStep3() },
      { text: "আপনি কি চটজলদি ডেলিভারি চাচ্ছেন? এক্সট্রা ২০ টাকা লাগবে।", label: "আর্জেন্ট ডেলিভারি ২০ টাকা", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "চার্জ যা লাগে নিয়েন আগে পৌঁছে দেন।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই ১০ মিনিটে রাইডার আপনার কাছে থাকবে। ধন্যবাদ সাথে থাকার জন্য।", label: "১০ মিনিট আরজেন্সি", next: getStep4() }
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
