import { CustomerProfile, TreeScenarioNode } from './types';

export const sonia_parvin: CustomerProfile = {
  id: "sonia-006",
  name: "Sonia Parvin",
  phone: "01766778899",
  initials: "SP",
  color: "bg-orange-500",
  orderHistory: [],
  issueType: "Sales",
  mood: "polite",
  tailMessage: "ধন্যবাদ ভাই, অর্ডার করছি এখনই।",
  tree: {
    customer: [
      "হ্যালো, আমি আপনাদের শপ থেকে একটা ড্রেস কিনতে চাইছিলাম।",
      "লাল রঙের লিনেন ড্রেসটার কি স্টক আছে?",
      "আর সাইজ চার্ট টা কি একটু দেওয়া যাবে?",
      "আমি ঠিক বুঝতে পারছি না আমার কোন সাইজ টা হবে।"
    ],
    replies: [
      { text: "জ্বি আপু, লাল লিনেন ড্রেসটি এখন স্টকে আছে", label: "স্টক আছে", next: getStep2() },
      { text: "আমি সাইজ চার্টটি আপনার মেসেজে পাঠিয়ে দিচ্ছি", label: "সাইজ চার্ট দিন", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "সাইজ তো দেখলাম, কিন্তু আমি সচরাচর ৪২ সাইজ এর ড্রেস পড়ি।",
      "এখানে দেখাচ্ছে এক্সএল হলো ৪৪ সাইজ।",
      "আপনারা কি কাস্টমাইজড সাইজ করেন?",
      "আর লিনেন কাপড়টা কি ধোয়ার পর ছোট হয়ে যাবে?"
    ],
    replies: [
      { text: "আমাদের এই কাপড় গুলো অলরেডি ওয়াশ করা, ছোট হবে না", label: "ছোট হবে না", next: getStep3() },
      { text: "দুঃখিত আপু, আমরা এই মুহূর্তে কাস্টমাইজেশন করছি না", label: "কাস্টমাইজেশন নেই", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা লার্জ টা কি হবে আমার জন্য?",
      "যদি সাইজে না মিলে তাহলে কি পাল্টে দিতে পারবো?",
      "ডেলিভারি হয়ে যাওয়ার পর চেঞ্জ পলিসি টা কেমন?"
    ],
    replies: [
      { text: "জ্বি ৭ দিনের মধ্যে সাইজ এক্সচেঞ্জ সুবিধা আছে", label: "চেঞ্জ সুবিধা", next: getStep4() },
      { text: "পার্সেল চেক করে রাইডারকে পেমেন্ট করতে পারবেন", label: "চেক করে পেমেন্ট", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "চেক করে নেওয়ার সুবিধা থাকলে ভালো।",
      "ডেলিভারি চার্জ ঢাকার মধ্যে কত?",
      "আমি মিরপুরে থাকি।"
    ],
    replies: [
      { text: "ঢাকার মধ্যে ডেলিভারি চার্জ মাত্র ৬০ টাকা", label: "৬০ টাকা চার্জ", next: getStep5() },
      { text: "মিরপুরে হলে আপনি ২৪ ঘণ্টার মধ্যে পেয়ে যাবেন", label: "২৪ ঘণ্টায় মিরপুর", next: getStep5() }
    ]
  };
}

function getStep5(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা আজ অর্ডার করলে কি কাল পাবো?",
      "আমার পরশু দিন একটা জায়গায় যাওয়ার কথা আছে।",
      "তাড়াতাড়ি দেওয়া যাবে না?"
    ],
    replies: [
      { text: "জ্বি আমরা এখনই পার্সেলটি রেডি করছি, কাল বিকেলেই পাবেন", label: "কাল বিকেলে", next: getStep6() },
      { text: "এমার্জেন্সি ডেলিভারি দিলে চার্জ ১০০ টাকা হবে", label: "এমার্জেন্সি চার্জ", next: getStep6() }
    ]
  };
}

function getStep6(): TreeScenarioNode {
  return {
    customer: [
      "১০০ টাকা হলে সমস্যা নেই, শুধু কালকে মাস্ট পাঠাবেন।",
      "আমি কি পেমেন্ট করার পর ট্র্যাকিং আইডি পাবো?",
      "আপনারা কি ক্যাশ অন ডেলিভারি দেন?"
    ],
    replies: [
      { text: "জ্বি ক্যাশ অন ডেলিভারি হবে, কনফার্মেশনের জন্য অ্যাড্রেস দিন", label: "অ্যাড্রেস দিন", next: getStep7() },
      { text: "আমি এখনই আপনার অর্ডারটি এন্ট্রি করে দিচ্ছি", label: "অর্ডার এন্ট্রি", next: getStep7() }
    ]
  };
}

function getStep7(): TreeScenarioNode {
  return {
    customer: [
      "অ্যাড্রেস: হাউস ৪, রোড ১০, মিরপুর ২।",
      "নাম্বার ওইটাই যেটা থেকে কল দিছি।",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "ঠিক আছে আপু, আপনার অর্ডার কনফার্ম হয়েছে", label: "অর্ডার কনফার্ম", next: getStep8() },
      { text: "আমরা আপনাকে ইনভয়েস কপিটা পাঠিয়ে দিচ্ছি", label: "ইনভয়েস কপি", next: getStep8() }
    ]
  };
}

function getStep8(): TreeScenarioNode {
  return {
    customer: [
      "ধন্যবাদ ভাই। কাল যেন পাই এটা একটু মেক সিওর করবেন।",
      "ভালো থাকবেন।"
    ],
    replies: [
      { text: "জ্বি অবশ্যই আপু, শুভ দিন।", label: "বিদায় ১", next: getStep9() }
    ]
  };
}

function getStep9(): TreeScenarioNode {
  return {
    customer: [
      "ওকে। আসসালামু আলাইকুম।",
      "Chat Ended."
    ],
    replies: []
  };
}
