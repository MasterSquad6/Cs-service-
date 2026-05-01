import { CustomerProfile, TreeScenarioNode } from './types';

export const saiful_islam_v2: CustomerProfile = {
  id: "saif-136",
  name: "Saiful Islam",
  phone: "01844229988",
  initials: "SI",
  color: "bg-gray-800",
  orderHistory: [
    { id: "ORD-136", status: "Inquiry", date: "2024-04-27", items: ["Gaming Console PS5"], total: "৳৫৫০০০" }
  ],
  issueType: "Sales",
  mood: "curious",
  tailMessage: "পিএস৫ কি স্টকে আছে আজ নিতে পারবো শোরুম থেকে?",
  tree: {
    customer: [
      "হ্যালো ভাই। আপনাদের পিএস৫ ডিস্ক ভার্সন কি এই মুহূর্তে স্টকে আছে?" ,
      "আমি কি আজ শোরুমে এসে ক্যাশে পেমেন্ট করে নিয়ে যেতে পারবো?",
      "ওয়ারেন্টি কি কোনো পার্টস এর নাকি মেকানিজমের?",
      "সাথে কি কোনো গেমস ফ্রি দিবেন?"
    ],
    replies: [
      { text: "জি ভাই আজ স্টকে শেষ ১টি পিস আছে। এখনই এসে নিয়ে যেতে পারেন।", label: "লাস্ট পিস শোরুম ডিল", next: getStep2() },
      { text: "জি ১ বছরের অফিশিয়াল ওয়ারেন্টি আছে এবং সাথে ‘স্পাইডারম্যান’ গেম ফ্রি।", label: "স্পাইডারম্যান গেম বোনাস", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "কিস্তির সুবিধা কি আছে ইবিএল ব্যাংক দিয়ে?" ,
      "শোরুম কোথায় বনানীতে? আমি এখনই রওনা দিচ্ছি।" ,
      "বিকাশ ক্যাশব্যাক কি পাবো আজ?",
      "জানান দ্রুত।"
    ],
    replies: [
      { text: "জি ইবিএল ব্যাংকে ১২ মাস জিরো ইএমআই আছে ভাই। বনানী ব্লকের ডি রোডে।", label: "ইবিএল ইএমআই ও লেকেশন", next: getStep3() },
      { text: "আজ বিকাশে পেমেন্ট করলে ১০% ডিসকাউন্ট ইনভয়েসে অ্যাড হবে ভাই।", label: "বিকাশ ১০% অফার", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা আমি আসছি ২০ মিনিটের মধ্যে। ওটা হোল্ড করে রাইখেন।" ,
      "রনিকে বলে রাইখেন যেন আর ঝামেলা না হয়।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই রনি অলরেডি হোল্ড করে রেখেছে। দেখা হবে শোরুমে। ধন্যবাদ।", label: "রনিকে কল কনফার্ম", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে থ্যাংকস।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
