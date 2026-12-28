/* ============ THE JOURNAL AND THE WEEKLY QUESTION ============
   Only words live in this file, so it is the safest one to edit.

   A NEW QUESTION: add a line to QUESTIONS, inside quotes, with a comma at the end.
   A NEW ENTRY:    copy a whole entry, from { to }, and paste it at the top of ENTRIES. The newest comes first.
                   - address: a short name for the link, with small letters and - instead of spaces
                   - title and date: written the way you want people to read them
                   - text: sits between two ` marks. Leave an empty line to start a new paragraph
                   - draft: true hides the entry on the website. Delete that line to publish it.
                     The words can still be read in this file, so keep very private drafts out of a public GitHub folder */

// One question a week, from top to bottom. After the last one, the list starts again.
// All of these are suggestions for Lea to change.
const QUESTIONS = [
  'What are you holding on to?',
  'What are you looking forward to?',
  'Who would you like to thank?',
  'What made you smile this week?',
  'What can you let go of?',
  'What do you like to do slowly?',
  'Who have you been thinking about?',
  'When did you last feel at home?',
  'What small thing do you want to remember?',
  'What would you tell your younger self?',
  'What would you write if nobody read it?',
  'What have you learned about yourself?',
];

// The Monday on which the first question appears: year, month, day
const FIRST_MONDAY = [2026, 12, 28];

// While this is false, the website never shows drafts. Only Lea's private preview turns it on.
const SHOW_DRAFTS = false;

const ENTRIES = [
  {
    address: 'back-to-the-fundamentals',
    title: 'Back to the fundamentals',
    date: '',
    draft: true,
    text: `
I like documenting things a little too much. I’ve been journaling every day for years.

In the era of AI, I started writing even more, to let go of my dependency on it. I went back to the fundamentals: a pen and a notebook.

Writing helps me reflect. It helps me digest things I didn’t know I’d had in me for a while. Once they’re on paper, I let go a little easier. I sleep better, too.

It also helps me look back. I look forward to things more, and I appreciate more.

Everything goes around so fast, and writing by hand keeps me grounded. It’s also how I like to express love, and everything else I feel.

That’s why I made this space. It’s a safe space for me, and for anyone else who wants to express themselves. I’ll share more of what I’ve been envisioning here, slowly.
`,
  },
];
