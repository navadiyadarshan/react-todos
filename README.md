# Digi Todos

A free to-do list for daily, weekly and one-off tasks. No account, works offline, and tasks stay in the browser.

Live site: [digi-todos.netlify.app](https://digi-todos.netlify.app/)

## Pages

| Address | Page |
| --- | --- |
| `/` | Landing page. Opens `/app` instead if this browser already has tasks |
| `/app` | The dashboard: tasks, week, streak and what comes back |
| `/todo-app` | All cities, with search and "Use my location" |
| `/todo-app/surat` | City page. Any city name works in the address |
| `/features`, `/about`, `/faq`, `/contact` | Information |
| `/privacy`, `/terms`, `/mit-license` | Legal |

## Run it

```bash
npm install
npm run dev       # development
npm run build     # production build in dist/
npm run preview   # look at the production build
npm run lint
```

## How the build works

`npm run build` runs Vite and then `scripts/prerender.js`, which writes a real HTML file for every page. It also
writes `sitemap.xml`, `robots.txt`, `404.html` and the Netlify `_redirects` file.

City names that are not in the list still open, but are marked `noindex` so search engines skip them.

## Common changes

- **Add a city:** add one line to `src/data/cities.js`.
- **Change the site name or address:** edit `src/data/site.js`. The name is also in `index.html` and `vite.config.js`.
- **Change a page title or description:** edit `src/lib/seo.js`.
- **Change the sample lists:** edit `src/data/starters.js`.
- **Change a question:** edit `src/data/faqs.js`.
- **Change colours:** edit the values at the top of `src/styles/main.css`, and `theme_color` in `vite.config.js`.

## Built with

React, React Router, plain CSS, Vite and vite-plugin-pwa.

## Contributing

Found a bug or have an idea? [Open an issue](https://github.com/navadiyadarshan/react-todos/issues). For a code
change, fork the project, run `npm run lint` and `npm run build`, then open a pull request.

## License

[MIT](LICENSE) © 2025 [Darshan Navadiya](https://darshan-navadiya.netlify.app). You can use, change, share and sell the code if you keep the copyright and
license notice. The libraries it uses keep their own licenses: React, React Router and Vite are MIT, and Lucide is ISC.
