import { CustomerProfile, TreeScenarioNode } from './types';

export const tamanna_akter: CustomerProfile = {
  id: "tamanna-092",
  name: "Tamanna Akter",
  phone: "01344665511",
  initials: "TA",
  color: "bg-pink-400",
  orderHistory: [
    { id: "ORD-092", status: "Delivered", date: "2024-04-26", items: ["Makeup Brush Pro Set"], total: "৳১৮৫০" }
  ],
  issueType: "Damage",
  mood: "frustrated",
  tailMessage: "ব্রাশের লোম সব উঠে যাচ্ছে ভাই!",
  tree: {
    customer: [
      "হ্যালো। আমি আপনাদের থেকে প্রিমিয়াম মেকআপ ব্রাশের সেটটা নিলাম আজ দুপুরে।",
      "একবার মুখ মুছতেই কয়েকটা ব্রাশের লোম একদম উঠে আসছে।" ,
      "বক্সটা দেখতে অনেক লাক্সারি কিন্তু ব্রাশের কোয়ালিটি খুবই বাজে।" ,
      "আমি কি এটার রিপ্লেসমেন্ট পাবো নাকি টাকা নষ্ট হলো?"
    ],
    replies: [
      { text: "দুঃখিত আপু, প্রথমবার ইউজ এ সামান্য লিন্ট ঝরতে পারে। ধুয়ে দেখবেন কি?", label: "লিন্ট ঝরা গাইড", next: getStep2() },
      { text: "অত্যন্ত দুঃখিত, মেবি গ্লু এর সমস্যা থাকতে পারে। বদলে দিচ্ছি আমরা।", label: "এক্সচেঞ্জ কনফার্ম", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "ধোয়ার পর যদি সব উঠে যায়? তবে তো আর বদলে দিবেন না।" ,
      "এই ব্রাশগুলো কি অরিজিনাল ইউএসএ ব্র্যান্ড? জাস্ট ১ বারেই এমন হওয়া তো অস্বাভাবিক।" ,
      "কাল সকালে কি আপনি রাইডার পাঠাবেন উত্তরায়?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি আপু এটি চাইনিজ ব্র্যান্ড এর হাই কোয়ালিটি কপি। কাল ১০টার মধ্যে এক্সচেঞ্জ হবে।", label: "ব্র্যান্ড ক্লারিফাই ও এক্সচেঞ্জ", next: getStep3() },
      { text: "আপনি চাইলে আমরা পুরো টাকাটা বিকাশে রিফান্ড করে দিতে পারি।", label: "রিফান্ড অপশন", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "রিফান্ড লাগবে না বদলে দিলেই হবে যদি পরেরটা ভালো হয়।" ,
      "রাইডার আসার আগে কল দিতে বোলায়েন।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু রাইডার অবশ্যই কল দিবে। আবারো অনেক দুঃখিত। ধন্যবাদ।", label: "রাইডার কল আশ্বাস", next: getStep4() }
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
