import { CustomerProfile, TreeScenarioNode } from './types';

export const sajid_ul_kabir: CustomerProfile = {
  id: "sajid-035",
  name: "Sajid Ul Kabir",
  phone: "01955001122",
  initials: "SK",
  color: "bg-blue-800",
  orderHistory: [
    { id: "ORD-035", status: "Paid", date: "2024-04-27", items: ["Keycap Set", "Switch Puller"], total: "৳২৫০০" }
  ],
  issueType: "Technical Issues",
  mood: "neutral",
  tailMessage: "সুইচ পুলার টা দিয়ে বড় কি-ক্যাপ খোলা যাচ্ছে না কেন?",
  tree: {
    customer: [
      "ভাই আমি আপনাদের থেকে একটা কি-ক্যাপ সেট আর সুইচ পুলার নিয়েছি।",
      "বাট 'Spacebar' আর 'Enter' কি গুলা তো খুলতে পারছি না পুলার দিয়ে।",
      "এটা কি শুধু ছোট কি গুলোর জন্য?",
      "বড় কি খোলার কি আলাদা কোনো টুল আছে আপনাদের?"
    ],
    replies: [
      { text: "বড় কি গুলোর নিচে স্ট্যাবিলাইজার থাকে, একটু সাবধানে টানলেই হবে", label: "স্ট্যাবিলাইজার গাইড", next: getStep2() },
      { text: "আপনার পুলার টা কি প্লাস্টিক নাকি স্টিল এর? টাইপ টা জানান", label: "পুলার টাইপ চেক", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "প্লাস্টিকের ছোট্ট একটা পুলার যেটা প্যাকেটের সাথে ছিল।" ,
      "স্টিল ওয়্যার পুলার কি আপনাদের কাছে আছে?",
      "সেটা দিয়ে কি স্ক্র্যাচ পড়ার ভয় থাকে?",
      "আপনারা ভিডিও টিউটোরিয়াল দিতে পারেন কোনো?"
    ],
    replies: [
      { text: "জ্বি স্টিল ওয়্যার পুলার আমাদের কাছে আছে, ওটা দিয়ে অনেক সেফলি খোলা যায়", label: "স্টিল পুলার সাজেস্ট", next: getStep3() },
      { text: "আমি ইউটিউব এর একটি গাইড লিংক দিচ্ছি আপনাকে মেসেজে।", label: "ভিডিও গাইড লিংক", next: getStep3() }
    ]
  };
};

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ভিডিও দেখলাম কিন্তু আমার ভয় হচ্ছে যদি ভেঙে যায়।" ,
      "আপনারা কি মেকানিক্যাল সুইচ ও রিমুভ করার কোনো টিপস দিবেন?",
      "আমি কি 'Gateron Yellow' সুইচ আপনাদের স্টকে পাবো?",
      "একটা প্যাক এ কয়টা করে থাকে?"
    ],
    replies: [
      { text: "Gateron Yellow আমাদের স্টকে আছে, ১০টার প্যাক এ পাওয়া যায়।", label: "Gateron Yellow স্টক", next: getStep4() },
      { text: "সুইচ খোলার সময় দুই পাশের ল্যাচ টিপে ধরে টানতে হবে পুলার দিয়ে।", label: "সুইচ লিফট টিপস", next: getStep4() }
    ]
  };
};

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "১০টার প্যাক দিয়ে তো কিবোর্ড ফুল হবে না।" ,
      "আমাকে অন্তত ৭০ টা নিতে হবে।" ,
      "৭০টার জন্য কি কোনো ডিফারেন্ট প্রাইস আছে?",
      "নাকি ডিরেক্ট মাল্টিপ্লাই করে বুক করতে হবে?"
    ],
    replies: [
      { text: "৭০টি সুইচ একসাথে নিলে আমরা ৫% স্পেশাল ডিসকাউন্ট দিবো আপনাকে", label: "৭০ সুইচ ৫% ছাড়", next: getStep5() },
      { text: "আপনি ৭টি প্যাক অর্ডার দিলেই আমরা বাল্ক প্রাইস কাউন্ট করবো ব্যাকএন্ডে", label: "বাল্ক কাউন্টিং রুল", next: getStep5() }
    ]
  };
};

function getStep5(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ঠিক আছে। ডিসকাউন্ট টা অর্ডারের সময় কিভাবে পাবো?" ,
      "আমি কি চেকআউট এ কোড বসাবো?" ,
      "নাকি আপনি ইনভয়েস রিভাইস করবেন?",
      "ধন্যবাদ ভাই হেল্প করার জন্য।"
    ],
    replies: [
      { text: "আমি এখনই আপনার একাউন্টে ৫% এর একটি পার্সোনালাইজড কোড পাঠাচ্ছি", label: "৫% পার্সোনাল কোড", next: getStep6() },
      { text: "আপনি অর্ডার প্লেস করে পেইড করলে আমরা ব্যালেন্স টাকা রিফান্ড দিবো।", label: "পেইড এর পর রিফান্ড রুল", next: getStep6() }
    ]
  };
};

function getStep6(): TreeScenarioNode {
  return {
    customer: [
      "কোড টা দিলেই ভালো হয়, রিফান্ড অনেক ঝামেলা।" ,
      "ধন্যবাদ ভাই।" ,
      "আজকেই অর্ডার দিচ্ছি সুইচ গুলা।",
      "ভালো থাকবেন।"
    ],
    replies: [
      { text: "ধন্যবাদ ভাই। আপনার গেমিং সেটআপের জন্য শুভকামনা।", label: "শুভকামনা", next: getStep7() }
    ]
  };
};

function getStep7(): TreeScenarioNode {
  return {
    customer: [
      "থ্যাংক ইউ।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
