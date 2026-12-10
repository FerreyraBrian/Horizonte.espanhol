# Oral submissions on Netlify

The speaking activity keeps each recording on the student's device while it is
being reviewed. Selecting **Enviar para avaliação** uploads the WAV file and
lesson/student metadata through the `speaking-submissions` Netlify Form.

## Netlify setup

1. In the Netlify site dashboard, enable **Forms > Form detection**.
2. Deploy the frontend after enabling detection so Netlify scans the hidden
   form in `index.html`.
3. Open **Forms > speaking-submissions > Submissions** to review uploaded
   recordings and their student/lesson details.
4. Test submission from the deployed site or a Netlify Deploy Preview. Local
   Vite development intentionally does not report a local POST as a successful
   Netlify delivery.

The recorder uploads mono WAV audio for reliable browser playback. Netlify
Forms limits the total upload request to 8 MB; the UI rejects recordings larger
than 7 MiB to leave room for form metadata. Failed submissions remain available
locally so the student can retry.

Voice recordings are personal data. Restrict access to the Netlify site and
configure submission retention and notifications according to the school's
privacy policy.
