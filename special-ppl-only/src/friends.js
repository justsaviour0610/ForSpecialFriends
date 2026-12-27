const rawFriends = [
  {
    displayName: "Aarav",
    nicknames: ["aarav", "aru", "bhai"],
    title: "Happy New Year, Aarav!",
    message: `Thanks for making this year unforgettable. From late-night talks to random chaos, I genuinely don't know how I would've gotten through half of it without you.

Here's to another year of bad decisions, good memories, and actually sticking to at least one resolution.`,
    photos: [
      {
        src: "images/aarav-1.jpg",
        caption: "That one chaotic evening",
      },
      {
        src: "images/aarav-2.jpg",
        caption: "Still my favorite picture of us",
      },
      {
        src: "images/aarav-3.jpg",
        caption: "Zero regrets",
      },
    ],
  },
  {
    displayName: "Riya",
    nicknames: ["riya", "riyu"],
    title: "Happy New Year, Riya!",
    message: `Thank you for always being there and bringing the best energy everywhere you go.

Wishing you the absolute best year ahead—you deserve every bit of it.`,
    photos: [
      {
        src: "images/riya-1.jpg",
        caption: "Best day of the year",
      },
      {
        src: "images/riya-2.jpg",
        caption: "Good vibes only",
      },
    ],
  },
];

const normalize = (str) => str.trim().toLowerCase().replace(/\s+/g, " ");

const friendsLookup = {};

for (const friend of rawFriends) {
  for (const nick of friend.nicknames) {
    friendsLookup[normalize(nick)] = friend;
  }
}

export default friendsLookup;