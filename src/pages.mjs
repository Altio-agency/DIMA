// All words on the website live here. Run build.mjs after a change.
const UPDATED = "24 December 2026";

const doc = ({ title, description, body, index = false }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
${index ? "" : '<meta name="robots" content="noindex">\n'}<meta name="theme-color" content="#127353">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<link rel="icon" href="assets/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/site.css">
<script src="assets/js.js"></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${body}
<script src="assets/art.js"></script>
<script src="assets/site.js"></script>
</body>
</html>
`;

const header = (home) => `<header class="top"><div class="wrap">
  <a class="brand" href="index.html"><img src="assets/icon.svg" width="36" height="36" alt="">Dima<small>by Altio</small></a>
  <nav aria-label="Main">${home
    ? `<a href="#difference">Why Dima</a><a href="#inside">The app</a><a href="#offer">Founding offer</a><a href="#faq">FAQ</a><a class="btn small" href="#join">Join the list</a>`
    : `<a href="index.html#difference">Why Dima</a><a href="index.html#faq">FAQ</a><a class="btn small ghost" href="index.html">Home</a>`}
  </nav>
</div></header>`;

const ALTIO = '<a href="https://altioagency.com" target="_blank" rel="noopener">Altio</a>';

const footer = `<footer><div class="wrap cols">
  <div><a class="brand" href="index.html"><img src="assets/icon.svg" width="36" height="36" alt="">Dima</a>
    <p>Keep going, gently.</p>
    <p>&copy; 2026 ${ALTIO}. Dima is an Altio product.</p></div>
  <nav aria-label="Legal"><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms and founding offer</a><a href="privacy.html#remove">Remove my data</a><a href="privacy.html#cookies">Cookies</a></nav>
</div></footer>`;

const join = (id) => `<form class="join" id="${id}" method="post" action="/api/subscribe" novalidate>
  <label class="f" for="${id}-email">Your email</label>
  <input id="${id}-email" type="email" autocomplete="email" placeholder="you@example.com" maxlength="120" required>
  <div class="trap" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
  <label class="check"><input type="checkbox" name="agree"><span>I am 16+, accept the <a href="terms.html">Terms</a> and <a href="privacy.html">Privacy Policy</a>, want launch emails, and agree my details may be processed abroad.</span></label>
  <p class="err" role="alert"></p>
  <button class="btn wide" type="submit">Claim my free Premium</button>
  <p class="fine">No payment. No card. Leave whenever you like.</p>
  <noscript><p class="fine">Please turn on JavaScript to join the list.</p></noscript>
</form>`;

const faqItem = (q, a) => `<details><summary>${q}</summary><p>${a}</p></details>`;
const FAQ = [
  ["When does Dima launch?", "We are building it now and have not set a date. We would rather tell you when it is ready than promise a day and miss it. Everyone on the list gets an email."],
  ["What exactly do founding members get?", 'Free Dima Premium in the mobile app. The first 1,000 people to join the list get it for life. Everyone who joins after them, before launch, gets 1 year. The full conditions are in the <a href="terms.html#founding">founding offer</a>.'],
  ["How do I secure my place?", "Leave your email on this page and tick the box. That is all."],
  ["Will Dima be free for everyone else?", "The first version is planned to be free, without ads. A paid Premium may come later. Founding members pay nothing for life (first 1,000) or for their free year."],
  ["Which phones will it work on?", "Android first. There is no iPhone version yet and no date for one."],
  ["Do I need an account to use the app?", "No password and no online account. The app asks your name, and an email if you want, and keeps them on your phone. To claim founding Premium you use the email you registered here."],
  ["Where does my app data live?", "On your phone. You can save a backup file and restore it on a new one."],
  ["What do you do with my email?", 'We use it to tell you about the launch and to recognise your founding place. We do not sell it and we do not use it for third-party adverts. See the <a href="privacy.html">Privacy Policy</a>.'],
  ["Can I leave the list?", 'Yes, at any time. See <a href="privacy.html#remove">how to remove your data</a>. Leaving also gives up your founding place.'],
  ["How do I know if I am in the first 1,000?", "Places are counted in the order people join. We tell you which offer you have when we write about the launch."],
  ["What happens after a free year?", "Nothing is charged. We never ask for a card on this list. You choose whether to pay for Premium or carry on with the free version."],
];
const faq = (items) => `<div class="faq">${items.map(([q, a]) => faqItem(q, a)).join("\n")}</div>`;

const shot = (name, alt) => `<div class="shot reveal"><img src="assets/${name}-780.webp" srcset="assets/${name}-390.webp 390w, assets/${name}-780.webp 780w" sizes="(max-width:900px) 70vw, 280px" width="390" height="844" loading="lazy" decoding="async" alt="${alt}"></div>`;
const feature = (tag, title, text, points, image, alt) => `<div class="row">
  <div class="reveal"><div class="eyebrow">${tag}</div><h2>${title}</h2><p class="lead" style="margin-top:14px">${text}</p><ul class="ticks">${points.map((p) => `<li>${p}</li>`).join("")}</ul></div>
  ${shot(image, alt)}
</div>`;
const habit = (icon, color, name, sub, pulse = "") => `<button class="habit ${pulse}" type="button" aria-pressed="false"><span class="ic" style="background:${color}" aria-hidden="true">${icon}</span><span><b>${name}</b><small>${sub}</small></span><span class="tick" aria-hidden="true">✓</span></button>`;

const home = doc({
  index: true,
  title: "Dima: habits and tasks that never start you over",
  description: "A kind habit and task app with a progress library, coming to Android. First 1,000 get Premium free for life, later members 1 year.",
  body: `${header(true)}
<main id="main">

<div class="hero"><div class="wrap">
  <div>
    <div class="eyebrow"><i></i>Coming soon to Android, by Altio</div>
    <h1>The habit app that <em class="hl">never</em> starts you over.</h1>
    <p class="lead">Could not do it? Here is another time, no shame. Habits and tasks, with a small tortoise on your side.</p>
    <div class="gift"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#ffc23d" d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/></svg><div><b>First 1,000: Premium free for life. After that: 1 year.</b></div></div>
    ${join("join")}
  </div>
  <div class="stage">
    <div class="device">
      <div class="day">Try it now</div><h3>Today</h3>
      <div class="buddy"><div class="art" data-art="wave"></div><div class="say" aria-live="polite">Tap a circle. I will wait.</div></div>
      ${habit("💧", "#cfe6ff", "Drink water", "One glass", "pulse")}
      ${habit("🚶", "#cdeedc", "Walk", "Even five minutes")}
      ${habit("📖", "#ffdccf", "Read", "One page counts")}
      <div class="meter" aria-hidden="true"><i></i></div>
    </div>
    <p class="try">That small win is the whole idea.</p>
  </div>
</div></div>

<section class="dark" id="difference"><div class="wrap">
  <div class="head center reveal"><div class="eyebrow">See the difference</div><h2>One bad day should not erase a good month.</h2><p class="lead">A month of showing up, then 14 more days. Tap any of those days to miss it and compare.</p></div>
  <div class="reveal">
    <div class="days" role="group" aria-label="The next 14 days"></div>
    <p style="text-align:center;margin-top:16px"><button class="btn sun small" type="button" id="miss">Miss day 12</button></p>
    <div class="compare" aria-live="polite">
      <div class="panel lose"><h3>A streak counter</h3><div class="num" id="streak">44</div><p class="muted">days in a row. One miss sends it back to zero.</p></div>
      <div class="panel win"><h3>Dima</h3><div class="num" id="total">44</div><p class="muted">days you showed up. A miss never takes back the days you did.</p></div>
    </div>
    <p class="note" style="text-align:center">Dima judges the week, not the day. Its streak counts weeks where you reached your goals, so one missed day need not break it.</p>
  </div>
</div></section>

<section><div class="wrap">
  <div class="head center reveal"><div class="eyebrow">What we believe</div><h2>Consistency beats <em class="hl">intensity</em>.</h2></div>
  <div class="beliefs">
    <article class="belief reveal"><div class="art" data-art="idle"></div><h3>Small is enough</h3><p>Two minutes count. One page counts. A small step you repeat beats a big plan you drop.</p></article>
    <article class="belief reveal"><div class="art" data-art="comfort"></div><h3>No guilt, ever</h3><p>No broken-streak alarms, no sad faces to pull you back. Life gets busy. That is allowed.</p></article>
    <article class="belief reveal"><div class="art" data-art="proud"></div><h3>Look at the long view</h3><p>Look back over months, not only today. The days you showed up keep adding up.</p></article>
  </div>
  <div class="science reveal">
    <div class="big">18 to 254</div>
    <div><h3>days for a new habit to feel automatic</h3><p>That is the range found in a study that followed daily habits for 12 weeks (82 people gave enough data; the longer times are estimates from their curves). Missing one chance did not materially affect the process. <a href="https://doi.org/10.1002/ejsp.674" rel="noopener" target="_blank">Lally and others, 2010</a>. The study is not about Dima.</p></div>
  </div>
</div></section>

<section class="alt" id="inside"><div class="wrap">
  <div class="head center reveal"><div class="eyebrow">Inside the app</div><h2>Calm, quick, and on your side.</h2><p class="lead">These are screens from our design. We are building the app now, and it may differ. Some features arrive after the first version.</p></div>
  ${feature("Today", "One calm list for your day.", "Habits and tasks together. Tick them, count glasses of water or start a timer.", ["Habits: every day, some days or a few times a week", "Tasks: one day and time", "A week view where missed days stay grey, never red"], "today", "Today screen with habits and tasks")}
  ${feature("Not now?", "Here is another time.", "When something does not happen, Dima offers three ways forward. You choose.", ["Move it to a free time in your calendar", "Make it smaller, or skip it", "Nothing is added without your yes"], "move", "Sheet offering to move, shrink or skip a task")}
  ${feature("Library", "Finish what you started.", "Books, TV shows, games and courses, each with its own progress.", ["Log pages, episodes, hours or lessons", "See about when you will finish a book", "A shelf of everything you finished"], "library", "Library with a book, a show, a game and a course in progress")}
  ${feature("Progress", "It only adds up.", "Every day you showed up is there to see.", ["Days you showed up never go down", "Levels, badges and a weekly streak", "Tick a past day you forgot, up to a week back"], "progress", "Progress screen showing the days you showed up")}
  ${feature("Coming back", "A welcome, not a lecture.", "Been away? Dima shows what you kept and offers an easier start.", ["No list of things you missed", "One small thing a day, if you want", "Pause everything for travel or illness"], "back", "Welcome back screen showing that past days are kept")}
  <div class="chips reveal"><span>Gentle reminders</span><span>Cheeky or gentle voice</span><span>Your data stays on your phone</span><span>Backup file</span><span>Light and dark</span><span>No password</span></div>
</div></section>

<section><div class="wrap">
  <div class="head center reveal"><div class="eyebrow">How joining works</div><h2>Three small steps.</h2></div>
  <div class="steps">
    <div class="step reveal"><h3>Join the list</h3><p>Leave your email. No payment details.</p></div>
    <div class="step reveal"><h3>Wait comfortably</h3><p>We build. We write when there is real news.</p></div>
    <div class="step reveal"><h3>Start walking</h3><p>Use the same email when Dima is ready and Premium is yours.</p></div>
  </div>
</div></section>

<section id="offer" style="padding-top:20px"><div class="wrap">
  <div class="offer reveal">
    <div><h2>First 1,000 keep it for life.</h2><p class="lead" style="margin:16px 0 28px">You believe in Dima before it exists. Premium is our thank you.</p><a class="btn sun" href="#join-last">Claim my founding place</a></div>
    <div class="ticket"><div class="tag">First 1,000 members</div><div class="price">Premium<br>free for life</div><p>For the first 1,000 people to join the list.</p>
      <ul><li>Every premium feature</li><li>Future premium features too</li><li>No card, no renewal</li></ul>
      <p style="font-size:14px;margin-top:12px"><b>After the first 1,000:</b> 1 year of Premium free, if you join before launch.</p>
      <p style="font-size:13px;margin-top:12px"><a href="terms.html#founding" style="color:#0f6e50">Read the conditions</a></p></div>
  </div>
</div></section>

<section><div class="wrap story">
  <div class="arabic reveal" lang="ar" dir="rtl">ديما</div>
  <div class="reveal"><div class="eyebrow">The name</div><h2><em class="hl">Dima</em> means “always”.</h2><p class="lead" style="margin-top:16px">In Moroccan Arabic, <span lang="ar" dir="rtl">ديما</span> is “always”. Not perfectly. Not every single time. Just always coming back. That is why our friend is a tortoise: slow, steady and still walking.</p></div>
</div></section>

<section class="alt" id="faq"><div class="wrap">
  <div class="head center reveal"><div class="eyebrow">Questions</div><h2>Good to know before you join.</h2></div>
  ${faq(FAQ)}
</div></section>

<section class="final"><div class="wrap">
  <div class="walker reveal" data-art="cheer"></div>
  <div class="reveal"><h2>Your first small step is an email.</h2><p class="lead" style="margin:14px auto 0">Premium free for life for the first 1,000. One year free after that.</p></div>
  ${join("join-last")}
</div></section>
</main>
${footer}
<div class="dock"><a class="btn wide" href="#join-last">Claim my free Premium</a></div>`,
});

const thankYou = doc({
  title: "Thank you | Dima",
  description: "Thank you for joining the Dima founding list.",
  body: `${header(false)}
<main id="main"><div class="thanks" id="thanks"><div class="wrap">
  <div class="art" data-art="cheer"></div>
  <h1>Thank you. You're on the list.</h1>
  <p class="lead">We noted <b id="sentTo">your email address</b>. Your free Premium: for life if you are among the first 1,000, otherwise 1 year. We will tell you which when we write about the launch.</p>
  <div class="cardbox"><ol class="path">
    <li class="done"><b>You joined the list</b><span>That was the first small step.</span></li>
    <li class="now"><b>We build, you wait comfortably</b><span>We write when there is real news.</span></li>
    <li><b>Launch day</b><span>Use the same email and Premium is yours.</span></li>
  </ol></div>
  <form class="cardbox" id="about" method="post" action="/api/subscribe" novalidate>
    <h3>Help us build it for you <span class="muted">(optional)</span></h3>
    <fieldset><legend>What do you want to keep going with?</legend>
      ${["Reading", "Moving", "Studying", "Sleep", "Something else"].map((x) => `<label class="pick"><input type="checkbox" name="goal" value="${x}"><span>${x}</span></label>`).join("")}
    </fieldset>
    <label class="f" for="first">First name</label><input id="first" type="text" autocomplete="given-name" maxlength="40">
    <label class="check"><input type="checkbox" name="news"><span>Also send me a short true story about not giving up, now and then.</span></label>
    <button class="btn ghost wide" type="submit">Send my answers</button>
    <p class="muted" id="saved" role="status"></p>
  </form>
  <div class="actions"><button class="btn" type="button" id="share">Tell a friend</button><a class="btn ghost" href="index.html">Back to Dima</a></div>
  <p class="muted" id="shared" role="status" style="margin-top:14px"></p>
</div></div>
<section class="alt"><div class="wrap"><div class="head center"><h2>While you wait</h2></div>${faq([FAQ[0], FAQ[1], FAQ[4], FAQ[8]])}</div></section>
</main>
${footer}`,
});

const reach = `the contact options on <a href="https://altioagency.com" target="_blank" rel="noopener">altioagency.com</a>`;

const privacy = doc({
  title: "Privacy Policy | Dima",
  description: "What the Dima founding list collects, why, and your rights.",
  body: `${header(false)}
<main id="main" class="wrap legal">
<h1>Privacy Policy</h1>
<p class="muted">Founding list website. Last updated ${UPDATED}.</p>
<p><b>In short:</b> we ask for your email. Anything else is optional. We use it to tell you about Dima and to recognise your founding place. We do not sell it.</p>

<h2>1. Who is responsible</h2>
<p>Dima is made by Altio, a digital agency in Tangier, Morocco (${ALTIO}). You can reach us through ${reach}.</p>

<h2>2. What we collect and why</h2>
<div class="table"><table>
<tr><th>Data</th><th>Why</th><th>Legal basis</th></tr>
<tr><td>Email address</td><td>Keep your founding place, tell you about the launch, give you Premium</td><td>Your consent</td></tr>
<tr><td>First name and your goals, if you give them</td><td>Greet you and decide what to build first</td><td>Your consent</td></tr>
<tr><td>Your choice about story emails</td><td>Send them only if you asked</td><td>Your consent</td></tr>
<tr><td>Date and time you joined, and the version of the terms you accepted</td><td>Show your consent and your place in the order</td><td>Our legitimate interest</td></tr>
<tr><td>Technical data, including IP address</td><td>Keep the site secure and stop abuse</td><td>Our legitimate interest</td></tr>
</table></div>
<p>You are not obliged to give anything. Without an email address we cannot add you to the list.</p>

<h2>3. Who handles it</h2>
<p>When you join, the site sends your details to our mailbox as an email. These services handle it for us:</p>
<ul>
<li>Vercel (United States): hosts this website</li>
<li>Resend (United States): delivers the sign-up email to us</li>
<li>Google (Gmail): holds our mailbox</li>
</ul>
<p>We may also disclose data to authorities when the law requires it. We do not sell or rent your data, and we do not share it for advertising.</p>

<h2>4. Transfers to other countries</h2>
<p>These services process data outside Morocco, including in the United States. We rely on the agreement you give when you join and on the safeguards those services provide.</p>

<h2>5. How long we keep it</h2>
<ul>
<li>Your list details: until you ask us to remove them. If Dima has not launched within 24 months of the day you joined, we delete them unless you agree to stay.</li>
<li>Founding members after launch: as long as needed to provide your Premium.</li>
<li>Technical logs kept by our hosting service: for a limited period set by that service.</li>
</ul>

<h2>6. Your rights</h2>
<p>You can ask to see your data, correct it, delete it, receive a copy, limit or object to its use, and withdraw your consent at any time. Withdrawing does not affect what was done before. We answer within one month.</p>
<p>You can complain to your data protection authority. In Morocco this is the <a href="https://www.cndp.ma" rel="noopener" target="_blank">CNDP</a>. In the European Union it is the authority of the country where you live.</p>

<h2 id="remove">7. Remove my data</h2>
<p>Write to us through ${reach}, say “Remove my data” and give the email address you registered. You can also reply to any email we send you. Removing your data also ends your founding place.</p>

<h2 id="cookies">8. Cookies and storage</h2>
<p>This site uses no advertising or analytics cookies. After you join, your browser keeps your email in session storage so the thank-you page can show it. It disappears when you close the tab.</p>

<h2>9. Children</h2>
<p>The list is for people aged 16 and over. If you believe a younger person signed up, write to us and we will delete the details.</p>

<h2>10. Changes</h2>
<p>This policy covers the founding list website. The Dima app will have its own policy before release. We will tell you by email about important changes.</p>
</main>
${footer}`,
});

const terms = doc({
  title: "Terms and founding offer | Dima",
  description: "Conditions of the Dima founding list and the free Premium offer.",
  body: `${header(false)}
<main id="main" class="wrap legal">
<h1>Terms and founding offer</h1>
<p class="muted">Last updated ${UPDATED}.</p>
<p>These terms are between you and Altio, a digital agency in Tangier, Morocco (“we”). “Dima” is the Dima habit app for mobile phones.</p>

<h2>1. The founding list</h2>
<p>Joining is free. It is not a purchase or a pre-order, and it does not oblige you to use Dima. You must be 16 or older and use your own email address.</p>

<h2 id="founding">2. Founding offer: free Premium</h2>
<p><b>Who qualifies.</b> Anyone who joins this list with their own email address before the first public release of Dima.</p>
<p><b>What you get.</b> Dima Premium at no charge: every feature of the Dima mobile app that we offer as paid, including paid features added while your free Premium lasts.</p>
<ul>
<li><b>The first 1,000 qualifying people: for life.</b></li>
<li><b>Everyone who qualifies after them: for 1 year</b> (12 months).</li>
</ul>
<p><b>Counting.</b> Places are counted in the order sign-ups reach us. We tell you which offer you have when we write about the launch, and we say on this site when the 1,000 lifetime places are filled.</p>
<p><b>When a free year starts.</b> The day you first use Dima after paid Premium is available. When it ends, nothing is charged automatically.</p>
<p><b>What “for life” means.</b> It lasts for as long as we, or whoever takes over Dima, offer the Dima app. It does not mean your lifetime if the app is discontinued.</p>
<p><b>How to claim it.</b> Use the email address you registered. We may ask you to confirm you can read it.</p>
<p><b>Limits.</b></p>
<ul>
<li>One founding membership per person.</li>
<li>It is personal. It cannot be sold, transferred or exchanged for money.</li>
<li>It does not cover other products, including separate desktop products, or goods and services charged by third parties, such as your phone or internet.</li>
<li>We may refuse or cancel places made with fake, disposable, automated or duplicate sign-ups, or used to harm the service.</li>
</ul>
<p><b>Closing the offer.</b> We may close sign-ups at any time. Places already recorded are kept.</p>

<h2>3. No promise of a date</h2>
<p>Dima is still being built. We do not promise a release date, and features shown on this site may change. If Dima is never released, nothing is owed on either side, because nothing was paid.</p>

<h2>4. Emails</h2>
<p>We write about the launch and your founding place. Story emails are sent only if you ticked that box. You can stop them at any time.</p>

<h2>5. Using this site</h2>
<p>Do not attack, overload or misuse the site, or sign up other people. The name, tortoise character, texts and designs belong to us or are used with permission.</p>

<h2>6. Responsibility and law</h2>
<p>The site is provided as it is. Nothing in these terms limits rights the law gives you or responsibility that cannot be limited. Moroccan law applies, without removing the consumer protection of the country where you live.</p>

<h2>7. Changes and contact</h2>
<p>We may update these terms. A change will not take away a founding membership already recorded. Questions: use ${reach}.</p>
</main>
${footer}`,
});

export const pages = { "index.html": home, "thank-you.html": thankYou, "privacy.html": privacy, "terms.html": terms };
