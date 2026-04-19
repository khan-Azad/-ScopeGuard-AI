export type ProfileRow = {
  id: string;
  email: string;
  full_name: string | null;
  plan: "free" | "pro" | "agency";
  paddle_customer_id: string | null;
  paddle_subscription_id: string | null;
  checks_this_month: number | null;
  checks_limit: number | null;
};

export type ScopeCheckRow = {
  id: string;
  client_message: string;
  verdict: string;
  confidence: number;
  created_at: string;
};
