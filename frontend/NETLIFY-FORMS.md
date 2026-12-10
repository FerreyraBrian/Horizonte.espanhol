# Netlify forms

This setup covers the landing forms and the separate student contact page:

- `consulta-directa` for contact requests
- `pre-inscricao-intensivao-verao-2027` for summer course pre-registrations
- `registro-juego` for level assessment registrations
- `contato-aluno` for messages from `/contact`

The summer pre-registration includes the student's name, WhatsApp, email, level,
goals, preferred shift, three preferred weekdays, consent, course and start date,
plus UTM and referral information. The landing contact request and level
assessment forms include their submitted fields and attribution data.

The `horizonte-espanhol` Netlify project currently has **Form detection**
enabled and an email notification to `horizonteespanhol@gmail.com` for new
submissions from **any form**. That notification covers all three landing
forms and the `/contact` form above. The project also detects
`speaking-submissions`, a platform form, so its submissions are sent to the
same inbox as well.

Netlify stores submissions in the site's Forms area as well as sending enabled
notifications. The forms include an email field so replies can go directly to
the person who submitted the contact request, pre-registration or assessment.
The footer's email link also opens a message addressed to
`horizonteespanhol@gmail.com`. On localhost, forms show a preview instead of
claiming that an email was sent. The `/contact` form records its local student
activity only after Netlify accepts the published-site submission.

Form notification recipients are managed in the Netlify dashboard, not in the
React form code. If the recipient or site changes, update **Forms >
Submission notifications** for the deployed project and verify delivery with
test submissions through each form.
