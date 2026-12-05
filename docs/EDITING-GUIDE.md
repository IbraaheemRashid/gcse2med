# How to change the GCSE2MED website

You do not need to install anything or know how to code. Edits happen on
the GitHub website, and the live site updates itself.

## How it works, in one line

**Anything saved to the `main` branch on GitHub goes live at
gcse2med.com about 1–2 minutes later.** Vercel, the hosting company, watches
the GitHub project and publishes every change automatically.

There are no passwords or keys to set up. The secret settings (email, database
and spam protection) are stored in Vercel and are used automatically.

If a change breaks the site, Vercel will not publish it. The previous version
stays live, so a typo cannot take the website down.

## One-time setup

1. Make a free account at <https://github.com> and send your username to
   Ibraaheem.
2. Accept the invitation email from GitHub.
3. Bookmark the project: <https://github.com/IbraaheemRashid/gcse2med>

## Making a change

1. Open the project link above.
2. Click into the file you want to change (see the list below).
3. Click the **pencil icon** (top right of the file, "Edit this file").
4. Make your change. **Only change text between quote marks `"like this"`.**
   Leave the quote marks, commas and brackets exactly as they are.
5. Click the green **Commit changes…** button.
6. In the box that appears, write a short note such as "Update FAQ about
   group sizes", keep **Commit directly to the `main` branch** selected, and
   click **Commit changes**.
7. Wait 1–2 minutes, then refresh gcse2med.com.

### Checking it went live

On the project's front page, next to the latest change, there is a small
symbol:

- **Yellow dot**: still publishing, wait a minute.
- **Green tick**: it's live.
- **Red cross**: something in the edit was wrong, so it was **not** published
  and the old version is still live. Open the file again and check for a
  missing quote mark or comma, or ask Ibraaheem.

## Where things are

| What you want to change | File |
| --- | --- |
| Email address, menu links, footer links, site description | `content/site.ts` |
| Big headline, price line, buttons at the top of the homepage | `components/home/Hero.tsx` |
| Frequently asked questions | `content/faqs.ts` |
| Reviews and the Trustpilot link | `content/reviews.ts` |
| Founder and tutor bios | `content/founders.ts`, `content/team.ts` |
| Subjects and exam boards | `content/subjects.ts` |
| The "how we teach" steps | `content/methodology.ts` |
| What each tier includes | `content/tiers.ts` |
| Downloadable PDFs (checklists, slides, summary sheets) | list in `content/downloads.ts`, files in `public/resources/` |
| Homepage free resources section | `components/home/FreeResources.tsx` |

### Adding or replacing a PDF

1. Go to the `public/resources` folder on GitHub.
2. Click **Add file → Upload files**, drag the PDF in, and commit to `main`.
3. Open `content/downloads.ts` and copy one of the existing blocks
   (from `{` to `},`), then change the title, detail and file name to match.

## Bigger changes

For anything beyond wording (new pages, layout changes, new features), ask
Ibraaheem, or describe the change to Claude with this project open. Bigger
changes are best made on a separate branch first: Vercel gives every branch
its own preview link, so you can check it before it goes on the real site.

## Undoing a change

Open the file, click the pencil, put the old text back and commit again.
If you are stuck, Ibraaheem can roll the live site back to any earlier version
in one click from the Vercel dashboard.
