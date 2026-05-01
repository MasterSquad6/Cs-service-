import { CustomerProfile, TreeScenarioNode } from './types';

export const sabbir_ahmed: CustomerProfile = {
  id: "sabbir-009",
  name: "Sabbir Ahmed",
  phone: "01999887766",
  initials: "SA",
  color: "bg-teal-500",
  orderHistory: [
    { id: "ORD-909", status: "Delivered", date: "2024-04-20", items: ["Polo Shirt L"], total: "৳950" }
  ],
  issueType: "Wrong Product",
  mood: "neutral",
  tailMessage: "ধন্যবাদ ভাই, কালকে দেখা হবে তাহলে।",
  tree: {
    customer: [
      "ভাই, আমি এল সাইজের একটা পোলো শার্ট অর্ডার করেছিলাম।",
      "কিন্তু আমাকে এম সাইজ দেওয়া হয়েছে।",
      "শার্টটা তো আমার জন্য অনেক ছোট হচ্ছে।",
      "আমি কি এটা এক্সচেঞ্জ করতে পারবো?"
    ],
    replies: [
      { text: "অবশ্যই ভাই, অত্যন্ত দুঃখিত প্যাকিং এর ভুলের জন্য", label: "প্যাকিং ভুল", next: getStep2() },
      { text: "আমাদের কাছে এল সাইজ বর্তমানে স্টকে আছে, চেঞ্জ সার্ভিস এভেইলেবল", label: "এক্সচেঞ্জ এভেইলেবল", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "এক্সচেঞ্জ চার্জ কি আমাকে দিতে হবে?",
      "ভুল তো আপনারা করেছেন প্যাকেজিং এর সময়।",
      "রাইডার কি আমার এখান থেকে পার্সেলটা নিয়ে যাবে?",
      "নাকি আমাকে আপনাদের শোরুমে আসতে হবে?"
    ],
    replies: [
      { text: "না ভাই, কোনো চার্জ নেই, রাইডারই সবটা ম্যানেজ করবে", label: "ফ্রি রাইডার সার্ভিস", next: getStep3() },
      { text: "আপনি চাইলে আপনার কাছের ড্রপ-অফ পয়েন্টেও দিতে পারেন", label: "ড্রপ অফ পয়েন্ট", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "রাইডার বাসায় আসলেই ভালো হবে।",
      "আমি তো অফিস থেকে ৫টায় ফিরি বাসায়।",
      "সন্ধ্যায় কি আসতে পারবে?"
    ],
    replies: [
      { text: "জ্বি আমরা শিডিউল টাইম সন্ধ্যা ৬টায় দিয়ে দিচ্ছি", label: "সন্ধ্যা ৬টা", next: getStep4() },
      { text: "রাইডার ৫টার পরেই আপনাকে কল দিবে কনফার্ম করার জন্য", label: "৫টার পর কল", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে। শার্টের কালারটা কিন্তু সেম হবে, তাই না?",
      "আমি নেভি ব্লু টা নিয়েছিলাম।",
      "এম সাইজ তো ছোট হলেও কালারটা সুন্দর ছিল।"
    ],
    replies: [
      { text: "জ্বি একদম সেম নেভি ব্লু কালার ই পাবেন এল সাইজে", label: "সেম কালার এল", next: getStep5() },
      { text: "আমরা চেক করেছি, এল সাইজের স্টক আছে বর্তমানে", label: "চেক করা হয়েছে", next: getStep5() }
    ]
  };
}

function getStep5(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা শার্টের ফেব্রিক টা তো ধোয়ার পর ছোট হয় না না কি?",
      "লিনেন না কটন মিক্স?",
      "আমি তো অনেক শার্ট দেখেছি ধোয়ার পর এক সাইজ কমে যায়।"
    ],
    replies: [
      { text: "এটা প্রি-শ্রাঙ্ক কটন, তাই ধোয়ার পর সেম থাকবে", label: "সেম থাকবে", next: getStep6() },
      { text: "না ভাই, আমাদের ফেব্রিক কোয়ালিটি অনেক উন্নত", label: "উন্নত কোয়ালিটি", next: getStep6() }
    ]
  };
}

function getStep6(): TreeScenarioNode {
  return {
    customer: [
      "ভালো কাপড় হলে সমস্যা নেই। কালকে যেন প্রপারলি আসে।",
      "আমি কি প্যাকেট টা রাইডার এর সামনে খুলে দেখতে পারবো?",
      "আপনারা কি এমন অনুমতি দেন?"
    ],
    replies: [
      { text: "অবশ্যই ভাই, আপনি চেক করে সাইজ টা দেখে নিবেন", label: "চেক করে নিন", next: getStep7() },
      { text: "জ্বি খোলা পার্সেল চেক করার সুবিধা আমাদের আছে", label: "খোলা পার্সেল সুবিধা", next: getStep7() }
    ]
  };
}

function getStep7(): TreeScenarioNode {
  return {
    customer: [
      "ধন্যবাদ সার্ভিস টিমের জন্য।",
      "আমি একটা প্যান্ট ও কিনতে চাচ্ছিলাম আপনাদের থেকে।",
      "কোনো ডিসকাউন্ট কুপন কি আছে এখন?"
    ],
    replies: [
      { text: "আপনি POLLO10 কোডটি ব্যবহার করলে ১০% অফ পাবেন", label: "ডিসকাউন্ট কোড", next: getStep8() },
      { text: "নতুন প্যান্টের সাথে পোলো শার্ট ফ্রি অফারও আছে শীঘ্রই আসবে", label: "ফিউচার অফার", next: getStep8() }
    ]
  };
}

function getStep8(): TreeScenarioNode {
  return {
    customer: [
      "১০% হলেও লাভ। আমি প্যান্ট টা অর্ডার করে দিবো আজ।",
      "ধন্যবাদ ভাই হেল্প করার জন্য।",
      "আসসালামু আলাইকুম।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই। ভালো থাকবেন।", label: "বিদায় ১", next: getStep9() }
    ]
  };
}

function getStep9(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ভাই।",
      "Chat Ended."
    ],
    replies: []
  };
}
