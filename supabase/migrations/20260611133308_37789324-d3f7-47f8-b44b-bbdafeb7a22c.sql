CREATE TABLE public.guestbook_entries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 2 AND 80),
  origin TEXT CHECK (char_length(origin) <= 80),
  message TEXT NOT NULL CHECK (char_length(message) BETWEEN 3 AND 600),
  is_approved BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.guestbook_entries TO anon;
GRANT SELECT, INSERT ON public.guestbook_entries TO authenticated;
GRANT ALL ON public.guestbook_entries TO service_role;

ALTER TABLE public.guestbook_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read approved guestbook entries"
  ON public.guestbook_entries FOR SELECT
  USING (is_approved = true);

CREATE POLICY "Anyone can submit a guestbook entry"
  ON public.guestbook_entries FOR INSERT
  WITH CHECK (true);

CREATE INDEX guestbook_entries_created_at_idx ON public.guestbook_entries (created_at DESC);