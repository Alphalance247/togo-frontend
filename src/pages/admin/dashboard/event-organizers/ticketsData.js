import {
  AboutHero,
  AutomobileHero,
  EarnHero,
  TourHero,
  VehicleHero,
} from "@assets";

export const ACTIVE_EVENT_TICKETS = [
  {
    id: "africa-summit",
    shortTitle: "Africa Summit",
    title: "Africa Summit For Start-Ups",
    location: "Ikeja, Lagos",
    dateSummary: "Fri, May 6th, 10AM + 20 more",
    fullDate: "Friday May 6th 2025",
    timeRange: "10:00 AM - 6:00 PM WAT",
    ticketCountLabel: "250 tickets",
    image: TourHero,
    about:
      "Join founders, investors, and ecosystem builders at the Africa Summit For Start-Ups in Ikeja, Lagos for keynote sessions, pitch showcases, and curated networking.",
  },
  {
    id: "tech-innovators",
    shortTitle: "Tech Innovators",
    title: "Tech Innovators Conference",
    location: "Nairobi, Kenya",
    detailLocation: "Ikeja, Lagos",
    dateSummary: "Sat, June 15th, 9AM + 15 more",
    fullDate: "Friday May 5th 2025",
    timeRange: "10:00 AM- 6:00 PM WAT",
    ticketCountLabel: "300 tickets",
    image: AboutHero,
    about:
      "Join us at the Tech Innovators Summit in Lagos, where industry leaders and tech enthusiasts converge to explore the latest advancements in technology. This premier conference will feature keynote speakers, panel discussions, and networking opportunities designed to inspire and empower innovators from around the globe.",
  },
  {
    id: "digital-creatives",
    shortTitle: "Digital Creatives",
    title: "Digital Creatives Expo",
    location: "Accra, Ghana",
    dateSummary: "Wed, July 20th, 11AM + 10 more",
    fullDate: "Wednesday July 20th 2025",
    timeRange: "11:00 AM - 5:00 PM WAT",
    ticketCountLabel: "150 tickets",
    image: EarnHero,
    about:
      "A vibrant gathering for designers, filmmakers, and digital creators featuring live workshops, portfolio reviews, and brand collaborations.",
  },
  {
    id: "future-of-work",
    shortTitle: "Future of Work",
    title: "Future of Work Forum",
    location: "Lagos, Nigeria",
    dateSummary: "Mon, August 14th, 9AM + 5 more",
    fullDate: "Monday August 14th 2025",
    timeRange: "9:00 AM - 4:00 PM WAT",
    ticketCountLabel: "200 tickets",
    image: AutomobileHero,
    about:
      "Explore hybrid collaboration, AI workflows, and talent mobility with HR and operations leaders across West Africa.",
  },
  {
    id: "sustainable-tech",
    shortTitle: "Sustainable Tech",
    title: "Sustainable Tech Summit",
    location: "Kampala, Uganda",
    dateSummary: "Thu, September 30th, 10AM + 8 more",
    fullDate: "Thursday September 30th 2025",
    timeRange: "10:00 AM - 5:00 PM WAT",
    ticketCountLabel: "180 tickets",
    image: VehicleHero,
    about:
      "Connecting clean-mobility pioneers, climate-tech founders, and policy makers building sustainable urban infrastructure.",
  },
];

export const USED_EVENT_TICKETS = [
  {
    id: "lagos-mobility-week",
    shortTitle: "Mobility Week",
    title: "Lagos Mobility Week",
    location: "Victoria Island, Lagos",
    dateSummary: "Fri, March 14th, 9AM",
    fullDate: "Friday March 14th 2025",
    timeRange: "9:00 AM - 5:00 PM WAT",
    ticketCountLabel: "120 used",
    image: AboutHero,
    about:
      "Completed transit and urban mobility showcase bringing together fleet partners, commuters, and city planners.",
  },
  {
    id: "founders-mixer",
    shortTitle: "Founders Mixer",
    title: "West Africa Founders Mixer",
    location: "Lekki Phase 1, Lagos",
    dateSummary: "Sat, February 22nd, 5PM",
    fullDate: "Saturday February 22nd 2025",
    timeRange: "5:00 PM - 9:00 PM WAT",
    ticketCountLabel: "85 used",
    image: TourHero,
    about:
      "Evening networking mixer for startup operators, angel investors, and mobility partners.",
  },
];

export const ALL_EVENT_TICKETS = [
  ...ACTIVE_EVENT_TICKETS,
  ...USED_EVENT_TICKETS,
];
