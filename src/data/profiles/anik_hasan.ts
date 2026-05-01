import { CustomerProfile, TreeScenarioNode } from './types';

export const anik_hasan: CustomerProfile = {
  id: "anik-152",
  name: "Anik Hasan",
  phone: "01755223344",
  initials: "AH",
  color: "bg-orange-800",
  orderHistory: [
    { id: "ORD-152", status: "Delayed", date: "2024-04-27", items: ["Mens Polo Shirt"], total: "৳৮৫০" }
  ],
  issueType: "Late Delivery",
  mood: "frustrated",
  tailMessage: "ভাই আমার ডেলিভারি কাল ই হওয়ার কথা ছিল, এখনও আসলো না কেন?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের পোলো শার্ট টা কাল ই ডেলিভারি হওয়ার কথা ছিল।" ,
      "এখন দুপুর ২টা বেজে গেল কিন্তু কারোর খবর নাই।" ,
      "আমার কাল একটা প্রোগ্রামে যাওয়ার কথা শার্ট টা পরে।" ,
      "কখন আসবে রাইডার?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। লজিস্টিক টিম ঝড়ের কারণে দেরি করেছে। আসছি ৪টায়।", label: "আবহাওয়া সমস্যা ও ৪টা", next: getStep2() },
      { text: "দুঃখিত ভাই, রাইডারের এরিয়াই মিস্টেক হয়েছে। ১ ঘণ্টার মধ্যে গেটে থাকবে।", label: "১ ঘণ্টা ড্রপ টাইম", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "১ ঘণ্টার মধ্যে না আসলে কিন্তু আমি রাতে বের হয়ে যাবো।" ,
      "ফোন দিবেন যেন আগে থেকে জানায়।" ,
      "টাকা কি বিকাশে পে করা যাবে?" ,
      "জানাবেন ভাই।"
    ],
    replies: [
      { text: "জি ভাই বিকাশে পে করতে পারবেন। রাইডার গেটে গিয়ে কল দিবে।", label: "বিকাশ পেমেন্ট কনফার্ম পোলো", next: getStep3() },
      { text: "আপনি কি চটজলদি ডেলিভারি চাচ্ছেন? এক্সট্রা ২০ টাকা লাগবে।", label: "আর্জেন্ট ডেলিভারি ২০ টাকা পোলো", next: getStep3() }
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
      { text: "জি ভাই ১৫ মিনিটে রাইডার আপনার কাছে থাকবে। ধন্যবাদ সাথে থাকার জন্য।", label: "১৫ মিনিট আরজেন্সি শার্ট", next: getStep4() }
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
