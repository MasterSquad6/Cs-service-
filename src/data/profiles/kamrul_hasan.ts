import { CustomerProfile, TreeScenarioNode } from './types';

export const kamrul_hasan: CustomerProfile = {
  id: "kamrul-067",
  name: "Kamrul Hasan",
  phone: "01311223344",
  initials: "KH",
  color: "bg-orange-700",
  orderHistory: [
    { id: "ORD-067", status: "Cancelled", date: "2024-04-27", items: ["Laptop Fan"], total: "৳১২০০" }
  ],
  issueType: "Stock Out",
  mood: "neutral",
  tailMessage: "ফ্যান টা কি আর আসবে না ভাই?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। এইচপি ১৪ সিরিজের রিপ্লেসমেন্ট ফ্যান টা খুজছিলাম।",
      "সাইটে দেখলাম স্টক আউট দেখাচ্ছে।" ,
      "এটা কি আপনাদের স্টোরে আছে নাকি আবার অর্ডার দিতে হবে?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। জ্বি ভাই এই মডেলটা বর্তমানে স্টক শেষ।", label: "স্টক শেষ", next: getStep2() },
      { text: "আমরা নেক্সট উইকে নতুন শিপমেন্ট পাচ্ছি, চাইলে কালার নোট করে রাখতে পারি", label: "নেক্সট উইক শিপমেন্ট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "নেক্সট উইক পর্যন্ত ওয়েট করতে পারবো আশা করি।" ,
      "আমার ল্যাপটপ অনেক গরম হয়ে যাচ্ছে।" ,
      "আপনারা কি লাগিয়ে দিবেন? নাকি শুধু প্রোডাক্ট সেল করেন?",
      "চার্জ কত পড়বে সব মিলিয়ে?"
    ],
    replies: [
      { text: "আমাদের শপে আনলে আমরা ২০০ টাকা সার্ভিস ফী তে লাগিয়ে দিবো", label: "২০০ টাকা সলভ ফী", next: getStep3() },
      { text: "প্রোডাক্ট এবং ফিটিং সহ টোটাল ১৫০০ টাকা পড়বে ভাই।", label: "১৫০০ টাকা টোটাল ফী", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ঠিক আছে ফ্যান টা আসলে আমাকে নক দিয়েন।" ,
      "আমি বাসা থেকে আপনাদের শপ এ এসে লাগিয়ে নিয়ে যাবো।" ,
      "ধন্যবাদ হেল্প করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই অবশ্যই। আমি আপনার নাম্বার টা উইশলিস্টে রেখেছি। ধন্যবাদ।", label: "উইশলিস্ট কনফার্ম", next: getStep4() }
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
