# Hawkes Electrical Services — editable page files

## Start here

1. Extract the ZIP first.
2. Double-click `Hawkes_Electrical.code-workspace` to open the project in VS Code,
   or use **File → Open Folder** and select `hawkes-electrical-signature`.
3. In the Explorer panel on the left, click the page you want to edit:

| Page in the website | File to click |
| --- | --- |
| Home | `index.html` |
| Domestic | `domestic.html` |
| Commercial | `commercial.html` |
| Who we are | `who-we-are.html` |
| Contact | `contact.html` |

Each page contains its words directly in readable HTML. Section comments identify
the hero, introductions, services, team, reviews and contact details. In VS Code,
use the folding controls beside the line numbers to collapse sections while you work.

Edit the words between the tags. For example:

```html
<p>
  These are the words shown on the website. Replace them with your own wording.
</p>
```

Press **Ctrl+S** to save. Open `index.html` in Chrome or Edge, then refresh the
browser after saving changes. The links in the website open the other page files.

The homepage has two compact service lists and pop-up descriptions. The full
Domestic page is in `domestic.html`; its twelve services are each labelled in the
code. Shared header and footer words are repeated in each page file.


## Files

| File | What to edit |
| --- | --- |
| `index.html` | Homepage, side-by-side domestic and commercial services, pop-up descriptions and review strip |
| `domestic.html` | All twelve services, complete descriptions and Common Questions |
| `commercial.html` | Eight commercial sectors with image pop-ups, followed by the concise capability list |
| `who-we-are.html` | Company introduction, commitment and all five team profiles |
| `contact.html` | Enquiry fields, office, telephone, email and coverage |
| `assets/css/styles.css` | Colours, typography, spacing and responsive layouts |
| `assets/js/main.js` | Mobile navigation, service pop-ups and contact form behaviour |
| `assets/images/` | Brand images, accreditation marks and illustrative imagery |
| `assets/fonts/` | Local fonts, with the original open font licences in `licenses/` |

The HTML files have comments marking the main sections. Text is written directly
in the HTML so it is easy to find and edit. The homepage service pop-ups use
`<template>` elements; the full domestic page has the same service information in
expandable `<details>` sections. Update both places when changing a service.

## Content carried across

- Twelve domestic services, including their introductions, scope and “Why Hawkes” text.
- Nine commercial capabilities and eight commercial sectors.
- Full Declan and Becky biographies and their personal notes.
- Steven Chilley, Chloe Laurence and Dom Karczewski with their supplied roles.
- Six FAQs and the supplied rating breakdown in a compact sage-green review strip.
- Company number, VAT number, NICEIC registration and accreditation information.

The supplied company details identify the office as **Enterprise House, Wrest
Park, Silsoe, Bedfordshire, MK45 4HS**. This address and Silsoe location are used
in the Registered office details and legal footer. The closing Let's talk sections
contain only the telephone and email address.

## Editing the revised sections

- The homepage list buttons use `data-service` values. Each matches a labelled
  `<template>` further down the same section. Edit that template to change the
  corresponding pop-up.
- Domestic pop-up text on Home and the full domestic page are separate editable
  copies. Update both when changing a domestic service.
- The commercial sector + buttons open templates near the end of the sectors
  section in `commercial.html`. Each includes its own image, heading, description
  and enquiry link.
- Sector images are `assets/images/sector-food.webp`, `sector-education.webp`,
  `sector-office.webp`, `sector-health.webp`, `sector-aviation.webp`,
  `sector-industrial.webp`, `sector-data.webp` and `sector-retail.webp`.
  Replace a file with another WebP using the same filename, or change its `src`
  in the corresponding HTML template.
- Shared revision styles are labelled at the end of `assets/css/styles.css`.
- Review scores are repeated in the review strip on each page where it appears.
  The figures retain the supplied snapshot date and are directly editable in HTML.

## Enquiries

The form validates the supplied fields and prepares a real email draft addressed
to `info@hawkeselectrical.com`. The visitor then reviews and sends it using their
email app. They can also copy the enquiry text. It does not pretend to send,
submit to a server or save enquiries in browser storage.

To accept enquiries directly through the website without an email app, connect a
form service or backend when hosting is configured. That connection is not part
of this local source package.

## Images and publication notes

- The approved Signature wordmark is used in the header and footer. The logo PNG
  and accreditation images from the attachment are also retained in the images folder.
- The architectural hero imagery is retained from the Signature design. Eight
  new representative sector images were generated in a consistent natural
  photographic style. These are not photographs of completed Hawkes projects.
  Image production notes are in `IMAGE-NOTES.txt`.
- No team portraits or client logos were supplied. Initials are used for the
  team, and no client company names or logos have been invented.
- Review figures are the supplied **22 November 2026** snapshot,
  not a live feed. Their date is shown on the site.
- Privacy policy, terms and the accessibility statement were not supplied as
  finished documents. They have not been invented or presented as working legal
  links. Add the approved documents before publishing.
- Set the final domain, canonical URLs and any analytics or form integration
  when the hosting and domain are ready.

This package has not been published or connected to GitHub or hosting.
