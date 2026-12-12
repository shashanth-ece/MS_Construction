# M S Construction — Website

A responsive, single-page public website starter for M S Construction. Built with plain HTML, CSS and JavaScript so it is easy to edit in Visual Studio Code and deploy as a static site.

## Files

- `index.html` — page content and sections
- `styles.css` — cinematic charcoal/gold theme, responsive layout and animations
- `script.js` — mobile menu, scroll reveals, year and WhatsApp enquiry form

## Run it on your Mac

1. Download and extract the project ZIP.
2. Open Visual Studio Code.
3. Choose **File → Open Folder** and select the extracted `ms-construction-website` folder.
4. Open `index.html` in a browser. For a smoother development workflow, install the **Live Server** extension in VS Code, right-click `index.html`, then choose **Open with Live Server**.

## Before publishing

1. Replace the temporary `MS` text mark with the official company logo when it is supplied.
2. Replace the illustrated project placeholders with real photos of completed work and accurate project descriptions.
3. Update the company phone number and any confirmed contact details.
4. In `script.js`, replace `91XXXXXXXXXX` in `WHATSAPP_NUMBER` with the business WhatsApp number in international format, digits only. For an Indian number, start with `91` and do not include `+`, spaces or hyphens.
5. Check every service description and business commitment with the owner.
6. Test the website on a phone and computer before deployment.

## Publish with Netlify

This is a static website and can be deployed on Netlify:

1. Create/sign in to a Netlify account.
2. Choose **Add new site → Deploy manually** (the label may vary).
3. Drag the extracted project folder into the deployment area, or connect a Git repository containing these files.
4. Netlify will publish the site and provide a public URL. You can connect a custom domain later.

## Important scope note

This starter is only the public-facing website. It does not yet include customer accounts, a private admin dashboard, worker attendance, project progress tracking, payment records, a database or secure role-based access. Those require a separate backend and database and should be designed as a later phase.
