import { CustomerProfile, TreeScenarioNode } from './types';

export const farid_uddin: CustomerProfile = {
  id: "farid-106",
  name: "Farid Uddin",
  phone: "01733669911",
  initials: "FU",
  color: "bg-blue-800",
  orderHistory: [
    { id: "ORD-106", status: "Delivered", date: "2024-04-26", items: ["Formal Shirt Blue"], total: "৳১২৫০" }
  ],
  issueType: "Wrong Product",
  mood: "frustrated",
  tailMessage: "শার্টের পকেটটা ছেড়া ভাই একদম!",
  tree: {
    customer: [
      "ভাই এই মাত্র শার্ট টা রিসিভ করলাম প্যাকেটে ছেড়া।" ,
      "পকেটের কোণা দিয়ে প্রায় ১ ইঞ্চি পরিমাণ সুতা উঠে আছে এবং ছেড়া দেখা যাচ্ছে।" ,
      "আমি কি এই অবস্থাতেই ফেরত দিবো ডেলিভারি ম্যানকে?" ,
      "তাড়াতাড়ি রিপ্লাই দেন ভাই উনি দাঁড়িয়ে আছে।"
    ],
    replies: [
      { text: "জি ভাই ওনাকে দিয়ে দিন, আমরা ফ্রেট করে দিচ্ছি। আপনি রিসিভ করবেন না।", label: "ভাই ওনাকে ফেরত দিন", next: getStep2() },
      { text: "অন্য কোনো শার্ট কি বদলে নিবেন? উনি এখনই নিয়ে আসতে পারবে শপ থেকে।", label: "ইমিডিয়েট এক্সচেঞ্জ ট্রাই", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "উনি তো বললেন ২০ মিনিটের মধ্যে শপ থেকে ব্যাক করতে পারবেন না।" ,
      "আমি ডেলিভারি চার্জ দিয়ে দিয়েছি অলরেডি ওনাকে।" ,
      "এখন আমার টাকা কি আপনারা ফেরত দিবেন বিকাশে?",
      "আপনারা চেক করেন না পাঠানোর আগে?"
    ],
    replies: [
      { text: "জি ভাই চেক করার সময় হয়তো নজর এড়িয়ে গেছে। রিফান্ড ১০ মিনিটে যাবে।", label: "১০ মিনিট রিফান্ড", next: getStep3() },
      { text: "আমরা ডেলিভারি চার্জ টা রিফান্ড করছি না কারণ ওটা কুরিয়ার নিয়েছে।", label: "শিপিং রিফান্ড না হবার যুক্তি", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "শিপিং কেন কাটবেন? ভুল তো আপনাদের শার্টের।" ,
      "আমি পুরো ১২৫০ টাকাই ফেরত চাই ভাই।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "ঠিক আছে ভাই আপনার সন্তুষ্টি বড় কথা। পুরো টাকাটাই ডিবাইস দিচ্ছি। ধন্যবাদ।", label: "ফুল রিফান্ড কনফার্ম", next: getStep4() }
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
