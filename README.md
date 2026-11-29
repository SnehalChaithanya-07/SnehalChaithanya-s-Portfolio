# Serla Snehal Chaithanya — Portfolio

Personal portfolio showcasing work across **AI / Machine Learning & Computer Vision** and **Full-Stack Software Development**.

## Tech Stack

- **Markup & Styling:** HTML5, Bootstrap 5, Custom CSS3 (Dark/Light theme variables)
- **Scripting:** Modular JavaScript (ES6+)
- **Icons & Fonts:** Font Awesome 6, Google Fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`)

## Folder Structure

```text
.
├── index.html                  # Main entry page
├── .nojekyll                   # Bypass Jekyll processing on GitHub Pages
├── .gitignore
├── css/
│   ├── variables.css           # Theme color variables (dark & light)
│   ├── base.css                # Typography, buttons, shared layout utilities
│   ├── navbar.css              # Sticky navigation & theme toggle
│   ├── hero.css                # Hero section & capability cards
│   ├── about-skills.css        # About portrait, meta tiles & skills matrix
│   ├── experience-contact.css  # Experience, education, connect cards & footer
│   └── projects.css            # Project filters, cards, and details modal
├── js/
│   ├── main.js                 # App entry point
│   ├── data/
│   │   └── projects.js         # Project metadata and modal media
│   └── features/
│       ├── theme.js            # Dark/light theme toggle
│       ├── projectFilter.js    # Category filtering
│       ├── projectModal.js     # Project details modal & carousel
│       └── contact.js          # Email copy & footer year
└── images/
    ├── profile.jpg
    ├── iith-cv/                # IIT Hyderabad Computer Vision outputs
    └── projects/               # Project screenshots & visuals
```

## Run Locally

Open `index.html` directly in a browser, or run a local static server:

```bash
python -m http.server 3000
```

Then visit `http://localhost:3000`.

## Deploy on GitHub Pages

1. Push this repository to GitHub on the `main` branch.
2. Go to **Settings → Pages → Build and deployment**.
3. Set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
