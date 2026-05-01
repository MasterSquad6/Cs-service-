import { SimulationState, LANGUAGE_LEVELS, WAIT_MESSAGES, DELAYED_EXCUSES, OPENER_POOLS } from './simulationData';
import { CustomerProfile } from './customers';

/**
 * Core simulation engine to generate human-like responses
 */

export function extractKeywords(adminMsg: string): string[] {
  const keywords: string[] = [];
  const lowerMsg = adminMsg.toLowerCase();

  // Extraction rules
  if (/\d+\s*(দিন|din)/i.test(lowerMsg)) {
    const match = lowerMsg.match(/(\d+)\s*(দিন|din)/i);
    if (match) keywords.push(`promisedDays:${match[1]}`);
  }
  if (/(tracking|trk|id|number)/i.test(lowerMsg)) {
    keywords.push('tracking');
  }
  if (lowerMsg.includes('sorry') || lowerMsg.includes('দুঃখিত')) {
    keywords.push('sorry');
  }
  if (lowerMsg.includes('check korchi') || lowerMsg.includes('চেক করছি') || lowerMsg.includes('wait koren')) {
    keywords.push('checking');
  }
  if (lowerMsg.includes('manager') || lowerMsg.includes('বড় বাবু')) {
    keywords.push('manager');
  }
  if (lowerMsg.includes('delivered') || lowerMsg.includes('পেয়েছেন')) {
    keywords.push('delivered_claim');
  }
  if (/\d+/.test(lowerMsg)) {
    const match = lowerMsg.match(/\d+/);
    if (match) keywords.push(`amount_claim:${match[0]}`);
  }

  return keywords;
}

export function generateResponse(
  adminMsg: string, 
  state: SimulationState, 
  profile: CustomerProfile,
  isOpener: boolean = false
): string[] {
  // Use Tree scenario if available (managed in Chat.tsx, but here for compatibility)
  
  let responses: string[] = [];
  const keywords = extractKeywords(adminMsg);
  
  // Update state memory
  keywords.forEach(kw => {
    if (kw.startsWith('promisedDays:')) {
      state.memory.promisedDays = kw.split(':')[1];
    }
  });

  // Frustration logic
  let frustrationInc = 5;
  if (keywords.includes('checking')) frustrationInc = 10;
  if (keywords.includes('sorry')) frustrationInc = -5;
  state.frustrationLevel = Math.min(100, Math.max(0, state.frustrationLevel + frustrationInc));

  // Default simulation logic for non-tree or fallback cases
  if (responses.length === 0) {
    if (keywords.includes('delivered_claim') && state.orderFacts.status !== 'Delivered') {
      responses.push(Math.random() > 0.5 
        ? "bhai delivered show korche na amar kache??" 
        : `tracking e to ${state.orderFacts.status.toLowerCase()} ache, kothay delivered?`);
    } else if (keywords.some(k => k.startsWith('amount_claim:'))) {
      const claimedIndex = keywords.findIndex(k => k.startsWith('amount_claim:'));
      const claimedAmount = parseInt(keywords[claimedIndex].split(':')[1]);
      if (Math.abs(claimedAmount - state.orderFacts.amountPaid) > 100) {
        responses.push(`bhai ami ${state.orderFacts.amountPaid} taka diyesilam, apni ki bolen?`);
      }
    }
  }

  // 2. Keyword specific reactions
  if (responses.length === 0) {
    if (keywords.includes('tracking')) {
      responses.push(Math.random() > 0.5 ? "ok dekhchi" : "pathao app e show korche na");
    } else if (keywords.includes('sorry')) {
      responses.push(state.frustrationLevel > 60 ? "sorry diye hbe na, jinish den" : "np, just jaldi den");
    } else if (keywords.includes('checking')) {
      responses.push(state.frustrationLevel > 60 ? "age o same bollei check korchi" : "koto time lagbe?");
    } else if (keywords.includes('manager')) {
      responses.push("ok manager kobe call dibe?");
    }
  }

  // 3. Fallback to Frustration Pools or Promised References
  if (responses.length === 0) {
    // 30% chance to reference promise
    if (state.memory.promisedDays && Math.random() > 0.7) {
      responses.push(Math.random() > 0.5 
        ? `age ${state.memory.promisedDays} din bolsilen, ekhono ashe nai`
        : `${state.memory.promisedDays} din er kotha bolsilen kintu...`);
    } else {
      let pool = LANGUAGE_LEVELS.CALM;
      if (state.frustrationLevel > 70) pool = LANGUAGE_LEVELS.ANGRY;
      else if (state.frustrationLevel > 50) pool = LANGUAGE_LEVELS.FRUSTRATED;
      else if (state.frustrationLevel > 30) pool = LANGUAGE_LEVELS.IMPATIENT;

      let reply = pool[Math.floor(Math.random() * pool.length)];
      
      // Duplicate protection
      let attempts = 0;
      while (state.msgHistory.includes(reply) && attempts < 10) {
        reply = pool[Math.floor(Math.random() * pool.length)];
        attempts++;
      }
      responses.push(reply);
    }
  }

  // Burst Pattern Logic
  if (!isOpener && Math.random() < 0.4) {
    if (state.frustrationLevel > 70) {
      // Pattern C
      responses.push("reply den");
      responses.push("hello??");
    } else if (Math.random() > 0.5) {
      // Pattern B
      if (profile.issueType === 'Refund') responses.push("bkash e diben");
      else responses.push("taratari koren");
    }
  }

  // 4. Network Interruption Logic (5% chance once per convo)
  if (!isOpener && !state.hasHadNetworkInterruption && Math.random() < 0.05) {
    state.hasHadNetworkInterruption = true;
    const interruptionMsg = Math.random() > 0.5 ? "net giyechilo." : "connection problem chilo.";
    const resumeMsg = responses.length > 0 ? `${interruptionMsg} ${responses[0]}` : interruptionMsg;
    return [resumeMsg];
  }

  // Typo injection for late night
  const hours = new Date().getHours();
  if (hours >= 23 || hours <= 1) {
    responses = responses.map(r => {
      if (Math.random() > 0.7) {
        return r.replace(/([a-z])\1/g, "$1").replace(/([a-z])/g, (m) => Math.random() > 0.95 ? m + m : m);
      }
      return r;
    });
  }

  // 5. Self-Correction Logic (8% chance)
  if (!isOpener && Math.random() < 0.08 && responses.length > 0) {
    const original = responses[0];
    const correctionTrigger = ["sry", "oops", "vul hoise", "sorry"];
    const trigger = correctionTrigger[Math.floor(Math.random() * correctionTrigger.length)];
    
    // Create a fake wrong version (remove some vowels)
    const wrongVersion = original.replace(/[aeiou]/g, (m) => Math.random() > 0.5 ? '' : m);
    
    return [wrongVersion, `${trigger}, ${original}`];
  }

  return responses;
}

export function getInitialOpener(profile: CustomerProfile): string[] {
  if (profile.tree) {
    const cust = profile.tree.customer;
    return Array.isArray(cust) ? cust : [cust];
  }
  
  const pool = OPENER_POOLS[profile.issueType as keyof typeof OPENER_POOLS] || OPENER_POOLS['Late Delivery'];
  const burst = Math.random() < 0.4;
  
  if (burst) {
    // Pattern A inspired
    return ["bhai", "amar order ta", pool[Math.floor(Math.random() * pool.length)]];
  }
  
  return [pool[Math.floor(Math.random() * pool.length)]];
}

export const RETURNER_POOL = [
  "bhai age bolsilen solve hobe, hoise nai",
  "ami ageo message koresilam, same problem",
  "bhai parcel ekhono ashe ni, age o bolesilam",
  "hello, abar message dilam. order ekhono asheni.",
  "bhai eita ki holo? kotha ekta kiren arekta.",
  "shunen, ageo asha koresilam kintu delivery pai nai."
];

export function getReturningOpener(profile: CustomerProfile): string[] {
  const pool = RETURNER_POOL;
  const reply = pool[Math.floor(Math.random() * pool.length)];
  return ["bhai", reply];
}
