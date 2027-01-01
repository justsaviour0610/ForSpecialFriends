const rawFriends = [
  {
    displayName: "Riju",
    nicknames: ["riju", "rijuu", "ham", "bean", "princess ham", "rii"],
    title: "Happy New Year, Riju!",
    message: `Happyy New Year big sistaa Princess Ham!! 😝😝🥳💃🎊🎉✨🐱
(or should it be Bean now? :P)

I hope you get alllll the good things this new year, with some new and better people (and cats, a fatt cattt, better yet lotsss of themmmm)
Ion know how would I have passed 2026 without you, sure i took quite some…*questionable decisions* this year and I could’ve been a better person but honestly, it means a lot to me that you gave me another chance and I promise I won’t make some mistakes ever again going into 2027 and the future. Your vibes are still unmatched and you’re just as fun to be around as you were when we met for the first time in 2023, back when you introduced yourself as “Hi, I am Riju and I am an introvert”...sure it took me **2 days** just to remember your name but it has been stuck since then and I ain’t gonna forget it. Every new room and friend group I go into, when people ask who is my best friend, you’re getting introduced as my bestie and the elder sister (goddamn it's gonna be 4 FREAKING YEARS??!! 😭😭i getting olddddd)
Our late night gossips, ranting sessions, ek bija na dukhda sambhadva, i remember everything and from the bottom of my heart I’m gladdddd I could have a friend like you (haa i was like shit scared when that fight happened T-T)

There was no one who is like you nor there will be... You're irreplaceable...I hope you get what I mean by that

Thank you soo sooo much for being with me through the race of life 🫂🫂
You’re *still* my favourite sister and friend btw hehehe and I doubt it that it will change 🤭😝
I could go onnn and onnnnn writing about you and since this is a webpage I get to define character limits (which are none) but yeah, I am very proud and happy that I am gonna be entering 2027 with you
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
      {
        src: "images/riju-5.jpg",
        caption: "Moggerrr 🗿🗿",
      },
      {
        src: "images/riju-6.jpg",
        caption: `"Pwettyyyyy 🎀"`,
      },
    ],
  },
  {
    displayName: "Prachi",
    nicknames: ["prachi", "prachii", "gurpreet", "gurpreet kaur", "prachi asniawala"],
    title: "Happy New Year, Prachi!",
    message: `Happy New Year Prachi! 🥳💃🎉 
Wishing you the most incredible year ahead filled with endless good vibes, non-stop laughter, and pure happiness! 
Thank you soooooooooo much for always being such a supportive, sweet, and genuine friend throughout 2026. Having you around makes everything so much brighter and lighter, and I couldn't be more thankful to have you in my life going into 2027. 
Let's make even more unforgettable memories, have more fun hangouts, and share countless laughs together this year! 🫂✨ We definitely need to plan a food hang and go out for tasty treats super soon, no excuses! 😋😋😋
`,
    photos: [
      {
        src: "images/pra-1.jpg",
        caption: "Studying on the same brain cell loll",
      },
      {
        src: "images/pra-2.jpg",
        caption: "Slayyyyy💅💅💅💅💅",
      },
    ],
  },
  {
    displayName: "Khwahish",
    nicknames: ["khwahish","khushi","aarzu","aarzu qureshi", "khwahish bharadwaj"],
    title: "Happy New Year, Khwahish!",
    message: `Happy New Year Khwahish! 🥳🎉✨ 
I honestly don't know what I would have done without you in 2026 yaarrr... Thank you soooooooo muchhhhh for always listening to my endless rants, giving the absolute best advice, and staying by my side through all the crazy moments! 🫂🫂🫂
You bring so much positivity, sanity, and fun into my life, and I'm beyond grateful for our deep, genuine friendship. All our late-night talks, venting sessions, and shared laughs mean the absolute world to me, and you're truly irreplaceable. 
I hope 2027 brings you all the immense happiness, endless success, peace, and amazing things you deserve. Stay awesome and wonderful as always, and let's conquer this upcoming year together! 🫂💖✨
`,
    photos: [
      {
        src: "images/khw-1.jpg",
        caption: "Studying with 1 same brain cell and still managing to get good grades 😭",
      },
      {
        src: "images/khw-2.jpg",
        caption: "Princessssss✨✨✨",
      },
      {
        src: "images/khw-3.jpg",
        caption: "Pookie uss✨😂",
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