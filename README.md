# SAA-C03 Practice Exam

A free, no-login mock exam for the AWS Certified Solutions Architect – Associate (SAA-C03) certification. It is built with plain HTML, CSS and AngularJS 1.8, with no build step and no backend.

- 1000 original questions across the four SAA-C03 domains
- Each attempt draws 65 random questions, weighted like the real exam: 20 Secure, 17 Resilient, 15 High-Performing, 13 Cost-Optimized
- Answer options are shuffled in every attempt
- 130-minute countdown timer in the top bar. It turns red under 10 minutes and submits the exam automatically at zero
- Flag for Review and a review screen (review all, incomplete or flagged questions)
- Progress is saved in the browser, so a page refresh doesn't lose the attempt
- The results page shows an estimated score out of 1000 (pass mark 720), a breakdown by domain, and every wrong answer next to the correct one, with an explanation

> Unofficial practice material. Not affiliated with or endorsed by Amazon Web Services.

## Run it locally

Double-click `index.html`. It opens in your browser and works without a local server. AngularJS loads from Google's CDN, so you need an internet connection.

## Publish free on GitHub Pages

1. Create a new public repository on GitHub, for example `aws-saa-mock-exam`.
2. Push this folder to it:
   ```bash
   cd "AWS exam"
   git init
   git add .
   git commit -m "SAA-C03 practice exam"
   git branch -M main
   git remote add origin https://github.com/<your-username>/aws-saa-mock-exam.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then pick branch `main` and folder `/ (root)`. Click **Save**.
4. After a minute or two the site is live at `https://<your-username>.github.io/aws-saa-mock-exam/`.

Other free static hosts work the same way, because the site is just static files: Netlify, Cloudflare Pages or Vercel (drag and drop the folder, or connect the repository).

## Project layout

```
index.html              App page (start, exam, review and results views)
css/exam.css            Exam-style layout
js/app.js               AngularJS controller: random draw, timer, navigation, scoring
js/bank.js              Question bank loader (QB.add)
js/questions/*.js       1000 questions, split by domain
tools/validate.js       Checks the question bank
```

## Adding or editing questions

Each file in `js/questions/` calls `QB.add(domain, prefix, rows)`. Each row has this form:

```js
["Question text", ["Option A", "Option B", "Option C", "Option D"], 1, "Explanation"]
```

- The third value is the index of the correct option. `1` means the second option.
- For a "Choose TWO" question, use an array such as `[0, 3]`. Give at least two more options than there are answers.
- IDs such as `SEC-0001` are assigned automatically in load order.
- If you add a new file, also add a `<script>` tag for it in `index.html`.

After editing, run the validator (it needs Node.js):

```bash
node tools/validate.js
```

It checks for missing files, duplicate IDs or questions, answer indexes out of range, multiple-response rules, and missing explanations.

## Changing the exam settings

The question count per domain, the time limit and the pass mark are set at the top of `js/app.js` (`DOMAINS`, `EXAM_MINUTES`, `PASS_SCORE`).
