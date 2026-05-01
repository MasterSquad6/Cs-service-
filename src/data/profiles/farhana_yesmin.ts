import { CustomerProfile, TreeScenarioNode } from './types';

export const farhana_yesmin: CustomerProfile = {
  id: "farhana-077",
  name: "Farhana Yesmin",
  phone: "01811223300",
  initials: "FY",
  color: "bg-rose-500",
  orderHistory: [
    { id: "ORD-077", status: "Delivered", date: "2024-04-26", items: ["Organic Honey 500g"], total: "৳৬৫০" }
  ],
  issueType: "Feedback",
  mood: "happy",
  tailMessage: "আপনাদের মধুটা একদম খাঁটি!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের থেকে যে অর্গানিক মধু নিলাম সেটা অরিজিনাল সুন্দরবনের।" ,
      "গতবার অন্য জায়গা থেকে নিয়েছিলাম কিন্তু ওটা জমে চিনি হয়ে গিয়েছিল।" ,
      "আপনাদের থেকে নেক্সট ২ কেজি নিতে চাই।" ,
      "কবে থেকে অফার শুরু হবে?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম আপু। আমাদের মধু সরাসরি চাষীদের থেকে আনা হয়।", label: "সরাসরি চাষী কালেকশন", next: getStep2() },
      { text: "২ কেজির ওপর আমরা ফ্রি শিপিং অফার দিচ্ছি নেক্সট মানডে থেকে।", label: "ফ্রি শিপিং অফার", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "মানডে তো অনেক দিন দেরি।" ,
      "আমি কি আজ অর্ডার করতে পারি যদি অফার টা এখনই দিয়ে দেন?" ,
      "আপনাদের ঘি কি অ্যাভেইল্যাবল আছে?",
      "ধন্যবাদ ভাই।"
    ],
    replies: [
      { text: "ঠিক আছে আপু, আপনার গুড ফিডব্যাক এর জন্য আজকেই ফ্রি শিপিং করছি।", label: "স্পেশাল ফ্রি শিপিং", next: getStep3() },
      { text: "জি আমাদের গাওয়া ঘি আজই স্টক হয়েছে, ১ কেজি ১২০০ টাকা।", label: "ঘি স্টক ডিটেইলস", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ২ কেজি মধু আর ১ কেজি ঘি অর্ডার করছি।" ,
      "টোটাল টা কত আসবে ইনবক্স করেন।" ,
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি আপু সব মিলিয়ে ২৫০০ টাকা। আমি অর্ডার কনফার্ম করছি। ধন্যবাদ।", label: "অর্ডার সামারি কনফার্ম", next: getStep4() }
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
