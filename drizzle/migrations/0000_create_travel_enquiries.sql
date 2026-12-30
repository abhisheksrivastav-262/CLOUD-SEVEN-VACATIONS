CREATE TABLE public.travel_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  destination text NOT NULL,
  travel_date date,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.travel_enquiries TO service_role;
ALTER TABLE public.travel_enquiries ENABLE ROW LEVEL SECURITY;