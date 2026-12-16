export interface BlogSection {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

export interface BlogPost {
  id: number
  title: string
  excerpt: string
  author: string
  date: string
  category: string
  readTime: string
  intro: string
  sections: BlogSection[]
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: '5 Things to Check When Buying a Used Tesla',
    excerpt: 'Learn the key inspection points to ensure you\'re getting a quality pre-owned Tesla. From battery health to service history, we cover it all.',
    author: 'EV Store Team',
    date: 'Feb 20, 2025',
    category: 'Buying Guide',
    readTime: '5 min read',
    intro: 'A used Tesla can be a great buy. There is no engine oil, no timing belt and far fewer moving parts than a gas car. But a few things matter more on an EV than on anything else you have bought before. Here are the five we would check first.',
    sections: [
      {
        heading: '1. Battery health and range',
        paragraphs: [
          'The battery is the most valuable part of the car, so start there. Charge the car to 100% (or look at a recent full charge) and compare the estimated range on the screen to what that model and year was rated for when new. A few percent less is normal. A big gap is worth asking about.',
          'Ask the seller whether a battery health check has been done and what it showed. A car that has spent most of its life charged to 80% at home will usually look better than one that was fast charged to 100% every day.',
        ],
      },
      {
        heading: '2. Warranty left on the battery and drive unit',
        paragraphs: [
          'In Canada, Tesla\'s battery and drive unit warranty runs 8 years with a minimum of 70% capacity kept over that time. The distance limit depends on the model: 240,000 km for Model S and Model X, and 160,000 km or 192,000 km for most Model 3 and Model Y versions. The basic vehicle warranty is 4 years or 80,000 km.',
          'Tesla says the warranty transfers to the next owner when the ownership transfer is completed through Tesla. Check the in-service date and the odometer, then work out how much coverage is left. Tesla\'s own warranty page has the current terms.',
        ],
      },
      {
        heading: '3. History, liens and past repairs',
        bullets: [
          'Get a vehicle history report (such as Carfax Canada) to see where the car has been registered and any reported claims.',
          'In BC, a lien search through the Personal Property Registry tells you whether money is still owed on the car.',
          'Look along the panel gaps, under the trunk and frunk seals and at the paint in good light. Uneven gaps or overspray can point to a past repair.',
          'Ask for the service history. Tesla service visits show up in the owner\'s Tesla app and can be shared.',
        ],
      },
      {
        heading: '4. Tires, suspension and brakes',
        paragraphs: [
          'Teslas are heavy and quick, so they can wear tires faster than you might expect. Check tread depth and look for uneven wear, which can mean the alignment is off. Listen for clunks over bumps on the test drive. Brakes usually last a long time thanks to regenerative braking, but in our climate the calipers can seize from lack of use, so make sure they release smoothly.',
        ],
      },
      {
        heading: '5. Features, software and what comes with the car',
        bullets: [
          'Confirm which driver assistance features the car has. Some software features are tied to the car and some to an account, so ask Tesla to confirm what stays with the car after the sale.',
          'Test the screen, cameras, door handles, windows, heated seats and the charge port door.',
          'Check that the mobile charging cable and adapters are included, and that you get both key cards.',
        ],
      },
      {
        heading: 'Want a second set of eyes?',
        paragraphs: [
          'If you are looking at a Tesla in or around Kamloops, call us at 250-828-8761 or send us a message. We are happy to talk through what to look for on any car you are considering.',
        ],
      },
    ],
  },
  {
    id: 2,
    title: 'Tesla Battery Health: What You Need to Know',
    excerpt: 'Understanding Tesla battery degradation, range expectations, and how to maintain optimal battery performance over time.',
    author: 'EV Store Team',
    date: 'Feb 15, 2025',
    category: 'Maintenance',
    readTime: '7 min read',
    intro: 'The question we hear most about used Teslas is "how long will the battery last?" The short answer is a long time. Here is what the numbers say, what to expect in a Kamloops winter, and the simple habits that keep a battery healthy.',
    sections: [
      {
        heading: 'How much range do Teslas lose over time?',
        paragraphs: [
          'Every lithium-ion battery loses some capacity as it ages. Most of that loss happens early, then it levels off. In its 2022 Impact Report, Tesla said Model S and Model X batteries kept about 88% of their capacity on average after 200,000 miles, which is about 320,000 km.',
          'In other words, a well-kept Tesla with typical mileage will usually still have most of its original range when you buy it used.',
        ],
      },
      {
        heading: 'What the warranty covers',
        paragraphs: [
          'In Canada, the battery and drive unit warranty is 8 years with at least 70% of capacity kept over that time. The distance limit is 240,000 km for Model S and Model X, and 160,000 km or 192,000 km for most Model 3 and Model Y versions, depending on the version. Always check the in-service date of the car you are looking at, and Tesla\'s warranty page for the current terms.',
        ],
      },
      {
        heading: 'Why range drops in winter, and why that is not damage',
        paragraphs: [
          'Cold weather slows the chemistry inside the battery and the car uses energy to heat the cabin and the pack. On cold days you will see less range than in summer. That is temporary, and the range comes back when it warms up.',
          'You can cut the winter hit by keeping the car plugged in at home, preconditioning the cabin from the app while it is still plugged in, and using the seat heaters, which use less energy than heating all the air in the car.',
        ],
      },
      {
        heading: 'Habits that keep a battery healthy',
        bullets: [
          'Set a daily charge limit below 100% for everyday driving and save 100% for road trips. The car suggests a daily range in the charging screen.',
          'Some newer Model 3 and Model Y cars use an LFP battery, and Tesla recommends charging those to 100% at least once a week. The charging screen tells you which kind your car has.',
          'Avoid leaving the car sitting near empty or at 100% for long periods.',
          'Supercharging is fine when you need it. For daily driving, slower charging at home is easier on the battery and your wallet.',
          'Keep the software up to date. Tesla often improves battery and charging management through updates.',
        ],
      },
      {
        heading: 'Checking battery health on a used Tesla',
        paragraphs: [
          'Look at the estimated range at a full charge and compare it with the range the car was rated for when new. Ask the seller for any battery health report, and ask how the car was usually charged. If you have questions about a specific car, call us at 250-828-8761.',
        ],
      },
    ],
  },
  {
    id: 3,
    title: 'Charging Your Tesla in Kamloops: A Complete Guide',
    excerpt: 'Everything you need to know about charging your Tesla in Kamloops and the surrounding area, including Supercharger locations and home charging setup.',
    author: 'EV Store Team',
    date: 'Feb 10, 2025',
    category: 'Charging',
    readTime: '6 min read',
    intro: 'Most Tesla owners in Kamloops do almost all of their charging at home and only stop at a Supercharger on longer trips. Here is how home charging works, where the fast chargers are in town, and a few tips for highway driving.',
    sections: [
      {
        heading: 'Home charging',
        paragraphs: [
          'Charging at home overnight is the cheapest and easiest way to own an EV. You wake up to a full battery every day.',
        ],
        bullets: [
          'A regular household outlet works, but it is slow. It is fine as a backup or if you drive very little.',
          'A 240-volt circuit, either a NEMA 14-50 outlet with Tesla\'s mobile connector or a Tesla Wall Connector, is what most owners use. It will fully charge most Teslas overnight.',
          'Have a licensed electrician check your panel and install the circuit. They can tell you whether your panel has room and look after the permit.',
          'Set the charging time in the car or the app if your electricity plan has cheaper hours.',
        ],
      },
      {
        heading: 'Tesla Superchargers in Kamloops',
        paragraphs: [
          'Kamloops has several Supercharger sites. Tesla\'s app and in-car map show live availability and pricing, so check there before you go.',
        ],
        bullets: [
          'Kamloops Visitor Centre, 1290 Trans-Canada Highway: 6 stalls, up to 150 kW.',
          'Petro-Canada, 490 Powwow Trail: 8 stalls, up to 250 kW.',
          'Columbia Square Shopping Centre, 500 Notre Dame Drive: 12 stalls, up to 250 kW.',
        ],
      },
      {
        heading: 'Other fast chargers in town',
        paragraphs: [
          'BC Hydro runs fast chargers in Kamloops too, including a newer site at the Superstore at 910 Columbia Street with NACS connectors that fit a Tesla, and a charger at the Tournament Capital Centre on McGill Road. Apps like PlugShare show these along with other public chargers.',
        ],
      },
      {
        heading: 'Road trips from Kamloops',
        bullets: [
          'Put your destination in the car\'s navigation. It plans Supercharger stops for you and warms the battery before you arrive so it charges faster.',
          'Highway speeds, cold weather and the long climbs on the Coquihalla and Highway 1 use more energy than city driving. Give yourself extra margin in winter.',
          'Charging from about 10% to 80% is the quickest part of a fast charge. Stopping a little more often for shorter charges is often faster overall.',
        ],
      },
      {
        heading: 'Questions about charging?',
        paragraphs: [
          'If you are thinking about switching to a Tesla and want to know how charging would work for your home and your drive, call us at 250-828-8761 or send us a message.',
        ],
      },
    ],
  },
  {
    id: 4,
    title: 'Model 3 vs Model Y: Which Tesla is Right for You?',
    excerpt: 'A detailed comparison of Tesla\'s most popular models to help you decide which one fits your lifestyle and needs.',
    author: 'EV Store Team',
    date: 'Feb 5, 2025',
    category: 'Comparison',
    readTime: '8 min read',
    intro: 'Model 3 and Model Y share a lot: the same minimalist interior, the same large centre screen, the same software and many of the same parts. The difference is mostly about shape, space and how you use your car.',
    sections: [
      {
        heading: 'Model 3: the sedan',
        bullets: [
          'Lower and lighter, so it is usually a little more efficient and gets more range from the same battery.',
          'Sits closer to the road and feels sporty to drive.',
          'Usually costs less than a Model Y of the same year and version.',
          'Has a trunk and a front trunk, but the trunk opening is smaller than a hatch.',
        ],
      },
      {
        heading: 'Model Y: the crossover',
        bullets: [
          'Taller, with a higher seating position that many drivers find easier to get in and out of.',
          'A large hatchback and fold-flat rear seats make it much better for bikes, gear, dogs and hockey bags.',
          'Some Model Y versions were sold with a small third row, for seven seats.',
          'Uses a little more energy than a Model 3 because it is bigger and taller.',
        ],
      },
      {
        heading: 'What about winter?',
        paragraphs: [
          'Both cars are available with dual-motor all-wheel drive, and both handle snow well on good winter tires. Winter tires matter far more than which body style you pick. The Model Y\'s extra ground clearance helps on unplowed side roads and steep driveways.',
        ],
      },
      {
        heading: 'Which one should you choose?',
        paragraphs: [
          'Choose a Model 3 if you mostly drive yourself or one passenger, want the most range for your money and like a sportier feel.',
          'Choose a Model Y if you carry kids, pets or gear, want a higher seat and an easier-to-load cargo area, or need the option of seven seats.',
        ],
      },
      {
        heading: 'Try both',
        paragraphs: [
          'The best way to decide is to sit in both and load your own gear. Call us at 250-828-8761 or send us a message to ask what we have in stock.',
        ],
      },
    ],
  },
]

export function getBlogPostById(id: string): BlogPost | undefined {
  return blogPosts.find((post) => post.id.toString() === id)
}
