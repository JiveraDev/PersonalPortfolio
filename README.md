# JRIVERA Portfolio

Open `index.html` in a browser. The pages use HTML, custom CSS, vanilla JavaScript, and locally compiled Tailwind CSS. After editing the styles or Tailwind classes, run `npm ci` once and then `npm run build`. The included `portfolio.css` is the generated stylesheet.

## Web-test locally

In PowerShell, start a local test server from the project folder.

```powershell
Set-Location 'C:\Users\loren\PhpstormProjects\Rivera-prot'
python -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000) in Edge or Chrome. Keep the terminal open during testing. Press **Ctrl+C** in that terminal when you finish. You can also open `index.html` directly for a quick preview.

- Use Designs, Workflow, About, Work, and Contact in the sticky navigation. The current section should highlight, and the counter should track the sections you visit in that tab.
- Check that Skills & tools loops from right to left. With reduced motion enabled, scroll the strip manually.
- Open the iPawcus case study. Enlarge a screenshot, close it with **Escape**, and check that focus returns to the screenshot link.
- Switch themes and navigate between both pages. Check the desktop and mobile layouts with the device toolbar in DevTools. Enable reduced motion to check that the site remains usable with motion turned off.

## Portfolio format

1. **Introduction.** Use your full name, the role you want, one sentence about your focus, and a link to your work.
2. **Selected work.** Feature your strongest project first. As you add more, aim for two or three strong projects with one clear screenshot each.
3. **About.** Add a few lines about your background, how you work, and the kind of role or project you want next. List the tools you can discuss comfortably.
4. **Contact.** Add an email address or public profile you want visitors to use. Link your résumé if it helps the people you want to reach.

### Case study format

Use `ipawcus.html` as a starting point for the next project.

| Section | What to add |
| --- | --- |
| Overview | Project name, audience, time frame, and a strong screenshot |
| Challenge | What the audience needed and the constraint that mattered |
| Your role | What you owned, what the team owned, and who collaborated |
| Decisions | Two or three choices you can explain, with an example of what changed along the way |
| Result | What shipped and any verified feedback or metrics you can share |
| Project links | Live site, repository, demo, or credits where applicable |

The layout, visual assets, and branding are transcribed from the Figma Make export in `Downloads\Portfolio Website`. The iPawcus project, screenshots, and tool list come from `PhpstormProjects\Portfolio\Portfolio`. The older draft has no education history, published posts, or public contact details, so the timeline and posts layouts use iPawcus content and the contact details are open. Fill in your contact details and individual iPawcus contributions before sharing the portfolio.

## Prepare it for applications

1. **Pick the title you’re applying for.** For junior front-end roles, put “Junior Front-End Developer” next to your full name. Use it on the site and résumé, with one line on the interfaces you build.
2. **Make your iPawcus contribution clear.** Add your team size, your responsibilities, and two decisions you can explain in an interview. Show a screenshot or iteration for each decision. Add a result you can support, such as what shipped, what a tester struggled with, or what changed after feedback.
3. **Make it easy to follow up.** Add a public email address or LinkedIn link and a one-page PDF résumé. Link a project repository when it’s shareable and include a short setup guide.
4. **Add one contrasting project.** Choose the project that best fits the role before starting a second one. Give each project a demo or a few annotated images.

### Web project to build next

**Campus help desk.** Build a student request form and a staff queue using HTML, CSS, JavaScript, and Tailwind. Let people submit an issue, filter the queue, and move a request from New through In progress to Resolved. Use sample data and browser storage for a working prototype. Show form validation, empty states, mobile layout, and keyboard navigation in the case study. This complements iPawcus by showing you can build an interactive interface on your own.

### Photoshop projects to consider

| Project | Make | Show in your portfolio |
| --- | --- | --- |
| **iPawcus clinic campaign** | Design a clinic poster, a square social post, and a story for a single service such as annual checkups. | One visual direction adapted to three placements. Annotate the typography, photo treatment, and how the booking call to action changes by format. Label it a concept if it’s independent work. |
| **Local product campaign** | Photograph an item you own and make a product hero, a storefront banner, and a social ad. | Original photo beside the finished composite. Show how masks, Smart Objects, shadows, and color adjustments shaped the result. |
| **Photo restoration** | Restore a damaged photo you have permission to use. Repair scratches, recover contrast, and make an optional color version. | Before and after at the same crop, plus close-ups that show the repair work. Explain a detail you chose to preserve. |

For a front-end application, feature the web projects first. For a design application, add the strongest Photoshop campaign as a full project and include process images alongside the finished work.
