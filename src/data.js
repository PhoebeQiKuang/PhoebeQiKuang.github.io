export const projects = [
 ["Generative modeling for synthetic cell transplantation","Braun Lab, Northwestern University","Jul 2026–present","How does a change in a cell’s spatial neighborhood affect gene expression? I study this question through in silico transplantation with Prof. Rosemary I. Braun."],
 ["Active learning for genetic circuit optimization","Mangan Group, Northwestern University","Jan–Apr 2026","I combined variance-based experiment selection with approximate Bayesian computation to calibrate genetic circuit designs in noisy simulations.","https://github.com/Mangan-Group/ActiveLearning-GCAD"],
 ["Robustness of cyanobacterial circadian clocks","Braun Lab, Northwestern University","Sep–Dec 2025","I modeled how growth and protein production affect the period and amplitude of the KaiABC clock."]
];
export const teaching = [
 ["Multiple Integration and Vector Calculus","Northwestern University","Fall 2026","Teaching assistant for MATH 228-2. I led two weekly discussion sections, graded coursework, and held office hours."],
 ["Calculus and Python tutoring","University of Wisconsin–Madison","Feb 2024–May 2025","As an academic tutor, I taught individual and group sessions in Calculus I–III and Python and helped develop calculus course materials."],
 ["Math GEAR","University of Wisconsin–Madison","Summer 2024","As an academic coach, I led group tutoring and mathematics workshops."]
];

export const entryId = title => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
