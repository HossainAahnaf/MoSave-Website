# Website Features

Each component of the MoSave website, checked off when finished, with a short note on how it works. (The full app in `frontend/` and `backend/` is documented in `README.md`.)

## Site-wide

- [x] **Bootstrap setup.** Bootstrap 5, Bootstrap Icons and jQuery load from CDNs. `style.css` loads after Bootstrap so my styles customize it.
- [x] **Bootstrap navbar.** The navy header uses Bootstrap's `navbar` component. On phones the links fold into a menu button that Bootstrap opens and closes. Link colors, the green hover and the green underline on the current page come from my own selectors in `style.css`.
- [x] **Bootstrap grid layouts.** Every page section uses `row` and `col-*` classes (for example `col-lg-7` and `col-lg-5` in the hero), so columns stack automatically on smaller screens.
- [x] **Brand colors.** Mo Blue, Save Green and Soft Navy from the original brand kit, written as hex values. The palette is listed in a comment at the top of `style.css`.
- [x] **Fonts.** Montserrat (headings, logo) and Inter (body text) from Google Fonts.
- [x] **Media queries.** At Bootstrap's `lg` (991px) and `md` (767px) breakpoints: smaller headings, a straightened phone mockup, and a tighter chart.
- [x] **Meta tags and favicon.** Each page has a description meta tag and the MoSave favicon.
- [x] **Footer.** Flexbox row with the logo and links, plus a full-width line of small print.

## Home (`index.html`)

- [x] **Hero.** The text slides up on load using a CSS `@keyframes` animation.
- [x] **Phone mockup.** My Figma dashboard rebuilt in HTML and CSS: a navy border with rounded corners as the phone frame, a balance card with a progress bar, and Flexbox transaction rows (`justify-content: space-between`). Tilted with `transform: rotate`.
- [x] **What-if simulator (jQuery).** jQuery reads the inputs with `.val()`, then a `for` loop runs through six months. Each month it applies the scenario, subtracts rent and other costs from income, and adds what's left to savings, storing every balance in an array. A second loop finds the tallest value. A third uses `.animate()` to grow each bar to its percentage of the tallest, `.text()` to update the labels, and `.css()` to turn bars green once they pass the goal. It runs on `.click()` (button), `.keyup()` (typing) and `.change()` (scenario). The inputs sit two per row using a Bootstrap grid inside the form.
- [x] **Bar chart layout.** Seven bars in a Flexbox row with `align-items: flex-end` and `flex-grow: 1`. The dashed goal line is `position: absolute` inside the `position: relative` chart. On phones, a media query hides the word "Month" so the labels fit on one line.
- [x] **Feature overview.** Six cards in a Bootstrap grid (`col-md-6 col-lg-4`), each with a Bootstrap Icon and a shadow on hover.
- [x] **Real data.** Two statistics from the Federal Reserve's *Economic Well-Being of U.S. Households in 2025*, with the source opening in a new tab.

## Features (`features.html`)

- [x] **Intro and jump links.** Introduces Amy and Malik, the roommates used in every example, plus pill-shaped links to each section.
- [x] **Alternating rows.** On large screens, every other section puts the text on the right using Bootstrap's `order-lg-1` and `order-lg-2` classes.
- [x] **Household goals panel.** Goals and streak for the demo household, Independence House, from the app's sample data.
- [x] **Monthly savings bars.** Flexbox rows: fixed-width name, a bar that grows to fill the space, and the amount.
- [x] **Chat with Mo (jQuery).** Mo's replies are stored in a JavaScript object. Clicking a question shows it with `.show()`, and Mo's answer appears with `.fadeIn()`.
- [x] **Lesson steps and quiz (jQuery).** A numbered list of the app's lesson flow. Quiz: wrong answers turn red with `.css()`, and the right answer turns green and fades in the new Financial IQ score.
- [x] **Online orders.** A sample receipt showing the order total being added to the household's expenses.

## About (`about.html`)

- [x] **About and founder note.** Bootstrap grid with a check-list (`::before` checkmarks) and a short note from me.
- [x] **What we believe.** Three principles in a Bootstrap grid (`col-md-4`), each with a Bootstrap Icon.
- [x] **Questions (FAQ, jQuery).** Each question is a button. Clicking it runs `.slideToggle()` on the answer right after it and toggles an `open` class, which rotates the plus sign into an X with a CSS transition.
- [x] **Coming soon.** Three upcoming features in light green boxes with a green top border.
- [x] **Contact form (jQuery).** On `.click()`, `if/else` checks for an empty name or an email without "@" and "." and shows a red message. Otherwise it shows a green thank-you and clears the fields with `.val('')`.

## Quality checks

- [x] All three pages pass `html-validate` with zero errors.
- [x] No sideways scrolling at 390px (phone) or 1366px (laptop).
- [x] All five scenarios, typing in the simulator, the chat, the quiz and every form state were tested. No JavaScript errors.
