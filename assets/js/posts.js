/* ==========================================================================
   Blog content — edit posts here. Every page (home, blog, post) reads from
   window.POSTS. `body` is an HTML string rendered inside .post-content.
   ========================================================================== */

window.POSTS = [
  {
    slug: 'it-worked-on-my-machine',
    title: 'It worked on my machine: closing the gap to production',
    description:
      'A demo proves the happy path exists. Production asks what happens when the queue backs up, a provider times out, or the same request arrives twice.',
    category: 'Engineering',
    date: '2026-11-18',
    readTime: '6 min read',
    featured: true,
    cover: 'assets/img/covers/cover-1.svg',
    tags: ['Architecture', 'Reliability', 'Backend'],
    body: `
      <p>Every project has a moment where the first version works on your laptop and you feel unstoppable. Then a real user arrives with a slow connection, a retry, or a file you never imagined, and the whole thing falls over in a way you didn't plan for.</p>
      <p>The gap between "it runs" and "it works in production" is rarely about clever code. It is about everything around the code: failures, retries, observability, and knowing what to do when something goes wrong at 2 a.m.</p>

      <h2>Three questions before you ship</h2>
      <p>Before calling a feature done, I walk through the same short list. It has saved me more times than any framework choice.</p>
      <ul>
        <li><strong>What happens when the dependency is slow?</strong> Timeouts and a fallback path matter more than average latency.</li>
        <li><strong>What happens when this runs twice?</strong> Networks retry. Webhooks replay. Make writes idempotent from day one.</li>
        <li><strong>How will I know it broke?</strong> One structured log line per request with an ID beats a dozen dashboards nobody opens.</li>
      </ul>

      <h2>Make the happy path boring</h2>
      <p>Clever pipelines are fun to write and miserable to debug. A queue with one clear consumer, a retry policy you can explain out loud, and a dead-letter path for the rest will outlast most abstractions.</p>
      <pre><code>async function handleJob(job) {
  const key = job.idempotencyKey;
  if (await seen(key)) return;
  await process(job);
  await markSeen(key);
}</code></pre>

      <blockquote>A demo shows that something can work. Production is the study of everything that can go wrong.</blockquote>

      <h2>Write the failure test first</h2>
      <p>For each critical flow, add one test that simulates the ugliest failure you can imagine: a provider returning 500, a duplicate event, an empty response. These tests are cheap to write and they document your assumptions for the next person who touches the code.</p>
      <p>None of this is glamorous. That is the point. The goal is a system that quietly does its job, day after day, so you can spend your energy on the next idea instead of firefighting the last one.</p>
    `,
  },
  {
    slug: 'api-design-for-six-months-later',
    title: "Designing APIs you won't hate in six months",
    description:
      'A few small habits — explicit inputs, boring pagination, and predictable errors — make an API a pleasure to maintain long after launch day.',
    category: 'Engineering',
    date: '2026-10-02',
    readTime: '5 min read',
    cover: 'assets/img/covers/cover-2.svg',
    tags: ['API Design', 'Backend', 'Maintainability'],
    body: `
      <p>The hardest reader of your API is not a new developer. It is you, six months from now, with no memory of why any of it works.</p>
      <p>Good API design is mostly empathy for that future person. Here are the habits I reach for most often.</p>

      <h2>Make inputs explicit</h2>
      <p>Every boundary should state what it needs and what it returns. Avoid loose bags of optional fields that silently change behaviour. If two use cases need different data, give them two endpoints or a clear discriminated union.</p>
      <pre><code>type CreateProjectInput = {
  name: string;
  visibility: 'private' | 'public';
  ownerId: string;
};</code></pre>

      <h2>Pick one pagination style and keep it</h2>
      <p>Cursor pagination scales, survives inserts, and is easy to reason about. Returning a <code>nextCursor</code> that is either a string or <code>null</code> is the entire contract. Do not mix it with offsets halfway through the product.</p>

      <h2>Errors are part of the interface</h2>
      <ul>
        <li>Use one response shape: a stable <code>code</code>, a human <code>message</code>, and optional <code>details</code>.</li>
        <li>Never leak stack traces or SQL errors to clients.</li>
        <li>Make retryable failures obvious, and say when to retry.</li>
      </ul>

      <blockquote>An API is a promise. Every special case you leave in it is a promise you have to keep forever.</blockquote>

      <h2>Version at the edges</h2>
      <p>Internal functions can change whenever you like. Anything a client can see deserves a version, a changelog entry, and a deprecation note with a date. It takes two minutes and spares everyone a painful migration later.</p>
    `,
  },
  {
    slug: 'prompt-caching-explained',
    title: 'Prompt caching, explained with a whiteboard',
    description:
      'Caching large prompts works like a prefix match: same start, big savings. Reordering one line at the top can quietly wipe out the discount.',
    category: 'AI',
    date: '2026-09-14',
    readTime: '7 min read',
    cover: 'assets/img/covers/cover-3.svg',
    tags: ['LLM', 'Cost', 'Prompting'],
    body: `
      <p>If you send a long, stable instruction block with every model call, you are paying to process the same tokens again and again. Prompt caching fixes that by letting the provider reuse the computed state of a shared prefix.</p>

      <h2>The mental model</h2>
      <p>Think of the prompt as a tape. The cache matches from the very beginning of the tape until the first byte that differs. Everything after that difference is processed fresh.</p>
      <ul>
        <li><strong>Stable first:</strong> system instructions, schemas, and long reference documents go at the top.</li>
        <li><strong>Dynamic last:</strong> the user's question, timestamps, and session state go at the bottom.</li>
        <li><strong>No accidental drift:</strong> a random ID or current date near the top breaks the match for every request.</li>
      </ul>

      <h2>Where to put the breakpoint</h2>
      <p>Most providers let you mark a cache breakpoint explicitly. Put it right after the block that almost never changes, and let the variable part live beyond it.</p>
      <pre><code>system: [ instructions, tool schemas, knowledge ]  ── cache here
user:   [ question, recent messages ]               ── fresh each call</code></pre>

      <blockquote>Measure cache reads per feature, not just total tokens. A falling hit rate is the first sign someone reordered the prompt.</blockquote>

      <h2>Keep it honest</h2>
      <p>Caching saves money, but it should never change behaviour. Keep a small evaluation set that runs both with and without caching enabled, and assert that answers stay equivalent before you celebrate the invoice.</p>
    `,
  },
  {
    slug: 'from-side-project-to-first-customer',
    title: 'From side project to first paying customer',
    description:
      'The first sale rarely comes from a launch post. It comes from solving one specific, expensive problem for one specific person.',
    category: 'Product',
    date: '2026-08-21',
    readTime: '4 min read',
    cover: 'assets/img/covers/cover-4.svg',
    tags: ['Product', 'SaaS', 'Founders'],
    body: `
      <p>Most side projects die quietly in a folder called <code>experiments</code>. The ones that turn into products usually share one unglamorous trait: they were built for a person you could name.</p>

      <h2>Start with a workflow, not a platform</h2>
      <p>"A tool for teams" is not a customer. "A way for freelance designers to send a quote and get paid without chasing an email thread" is. Narrow enough that you can finish the first version this month.</p>

      <h2>Charge before you feel ready</h2>
      <p>A price does two useful things: it filters for people with a real problem, and it changes the quality of the feedback. Friends say "cool idea". Customers say "this step is too slow and I need it to export to CSV".</p>

      <blockquote>Every feature request before the first customer is a guess. Every feature request after is a clue.</blockquote>

      <h2>A small launch checklist</h2>
      <ol>
        <li>One page that says who it is for and what it saves them.</li>
        <li>A checkout link that works on a phone.</li>
        <li>A plain inbox where support questions land.</li>
        <li>A way to delete an account that does not require a support ticket.</li>
      </ol>
      <p>Nothing on that list is exciting. All of it is the difference between a project and a business.</p>
    `,
  },
  {
    slug: 'reviewing-pull-requests',
    title: 'What I look for when reviewing a pull request',
    description:
      'Tests, small diffs, and names that explain themselves. A practical checklist for reviews that make the codebase calmer instead of noisier.',
    category: 'Craft',
    date: '2026-07-09',
    readTime: '4 min read',
    cover: 'assets/img/covers/cover-5.svg',
    tags: ['Code Review', 'Craft', 'Teamwork'],
    body: `
      <p>A good review is not a hunt for clever one-liners. It is a quick, friendly check that the change is safe, understandable, and going to be easy to delete later.</p>

      <h2>The first pass: intent</h2>
      <p>Read the description before the diff. Does the change do one thing? Is it obvious why? If the answer is no, ask for a smaller pull request before reading any further. Small diffs get better feedback and ship faster.</p>

      <h2>The second pass: edges</h2>
      <ul>
        <li>What happens with empty input, partial failure, or a slow dependency?</li>
        <li>Are user-supplied values validated at the boundary?</li>
        <li>Is anything written twice that should be idempotent?</li>
        <li>Do the tests fail if the behaviour breaks, or do they only check that code ran?</li>
      </ul>

      <h2>The third pass: names and shape</h2>
      <p>Names should describe the problem, not the implementation. If I need a comment to explain a function, the function is probably doing two things. Splitting it is almost always the right review comment.</p>

      <blockquote>Leave every file a little easier to change than you found it.</blockquote>

      <h2>Be the reviewer you want</h2>
      <p>Ask genuine questions, label nitpicks clearly, and approve when the change is good enough. Perfect is not the bar. Safer than yesterday is.</p>
    `,
  },
  {
    slug: 'ship-the-boring-version',
    title: 'Ship the boring version first',
    description:
      'Before the queue, the plugin system, and the real-time sync, there is a plain version that solves the problem. Start there.',
    category: 'Craft',
    date: '2026-06-03',
    readTime: '3 min read',
    cover: 'assets/img/covers/cover-6.svg',
    tags: ['Craft', 'Shipping', 'Simplicity'],
    body: `
      <p>I keep a note above my desk that says: <em>what is the most boring way to do this?</em> It is not a joke. Boring solutions are easier to test, easier to explain, and they leave room for the parts of the product that actually need to be interesting.</p>

      <h2>Boring looks like this</h2>
      <ul>
        <li>A single database table before a microservice.</li>
        <li>A cron job before a streaming pipeline.</li>
        <li>A server-rendered page before a client-side cache.</li>
        <li>A text file before a configuration UI.</li>
      </ul>

      <h2>When to upgrade</h2>
      <p>Upgrade when reality forces you to: when the queue is genuinely slow, when the table is genuinely too big, when users genuinely ask for the setting. Until then, complexity is a loan you take out at a very high interest rate.</p>

      <blockquote>Constraints are a gift. Every system you don't have to maintain is an hour you get back every week.</blockquote>

      <h2>The first version is a question</h2>
      <p>Treat launch as the start of learning, not the end of building. Ship the boring version, watch what people do with it, and let their behaviour tell you where the interesting part really is.</p>
    `,
  },
];
