# MoSave Website

**Save Smarter. Live Better.**

MoSave helps students and roommates track shared spending, test what-if scenarios, and build money skills with Mo, an AI mentor. This repository holds the 3-page marketing website for MoSave, built as my final project for an NYU web design course.

- **Live website:** https://i6.cims.nyu.edu/~ha3349/mosave/
- **Repository:** https://github.com/HossainAahnaf/mosave-website

---

## Summary

The website introduces MoSave and lets visitors try its main ideas without signing up. The home page opens with the tagline and a phone mockup rebuilt in HTML and CSS from my Figma design. Its centerpiece is the what-if simulator: enter your income, rent and savings, pick a scenario like a rent increase or a job loss, and a bar chart shows where your savings would be each month for six months. The chart updates live as you type, using jQuery. The Features page follows two roommates through each part of the app, with a Chat with Mo demo and a quiz. The About page covers why MoSave exists, what it stands for, common questions, what's coming soon, and an early access form. All copy is written for students deciding whether to use MoSave.

**Design choices**

| | |
|---|---|
| **Color** | MoSave's brand colors: Mo Blue `#1E90FF`, Save Green `#00B894` and Soft Navy `#1A2A45`, with Ink `#111827` for text. Two darker shades, Link Blue `#0A66C2` and Deep Green `#00785F`, keep small text and white-on-green buttons easy to read. |
| **Typography** | Montserrat (weights 800 to 900) for headings and the logo; Inter for body text, both from Google Fonts. Heading sizes step down at each media query. |
| **Process** | Started from my Figma mockups of the app's home and insights screens. The balance card, goal bar and transaction list became the phone mockup on the home page. |
| **Layout** | The Bootstrap grid (`row` and `col-*`) for every page section, Flexbox for smaller pieces (chart bars, buttons, chat, panels, footer), Bootstrap's navbar component, and media queries at Bootstrap's breakpoints. |

## Getting Started

No installs or build steps. Download or clone the repository, then open `index.html` in a web browser.

```
git clone https://github.com/HossainAahnaf/mosave-website.git
```

**Website files**

```
index.html       Home: hero, what-if simulator, feature overview, real data
features.html    Features: dashboard, insights, Mo chat, lessons + quiz, online orders
about.html       About: story, beliefs, FAQ, coming soon, early access form
style.css        All website styles, with a comment above each section
script.js        jQuery: simulator, chat, quiz, FAQ and early access form
images/          Favicon
PROMPT_LOG.md    Every prompt used to build the site
FEATURES.md      Component checklist with how each one works
```

**Built with:** HTML, CSS (Flexbox, positioning, media queries, transitions, animations), Bootstrap 5 (grid, navbar, icons), jQuery, Google Fonts. All libraries load from CDNs.

## Full feature list

**Across the site**
- Bootstrap navbar that collapses into a menu button on phones
- Bootstrap grid layouts that stack on smaller screens
- Bootstrap Icons
- Montserrat and Inter from Google Fonts
- Hover transitions on buttons, cards and links
- Media queries at Bootstrap's 991px and 767px breakpoints
- Description meta tags and a favicon on every page

**Home**
- Hero text with a slide-up animation
- Phone mockup of the app dashboard built in HTML and CSS
- What-if simulator (jQuery): five scenarios, live updates while typing, an animated 6-month bar chart, a goal line, and a written result with a weekly savings tip
- Six feature cards with icons
- Federal Reserve statistics with a linked source

**Features**
- Jump links to each section
- Household goals and streak panel
- Monthly savings bars
- Chat with Mo demo with fade-in answers
- Five-step lesson flow and a quiz that raises Financial IQ
- Online orders example

**About**
- Founder note
- "What we believe" principles with icons
- FAQ that opens and closes with jQuery
- Coming soon features
- Early access form with jQuery validation

## Publishing the website

**NYU i6 server.** Use SSH and SCP as below, or drag the same files into `public_html/mosave` with a GUI FTP app like FileZilla or Cyberduck.

```
ssh ha3349@i6.cims.nyu.edu "mkdir -p ~/public_html/mosave"
scp -r index.html features.html about.html style.css script.js images ha3349@i6.cims.nyu.edu:~/public_html/mosave/
ssh ha3349@i6.cims.nyu.edu "chmod -R a+rX ~/public_html/mosave"
```

**GitHub Pages (optional second link).** In the repository, go to Settings > Pages, choose the `main` branch and the `/ (root)` folder, and save.

## Data source

Board of Governors of the Federal Reserve System, [*Economic Well-Being of U.S. Households in 2025*](https://www.federalreserve.gov/publications/2026-economic-well-being-of-us-households-in-2025-executive-summary.htm), May 2026.
