import { CustomerProfile, Order, TreeReply, TreeScenarioNode } from './profiles/types';

// Dynamic Import for Profiles
const modules = import.meta.glob('./profiles/*.ts', { eager: true });

// Extracting profiles from modules
export const CUSTOMER_PROFILES: CustomerProfile[] = Object.entries(modules)
  .filter(([path]) => !path.endsWith('types.ts')) // Ignore types file
  .map(([path, module]: [string, any]) => {
     // Find the first exported object that looks like a profile
     const exports = Object.values(module);
     const profile = exports.find((ex: any) => ex && typeof ex === 'object' && 'id' in ex) as CustomerProfile;
     if (!profile) console.warn(`Profile discovery: No valid profile exported in ${path}`);
     return profile;
  })
  .filter(Boolean);

if (CUSTOMER_PROFILES.length === 0) {
  console.error("CRITICAL: Customer profiles could not be loaded via glob! Current modules keys:", Object.keys(modules));
}

console.log(`Customer Discovery: Found ${CUSTOMER_PROFILES.length} profiles:`, CUSTOMER_PROFILES.map(p => p.name));

export type { CustomerProfile, Order, TreeReply, TreeScenarioNode };
