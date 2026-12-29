// DRAFTS: edit these in your own words before publishing.
export const blogPosts = [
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
];
