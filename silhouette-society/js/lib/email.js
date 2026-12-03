/* Email sign-up stub. No data leaves the browser yet.
   Later: send to a Netlify Function (or Next.js API route) that adds the
   profile to Klaviyo. Only subscribe to marketing if marketingConsent is true. */
window.SS = window.SS || {};
window.SS.email = {
  submit: function (email, marketingConsent, answers) {
    // TODO(Klaviyo): POST { email, marketingConsent, answers } to /api/subscribe
    window.SS.track("email_submitted", { marketing_consent: !!marketingConsent });
    return Promise.resolve({ ok: true });
  }
};
