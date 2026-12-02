export type FreePoint = { title: string; roast: string };

export type ActionableFix = {
  area: string; // 'Above the Fold', 'Social Proof', ...
  problem: string;
  exact_fix: string;
};

export type PaidSolution = {
  rewritten_hero: { headline: string; subheadline: string; cta_button: string };
  value_props: [string, string, string];
  actionable_fixes: ActionableFix[]; // aniq 7 ta
};

export type RoastAIData = {
  score: number; // 1.0 – 10.0
  score_label: string;
  savage_summary: string; // max 2 gap
  free_points: FreePoint[]; // 3 ta
  paid_solution: PaidSolution;
};

// Klientga keladigan shakl (is_paid=false bo'lsa paid_solution = null)
export type RoastPublic = {
  id: string;
  url: string;
  screenshot_url: string | null;
  score: number;
  score_label: string;
  savage_summary: string;
  free_points: FreePoint[];
  is_paid: boolean;
  paid_solution: PaidSolution | null;
};
