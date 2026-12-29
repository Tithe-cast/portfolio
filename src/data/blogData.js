// DRAFTS: edit these in your own words before publishing.
export const blogPosts = [
    {
    slug: 'racd-how-many-approvals',
    title: 'Should every order need the same approval?',
    summary: 'How my capstone, BlockExDSE, introduces Risk-Adaptive Consensus Depth (RACD).',
    body: [
      'My capstone, BlockExDSE, is a permissioned blockchain settlement prototype for a simulated Dhaka Stock Exchange. It raises a simple question: should a routine order and a risky order need the same level of approval?',
      'A fixed rule creates a trade-off. Requiring every validator for every order is strict, but one unavailable validator can stop settlement. Requiring fewer keeps orders moving, but gives risky ones less protection.',
      'Risk-Adaptive Consensus Depth (RACD) changes the requirement order by order. Four edge validators check each order, and a smart contract scores its risk. A routine order needs 3 of 4 validator signatures, while a risky order needs all 4.',
      'If a risky order is one signature short, it is held for human review instead of being settled or rejected automatically. The idea is to spend the strictest checks where they matter most.',
    ],
  },
  {
    slug: 'back-to-where-you-were',
    title: 'Sending people back to where they were going',
    summary: 'A small detail in HireForge: what happens when you open a protected page while signed out.',
    body: [
      'In HireForge, only signed-in employers can post or manage jobs. Blocking everyone else is the obvious part. The less obvious part is what happens next to an employer who simply was not signed in yet.',
      'If they are sent to the login page and then dropped on the home page, they have to find their way back. So the middleware notes the page they asked for and adds it to the login address as redirectTo.',
      'After login, the app reads that value and takes them there. A signed-in user who is not an employer goes to the home page instead, because signing in again would not help them.',
    ],
  },
  {
    slug: 'filters-from-a-link',
    title: 'Letting a link choose the job filters',
    summary: 'How the HireForge job list can open with filters already applied.',
    body: [
      'A job board has many controls: search, category, work mode, job type, experience level and sort order. Someone arriving from a link should not have to set them all again.',
      'HireForge reads the starting value of each filter from the address of the page. A link can therefore open the list already narrowed down.',
      'Whenever a filter changes, the app asks the API for a fresh list and returns to page one. A useful next step is to write those changes back into the address, so people can share exactly what they see.',
    ],
  },
     {
    slug: 'how-a-message-reaches-me',
    title: 'What happens when you press send',
    summary: 'The path a message takes from this portfolio to my inbox.',
    body: [
      'A contact form looks simple: a name, an email, a message and a button. But a portfolio still needs a way to turn that click into an email.',
      'This site sends the form to its own Next.js API route. The route then passes the message to Web3Forms, which handles email delivery. The access key is read from an environment variable on the server, so it does not need to be written into the page.',
      'The route also has a test mode for working without a key. It is handy during development, but on a live site it can report success without sending anything. That is a good reminder that a success message should mean the job was really done.A test mode lets the form work during development without a key. On the live site, a missing key returns an error, because a success message should mean the job was really done.',
    ],
  },
];
