const rawFriends = [
  {
    displayName: "Riju",
    nicknames: ["riju", "rijuu", "ham", "bean", "princess ham"],
    title: "Happy New Year, Riju!",
    message: `Happyy New Year big sistaa Princess Ham!! 😝😝🥳💃🎊🎉✨🐱
(or should it be Bean now? :P)

I hope you get alllll the good things this new year, with some new and better people (and cats, a fatt cattt, better yet lotsss of themmmm)
Ion know how would I have passed 2026 without you, sure i took quite some…questionable decisions this year and I could’ve been a better person but honestly, it means a lot to me that you gave me another chance and I promise I won’t make some mistakes ever again going into 2027 and the future. Your vibes are still unmatched and you’re just as fun to be around as you were when we met for the first time in 2023 (goddamn it's gonna be 4 FREAKING YEARS??!! 😭😭i getting olddddd)
Our late night gossips, ranting sessions, ek bija na dukhda sambhadva, i remember everything and from the bottom of my heart I’m gladdddd I could have a friend like you (haa i was like shit scared when that fight happened T-T)

There was no one who is like you nor there will be... You're irreplaceable...I hope you get what I mean by that

Thank you soo sooo much for being with me through the race of life 🫂🫂
You’re still my favourite sister and friend btw hehehe 🤭😝
[Btw when are we going for waffles?😋😋😋😋]
`,
    photos: [
      {
        src: "images/riju-1.jpg",
        caption: "Still my favorite picture of us, baby faces omgg✨",
      },
      {
        src: "images/riju-2.jpg",
        caption: "That one chaotic evening at ISH 😭",
      },
      {
        src: "images/riju-3.jpg",
        caption: "Zero regrets putting this here😂",
      },
      {
        src: "images/riju-4.jpg",
        caption: "Chaotic Sibling Energy 😝",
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