/* ==========================================================================
   Writing — real posts only. Every page (home, blog, post) reads from
   window.POSTS. `body` is an HTML string rendered inside .post-content.
   ========================================================================== */

window.POSTS = [
  {
    slug: 'your-laptop-trusts-strangers-arp-spoofing',
    title: 'Your Laptop Trusts Strangers: How ARP Spoofing Tricks Your Wi-Fi',
    description:
      'Day 1 of learning networking for cyber security. ARP has no verification, so anyone on the same Wi-Fi can answer for the router and your laptop just believes them.',
    category: 'Networking',
    date: '2026-12-28',
    readTime: '4 min read',
    featured: true,
    cover: 'assets/img/covers/cover-1.svg',
    tags: ['Cyber Security', 'Networking', 'Beginners'],
    body: `
      <p>I'm a complete beginner learning cyber security, starting with networking. This is Day 1 of posting one article a day about what I research.</p>
      <p>Say you're working from a café. Your laptop needs to talk to the router, so it asks everyone on the network: who has 192.168.1.1? The router is supposed to answer with its MAC address. Your laptop saves that answer in a small table called the ARP cache and starts sending traffic there.</p>
      <p>The problem is that ARP never checks who answered. Anyone on the same Wi-Fi can reply first and say, that's me, send it to my MAC address. Then they keep replying, so your laptop keeps believing them. Your traffic goes to them first, then to the router. Your internet still works. Pages load fine. You would never notice anything from your side.</p>
      <h2>Why it still works</h2>
      <p>This protocol is from 1982. Networks back then were small, and everyone on them was trusted, so nobody built in any verification. We still use it today, on every café and airport Wi-Fi.</p>
      <h2>Can they read your passwords?</h2>
      <p>Mostly no, because HTTPS encrypts what you send. They can see that you opened your bank's website, but not your password or your balance. What they can see is which sites you visit, and anything you send over plain HTTP. ARP spoofing on its own usually isn't the full attack. It's how an attacker gets into position for the next step.</p>
      <h2>Try it yourself</h2>
      <p>You can look at the table your own device trusts. Open a terminal and run:</p>
      <pre><code>arp -a</code></pre>
      <p>That list of IP and MAC pairs is what your laptop believes without asking questions. One wrong line in it and your traffic takes a detour through someone else's device.</p>
      <h2>Read it everywhere</h2>
      <ul>
        <li><a href="https://dev.to/sharma07/your-laptop-trusts-strangers-how-arp-spoofing-tricks-your-wi-fi-fc9" target="_blank" rel="noopener noreferrer">dev.to</a> (original)</li>
        <li><a href="https://sharmao07.medium.com/your-laptop-trusts-strangers-how-arp-spoofing-tricks-your-wi-fi-9026895c0c41" target="_blank" rel="noopener noreferrer">Medium</a></li>
        <li><a href="https://sharmao07.hashnode.dev/your-laptop-trusts-strangers-how-arp-spoofing-tricks-your-wi-fi" target="_blank" rel="noopener noreferrer">Hashnode</a></li>
        <li><a href="https://daily.dev/posts/3uocjt6js" target="_blank" rel="noopener noreferrer">daily.dev</a></li>
      </ul>
      <blockquote>A lot of attacks don't break strong security. They abuse old trust.</blockquote>
    `,
  },
  {
    slug: 'learning-networking-in-public',
    title: 'Learning networking in public, one article a day',
    description:
      'I am a complete beginner learning cyber security, starting with networking. Every day I research one topic and publish what I learned.',
    category: 'Series',
    date: '2026-12-29',
    readTime: '2 min read',
    cover: 'assets/img/covers/cover-2.svg',
    tags: ['Networking', 'Learning in Public', 'Cyber Security'],
    body: `
      <p>I'm learning cyber security from zero, and I'm starting with networking because everything else sits on top of it.</p>
      <p>The plan is simple. Every day I pick one beginner networking topic, research it properly, write down everything I learned in my own words, and publish it. Day 1 was ARP spoofing. DNS is next.</p>
      <h2>Where to follow along</h2>
      <ul>
        <li><a href="https://dev.to/sharma07" target="_blank" rel="noopener noreferrer">dev.to</a> — every article lands here first</li>
        <li><a href="https://sharmao07.hashnode.dev" target="_blank" rel="noopener noreferrer">Hashnode</a> — My builds</li>
        <li><a href="https://medium.com/@sharmao07" target="_blank" rel="noopener noreferrer">Medium</a></li>
        <li><a href="https://daily.dev/sharmao07" target="_blank" rel="noopener noreferrer">daily.dev</a></li>
        <li><a href="https://x.com/sharmao_07" target="_blank" rel="noopener noreferrer">X</a> — thread version of each article</li>
      </ul>
      <p>If you're also starting out, which topic made networking click for you?</p>
    `,
  },
];
