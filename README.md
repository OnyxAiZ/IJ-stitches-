# IJ's Thread and stitches

This archive contains the original static website from source revision `1a508fbf349d3a65ac9784a8844d3e8d0f2d4644`, including the Enugu, Nigeria location. The original HTML, CSS, JavaScript, images, and folder structure are preserved. This README and the Vercel configuration are the two additions.

## Project layout

- `dist/index.html` is the homepage.
- `dist/collections.html` is the collections page.
- `dist/style.css`, `dist/site.js`, and `dist/theme.js` contain the styling and interactions.
- `dist/assets/` contains the original fashion and atelier photographs.
- `.openai/hosting.json` is the original Sites hosting configuration.
- `vercel.json` configures Vercel to serve `dist/` directly.

## Run locally

The site requires no package manager, dependencies, environment variables, or build step. From the extracted project root, run this command with Python 3 installed:

```sh
python3 -m http.server 3000 --directory dist
```

Open http://localhost:3000/ for the homepage and http://localhost:3000/collections.html for the collections. The original Google Fonts links require internet access. The fitting brief and theme preference are saved in the visitor's browser storage.

## Deploy to Vercel

1. Extract the ZIP and push the contents of the `ij-thread-and-stitches` folder to a Git repository.
2. In Vercel, choose **Add New → Project** and import that repository. Set the project root to the folder containing `vercel.json`.
3. Deploy with the included settings. The framework preset is **Other**, the install and build steps are skipped, and the output directory is `dist`.
4. Open the deployment URL and test the homepage, `/collections.html`, theme toggle, reviews, and fitting brief.

You can also run `npx vercel` from the extracted folder for a preview deployment or `npx vercel --prod` to deploy to production.
