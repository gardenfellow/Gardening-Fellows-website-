# Gardening Fellows website

Plain HTML, CSS and JavaScript. No build step. Hosted free on GitHub Pages.

```
index.html        home page (everything on one page)
privacy.html      privacy notice (DRAFT, needs checking)
404.html          page-not-found
css/styles.css    all styling
js/config.js      settings Tommy must confirm (postcodes, form address)
js/main.js        menu, postcode checker, form sending
assets/images/    the photos (see README.txt in that folder)
check.sh          run before launch: finds unfilled placeholders and missing photos
```

## What changed from the mockup (and why)

| Change | Reason |
|---|---|
| Photos are local files, not Squarespace links | The old links stop working when the Squarespace plan is cancelled |
| Day rate "from £150" removed (one-line restore noted in `index.html`) | Not yet decided: per person or per crew, and whether to publish at all |
| "Licensed waste removal", "100% licensed & recycled" removed from the text | Nothing is claimed until Tommy supplies the real registration number (see Credentials box) |
| New "Why you can trust us" box with placeholders | Waste carrier number, insurance and tree qualifications; Tommy says he can show these |
| Owner login link removed | A public link to a finance portal isn't needed; bookmark the portal address instead |
| Postcode checker now matches a list of codes (`js/config.js`) | The old one said "yes" to any postcode starting S, including Barnsley and Chesterfield |
| Real working form with email-me delivery, consent tick box, spam trap, validation | The mockup's form only pretended to send |
| Photo upload box replaced with "WhatsApp your photos" | Free form services don't take file uploads; WhatsApp is how people send photos anyway |
| "How did you hear about us?" added | So you can see what is actually bringing in work |
| Darker green for buttons and backgrounds with white text | The original green was too pale for people with weaker eyesight (fails the 4.5:1 contrast rule) |
| Mobile menu, skip link, privacy page, 404, robots.txt, sitemap.xml | Basics the mockup lacked |
| Title and headline now say "Gardeners & tree work in Sheffield" | Tree work is a high-value search and wasn't mentioned |
| Review button link is a placeholder | Needs the Google Business Profile reviews link |

## Still needs Tommy's confirmation

1. Opening hours (Mon to Sat, 8am to 6pm) in the footer and structured data in `index.html`.
2. The area chips, and the postcode list in `js/config.js`.
3. "Quotes usually same or next day" (appears in the hero, steps and form). Remove if he can't promise it.
4. Day rate: publish or not.
5. Credentials box and privacy notice details.
6. Whether Haleem's review text and the other four reviews are as the customers wrote them.

## Set up the contact form (about 10 minutes)

GitHub Pages can't run server code, so the form posts to a form service that emails Tommy's Gmail.

1. Make a free account at formspree.io (or similar) using Tommy's Gmail address.
2. Create a form; copy its address, e.g. `https://formspree.io/f/abcd1234`.
3. Paste it in two places: `formEndpoint` in `js/config.js`, and `action="..."` on the `<form>` in `index.html`.
4. Send a test enquiry, check it reaches Gmail (and not spam), and note the free plan's monthly submission limit.
5. Optional later: add a second destination (client list sheet) from the form service's integrations.

## Put it on GitHub Pages

1. Create a GitHub repository (e.g. `gardening-fellows-site`). Free Pages needs a public repo, so never put passwords, invoices or customer data in it.
2. Upload this folder's contents so `index.html` is at the top level.
3. Repo Settings, Pages: deploy from branch `main`, folder `/ (root)`.
4. The site appears at `https://<username>.github.io/<repo>/`. Check everything there first. (Note: absolute paths in `404.html` and the canonical/sitemap addresses assume the final custom domain.)
5. Run `bash check.sh` before pointing the real domain at it. It must say READY TO LAUNCH.

## Domain and Squarespace: do it in this order

**Do not cancel Squarespace first.** Tommy believes his domain is with Squarespace, but that's unconfirmed, and his email address may depend on the same settings.

1. **Find out where the domain really is.** In Squarespace: Settings, Domains. It will say whether the domain is registered there or only connected from elsewhere. Also check who it is registered to and the renewal date. If it's registered with Squarespace, cancelling the website plan may not end the domain, and a domain that came free with an annual plan may start being charged separately.
2. **Find out how email works.** Is tommy@gardeningfellows.co.uk Google Workspace, a Squarespace-provided mailbox, or forwarding? Take screenshots of every DNS record (Settings, Domains, DNS settings), especially MX and TXT records. Changing the wrong record can stop Tommy's email.
3. **Keep or move the domain.** Either leave it registered where it is and only change the website records, or transfer it to a registrar Tommy controls (needs an unlock and an authorisation code, and the domain must usually be older than 60 days). Make sure the account is in Tommy's name with his email.
4. **Point the website records at GitHub, leaving mail records alone.** In the DNS settings: for the bare domain, four `A` records to GitHub's Pages addresses; for `www`, a `CNAME` to `<username>.github.io`. Take the current addresses from GitHub's "Configuring a custom domain for GitHub Pages" page rather than from memory. Then add the domain in repo Settings, Pages, and tick "Enforce HTTPS" once it is available. Allow for the change to take up to a day to spread.
5. **Test.** Site loads on both `gardeningfellows.co.uk` and `www`, form works, and send and receive a test email to and from tommy@gardeningfellows.co.uk.
6. **Save what's worth keeping from Squarespace** before cancelling: the original full-size photos, any customer form submissions, and the list of old page addresses (such as the "About 1" and "Reviews 1" pages) so Google doesn't lose them.
7. **Cancel the Squarespace website plan last**, once steps 1 to 6 are done, and check afterwards that the domain and email still work. Confirm the billing end date so no further month is charged by mistake.
8. **Tell Google.** Update the website address on the Google Business Profile, and add the site in Google Search Console (submit `sitemap.xml`).

## Later improvements

- Separate pages for each main service and area (better for Google than one long page).
- Link the Google Business Profile reviews, and add a "leave us a review" link for happy customers.
- Add basic privacy-friendly visitor stats once the site is live.
