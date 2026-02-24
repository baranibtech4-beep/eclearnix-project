
-- Create storage bucket for event cover images
INSERT INTO storage.buckets (id, name, public) VALUES ('event-covers', 'event-covers', true);

-- Allow anyone to view event cover images
CREATE POLICY "Event covers are publicly viewable"
ON storage.objects FOR SELECT
USING (bucket_id = 'event-covers');

-- Allow authenticated users to upload event covers
CREATE POLICY "Authenticated users can upload event covers"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'event-covers' AND auth.uid() IS NOT NULL);

-- Allow users to update their own uploads
CREATE POLICY "Users can update own event covers"
ON storage.objects FOR UPDATE
USING (bucket_id = 'event-covers' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Allow users to delete their own uploads
CREATE POLICY "Users can delete own event covers"
ON storage.objects FOR DELETE
USING (bucket_id = 'event-covers' AND auth.uid()::text = (storage.foldername(name))[1]);
