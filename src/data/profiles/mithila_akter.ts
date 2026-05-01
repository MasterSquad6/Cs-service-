import { CustomerProfile, TreeScenarioNode } from './types';

export const mithila_akter: CustomerProfile = {
  id: "mithila-004",
  name: "Mithila Akter",
  phone: "01644556677",
  initials: "MA",
  color: "bg-purple-500",
  orderHistory: [
    { id: "ORD-404", status: "Delivered", date: "2024-04-26", items: ["Ceramic Mug Set"], total: "৳1500" }
  ],
  issueType: "Damaged",
  mood: "angry",
  tailMessage: "অপেক্ষায় থাকলাম সমাধানের জন্য।",
  tree: {
    customer: [
      "ভাই, আমি একটা সিরামিক মগ সেট অর্ডার করেছিলাম।",
      "কিন্তু পার্সেলটা খুলে দেখি দুইটা মগ ভেঙে গেছে!",
      "আপনারা কি ঠিকমতো প্যাকিং করেন না?",
      "এটা তো একদম অগ্রহণযোগ্য।"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত আপু, রাইডারের হয়তো হাত থেকে পড়ে গিয়েছিল", label: "রাইডার ইস্যু", next: getStep2() },
      { text: "আমাদের প্যাকিং হয়তো পর্যাপ্ত ছিল না, আমরা আন্তরিকভাবে ক্ষমা চাইছি", label: "প্যাকিং ইস্যু", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "ক্ষমা চাইলে কি ভেঙে যাওয়া মগ ঠিক হবে?",
      "আমি তো মেহমানদের জন্য এটা কিনেছিলাম।",
      "এখন আমি কি করবো?",
      "রিপ্লেসমেন্ট কি পাবো আজকে?"
    ],
    replies: [
      { text: "আপনি ভাঙা মগের একটি ছবি কি পাঠাতে পারবেন?", label: "ছবি রিকোয়েস্ট", next: getStep3() },
      { text: "আমরা অবশ্যই রিপ্লেসমেন্ট পাঠাবো, আপনি শুধু চ্যাটে ছবি দিন", label: "ছবি দিন", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ছবি তো আমি তুলছি। দাঁড়ান দিচ্ছি।",
      "কিন্তু ছবি দেওয়ার পর কতদিন লাগবে?",
      "কালকে আমার অনুষ্ঠান আছে বাড়িতে।"
    ],
    replies: [
      { text: "ছবিটি পাওয়ার পর আমরা এমার্জেন্সি ডেলিভারি দিয়ে দিবো কাল সকালে", label: "কাল সকালে", next: getStep4() },
      { text: "আমরা দ্রুত চেক করে আপনাকে কনফার্ম করছি", label: "দ্রুত চেক", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ছবি পাঠিয়েছি দেখেন চ্যাটে।",
      "পুরো সেটটাই কি পাল্টে দিবেন?",
      "নাকি শুধু দুইটা মগ দিবেন?",
      "আমি তো পুরো সেটটাই নতুন চাই।"
    ],
    replies: [
      { text: "জ্বি আপু, পুরো ৬ পিসের নতুন সেটই আপনার কাছে যাবে", label: "ফুল সেট রিপ্লেসমেন্ট", next: getStep5() },
      { text: "আমরা পুরো বক্সটাই রিপ্লেস করে দিবো", label: "বক্স রিপ্লেস", next: getStep5() }
    ]
  };
}

function getStep5(): TreeScenarioNode {
  return {
    customer: [
      "পেমেন্ট তো আমি ডেলিভারি ম্যানকে দিয়ে দিয়েছি।",
      "আমাকে কি আবার কোনো টাকা দিতে হবে?",
      "নতুন করে কি অর্ডার করতে হবে?"
    ],
    replies: [
      { text: "না আপু, কোনো চার্জ নেই, ফ্রি এক্সচেঞ্জ হবে", label: "ফ্রি এক্সচেঞ্জ", next: getStep6() },
      { text: "আপনার ওল্ড পার্সেলটি দিয়ে দিবেন আর নতুনাটা রেখে দিবেন", label: "বিনিময় হবে", next: getStep6() }
    ]
  };
}

function getStep6(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে। এবার যেন কাঠের বক্সে বা ডাবল প্যাকিং এ পাঠায়।",
      "আবার ভেঙে গেলে কিন্তু আমি আর আপনাদের থেকে নিবো না কিছু।",
      "সকালে ১১টার মধ্যেই পাঠাবেন কিন্তু।"
    ],
    replies: [
      { text: "জ্বি আমরা এক্সট্রা বাবল র‍্যাপ এবং শক্ত কার্টন ব্যবহার করবো", label: "শক্ত কার্টন", next: getStep7() },
      { text: "রাইডারকে বলে দেওয়া হবে যেন সাবধানে হ্যান্ডেল করে", label: "সাবধানতা", next: getStep7() }
    ]
  };
}

function getStep7(): TreeScenarioNode {
  return {
    customer: [
      "ধন্যবাদ ভাই। কাস্টমার কেয়ার থেকে আর কেউ কি কল দিবে?",
      "নাকি আপনার চ্যাটটাই ফাইনাল?",
      "রেফারেন্স নাম্বারটা কি রাখা লাগবে?"
    ],
    replies: [
      { text: "আপনার রেফারেন্স নাম্বার হলো DMG-009, চ্যাটটাই ফাইনাল", label: "রেফারেন্স নম্বর", next: getStep8() },
      { text: "আমি এখনই অর্ডারটি এক্সিকিউট করছি, আর কল প্রয়োজন হবে না", label: "সরাসরি এক্সিকিউট", next: getStep8() }
    ]
  };
}

function getStep8(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে। ধন্যবাদ।",
      "ভালো থাকবেন ভাই।",
      "Chat Ended."
    ],
    replies: [
      { text: "আপনাকেও ধন্যবাদ আপু।", label: "বিদায় ১", next: getStep9() }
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
