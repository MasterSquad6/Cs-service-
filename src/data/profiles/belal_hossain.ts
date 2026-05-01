import { CustomerProfile, TreeScenarioNode } from './types';

export const belal_hossain: CustomerProfile = {
  id: "belal-054",
  name: "Belal Hossain",
  phone: "01777000111",
  initials: "BH",
  color: "bg-violet-600",
  orderHistory: [
    { id: "ORD-054", status: "Delivered", date: "2024-04-26", items: ["Cotton T-Shirt L Size"], total: "৳৬৫০" }
  ],
  issueType: "Wrong Product",
  mood: "neutral",
  tailMessage: "ভাই টিশার্ট টা অনেক ছোট হয়ে গেছে!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। আমি আপনাদের থেকে যে এল সাইজ টিশার্ট টা নিলাম ওটা গায়ে হয় না।",
      "এটা মনে হয় এশিয়ান এল সাইজ না, ছোট অনেক।" ,
      "আপনারা কি এক্সএল সাইজ টা দিতে পারবেন?",
      "এক্সচেঞ্জ প্রসেস টা কি?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। নিশ্চই এক্সচেঞ্জ করা যাবে। আমাদের এক্সচেঞ্জ ফী ১০০ টাকা", label: "এক্সচেঞ্জ ফী ১০০ টাকা", next: getStep2() },
      { text: "আপনি কি চাইলে আমাদের আউটলেট এ এসে কোনো ফী ছাড়াই এক্সচেঞ্জ করবেন?", label: "আউটলেট এক্সচেঞ্জ ফ্রি", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "১০০ টাকা ডেলিভারি কেন নিবেন ভাই? মিস্টেক টা তো আপনাদের সাইজের।" ,
      "সাইজ চার্টে তো একরকম লেখা ছিল।" ,
      "আচ্ছা আউটলেট টা কোথায় আপনাদের?",
      "শুক্রবার কি খোলা থাকে?"
    ],
    replies: [
      { text: "ঠিক আছে ভাই, এবার ডেলিভারি ফী আমরা দিচ্ছি। কাল রাইডার যাবে।", label: "ফ্রি হোম এক্সচেঞ্জ", next: getStep3() },
      { text: "আমাদের আউটলেট মিরপুর ১০ এ। শুক্রবার ও খোলা থাকে বিকেল ৩টা থেকে।", label: "মিরপুর ১০ আউটলেট", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "মিরপুর ১০ এ হলে তো ভালো আমার বাসার কাছেই।" ,
      "আমি কাল বিকেল ই আসছি ইনশাআল্লাহ।" ,
      "ধন্যবাদ সার্ভিস এর জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই অবশ্যই আসবেন। দেখা হবে ইনশাআল্লাহ। ধন্যবাদ।", label: "দেখা হবে আশ্বাস", next: getStep4() }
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
