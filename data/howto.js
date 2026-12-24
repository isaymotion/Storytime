/* How to Use: this app's own guide topics and tour steps. Shared topics (menu, Aa, backup, offline, install, updates) come from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>. */
window.HOWTO = {
  prefix: 's:v1:',
  quick: ['around', 'list', 'libraries', 'borrow', 'display', 'backup'],
  topics: [
    {
      id: 'list', title: 'Bring in your reading list', summary: 'From Goodreads, StoryGraph or by hand',
      body: [
        'Open **Bring in a list** in the menu and use whichever way is easiest. You can use more than one.',
        { h: 'Goodreads profile link' }, 'Paste your Goodreads profile address and tap **Connect Goodreads**. Your profile must be visible to everyone. No password is needed. Tap **Refresh from Goodreads** later to add new books.',
        { h: 'Export file' }, { steps: ['In Goodreads, open **My Books**, **Tools**, **Import and export**, then **Export Library**. In StoryGraph, open **Manage Account**, **Manage Your Data**, then **Export StoryGraph Library**.', 'Back in Storytime, tap **Choose the CSV file** and pick the file you saved.'] },
        { h: 'One book at a time' }, 'Type the title and author under **Add one book**, then tap **Add book**.'
      ],
      tour: [
        { quick: true, at: '#/import', target: '#gr-in', title: 'Bring in your books', text: 'Paste your Goodreads profile address here. It must be a public profile, and no password is needed.' },
        { at: '#/import', target: 'label[for="csv-file"]', title: 'Use a file instead', text: 'This works for StoryGraph and for private Goodreads profiles. Export your list there, then choose the file here.' },
        { at: '#/import', target: '#ab-t', title: 'Add one book', text: 'Type a title and author to add a single book by hand.' }
      ]
    },
    {
      id: 'libraries', title: 'Add your libraries', summary: 'The same ones you use in Libby',
      body: [
        { steps: ['Tap **Libraries**.', 'Under **Find your library**, type its name, town or county.', 'Tap **Add** beside your library. Repeat for each card you have.'] },
        'The first search downloads the list of all libraries, which can take a few minutes. You can search while it loads.',
        'Tap **Make favourite** on the library you use most, and Storytime will look there first. You can also note when a card needs renewing, and Home reminds you 30 days before.',
        'Only want ebooks, or only audiobooks? Choose that under **What you read**.'
      ],
      tour: [
        { quick: true, at: '#/libraries', target: '#lib-find', title: 'Add your libraries', text: 'Type the name or town of each library you use in Libby, then tap Add beside it.' },
        { at: '#/libraries', target: 'main .seg', title: 'Ebooks or audiobooks', text: 'Choose what you want Storytime to look for.' }
      ]
    },
    {
      id: 'borrow', title: 'See what you can borrow now', summary: 'Check your libraries, then open Libby',
      body: [
        { steps: ['Tap **My books**, then **Check my libraries**. You need internet for this.', 'Look at the colours: **green** means you can borrow it now, **orange** means there is a holds queue, and **red** means your libraries do not have it.', 'Tap a green or orange button to open that book in Libby.'] },
        'You borrow and place holds in Libby, not in Storytime. After placing a hold, open the book here and tap **I placed a hold** to keep track of it.',
        '**Check my libraries** stops looking for a book once it finds a copy you can borrow. **Check every library** is slower but gives the full picture.'
      ],
      tour: [
        { quick: true, at: '#/books', target: ['main [data-act="check"]', { sel: 'main .empty', title: 'Your books appear here', text: 'Once you add books and libraries, tap Check my libraries on this page. Green means borrow now, orange means a holds queue.' }], title: 'Check your libraries', text: 'Tap this to see what is available. Green means borrow now, orange means a holds queue.' }
      ]
    },
    {
      id: 'finished', title: 'Keep track of what you have read', summary: 'Mark books finished and find rereads',
      body: [
        'Open a book and tap **Mark as finished**. It moves to **Read**.',
        'Goodreads and StoryGraph do not let other apps change your shelves, so Storytime gives you a button to open the book there and update it yourself.',
        'To reread something, open **Read** and tap **Check for rereading**.'
      ],
      tour: [{ at: '#/finished', target: 'main .page__head', title: 'Books you have read', text: 'Finished books are kept here, so you can check your libraries again when you want to reread one.' }]
    }
  ]
};
