// Genuine Google reviews supplied by the owner, copied word for word.
// Never invent, reword or "tidy" an entry. Add a rating only when you know the
// stars that guest actually gave; the guest book then shows them.
export interface Review {
  name: string;
  text: string;
  /** 1 to 5, exactly as the guest gave it on Google. */
  rating?: 1 | 2 | 3 | 4 | 5;
  /** True when Google cut the text off at "More". */
  cut?: boolean;
}

export const reviews: readonly Review[] = [
  {
    name: "Gautam S Naik",
    text: "Had an amazing experience at Akash Lavish Resort! The overall ambience was beautiful and peaceful, making it a perfect place to spend quality time with friends and family. The resort was well maintained, the surroundings were pleasant, and the staff were friendly and helpful.\n\nThe food was delicious, and the activities and facilities made the stay even more enjoyable. Everything came together really well for a relaxing and memorable experience.\n\nDefinitely a great place for a weekend getaway. Would love to visit again! ❤️✨",
  },
  {
    name: "yaseen khan",
    text: "Really enjoyed our stay at Akash Lavish Resort. The peaceful atmosphere, lake view, good food and adventure activities made it a great experience. Special thanks to Manager Nadeem and the team for their friendly service and hospitality. Overall, a very nice place to relax and spend time with family or friends. ⭐",
  },
  {
    name: "Heena Khan",
    text: "Very nice place friendly staff and beautiful nature. The ambience was very good very hygienic place. Well maintained there are lot of activities to enjoy. The best day out spot and also to stay.",
    cut: true,
  },
  {
    name: "Kanvi kani",
    text: "Nice place to visit with family and friends and enjoy the nature , kanva back water boating and many other games",
    cut: true,
  },
  {
    name: "Hruthik Raj",
    text: "It was a good experience in this resort nice rooms good staff tasty food 😋 tent stays and rooms with AC and nice indore and outdone active good environment 😀",
    cut: true,
  },
  {
    name: "NS Gaming world",
    text: "Had a fantastic time at this resort with friends! The vibe was amazing, the surroundings were beautiful, and we enjoyed every moment of our stay. It was the perfect place to chill, have fun, and make unforgettable memories together. Overall, a wonderful experience and definitely a place worth visiting!",
    cut: true,
  },
  {
    name: "VARUN KUMAR.P",
    text: "It was a good experience in resort thankyou so much.. had a nice experience with the guyz, staffs was co kinde to us had a good experience, room so clean and tidyyy budget friendly place visited😍",
    cut: true,
  },
  {
    name: "King Khan",
    text: "This is shahrukh today I came with my family it's was very very good atmosphere of the resort I loved very much you all of them also visit",
    cut: true,
  },
  {
    name: "Fathima Sanu",
    text: "It was a great experience having there good food n good hospitality",
  },
  {
    name: "Kiran S",
    text: "Service ppl was very good...\nVery Responsive..\nAnd to be maintained more..",
  },
  {
    name: "chandan state",
    text: "A perfect escape where comfort meets nature.... highly recommend to come...❤️",
  },
  {
    name: "Rakesh S",
    text: "Peaceful vibes beautiful views and unforgettable memories....❤️",
  },
  {
    name: "Rahul",
    text: "It was good and well treated by the people.",
  },
  {
    name: "Javeed Pasha",
    text: "Very very good atmosphere very cleaness",
    cut: true,
  },
  {
    name: "Prajwal H p",
    text: "It was good and nice place",
    cut: true,
  },
  {
    name: "Amrin Taj",
    text: "Superb place",
    cut: true,
  },
];
