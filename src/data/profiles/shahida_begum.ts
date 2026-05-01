import { CustomerProfile, TreeScenarioNode } from './types';

export const shahida_begum: CustomerProfile = {
  id: "shahida-134",
  name: "Shahida Begum",
  phone: "01811223300",
  initials: "SB",
  color: "bg-green-700",
  orderHistory: [
    { id: "ORD-134", status: "Delivered", date: "2024-04-26", items: ["Organic Mustard Oil 5L"], total: "৳৮৫০" }
  ],
  issueType: "Feedback",
  mood: "polite",
  tailMessage: "তেল টা অনেক খাঁটি ছিল বাবা, একদম ঝাঁঝালো!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। বাবা আপনাদের তেলের মান অনেক ভালো ছিল।" ,
      "আমার আম্মা খেয়ে বলেছে একদম পুরোনো দিনের তেলের মতো স্বাদ পাওয়া যাচ্ছে।" ,
      "আপনাদের কি আরও ৫ লিটারের প্যাক স্টকে আছে এই মুহূর্তে?" ,
      "ধন্যবাদ বাবা ভালো প্রোডাক্ট দেওয়ার জন্য।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম আম্মা। জি ৫ লিটার স্টকে আছে। অর্ডার কি নিবো?", label: "৫ লিটার লভ্যতা চেক", next: getStep2() },
      { text: "ধন্যবাদ আম্মা ফিডব্যাকের জন্য। আমরা প্রিমিয়াম ঘানি ভাঙা তেল নিশ্চিত করি।", label: "খাঁটি ঘানি প্রমোট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "১ টা ৫ লিটার আর ১ টা ১ লিটার অর্ডার করছি তাহলে।" ,
      "ঢাকার বাইরে কুরিয়ার চার্জ কত লাগবে আমার গ্রামের বাসায় পাঠালে?",
      "পেমেন্ট কি অগ্রিম করতে হবে?" ,
      "শুভকামনা বাবা।"
    ],
    replies: [
      { text: "আম্মা ওনার্স কাস্টমার হিসেবে আজ ডেলিভারি ফ্রি থাকবে ঢাকার বাইরেও।", label: "ফ্রি আউটসাইড ডেলিভারি", next: getStep3() },
      { text: "জি আম্মা ৫০০ টাকা অগ্রিম বিকাশ করলেই হবে, বাকিটা হাতে পেয়ে দিবেন।", label: "৫০০ অগ্রিম ও বাকি ক্যাশ", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা বিকাশ করে দিচ্ছি বাবা। তোমরা দোয়া করো।" ,
      "সার্ভিস টা সবসময় এমন ভালো রেখো।" ,
      "ধন্যবাদ বাবা।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি আম্মা অবশ্যই আমাদের সার্ভিস কোয়ালিটি নিয়ে চিন্তা করবেন না। ধন্যবাদ।", label: "কোয়ালিটি কো-অপারেশন ও শেষ", next: getStep4() }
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
