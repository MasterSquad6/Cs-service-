import { CustomerProfile, TreeScenarioNode } from './types';

export const shahidul_islam: CustomerProfile = {
  id: "shahidul-020",
  name: "Shahidul Islam",
  phone: "01855667799",
  initials: "SI",
  color: "bg-slate-600",
  orderHistory: [
    { id: "ORD-020", status: "Stock Out", date: "2024-04-22", items: ["Bluetooth Speaker S8"], total: "৳২৫০০" }
  ],
  issueType: "Stock Out",
  mood: "neutral",
  tailMessage: "ধন্যবাদ ভাই সমাধান পাবো আশা করি।",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। আমি একটা ব্লুটুথ স্পিকার অর্ডার করেছিলাম S8 মডেলের।",
      "আজকে দেখলাম ওটা স্টকে নাই দেখাচ্ছে।",
      "আমি তো মেহমানদের মিউজিক শোনার জন্য এটা নিয়েছিলাম।",
      "এখন আমি কি করতে পারি একটু বলবেন?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই, অনেকগুলো অর্ডার একসাথে আসায় স্টক শেষ হয়ে গেছে", label: "অর্ডার লোড স্টক আউট", next: getStep2() },
      { text: "আসলে আইটেমটি আমাদের সাপ্লাইয়ার থেকে আসতে দেরি হচ্ছে", label: "সাপ্লাইয়ার ডিলে সাপোর্ট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "তাহলে ওটা কি আর আসবে স্টকে? আমি কি ৩ দিন ওয়েট করলে পাবো?",
      "নাকি অন্য কোনো কালার এভেইলেবল আছে?",
      "আমি ব্ল্যাক টা চেয়েছিলাম।"
    ],
    replies: [
      { text: "৩ দিন না ভাই, অন্তত ৭ দিন লাগবে ব্ল্যাক টা আসতে", label: "৭ দিন লাগবে ব্ল্যাক", next: getStep3() },
      { text: "বর্তমানে গোল্ডেন আর সিলভার কালার টা স্টকে আছে", label: "গোল্ডেন/সিলভার আছে", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "সিলভার কালার টার ছবি কি একটু দেওয়া যাবে?",
      "ওটা দেখতে কেমন হবে আমি ঠিক বুঝতে পারছি না।",
      "সাউন্ড কোয়ালিটি কি এক থাকবে?"
    ],
    replies: [
      { text: "সাউন্ড কোয়ালিটি একদম সেম, আমি ছবি দিচ্ছি চ্যাটে", label: "ছবি দিচ্ছি চ্যাটে", next: getStep4() },
      { text: "সিলভার কালার টা আমাদের অনেক প্রিমিয়াম দেখায়", label: "প্রিমিয়াম সিলভার সাপোর্ট", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "হ্যাঁ ছবিটা দেখলাম। সিলভার টাও খারাপ না।",
      "আমি কি এইটা নিলে কোনো ডিসকাউন্ট পাবো?",
      "আপনাদের তো আমার দেরি করিয়ে দিলেন অনেক।"
    ],
    replies: [
      { text: "অবশ্যই ভাই, আপনি ৩০০ টাকা ফ্ল্যাট ডিসকাউন্ট পাবেন", label: "৳৩০০ ডিসকাউন্ট অফার", next: getStep5() },
      { text: "আমরা আপনাকে কমপ্লিমেন্টারি কেস ফ্রি দিবো এই অর্ডারে", label: "ফ্রি কেস গিফট", next: getStep5() }
    ]
  };
}

function getStep5(): TreeScenarioNode {
  return {
    customer: [
      "কেস দিলে তো ভালোই। আমি সিলভার টাই নিয়ে নেই।",
      "বাকি টাকা কি রিফান্ড করা যাবে?",
      "আমি তো অলরেডি পেমেন্ট করেছি ২৫০০ টাকা।"
    ],
    replies: [
      { text: "জ্বি আপনার ৩০০ টাকা আমরা ওয়ালেটে রেখে দিবো পরবর্তী অর্ডারের জন্য", label: "ওয়ালেট রিফান্ড সাপোর্ট", next: getStep6() },
      { text: "আমি এখনই ৩০০ টাকা আপনার বিকাশে রিফান্ড করে দিচ্ছি", label: "বিকাশ রিফান্ড সাপোর্ট", next: getStep6() }
    ]
  };
}

function getStep6(): TreeScenarioNode {
  return {
    customer: [
      "বিকাশেই দিয়ে দিয়েন। নাম্বার ওইটাই যেটা ফোনে আছে।",
      "কবে ডেলিভারি দিবেন তাহলে?",
      "কালকের মধ্যে পাওয়া যাবে কি?"
    ],
    replies: [
      { text: "কাল বিকেলের মধ্যে পৌঁছে যাবে ডিরেক্ট রাইডার টিমে", label: "কাল বিকেলে ডেলিভারি", next: getStep7() },
      { text: "২ দিনের মধ্যে ঢাকার মধ্যে পৌঁছে যাবে রেডএক্স দিয়ে", label: "২ দিনে রেডএক্স সাপোর্ট", next: getStep7() }
    ]
  };
}

function getStep7(): TreeScenarioNode {
  return {
    customer: [
      "ধন্যবাদ ভাই সাহায্যের জন্য। ভালো থাকবেন ভাই।",
      "আসসালামু আলাইকুম।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই। শুভ দিন।", label: "বিদায় ১", next: getStep8() }
    ]
  };
}

function getStep8(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ভাই।",
      "Chat Ended."
    ],
    replies: []
  };
}
