# Week 6 Fixture: Homepage and Form Confirmation

This folder holds the starting files for the Week 6 form assignment:

- [`index.html`](index.html) — A simple homepage for **Juniper Ridge Home Repair** that links to
  `quote.html`, the form page you will build.
- [`form-confirmation.js`](form-confirmation.js) — A small script that shows your thank-you dialog
  and lists what your form would have sent to a server. You don't need to edit it.

## How to Use This Fixture

1. Scaffold your `projects/week6` workspace from the repo root using `npm run weekly:create week6`.
2. Copy `examples/week6/index.html` into `projects/week6/index.html`.
3. Copy `examples/week6/form-confirmation.js` into `projects/week6/src/scripts/form-confirmation.js`
   (create the `scripts` folder).
4. Build your form in `projects/week6/quote.html`, inside `<main>`. Give every field a `name`. (The
   list of fields the form needs will be added to this folder with the Week 6 assignment.)
5. Add this script tag inside the `<head>` of `quote.html`:

   ```html
   <script type="module" src="./src/scripts/form-confirmation.js"></script>
   ```

6. Add this dialog to `quote.html`, just before `</body>`. Rewrite the message for the business and
   style the dialog and the list. Keep the two `id`s, because the script looks for them:

   ```html
   <dialog id="form-confirmation" aria-labelledby="confirmation-title">
     <h2 id="confirmation-title">Thank you for contacting us</h2>
     <p>We'll get back to you within one business day.</p>

     <h3>What you sent</h3>
     <dl id="submitted-fields"></dl>

     <form method="dialog">
       <button type="submit">Close</button>
     </form>
   </dialog>
   ```

## What the Script Does

The browser checks your validation rules first, so the dialog only opens once the form is valid. The
list shows each field's raw `name` and value, which is what a server would receive. If something you
filled in is missing, check these first:

- A field without a `name` is never sent.
- An unchecked checkbox isn't sent at all.
- Radio buttons and selects send their `value`, which can differ from the label people see.

Nothing leaves the browser. You can reuse this script for your final project's form, but a real site
would need a form service or a server there.

## Test It with a Real Person

Use the same steps as your Week 4 usability test, for about 10 minutes. Start your tester on the
homepage and watch without helping:

- Can they find the form?
- Can they submit it successfully?
