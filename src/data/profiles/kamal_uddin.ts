import { CustomerProfile, TreeScenarioNode } from './types';

export const kamal_uddin: CustomerProfile = {
  id: "kamal-003",
  name: "Kamal Uddin",
  phone: "01933445566",
  initials: "KU",
  color: "bg-green-600",
  orderHistory: [
    { id: "ORD-303", status: "Delivered", date: "2024-04-25", items: ["Bluetooth Headphone"], total: "৳1800" }
  ],
  issueType: "Wrong Product",
  mood: "polite",
  tailMessage: "আপনার সাহায্যের জন্য ধন্যবাদ ভাই।",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। আমি একটা ব্লুটুথ হেডফোন অর্ডার করেছিলাম।",
      "কিন্তু ডেলিভারি ম্যান আমাকে একটা চার্জার দিয়ে গেছে।",
      "হয়তো ভুল করে পার্সেলে উল্টাপাল্টা হয়ে গেছে।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই, অত্যন্ত দুঃখিত আমাদের এই ভুলের জন্য", label: "ভুলের জন্য দুঃখিত", next: getStep2() },
      { text: "জ্বি ভাই, হয়তো ইনভেন্টরিতে ভুল হয়েছে আমাদের", label: "ইনভেন্টরি ভুল", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "এখন এই চার্জারটা কি আমি ফেরত দিয়ে আসবো কোথাও?",
      "নাকি রাইডার এসে নিয়ে যাবে?",
      "আমার হেডফোনটা কবে পাঠাবেন?"
    ],
    replies: [
      { text: "কাল সকালে রাইডার গিয়ে চার্জারটি নিয়ে আসবে এবং হেডফোনটি দিয়ে যাবে", label: "এক্সচেঞ্জ সুবিধা", next: getStep3() },
      { text: "আপনি চার্জারটি রাইডারকে দিয়ে দিবেন, সে নতুন প্যাকেট দিয়ে দিবে", label: "রাইডার আসবে", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ঠিক আছে। আমাকে কি কোনো এক্সট্রা ডেলিভারি চার্জ দিতে হবে?",
      "ভুল তো আপনাদের ছিল।",
      "রাইডার কি সকালে কয়টার দিকে আসবে?"
    ],
    replies: [
      { text: "না ভাই, কোনো চার্জ দিতে হবে না, একদম ফ্রি", label: "ফ্রি ডেলিভারি", next: getStep4() },
      { text: "সকাল ১০টা থেকে ১১টার মধ্যে রাইডার পৌঁছে যাবে", label: "সকাল ১০-১১টা", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে। হেডফোনের কালার কি ব্ল্যাক হবে?",
      "আমি কিন্তু কালোটা অর্ডার করেছিলাম।",
      "প্যাকেটটা কি খোলা থাকবে?"
    ],
    replies: [
      { text: "জ্বি ভাই, আপনার অর্ডার করা ব্ল্যাক কালারটাই যাবে", label: "ব্ল্যাক কনফার্ম", next: getStep5() },
      { text: "প্যাকেটটা একদম ইন্ট্যাক্ট থাকবে, সিল করা", label: "ইন্ট্যাক্ট সিল", next: getStep5() }
    ]
  };
}

function getStep5(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা। আমি তো চার্জারের প্যাকেটটা খুলে একটু দেখেছি।",
      "কোনো সমস্যা হবে না তো?",
      "আমি সাবধানেই রেখেছি ওটা।"
    ],
    replies: [
      { text: "না ভাই, সমস্যা নেই, শুধু রাইডারকে পার্সেলটি হ্যান্ডওভার করবেন", label: "সমস্যা নেই", next: getStep6() },
      { text: "ঠিক আছে ভাই, রাইডার সেটা বুঝে নিবে", label: "রাইডার বুঝে নিবে", next: getStep6() }
    ]
  };
}

function getStep6(): TreeScenarioNode {
  return {
    customer: [
      "ধন্যবাদ। আপনারা অনেক হেল্পফুল।",
      "ভবিষ্যতে যেন এমন ভুল না হয় একটু দেখবেন।",
      "আপনাদের সার্ভিস আগে ভালো ছিল।"
    ],
    replies: [
      { text: "আমরা আমাদের প্যাকিং টিমের সাথে কথা বলে সতর্ক করে দিবো", label: "প্যাকিং সতর্কতা", next: getStep7() },
      { text: "অবশ্যই ভাই, আমরা আরও সচেতন হবো", label: "সচেতন হবো", next: getStep7() }
    ]
  };
}

function getStep7(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ভাই, ওটা আমার বাসায় রেখে দিবেন না রাইডার আমার অফিসে আসবে?",
      "আমি তো সকালে অফিসেই থাকি।",
      "অফিসের অ্যাড্রেসটা কি পাল্টে দিবো?"
    ],
    replies: [
      { text: "আপনার অফিসের অ্যাড্রেসটা একটু দিন, আমি আপডেট করে দিচ্ছি", label: "অফিস অ্যাড্রেস", next: getStep8() },
      { text: "জ্বি ভাই, আপনি যেখানে চান সেখানেই ডেলিভারি হবে", label: "যেকোনো জায়গায়", next: getStep8() }
    ]
  };
}

function getStep8(): TreeScenarioNode {
  return {
    customer: [
      "অ্যাড্রেসটা হলো: মতিঝিল সি/এ, ১৫ নম্বর রোড।",
      "ধন্যবাদ ভাই। কাল অপেক্ষায় থাকলাম।",
      "আসসালামু আলাইকুম।"
    ],
    replies: [
      { text: "ঠিক আছে ভাই, আপডেট করে নিয়েছি। আসসালামু আলাইকুম।", label: "বিদায় ১", next: getStep9() },
      { text: "ধন্যবাদ ভাই, ভালো থাকবেন।", label: "বিদায় ২", next: getStep9() }
    ]
  };
}

function getStep9(): TreeScenarioNode {
  return {
    customer: [
      "ধন্যবাদ।",
      "Chat Ended."
    ],
    replies: []
  };
}
