/** Fictional starting material, not a prescribed experiment data model. */
export const studioNorth = {
  name: 'Studio North',
  context: 'A small software studio balancing existing customers with new opportunities. Development capacity is limited.',
  products: [
    { name: 'Atlas', stage: 'Established', intentions: ['Release the new version', 'Explore international markets'], commitment: 'The next release is underway.', uncertainty: 'International demand is untested.', decision: 'Balance release work against market research.' },
    { name: 'Bloom', stage: 'Emerging', intentions: ['Test with five potential customers', 'Explore paid functionality'], commitment: 'Customer conversations are the next step.', uncertainty: 'Willingness to pay is unknown.', decision: 'Use feedback to decide whether to pursue paid features.' },
    { name: 'Orbit', stage: 'Existing', intentions: ['Simplify onboarding', 'Investigate customer feedback'], commitment: 'Support for existing customers continues.', uncertainty: 'The main source of onboarding friction is unclear.', decision: 'Choose improvements after reviewing feedback.' },
    { name: 'Ember', stage: 'Opportunity', intentions: ['Investigate customer demand', 'Determine whether further investment is justified'], commitment: 'No development is committed.', uncertainty: 'Customer demand is unproven.', decision: 'Continue discovery or pause the opportunity.' },
  ],
} as const
