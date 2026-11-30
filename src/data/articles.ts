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
  {
    slug: 'japandi-nordic-small-spaces',
    titleKey: 'journal.titleJapandi',
    categoryKey: 'journal.categoryInterior',
    readKey: 'journal.readMinutes06',
    heroImage: img('photo-1586023492125-27b2c045efd7'),
    bodyImage: img('photo-1616594039964-ae9021a400a0'),
    content: {
      bn: {
        excerpt:
          'প্রাকৃতিক কাঠ, সূক্ষ্ম আলোছায়া এবং অপ্রয়োজনীয় বাহুল্য বর্জন করে কিভাবে ছোট অ্যাপার্টমেন্টকেও প্রশস্ত ও প্রশান্তিময় করে তোলা যায়।',
        sections: [
          {
            heading: 'দুই সংস্কৃতি, একই দর্শন',
            paragraphs: [
              'জাপানি ওয়াবি-সাবি আর স্ক্যান্ডিনেভিয়ার হ্যুগে, দুই ধারার মূল কথাই এক: যা দরকার নেই, তা রাখো না। প্রাকৃতিক কাঠ, লিনেন আর মাটির রঙের এই নকশায় প্রতিটি জিনিসের একটা কাজ থাকে, আর খালি জায়গাটুকুও নকশার অংশ। ছোট ঘরে এই শৃঙ্খলাই সবচেয়ে বড় বিলাসিতা।',
            ],
          },
          {
            heading: 'আলোই সবচেয়ে বড় আসবাব',
            paragraphs: [
              'ভারী পর্দার বদলে হালকা লিনেন, গাঢ় রঙের বদলে উষ্ণ সাদা দেয়াল, আলো ঘরে ঢুকলেই পরিসর বড় দেখায়। আয়না বা কাচের ব্যবহারে আলো ছড়িয়ে দিলে ছোট ঘরও গভীর মনে হয়। সন্ধ্যার জন্য স্তরভিত্তিক হালকা আলো রাখুন, একটা বড় ঝাড়বাতির বদলে কয়েকটা নরম আলোর উৎস।',
            ],
          },
          {
            heading: 'ঢাকার ছোট ফ্ল্যাটে প্রয়োগ',
            paragraphs: [
              'বহুমুখী আসবাব বেছে নিন: ভাঁজ করা যায় এমন টেবিল, স্টোরেজসহ বসার জায়গা, দেয়ালজুড়ে তাক। কম উচ্চতার আসবাবে ছাদ উঁচু দেখায়, আর মেঝের যতটা অংশ চোখে পড়ে, ঘর তত বড় লাগে। রঙ রাখুন দুই-তিনটির মধ্যে, বাকি বৈচিত্র্য আসুক কাঠ ও কাপড়ের টেক্সচারে।',
            ],
          },
        ],
      },
      en: {
        excerpt:
          'How natural wood, soft light and shade, and the removal of everything unnecessary can make even a small apartment feel spacious and calm.',
        sections: [
          {
            heading: 'Two cultures, one philosophy',
            paragraphs: [
              'Japanese wabi-sabi and Scandinavian hygge share one principle: keep only what you need. In this style of natural wood, linen and earthy tones, everything has a purpose, and the empty space is part of the design. In a small home, that discipline is the greatest luxury.',
            ],
          },
          {
            heading: 'Light is the biggest piece of furniture',
            paragraphs: [
              'Sheer linen instead of heavy curtains, warm white walls instead of dark colours: once light enters, a room looks larger. Mirrors and glass spread the light further. For the evening, use layered soft lighting rather than one large fixture.',
            ],
          },
          {
            heading: 'Applying it in a small Dhaka flat',
            paragraphs: [
              'Choose multi-purpose furniture: foldable tables, storage seating, wall-length shelving. Low furniture makes ceilings feel higher, and the more floor you can see, the bigger the room feels. Keep colours to two or three, and let wood and fabric textures provide the variety.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'nature-meets-concrete',
    titleKey: 'journal.titleNatureConcrete',
    categoryKey: 'journal.categoryArchitectTalks',
    readKey: 'journal.readMinutes12',
    heroImage: img('photo-1449157291145-7efd050a4d0e'),
    bodyImage: img('photo-1511818966892-d7d671e672a2'),
    content: {
      bn: {
        excerpt:
          'কীভাবে শহরের ইট-কাঠের ভিড়েও তৈরি করা যায় সবুজ ও আলোর উন্মুক্ত সমাহার? প্রখ্যাত স্থপতিদের সাথে দীর্ঘ আলাপচারিতা।',
        sections: [
          {
            heading: 'শহরটা বদলাচ্ছে',
            paragraphs: [
              'ঢাকার নতুন প্রজন্মের স্থপতিরা আর শুধু কংক্রিটের বাক্স বানাতে চান না। তাঁদের নকশায় ফিরে আসছে উঠান, ছাদবাগান আর ভবনের ভেতর দিয়ে বয়ে যাওয়া সবুজ। কথা বলতে গিয়ে একজন স্থপতি বলছিলেন, আগে ক্লায়েন্ট চাইতেন বেশি ঘর, এখন চান বেশি আলো।',
            ],
          },
          {
            heading: 'উঠান ফিরে আসছে',
            paragraphs: [
              'পুরনো ঢাকার বাড়ির উঠান ছিল পরিবারের প্রাণকেন্দ্র। আধুনিক বহুতল ভবনে সেই উঠান ফিরছে আকাশ-খোলা আঙিনা, ডাবল-হাইট লবি আর তলা ভেদ করা আলোর কূপ হয়ে। এতে শুধু সৌন্দর্য নয়, বাতাস চলাচলের পথও তৈরি হয়, কমে যায় কৃত্রিম আলো ও শীতাতপের ওপর নির্ভরতা।',
            ],
          },
          {
            heading: 'গাছ শুধু সাজসজ্জা নয়',
            paragraphs: [
              'একটা পরিণত গাছ ছায়া দেয়, তাপমাত্রা কমায়, ধুলো আটকায়। স্থপতিদের হিসাব বলছে, সঠিক দিকে গাছ থাকলে পশ্চিমের দেয়ালের তাপ অনেকটাই কমে। তবে তাঁরা সতর্কও করেন: গাছ মানে রক্ষণাবেক্ষণের দায়িত্ব, পরিকল্পনা ছাড়া লাগানো গাছ ভবনের জন্যই ক্ষতিকর হতে পারে।',
            ],
          },
          {
            heading: 'ক্রেতার চোখেও বদল',
            paragraphs: [
              'বাজারের ভাষাও বদলাচ্ছে। জানালা দিয়ে সবুজ দেখা যায়, এমন ফ্ল্যাটের খোঁজ এখন আগের চেয়ে বেশি। স্থপতিদের বিশ্বাস, আগামী দশকে ঢাকার ভালো ভবন চেনা যাবে তার কংক্রিট দিয়ে নয়, কংক্রিটের ফাঁকে বেঁচে থাকা প্রকৃতি দিয়ে।',
            ],
          },
        ],
      },
      en: {
        excerpt:
          'How can pockets of green and open light be created even amid the city’s brick and concrete? A long conversation with leading architects.',
        sections: [
          {
            heading: 'The city is changing',
            paragraphs: [
              'Dhaka’s new generation of architects no longer wants to build plain concrete boxes. Courtyards, roof gardens and greenery running through buildings are returning to their designs. As one architect put it, clients used to ask for more rooms; now they ask for more light.',
            ],
          },
          {
            heading: 'The courtyard returns',
            paragraphs: [
              'The courtyard was the heart of the old Dhaka home. In modern towers it returns as open-to-sky courts, double-height lobbies and light wells cut through floors. Beyond beauty, these create paths for air to move, reducing dependence on artificial light and cooling.',
            ],
          },
          {
            heading: 'Trees are not decoration',
            paragraphs: [
              'A mature tree gives shade, lowers temperature and traps dust. Architects calculate that well-placed trees can significantly cut the heat on a western wall. But they also warn: trees mean maintenance, and planting without a plan can harm the building itself.',
            ],
          },
          {
            heading: 'Buyers see it too',
            paragraphs: [
              'The market’s language is changing as well. Flats with green views are sought after more than before. The architects believe that in the next decade, Dhaka’s best buildings will be recognised not by their concrete, but by the nature alive between it.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'terrace-apartments-gulshan-banani',
    titleKey: 'journal.titleTerrace',
    categoryKey: 'journal.categoryUrbanDesign',
    readKey: 'journal.readMinutes06',
    heroImage: img('photo-1600607687644-c7171b42498f'),
    bodyImage: img('photo-1600210491892-03d54c0aaf87'),
    content: {
      bn: {
        excerpt:
          'সবুজ বাগান ও দিগন্ত ছোঁয়া খোলা আকাশের ছোঁয়ায় বদলে যাওয়া আধুনিক নাগরিক জীবনের গল্প।',
        sections: [
          {
            heading: 'ছাদে নিজের আকাশ',
            paragraphs: [
              'টেরেস মানে শুধু বড় একটা বারান্দা নয়, এটি ঘরের বাইরে আরেকটা ঘর। সকালের চা, সন্ধ্যার আড্ডা, ছোট্ট বাগান, সবকিছুর জায়গা হয় সেখানে। মহামারীর পর থেকে খোলা জায়গার এই চাহিদা ঢাকার অভিজাত এলাকায় চোখে পড়ার মতো বেড়েছে।',
            ],
          },
          {
            heading: 'গুলশান-বনানীর হিসাব',
            paragraphs: [
              'এই এলাকাগুলোতে প্রতি বর্গফুটের দাম আকাশছোঁয়া, তবু টেরেসসহ ফ্ল্যাট বিক্রি হচ্ছে দ্রুত। কারণটা সহজ: জমি কেনা যায়, কিন্তু আকাশ কেনা যায় না। ডেভেলপাররাও এখন ছাদের নকশায় আগের চেয়ে বেশি মনোযোগ দিচ্ছেন, কোথাও কোথাও ব্যক্তিগত ছাদবাগানসহ পেন্টহাউসই প্রকল্পের মূল আকর্ষণ।',
            ],
          },
          {
            heading: 'কেনার আগে যা দেখবেন',
            paragraphs: [
              'টেরেসের পানিনিষ্কাশন ঠিক আছে কিনা, রোদ কোন দিক থেকে কতক্ষণ পড়ে, বৃষ্টির পানি জমে কিনা, এসব যাচাই করুন। সোসাইটির নিয়মে টেরেসে স্থায়ী কাঠামো বা গাছ লাগানোর অনুমতি আছে কিনা, রক্ষণাবেক্ষণের খরচ কত, এসবও চুক্তির আগে পরিষ্কার করে নেওয়া ভালো।',
            ],
          },
        ],
      },
      en: {
        excerpt:
          'A story of modern city life being reshaped by green gardens and open sky that touches the horizon.',
        sections: [
          {
            heading: 'Your own sky on the roof',
            paragraphs: [
              'A terrace is not just a bigger balcony; it is another room outside the home. Morning tea, evening conversations, a small garden — everything finds a place there. Since the pandemic, demand for such open space has visibly grown in Dhaka’s prime neighbourhoods.',
            ],
          },
          {
            heading: 'The Gulshan–Banani equation',
            paragraphs: [
              'Prices per square foot in these areas are sky-high, yet flats with terraces sell fast. The reason is simple: land can be bought, the sky cannot. Developers now pay far more attention to terrace design, and in some projects the penthouse with a private roof garden is the main attraction.',
            ],
          },
          {
            heading: 'What to check before buying',
            paragraphs: [
              'Check the terrace drainage, which direction the sun falls and for how long, and whether rainwater pools anywhere. Clarify before signing whether society rules allow permanent structures or planting on the terrace, and what the maintenance cost will be.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'terracotta-brick-louvres',
    titleKey: 'journal.titleTerracottaBrick',
    categoryKey: 'journal.categorySustainable',
    readKey: 'journal.readMinutes04',
    heroImage: img('photo-1524230572899-a752b3835840'),
    bodyImage: img('photo-1448630360428-65456885c650'),
    content: {
      bn: {
        excerpt:
          'পোড়ামাটির ইট আর লাউভারের ছায়া কীভাবে ঘরের তাপমাত্রা কমিয়ে আনে, তার সহজ বিজ্ঞান ও প্রয়োগ নিয়ে এই লেখা।',
        sections: [
          {
            heading: 'পোড়ামাটির বিজ্ঞান',
            paragraphs: [
              'পোড়ামাটির ইট দিনের তাপ ধীরে ধীরে শোষণ করে, আবার রাতে ধীরে ছেড়ে দেয়। এই ধর্মের কারণে ইটের দেয়ালের ভেতরের তাপমাত্রা কংক্রিটের তুলনায় স্থির থাকে। আমাদের জলবায়ুতে শত শত বছর ধরে ইট টিকে থাকার এটাই আসল কারণ।',
            ],
          },
          {
            heading: 'লাউভার: ছায়া ও বাতাস একসাথে',
            paragraphs: [
              'লাউভার হলো কোণাকুণি ফলকের পর্দা, যা সরাসরি রোদ আটকায় কিন্তু বাতাস ও আভা আলো ঢুকতে দেয়। পশ্চিমমুখী দেয়াল বা জানালায় লাউভার দিলে বিকেলের তাপ অনেকটাই কমে, অথচ ঘর অন্ধকার হয় না। কাঠ, অ্যালুমিনিয়াম কিংবা ইট, তিন মাধ্যমেই লাউভার করা যায়।',
            ],
          },
          {
            heading: 'খরচ ও যত্ন',
            paragraphs: [
              'স্থানীয় উপকরণ বলে খরচ আমদানি করা ফ্যাসাদ উপকরণের চেয়ে কম, কারিগরও সহজলভ্য। পোড়ামাটির রঙ সময়ের সাথে ফিকে হয় না, লাউভারের রক্ষণাবেক্ষণ বলতে মাঝে মাঝে ধুলো পরিষ্কারই যথেষ্ট। টেকসই নির্মাণ মানেই যে ব্যয়বহুল প্রযুক্তি, এই উদাহরণ তার বিপরীত প্রমাণ।',
            ],
          },
        ],
      },
      en: {
        excerpt:
          'The simple science of how terracotta brick and louvre shade bring down indoor temperatures, and how to apply it.',
        sections: [
          {
            heading: 'The science of terracotta',
            paragraphs: [
              'Terracotta brick absorbs the day’s heat slowly and releases it slowly at night. Because of this, temperatures inside brick walls stay steadier than with concrete. It is the real reason brick has endured in our climate for centuries.',
            ],
          },
          {
            heading: 'Louvres: shade and air together',
            paragraphs: [
              'A louvre is a screen of angled slats that blocks direct sun while letting in air and diffused light. On a western wall or window, louvres cut the afternoon heat considerably without darkening the room. They can be made in wood, aluminium or brick.',
            ],
          },
          {
            heading: 'Cost and care',
            paragraphs: [
              'Being local materials, they cost less than imported facade systems, and craftsmen are easy to find. Terracotta’s colour does not fade with time, and louvres need little more than occasional dusting. Sustainable building does not have to mean expensive technology.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'rajuk-deed-verification-mistakes',
    titleKey: 'journal.titleRajukDeed',
    categoryKey: 'journal.categoryLegal',
    readKey: 'journal.readMinutes08',
    heroImage: img('photo-1450101499163-c8848c66ca85'),
    bodyImage: img('photo-1507925921958-8a62f3d1a50d'),
    content: {
      bn: {
        excerpt:
          'জমি বা ফ্ল্যাট কেনার আগে দলিল ও নকশা যাচাইয়ে সবচেয়ে বেশি যে ভুলগুলো হয়, আর সেগুলো এড়ানোর উপায়।',
        sections: [
          {
            heading: 'ভুল ১ ও ২: ধারাবাহিকতা আর খতিয়ান না মেলানো',
            paragraphs: [
              'দলিলের ধারাবাহিকতা মানে মূল মালিক থেকে বর্তমান বিক্রেতা পর্যন্ত প্রতিটি হস্তান্তরের কাগজ ঠিক আছে কিনা। এর একটা ধাপ ভাঙলেই মালিকানা প্রশ্নের মুখে পড়ে। পাশাপাশি সিএস, আরএস ও সর্বশেষ জরিপের খতিয়ানে নাম, দাগ নম্বর আর জমির পরিমাণ মিলিয়ে দেখা জরুরি, শুধু বিক্রেতার দেওয়া কপি দেখে সন্তুষ্ট হবেন না।',
            ],
          },
          {
            heading: 'ভুল ৩ ও ৪: অনুমোদন আর দখল যাচাই না করা',
            paragraphs: [
              'রাজউক বা সংশ্লিষ্ট কর্তৃপক্ষের অনুমোদিত নকশার সাথে বাস্তব নির্মাণ মিলিয়ে দেখুন: তলা সংখ্যা, সেটব্যাক, ফ্ল্যাটের আকারে গরমিল থাকলে পরে বিপদ। আর জমির ক্ষেত্রে দখল কার, সীমানা ঠিক আছে কিনা, পাশের জমির মালিকদের সাথে কথা বলে যাচাই করুন। কাগজে ঠিক থাকলেও দখল নিয়ে বিরোধ থাকতে পারে।',
            ],
          },
          {
            heading: 'ভুল ৫: খাজনা ও নামজারি এড়িয়ে যাওয়া',
            paragraphs: [
              'হালনাগাদ ভূমি উন্নয়ন করের রসিদ আর নামজারির কাগজ দেখা অনেকেই এড়িয়ে যান। অথচ নামজারি না থাকলে রেজিস্ট্রির পরেও জমি নিজের নামে রেকর্ড করা ঝামেলার। শেষ পরামর্শ: পুরো যাচাইটা নিজে না করে অভিজ্ঞ আইনজীবী বা নির্ভরযোগ্য প্রতিষ্ঠান দিয়ে করান, এই খরচটাই সবচেয়ে সস্তা সুরক্ষা।',
            ],
          },
        ],
      },
      en: {
        excerpt:
          'The mistakes people make most often when verifying deeds and approved plans before buying land or a flat, and how to avoid them.',
        sections: [
          {
            heading: 'Mistakes 1 and 2: not checking the chain and the records',
            paragraphs: [
              'The chain of title means every transfer from the original owner to the current seller is documented. If one link is broken, ownership itself comes into question. Alongside this, match the name, plot number and land quantity across the CS, RS and latest survey records, and do not rely only on copies the seller provides.',
            ],
          },
          {
            heading: 'Mistakes 3 and 4: skipping approval and possession checks',
            paragraphs: [
              'Compare the built structure with the plan approved by RAJUK or the relevant authority: discrepancies in floors, setbacks or flat sizes cause trouble later. For land, verify who actually possesses it and whether the boundaries are settled, by speaking with neighbouring owners. Papers can be in order while possession is disputed.',
            ],
          },
          {
            heading: 'Mistake 5: ignoring tax receipts and mutation',
            paragraphs: [
              'Many buyers skip the up-to-date land development tax receipts and the mutation papers. Yet without mutation, recording the land in your own name after registration becomes difficult. Final advice: have the whole verification done by an experienced lawyer or a trusted firm. It is the cheapest protection you can buy.',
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
