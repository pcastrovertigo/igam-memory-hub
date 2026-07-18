DROP POLICY IF EXISTS "Anyone can submit a guestbook entry" ON public.guestbook_entries;

CREATE POLICY "Anyone can submit a validated guestbook entry"
  ON public.guestbook_entries FOR INSERT
  WITH CHECK (
    char_length(name) BETWEEN 2 AND 80
    AND char_length(message) BETWEEN 3 AND 600
    AND (origin IS NULL OR char_length(origin) <= 80)
    AND is_approved = true
  );