export const tours = [
  {
    id: 1,
    title: "Goa Trip",
    duration: "3 Days • 2 Nights",
    price: 9000,
    category: "Group",
    image: "/images/goa.png",
    images: ["/images/goa.png", "/images/goa2.png"],
    video: "https://www.youtube.com/embed/4c7m8Gg1p6Q",

    itinerary: [
      { day: 1, title: "Arrival & Beach Visit", desc: "Check-in and relax at Baga Beach" },
      { day: 2, title: "Water Sports", desc: "Parasailing, jet ski, banana ride" },
      { day: 3, title: "Shopping & Departure", desc: "Local market visit and checkout" },
    ],

    inclusions: ["Hotel stay", "Breakfast", "Transport"],
    exclusions: ["Flights", "Personal expenses"],
    description: "Enjoy Goa beaches, nightlife, and water sports with friends.",
  },

  {
    id: 2,
    title: "Manali Trip",
    duration: "4 Days • 3 Nights",
    price: 13000,
    category: "Family",
    image: "/images/manali.png",
    images: ["/images/manali.png"],
    video: "https://www.youtube.com/embed/Z5n6g5Yy5GQ",

    itinerary: [
      { day: 1, title: "Arrival", desc: "Reach Manali and hotel check-in" },
      { day: 2, title: "Solang Valley", desc: "Adventure sports and sightseeing" },
      { day: 3, title: "Rohtang Pass", desc: "Snow activities and views" },
      { day: 4, title: "Departure", desc: "Return journey" },
    ],

    inclusions: ["Hotel", "Breakfast", "Sightseeing"],
    exclusions: ["Flights", "Personal expenses"],
    description: "Experience snow mountains and adventure in Manali.",
  },

  {
    id: 3,
    title: "Darjeeling Trip",
    duration: "4 Days • 3 Nights",
    price: 11000,
    category: "Honeymoon",
    image: "/images/darjeeling.png",
    images: ["/images/darjeeling.png"],
    video: "https://www.youtube.com/embed/0rY1yS3sYgk",

    itinerary: [
      { day: 1, title: "Arrival", desc: "Check-in and explore local market" },
      { day: 2, title: "Tiger Hill", desc: "Sunrise view and tea gardens" },
      { day: 3, title: "Sightseeing", desc: "Zoo, ropeway, monastery" },
      { day: 4, title: "Departure", desc: "Return journey" },
    ],

    inclusions: ["Hotel", "Breakfast", "Transport"],
    exclusions: ["Flights", "Shopping"],
    description: "Romantic hill station trip with tea gardens and sunrise views.",
  },

  {
    id: 4,
    title: "Kerala Trip",
    duration: "5 Days • 4 Nights",
    price: 16000,
    category: "Family",
    image: "/images/kerala.png",
    images: ["/images/kerala.png"],
    video: "https://www.youtube.com/embed/7G9H7tRkR0I",

    itinerary: [
      { day: 1, title: "Arrival", desc: "Check-in and relax" },
      { day: 2, title: "Munnar", desc: "Tea plantations and waterfalls" },
      { day: 3, title: "Alleppey", desc: "Houseboat stay" },
      { day: 4, title: "Kochi", desc: "City tour and shopping" },
      { day: 5, title: "Departure", desc: "Return journey" },
    ],

    inclusions: ["Hotel", "Breakfast", "Houseboat"],
    exclusions: ["Flights", "Personal expenses"],
    description: "Relaxing backwaters and scenic Kerala experience.",
  },

  {
    id: 5,
    title: "Jaipur Trip",
    duration: "2 Days • 1 Night",
    price: 7000,
    category: "Student",
    image: "/images/jaipur.png",
    images: ["/images/jaipur.png"],
    video: "https://www.youtube.com/embed/j6kW3zYkq9c",

    itinerary: [
      { day: 1, title: "Arrival", desc: "Visit Amer Fort and City Palace" },
      { day: 2, title: "Sightseeing", desc: "Hawa Mahal and markets" },
    ],

    inclusions: ["Hotel", "Breakfast"],
    exclusions: ["Flights", "Shopping"],
    description: "Budget-friendly cultural trip to Pink City.",
  },

  {
    id: 6,
    title: "Ladakh Trip",
    duration: "6 Days • 5 Nights",
    price: 19000,
    category: "Group",
    image: "/images/ladakh.png",
    images: ["/images/ladakh.png"],
    video: "https://www.youtube.com/embed/X8bYk5X6m5I",

    itinerary: [
      { day: 1, title: "Arrival", desc: "Acclimatization in Leh" },
      { day: 2, title: "Local Sightseeing", desc: "Monasteries and palace" },
      { day: 3, title: "Nubra Valley", desc: "Sand dunes and camel ride" },
      { day: 4, title: "Pangong Lake", desc: "Lake visit and camping" },
      { day: 5, title: "Return", desc: "Back to Leh" },
      { day: 6, title: "Departure", desc: "Return journey" },
    ],

    inclusions: ["Hotel", "Transport", "Camping"],
    exclusions: ["Flights", "Permits"],
    description: "Adventure trip to Ladakh with mountains and lakes.",
  },
];