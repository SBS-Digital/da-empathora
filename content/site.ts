// All site copy lives here so edits are one-file changes.
// Anything not yet confirmed by Da Empathora is left out or marked "to come".

export const isPreview = true;

export const site = {
  name: "Da Empathora Inc.",
  tagline: "Giving Hope. Changing Lives.",
  description:
    "Da Empathora Inc. is a nonprofit organization creating spaces for compassion, empowerment, connection and transformation through conferences, retreats, community outreach and more.",
  url: "https://www.daempathora.org",
  email: "daempathorainc@gmail.com",
  footerBlurb:
    "A nonprofit organization where compassion meets purpose, empowerment inspires change and communities thrive.",
  // Clover payment link from Da Empathora. While empty, the Give section shows an interest form.
  giveUrl: "",
};

// The President's photo and caption. Add her name here when she supplies it.
export const president = {
  name: "",
  title: "President",
  image: "/images/president.webp",
  alt: "The President of Da Empathora Inc., seated, wearing a black lace dress and a black and gold feathered hat.",
};

export const presidentCaption = [president.name, `${president.title}, ${site.name}`]
  .filter(Boolean)
  .join(" · ");

export const builtBy = { label: "SBS Digital LLC", url: "https://sitesbystephen.com" };

export const nav = [
  { href: "/about", label: "About" },
  { href: "/initiatives", label: "Initiatives" },
  { href: "/grace-glamour-glory", label: "Grace, Glamour & Glory" },
  { href: "/events", label: "Upcoming Events" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/contact", label: "Contact" },
];

export const giveLink = { href: "/get-involved#give", label: "Give" };

export const values = [
  {
    name: "Compassion",
    short: "Leading with empathy and kindness.",
    long: "Everything we do begins with empathy. We meet people where they are and treat every person with kindness and dignity.",
  },
  {
    name: "Empowerment",
    short: "Inspiring confidence and growth.",
    long: "We help people recognize their worth and their potential. We create opportunities that build confidence, skills and courage.",
  },
  {
    name: "Connection",
    short: "Creating meaningful communities.",
    long: "No one grows alone. We bring people together in welcoming spaces where relationships, support and collaboration can flourish.",
  },
  {
    name: "Transformation",
    short: "Creating opportunities for lasting change.",
    long: "We believe change is possible for every person and every community. We design experiences that encourage reflection, renewal and purposeful action.",
  },
];

export type Initiative = {
  id: string;
  name: string;
  summary: string;
  expect: string[];
  image: string;
  alt: string;
};

export const initiatives: Initiative[] = [
  {
    id: "conferences",
    name: "Empowerment Conferences",
    summary:
      "Bringing people together to inspire, educate, motivate and encourage personal and professional growth.",
    expect: [
      "Inspiring speakers and honest conversations",
      "Learning that supports personal and professional growth",
      "A room full of people who want to grow together",
    ],
    image: "/images/conference.webp",
    alt: "A woman speaking into a microphone to a seated audience",
  },
  {
    id: "retreats",
    name: "Transformational Retreats",
    summary:
      "Creating opportunities for reflection, renewal, healing, self-discovery and meaningful connections.",
    expect: [
      "Time and space to pause, reflect and renew",
      "Room for healing and self-discovery",
      "Meaningful connections with others on the same journey",
    ],
    image: "/images/retreat.webp",
    alt: "A group of women in a green field making heart shapes with their hands",
  },
  {
    id: "outreach",
    name: "Community Outreach",
    summary:
      "Extending compassion through charitable initiatives, giving programs and hands-on community involvement.",
    expect: [
      "Charitable initiatives that meet real needs",
      "Giving programs that share resources with neighbors",
      "Hands-on ways to serve alongside others",
    ],
    image: "/images/outreach.webp",
    alt: "Volunteers packing food bags under a tent",
  },
  {
    id: "support",
    name: "Support & Advocacy",
    summary:
      "Providing encouragement, resources and opportunities that uplift individuals and families.",
    expect: [
      "Encouragement when it is needed most",
      "Connections to helpful resources",
      "Opportunities that uplift individuals and families",
    ],
    image: "/images/support.webp",
    alt: "Two women talking and laughing by a bright window",
  },
  {
    id: "mentorship",
    name: "Networking & Mentorship",
    summary:
      "Building meaningful relationships, fostering collaboration and creating supportive environments where people can thrive.",
    expect: [
      "Relationships built on trust and shared purpose",
      "Collaboration across backgrounds and experience",
      "Supportive spaces where people can thrive",
    ],
    image: "/images/mentor.webp",
    alt: "Three women sitting together on a couch, talking over mugs",
  },
  {
    id: "events",
    name: "Special Events & Initiatives",
    summary:
      "Hosting impactful programs and experiences that celebrate purpose, promote unity and inspire positive change.",
    expect: [
      "Gatherings that celebrate purpose",
      "Programs that bring the community together",
      "Experiences that inspire positive change",
    ],
    image: "/images/event.webp",
    alt: "An elegant table set with white flowers and candles",
  },
];

export const home = {
  hero: {
    label: "Da Empathora Inc.",
    title: "Where Compassion Meets Purpose.",
    subtitle: "Empowering lives. Inspiring hope. Transforming communities.",
  },
  intro: {
    label: "Who We Are",
    title: "More than an organization. A movement of compassion.",
    body: [
      "At Da Empathora Inc., we believe everyone deserves to be seen, heard, valued, supported and empowered to reach their fullest potential.",
      "Through a range of initiatives, we create meaningful experiences, provide support, inspire personal growth and work to make a lasting difference in the lives of individuals, families and communities.",
    ],
  },
  vision:
    "A world where compassion creates opportunities, empowerment transforms lives, and communities flourish through unity, kindness and purposeful service.",
};

export const about = {
  story: [
    "At Da Empathora Inc., we believe that true greatness is not measured solely by personal accomplishments, but by the lives we touch, the hope we inspire and the legacy we leave behind.",
    "We are a purpose-driven nonprofit organization dedicated to empowering individuals, fostering meaningful connections, nurturing personal growth and creating opportunities for positive transformation.",
    "Through conferences, retreats, community outreach and empowerment initiatives, we create spaces where people can rediscover their worth, embrace their potential and step confidently into their purpose.",
  ],
  president: [
    "Da Empathora Inc. is led by its President, who believes everyone deserves to be seen, heard, valued and supported.",
    "Through conferences, retreats, community outreach and Grace, Glamour & Glory, she brings people together to grow, to serve and to lift one another up.",
  ],
  closing: "Your presence matters. Your purpose matters. Your impact begins here.",
  mission:
    "To empower individuals, foster meaningful connections, nurture personal growth and create opportunities for positive transformation.",
};

export const ggg = {
  name: "Grace, Glamour & Glory",
  line: "A journey of rediscovery, renewal and elevation.",
  description:
    "Grace, Glamour & Glory is our signature experience for women, designed to nourish the soul, celebrate womanhood and encourage every woman to recognize her potential.",
  queens: {
    title: "The Three Queens",
    intro:
      "Three women are crowned during Grace, Glamour & Glory, chosen for their accomplishments, their character and their involvement in the community.",
    names: ["Queen of Grace", "Queen of Glamour", "Queen of Glory"],
  },
  themes: [
    {
      name: "Rediscovery",
      text: "Reconnect with who you are, what you value and the gifts you carry.",
    },
    {
      name: "Renewal",
      text: "Rest, reflect and refresh your spirit in a space made for you.",
    },
    {
      name: "Elevation",
      text: "Leave encouraged to step into your purpose with confidence.",
    },
  ],
};

export const ways = [
  {
    id: "attend",
    name: "Attend an event",
    text: "Join us at a conference, retreat or community gathering. Leave your email and we will let you know when new events are announced.",
  },
  {
    id: "volunteer",
    name: "Volunteer",
    text: "Give your time and talents to outreach projects, events and programs that uplift individuals and families.",
  },
  {
    id: "partner",
    name: "Partner with us",
    text: "Organizations, churches, businesses and community groups can collaborate with us to extend our reach and impact.",
  },
];

export const give = {
  label: "Give",
  title: "Support our work",
  body: [
    "Your gift helps us host conferences and retreats, reach neighbors through community outreach and create gatherings where people feel welcome.",
    "Every gift, whatever its size, goes toward this work.",
  ],
  // Shown under the button when site.giveUrl is set.
  helper: "You will be taken to our secure Clover payment page.",
  // Shown above the interest form while site.giveUrl is empty.
  interest: "Online giving is coming soon. Leave your name and email and we will let you know how to give.",
};

export const contactReasons = ["General", "Events", "Volunteering", "Partnership", "Media"];

// Upcoming events. Dates are ISO (YYYY-MM-DD).
// On the day registration opens, paste the Eventbrite link into registration.url:
// the Events page, the Grace, Glamour & Glory page and the popup switch to "Reserve Your Spot".
export type SiteEvent = {
  id: string;
  name: string;
  start: string;
  end: string;
  datesLabel: string;
  location: string;
  registration: { opensOn: string; opensLabel: string; url: string };
  href: string;
  summary: string;
};

export const events: SiteEvent[] = [
  {
    id: "ggg-2027",
    name: "Grace, Glamour & Glory",
    start: "2027-06-12",
    end: "2027-06-14",
    datesLabel: "June 12 to 14, 2027",
    location: "",
    registration: { opensOn: "2027-01-15", opensLabel: "January 15, 2027", url: "" },
    href: "/grace-glamour-glory",
    summary:
      "Our signature experience for women: three days to rest, reconnect and celebrate, including the crowning of the Three Queens.",
  },
];

export const featuredEvent = events[0];

export function registrationLine(e: SiteEvent) {
  return e.registration.url
    ? "Early-bird registration is open."
    : `Early-bird registration opens ${e.registration.opensLabel}.`;
}

// Save-the-date artwork for the popup. Set image once the file is in public/images/.
export const saveTheDate = {
  image: "",
  alt: "Save the date: Grace, Glamour & Glory, June 12 to 14, 2027",
  heading: "Save the date",
  line: "Early-bird registration opens January 15, 2027. Leave your name and email and we will let you know.",
};

export const community = {
  label: "Community Engagement",
  title: "Thanksgiving, shared with our neighbors.",
  body: [
    "At Thanksgiving, volunteers and supporters packed turkeys and groceries and gave them to families in our community.",
    "It is one of the ways we put compassion into practice, close to home.",
  ],
  videoLabel:
    "Video of Da Empathora's Thanksgiving giveaway: volunteers packing turkeys and groceries for families. Captions are shown in the video.",
};
