import { CustomerProfile, TreeScenarioNode } from './types';

export const morshedul_islam: CustomerProfile = {
  id: "morshed-081",
  name: "Morshedul Islam",
  phone: "01711223300",
  initials: "MI",
  color: "bg-green-600",
  orderHistory: [
    { id: "ORD-081", status: "Inquiry", date: "2024-04-27", items: ["Chinigura Rice 5kg"], total: "৳৭৫০" }
  ],
  issueType: "Sales",
  mood: "polite",
  tailMessage: "চালের সুগন্ধটা কেমন হবে ভাই?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের চিনিগুড়া চালের কোয়ালিটি কেমন হবে?",
      "আমি একটা বিয়ের অনুষ্ঠানের জন্য ১০ বস্তা নিতে চাই।" ,
      "এটা কি নতুন চাল নাকি গত সিজনের?",
      "রান্নায় কি সুগন্ধ ঠিকমতো পাওয়া যাবে?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই। এটা একদম প্রিমিয়াম কোয়ালিটি, সুগন্ধ গ্যারান্টিড।", label: "প্রিমিয়াম কোয়ালিটি", next: getStep2() },
      { text: "আমাদের চালগুলো একদম এ বছরের ফ্রেশ কালেকশন ভাই।", label: "এ বছরের ফ্রেশ", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ১০ বস্তা নিলে কি কোনো মেজবান স্পেশাল ছাড় দিবেন?" ,
      "ডেলিভারি কি অনুষ্ঠানের দিন সকালে পাওয়া যাবে?",
      "পেমেন্ট কি অর্ডারের সময় পুরোটা করতে হবে?",
      "আপনার অফিসের ঠিকানাটা কি বনানীতে?"
    ],
    replies: [
      { text: "জ্বি বাল্ক অর্ডারে ৫% ডিসকাউন্ট পাবেন। সকালেই হোম ডেলিভারি হবে।", label: "৫% বাল্ক ডিসকাউন্ট", next: getStep3() },
      { text: "অফিস বনানীতেই, আপনি চাইলে স্যাম্পল দেখে অর্ডার করতে পারেন।", label: "স্যাম্পল উইথ অফিস", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা আমি কাল দুপুরে এসে স্যাম্পল দেখবো।" ,
      "সাথে কি অন্য কোনো সুগন্ধি চাল আছে?",
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "অবশ্যই ভাই, আমাদের কাছে কালিজিরা চালও আছে। দেখা হবে।", label: "কালিজিরা চাল অপশন", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ভাই।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
