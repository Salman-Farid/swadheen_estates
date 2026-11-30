// Journal articles — real editorial content for the লেখা (Journal) section.
// Titles, categories and read times live in the i18n dictionary (journal.*
// keys); excerpts and body sections live here per locale. Card images and
// article heroes are unique per article.

export type ArticleSection = {
  heading: string
  paragraphs: string[]
}

export type ArticleContent = {
  excerpt: string
  sections: ArticleSection[]
}

export type Article = {
  slug: string
  titleKey: string
  categoryKey: string
  readKey: string
  heroImage: string
  bodyImage: string
  content: Record<'bn' | 'en', ArticleContent>
}

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=85`

export const articles: Article[] = [
  {
    slug: 'which-area-suits-you',
    titleKey: 'journal.titleNeighbourhood',
    categoryKey: 'journal.categoryFieldNotes',
    readKey: 'journal.readMinutes05',
    heroImage: img('photo-1580587771525-78b9dba3b914'),
    bodyImage: img('photo-1600596542815-ffad4c1539a9'),
    content: {
      bn: {
        excerpt:
          'বাড়ি কেনার সময় আমরা ঘরের ভেতরটা খুঁটিয়ে দেখি, কিন্তু দিনের বেশিরভাগ সময় কাটে এলাকায়। কোন এলাকা আপনার জীবনযাত্রার সঙ্গে মিলবে, তা বোঝার সহজ কিছু উপায় নিয়ে এই লেখা।',
        sections: [
          {
            heading: 'যাতায়াতে কতটা সময় যাবে',
            paragraphs: [
              'অফিস আর স্কুলে যাতায়াতের সময়ই প্রতিদিনের সবচেয়ে বড় খরচ। মানচিত্রের দূরত্ব নয়, ভিড়ের সময়ে আসল সময়টা মেপে দেখুন। প্রতিদিন দুই ঘণ্টা বাঁচলে বছরে তা প্রায় পাঁচশো ঘণ্টা, অর্থাৎ পুরো বিশ দিনের বেশি সময় ফিরে পাওয়া।',
            ],
          },
          {
            heading: 'পানি, গ্যাস আর বিদ্যুৎ',
            paragraphs: [
              'এলাকার সেবার অবস্থাই প্রতিদিনের স্বস্তি ঠিক করে দেয়। পানির চাপ, গ্যাসের সরবরাহ, লোডশেডিংয়ের ধরন, এসব পাশের বাড়ির বাসিন্দাদের কাছে জেনে নিন। বিক্রেতার কথায় ভরসা না করে নিজে যাচাই করাই ভালো।',
            ],
          },
          {
            heading: 'স্কুল, হাসপাতাল আর বাজার',
            paragraphs: [
              'হাঁটা দূরত্বে বাজার আর ওষুধের দোকান থাকলে জীবন অনেক সহজ হয়। সন্তান থাকলে স্কুলের দূরত্ব আর মান দুটোই দেখুন। বড় হাসপাতাল কত দূরে, জরুরি সময়ে পৌঁছাতে কতক্ষণ লাগবে, সেটাও হিসাবে রাখুন।',
            ],
          },
          {
            heading: 'এলাকাটা কোন দিকে এগোচ্ছে',
            paragraphs: [
              'নতুন রাস্তা, মেট্রো স্টেশন বা বড় কোনো প্রকল্প এলে এলাকার চেহারা বদলে যায়। আবার অতিরিক্ত নির্মাণে শান্ত এলাকা ভিড়ে ভরে যেতে পারে। কেনার আগে এলাকার আগামী পাঁচ বছরের পরিকল্পনা জেনে নেওয়া বুদ্ধিমানের কাজ।',
            ],
          },
          {
            heading: 'শেষ কথা: রাতে একবার ঘুরে আসুন',
            paragraphs: [
              'দিনের বেলা সব এলাকাই ভালো লাগে। রাত নটা দশটার দিকে একবার গিয়ে দেখুন আলো, শব্দ আর নিরাপত্তার আসল চেহারাটা। যে এলাকা রাতেও স্বস্তি দেয়, সেখানেই আসলে থাকা যায়।',
            ],
          },
        ],
      },
      en: {
        excerpt:
          'When buying a home we inspect every room, yet most of the day is lived in the neighbourhood. A few simple ways to judge whether an area truly fits the way you live.',
        sections: [
          {
            heading: 'How long the daily trip really takes',
            paragraphs: [
              'The commute is the biggest daily cost of any address. Measure it at rush hour, not on the map. Saving two hours a day adds up to roughly five hundred hours a year — more than twenty full days handed back to you.',
            ],
          },
          {
            heading: 'Water, gas and electricity',
            paragraphs: [
              'Everyday comfort is decided by utilities. Ask the neighbours about water pressure, gas supply and the pattern of load shedding. Verify it yourself rather than taking the seller’s word for it.',
            ],
          },
          {
            heading: 'Schools, hospitals and the market',
            paragraphs: [
              'Life is easier when the market and a pharmacy are a short walk away. With children, weigh both the distance and the quality of schools. Note how far the nearest large hospital is, and how long it takes to reach in an emergency.',
            ],
          },
          {
            heading: 'Where the area is heading',
            paragraphs: [
              'A new road, a metro station or a large project can transform an area — and heavy construction can just as easily crowd out a quiet one. Before buying, learn what the next five years are likely to bring.',
            ],
          },
          {
            heading: 'Finally: visit once at night',
            paragraphs: [
              'Every area looks good in daylight. Go once at nine or ten in the evening and see the real picture of light, noise and safety. The area that still feels calm at night is the one you can actually live in.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'five-questions-before-buying-land',
    titleKey: 'journal.titleFiveQuestions',
    categoryKey: 'journal.categoryBetterBrief',
    readKey: 'journal.readMinutes07',
    heroImage: img('photo-1613419381994-43110b7b918a'),
    bodyImage: img('photo-1525858628969-2c3e8d8e1b42'),
    content: {
      bn: {
        excerpt:
          'জমি কেনা জীবনের সবচেয়ে বড় সিদ্ধান্তগুলোর একটি। তাড়াহুড়ো না করে এই পাঁচটি প্রশ্নের উত্তর জেনে নিলে বড় ধরনের ঝামেলা এড়ানো যায়।',
        sections: [
          {
            heading: '১. দলিল আর খতিয়ান কি হালনাগাদ?',
            paragraphs: [
              'মূল দলিল, বায়া দলিলের ধারাবাহিকতা আর সর্বশেষ খতিয়ান মিলিয়ে দেখুন। নামজারি (মিউটেশন) বিক্রেতার নামে হয়েছে কিনা নিশ্চিত হোন। প্রয়োজনে ভূমি অফিস থেকে সর্বশেষ রেকর্ড তুলে যাচাই করুন।',
            ],
          },
          {
            heading: '২. জমিটা কি সত্যিই বিক্রেতার?',
            paragraphs: [
              'অনেক জমির মালিক একাধিক ওয়ারিশ। সব ওয়ারিশের সম্মতি ছাড়া কেনা জমি পরে বিরোধে পড়তে পারে। বিক্রেতার মালিকানা আর দখল দুটোই যাচাই করুন, পাশের জমির মালিকদের সঙ্গেও কথা বলুন।',
            ],
          },
          {
            heading: '৩. অনুমোদন আর ব্যবহারের নিয়ম কি ঠিক আছে?',
            paragraphs: [
              'জমিটি কোন শ্রেণির (আবাসিক, কৃষি বা জলাভূমি) আর সেখানে বাড়ি করার অনুমতি মিলবে কিনা জেনে নিন। রাজউক বা সংশ্লিষ্ট কর্তৃপক্ষের ভূমি ব্যবহার পরিকল্পনায় জমিটা কীভাবে চিহ্নিত আছে, তা দেখে নিন।',
            ],
          },
          {
            heading: '৪. রাস্তা দিয়ে জমি পর্যন্ত যাওয়া যায় তো?',
            paragraphs: [
              'কাগজে রাস্তা থাকলেও বাস্তবে অনেক জমিতে ঢোকার পথ থাকে না। সরকারি রাস্তা থেকে জমি পর্যন্ত যাওয়ার আইনি অধিকার আছে কিনা নিশ্চিত হোন, না হলে কেনার পর প্রতিদিনের যাতায়াতই ঝামেলা হয়ে দাঁড়াবে।',
            ],
          },
          {
            heading: '৫. দামটা কি বাজারের সঙ্গে মেলে?',
            paragraphs: [
              'একই এলাকার সাম্প্রতিক কেনাবেচার দামের সঙ্গে মিলিয়ে দেখুন। অস্বাভাবিক কম দাম সন্দেহের কারণ হতে পারে। মৌজা দর আর বাজার দর দুটোই জেনে তারপর সিদ্ধান্ত নিন।',
            ],
          },
        ],
      },
      en: {
        excerpt:
          'Buying land is one of the biggest decisions of a lifetime. Answer these five questions before you commit, and most of the serious trouble never happens.',
        sections: [
          {
            heading: '1. Are the deed and the record up to date?',
            paragraphs: [
              'Match the main deed, the chain of earlier deeds and the latest khatian (record of rights). Confirm the mutation is in the seller’s name, and pull the latest record from the land office if anything looks unclear.',
            ],
          },
          {
            heading: '2. Is the land really the seller’s to sell?',
            paragraphs: [
              'Many plots have several heirs. Land bought without every heir’s consent can end up in dispute. Verify both ownership and possession, and talk to the neighbouring plot owners as well.',
            ],
          },
          {
            heading: '3. Do the approvals and land-use rules allow your plan?',
            paragraphs: [
              'Find out the land’s class — residential, agricultural or wetland — and whether you may build on it. Check how the plot is marked in the land-use plan of RAJUK or the relevant authority.',
            ],
          },
          {
            heading: '4. Can you actually reach the plot by road?',
            paragraphs: [
              'A road on paper does not always mean access in real life. Make sure there is a legal right of way from the public road to the plot, or daily access becomes a problem from the first day.',
            ],
          },
          {
            heading: '5. Does the price match the market?',
            paragraphs: [
              'Compare with recent sales in the same area. An unusually low price is a reason to be suspicious, not excited. Know both the official mouza rate and the real market rate before you decide.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'a-home-built-around-daylight',
    titleKey: 'journal.titleChangingLight',
    categoryKey: 'journal.categoryInsideGrove',
    readKey: 'journal.readMinutes04',
    heroImage: img('photo-1509600110300-21b9d5fedeb7'),
    bodyImage: img('photo-1606917454663-343e58811bb1'),
    content: {
      bn: {
        excerpt:
          'দ্য গ্রোভের প্রতিটি ইউনিট সাজানো হয়েছে একটা সহজ প্রশ্ন থেকে: দিনের আলো ঘরের ভেতরে কতটা পৌঁছায়। আলো নিয়ে আমাদের ভাবনার গল্প এটি।',
        sections: [
          {
            heading: 'আলো যেদিক থেকে আসে',
            paragraphs: [
              'দক্ষিণ আর পূর্ব দিকের আলো বাংলাদেশের আবহাওয়ায় সবচেয়ে আরামদায়ক। গ্রোভের বসার ঘরগুলো রাখা হয়েছে এমন দিকে, যাতে সকালের নরম আলো ভেতরে আসে, আবার দুপুরের কড়া রোদ সরাসরি পড়ে না।',
            ],
          },
          {
            heading: 'বড় জানালা, গভীর বারান্দা',
            paragraphs: [
              'শুধু জানালা বড় হলেই হয় না। বারান্দার গভীরতা ঠিক না হলে বৃষ্টি আর রোদ দুটোই ভেতরে ঢোকে। এখানে প্রতিটি বারান্দা এমন গভীরতায় তৈরি, যাতে বর্ষার দিনেও জানালা খোলা রাখা যায়।',
            ],
          },
          {
            heading: 'ছায়া দেওয়ার গাছপালা',
            paragraphs: [
              'ভবনের চারপাশে রাখা হয়েছে ছায়া দেওয়ার মতো গাছের জায়গা। গাছ শুধু সৌন্দর্য নয়, গ্রীষ্মে ঘরের তাপমাত্রাও কয়েক ডিগ্রি কমিয়ে দেয়। সময়ের সঙ্গে ছায়া বাড়বে, ঘর আরও ঠান্ডা হবে।',
            ],
          },
          {
            heading: 'আলো বদলালে ঘরও বদলায়',
            paragraphs: [
              'সকালের আলোয় রান্নাঘর, বিকেলের আলোয় বারান্দা, সন্ধ্যার নরম আলোয় বসার ঘর। দিনের বিভিন্ন সময়ে ঘরের বিভিন্ন অংশ ব্যবহারের কথা ভেবেই প্রতিটি ইউনিটের বিন্যাস করা হয়েছে।',
            ],
          },
        ],
      },
      en: {
        excerpt:
          'Every unit at The Grove was arranged around one simple question: how far does daylight reach inside? This is the story of how we think about light.',
        sections: [
          {
            heading: 'The direction light comes from',
            paragraphs: [
              'In Bangladesh’s climate, southern and eastern light is the most comfortable. The Grove’s living rooms face so that soft morning light comes in, while the harsh midday sun never falls straight inside.',
            ],
          },
          {
            heading: 'Large windows, deep balconies',
            paragraphs: [
              'A big window alone is not enough. If the balcony is not deep enough, both rain and sun find their way in. Here every balcony is built to a depth that lets you keep the windows open even on a monsoon day.',
            ],
          },
          {
            heading: 'Trees that give shade',
            paragraphs: [
              'Around the building we kept room for trees that cast real shade. Trees are not only beautiful — in summer they lower the indoor temperature by several degrees. As the years pass the shade grows, and the home grows cooler.',
            ],
          },
          {
            heading: 'As the light changes, so does the home',
            paragraphs: [
              'The kitchen in morning light, the balcony in the afternoon, the living room in the soft light of evening. Each unit’s layout was planned around using different parts of the home at different hours of the day.',
            ],
          },
        ],
      },
    },
  },
]

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug)
}
