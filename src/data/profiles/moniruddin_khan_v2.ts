import { CustomerProfile, TreeScenarioNode } from './types';

export const moniruddin_khan_v2: CustomerProfile = {
  id: "monir-135",
  name: "Moniruddin Khan",
  phone: "01722881144",
  initials: "MK",
  color: "bg-blue-900",
  orderHistory: [
    { id: "ORD-135", status: "Delivered", date: "2024-04-26", items: ["Formal Leather Shoes"], total: "৳২৫০০" }
  ],
  issueType: "Wrong Product",
  mood: "frustrated",
  tailMessage: "জুতাটা অনেক টাইট ভাই পায়েই ঢুকছে না!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের জুতা হাতে পেলাম আজ।" ,
      "আমি ৪২ সাইজ চেয়েছিলাম কিন্তু এটা পায়ে একদমই টাইট লাগছে মনে হয় ছোট।" ,
      "বক্সে ভলে থাকলেও ভেতরের ফিনিশিং মনে হচ্ছে ৪১ সাইজের সমান।" ,
      "আপনারা কি এটা ৪৩ সাইজ বদলে পাঠাতে পারবেন কাল সকালে?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। জি ভাই কালই ৪৩ সাইজ পাঠিয়ে দিচ্ছি এক্সচেঞ্জ এ।", label: "৪৩ সাইজ এক্সচেঞ্জ কনফার্ম", next: getStep2() },
      { text: "দয়া করে জুতাটা ট্রাশ করবেন না, ফ্রেশ থাকলে আমরা এখনই বদলে দিচ্ছি।", label: "ট্রাশ না করার রিকোয়েস্ট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "জুতা একদম ফ্রেশ আছে শুধু ১ বার ট্রাই করছি।" ,
      "কাল ১১ টার মধ্যে কি রাইডার পাঠাবেন ধানমন্ডিতে?",
      "ডেলিভারি চার্জ কি আবার দিতে হবে?",
      "জানাবেন ভাই।"
    ],
    replies: [
      { text: "জি ভাই কাল ১১টায় রাইডার ঠিক গেটে থাকবে। কোনো চার্জ লাগবে না।", label: "চার্জলেস ১১টা ডেলিভারি", next: getStep3() },
      { text: "রাইডার যাওয়ার আগে আপনাকে কল দিবে। অনুগ্রহ করে প্যাকেট টা ফ্রেশ রাখবেন।", label: "প্যাকেট ফ্রেশ রিকোয়েস্ট", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "প্যাকেট টা আমার কাছেই আছে। জাস্ট ১ বার ট্রাই করছি।" ,
      "আপনাদের থেকে নেক্সট এ কিছু নিতে ভয় লাগবে ভাই কারণ সাইজ মিস্টেক।" ,
      "ধন্যবাদ হেল্প করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই আবারো দুঃখিত মিস্টেক এর জন্য। কাল ঠিক সময়ে পাবেন। ধন্যবাদ।", label: "টাইম চেক ও বিদায়", next: getStep4() }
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
