# vvek.dev

The site of Vivek Kumar, product owner and frontend lead in Mumbai: [vvek.dev](https://vvek.dev)

It opens with six real product decisions. The visitor answers first, then sees what I chose and why.

## How it is made

Plain HTML, CSS and JavaScript, with no framework and no build step.

| File | What it holds |
|---|---|
| `index.html` | The whole page |
| `css/site.css` | All the styles |
| `js/site.js` | The six decisions and the contact form |
| `404.html` | The page for a wrong address |
| `images/` | Pictures, the icon and the sharing picture |
| `resume.pdf` | The frontend résumé |

Without JavaScript, all six decisions show with their answers, and the email address takes the place of the form. The form sends through EmailJS, with a Cloudflare Turnstile check.

To look at it on a computer, serve this folder with any static file server, for example `npx serve`.

## Publishing

It runs on Firebase Hosting behind Cloudflare.

- The whole folder is published, so nothing private belongs in it.
- Cloudflare keeps files for up to 4 hours. When `css/site.css`, `images/share.jpg` or `resume.pdf` changes, change its `?v=` date in `index.html` too.
- Upload the files exactly as they are in git. On Windows, export them first with `git -c core.autocrlf=false -c core.eol=lf archive HEAD`, because changed line endings damage the PDF.
