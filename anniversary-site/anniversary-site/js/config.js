/* =====================================================================
   ✏️  THIS IS THE ONLY FILE YOU NEED TO EDIT  ✏️

   Everything you see on the website (names, date, photos, letter, notes,
   secret messages...) comes from here. Change the words between the
   "quotation marks", save the file, and refresh the page.

   RULES THAT KEEP THINGS FROM BREAKING:
   • Keep the quotation marks "like this" around every piece of text.
   • Keep the commas at the end of each line.
   • If your text contains a quotation mark, write it as \"  (backslash first)
     Apostrophes (don't, I'm, you're) are fine as they are.
   • To add another item to a list (a photo, a note, an envelope), copy one
     whole { ... }, line and paste it right below.
   • To remove an item, delete its whole line / block.

   TIP: add  ?skip  to the end of the web address (…/index.html?skip) to jump
   straight past the opening card while you're editing.
   ===================================================================== */

window.SITE = {

  /* ---------- 1. NAMES & DATE ---------------------------------------- */

  siteTitle: "For My Grishi Wishi",   // the text on the browser tab

  yourName: "Chibby",        // ← YOUR name
  partnerName: "Grishi",      // ← THEIR name

  // The day your story began (or your wedding / anniversary day).
  // Format: "YYYY-MM-DD". It's used to show the date and to count how long
  // you've been together – the counter updates by itself every day!
  anniversaryDate: "2024-07-14",


  /* ---------- 2. THE OPENING CARD ------------------------------------ */

  card: {
    title: "To My Favorite Person",
    subtitle: "A little something made just for you",
    openButton: "Open Me",

    // Printed on the left inside of the card (what you see right after it opens)
    insideLeft: "Every love story is beautiful, but ours is my favorite.",

    // The big words on the right inside of the card
    insideTitle: "Happy Anniversary",
    insideNote: "turn the page, my love…"
  },


  /* ---------- 3. THE SCRAPBOOK TABS (the labels on the side) ---------- */

  tabs: {
    home: "Our Story",
    memories: "Memories",
    letter: "A Letter",
    loves: "Little Things",
    surprises: "Surprises",
    final: "The End"
  },


  /* ---------- 4. HOME PAGE ------------------------------------------- */

  home: {
    kicker: "an anniversary scrapbook",
    welcomeTitle: "Welcome to our story",
    togetherLabel: "Together since",     // shown above the date
    countingLabel: "and counting…",      // shown under the "X years, Y months" line
    stampText: "forever & always",       // the little round postmark stamp

    // The little introduction. Add as many paragraphs as you like.
    intro: [
      "Hello, my love. I made this little book for you, page by page, with all the things I never seem to say out loud as well as I mean them.",
      "Inside you'll find our favourite moments, a letter, a handful of tiny reasons I adore you, and a few secrets tucked in the corners. Take your time. Turn the pages slowly."
    ],

    // Two photos on the front page (a path to an image in the images/ folder)
    photos: [
      { src: "images/photo-1.jpg", caption: "us, being us" },
      { src: "images/photo-2.jpg", caption: "my favourite place" }
    ]
  },


  /* ---------- 5. OUR MEMORIES (the photo wall) ----------------------- */

  memories: {
    title: "Our Memories",
    hint: "tap a photo to read the story behind it",

    // HOW TO ADD YOUR OWN PHOTOS:
    //  1. Put your picture in the  images/  folder (see README.md for tips on
    //     making it small and fast – about 1000px wide is plenty).
    //  2. Change "src" below to its file name, e.g. "images/our-trip.jpg".
    //  3. Write your caption, where & when it was, and why it matters.
    // Copy/paste a whole { ... }, block to add more photos.
    photos: [
      {
        src: "images/photo-1.jpg",
        title: "Our very first date",          // the handwritten caption
        where: "The little cafe on Main Street", // where we were
        when: "June 2021",                     // when it happened
        why: "I was so nervous I spilled my coffee, and you laughed in that way that made me feel like it would all be okay. I think I knew right then."
      },
      {
        src: "images/photo-2.jpg",
        title: "Lost (but happy)",
        where: "Somewhere in the mountains",
        when: "September 2021",
        why: "We took a wrong turn, ate gas-station snacks for dinner, and it was still one of the best days of my life."
      },
      {
        src: "images/photo-3.jpg",
        title: "Sunday morning",
        where: "Our kitchen",
        when: "A very lazy weekend",
        why: "Pancakes, music and bare feet on the floor. This is what home feels like to me."
      },
      {
        src: "images/photo-4.jpg",
        title: "The big adventure",
        where: "Our first trip together",
        when: "Summer 2022",
        why: "You held my hand the whole flight. I'd follow you anywhere."
      },
      {
        src: "images/photo-5.jpg",
        title: "Dressed up",
        where: "Your sister's wedding",
        when: "October 2022",
        why: "You twirled me around the dance floor and I forgot anyone else was there."
      },
      {
        src: "images/photo-6.jpg",
        title: "Just us",
        where: "On the porch",
        when: "Last winter",
        why: "No plans, no filters, just you and me and a blanket. My favourite kind of day."
      }
    ]
  },


  /* ---------- 6. THE LETTER ------------------------------------------ */

  letter: {
    date: "",   // leave "" to use your anniversary date, or write your own e.g. "June 14th"
    greeting: "My dearest Sam,",

    // Each line in this list becomes a paragraph. Write as much as your heart wants.
    paragraphs: [
      "I've been sitting here trying to find the right words, and the truth is there aren't any big enough. So I'll just say it plainly: you make my whole world softer.",
      "Thank you for the quiet mornings, for the way you remember the small things, for believing in me on the days I couldn't. Thank you for being my home.",
      "Every year with you has been my favourite year, and I can't wait to see what we'll become. Wherever we go next, I'm happy as long as it's with you."
    ],

    closing: "Forever yours,",
    signature: "Alex",
    postscript: "P.S. Look closely at every page. I hid something."
  },


  /* ---------- 7. LITTLE THINGS I LOVE ABOUT YOU ---------------------- */

  loves: {
    title: "Little Things I Love About You",

    // Each line is one little paper note. Add or remove as many as you like!
    notes: [
      "The way you laugh at your own jokes before you finish them",
      "How you hum when you think nobody's listening",
      "Your cold feet on my warm legs (yes, really)",
      "The way you always save me the last bite",
      "How kind you are to everyone, even strangers",
      "Your sleepy morning voice",
      "That you believe in me, always",
      "How you make the ordinary days feel special",
      "The little crinkle by your eyes when you smile",
      "Your terrible dancing. I love it so much.",
      "How safe I feel when you're next to me",
      "Simply that it's you"
    ]
  },


  /* ---------- 8. SURPRISES ------------------------------------------- */

  surprises: {
    title: "Little Surprises",
    envelopeHint: "tap an envelope to open it",
    hiddenHint: "psst… there's a tiny secret tucked away somewhere in this scrapbook. Can you find it?",

    // The clickable envelopes. "label" is written on the front, "message" is the secret inside.
    envelopes: [
      {
        label: "Open when you miss me",
        message: "Close your eyes and think of my hand in yours. I'm never as far away as it feels. I'm thinking of you right now."
      },
      {
        label: "Open when you need a smile",
        message: "Remember the time we couldn't stop laughing in the middle of the grocery store? Yeah. That. I love you."
      },
      {
        label: "Open on a hard day",
        message: "You are stronger than you know, and you are never, ever alone. Take a deep breath. I'm so proud of you."
      },
      {
        label: "Open when you want a kiss",
        message: "Here's one, delivered with love. 💋 Ask for the real one the next time you see me."
      }
    ],

    // The special button at the bottom of the surprises page
    special: {
      button: "Tap for a special message",
      title: "Happy Anniversary, my love",
      text: "Thank you for every yesterday, and for every tomorrow I get to spend with you. You are my favourite person, today and always."
    }
  },

  // The hidden secret! It is a tiny pressed flower on the "Little Things" page.
  hidden: {
    title: "You found it! 🌸",
    text: "Here's a coupon for one free, no-questions-asked dinner of your choice, plus a very long hug. Valid forever."
  },


  /* ---------- 9. THE FINAL PAGE -------------------------------------- */

  final: {
    // The lines appear one by one. The LAST line is shown biggest.
    lines: [
      "And if I could turn back time",
      "and live it all again,",
      "I'd still choose you.",
      "Every single time."
    ],
    signoff: "Happy Anniversary, my love",
    againButton: "read it again"
  },


  /* ---------- 10. MUSIC (optional) ----------------------------------- */

  music: {
    // 1. Put an .mp3 file inside a folder called  audio/
    // 2. Write its path here, e.g. "audio/our-song.mp3"
    // Leave it as "" if you don't want music (the music button then stays hidden).
    file: "",
    startWhenCardOpens: true   // music starts when the card is opened (needs a tap, so it's allowed)
  }
};
