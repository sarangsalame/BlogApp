import { NextResponse } from "next/server";

const blogs = {
  posts: [
    {
      id: 1,
      title: "Exploring the Mountains",
      content:
        "Join me on a breathtaking journey through the rocky mountains, where every trail challenges your endurance and rewards you with panoramic views. From snow-capped peaks to hidden valleys, this adventure is a reminder of nature’s grandeur.",
      image: "/images/mountain.jpg",
    },
    {
      id: 2,
      title: "City Life Adventures",
      content:
        "The city never sleeps, and neither does its charm. From buzzing markets and neon-lit streets to quiet cafés tucked away in alleys, urban life is an endless adventure waiting to be discovered.",
      image: "/images/city_life.jpg",
    },
    {
      id: 3,
      title: "Beachside Morning",
      content:
        "There’s nothing quite like waking up by the ocean. The sound of waves crashing, the salty breeze, and the sunrise painting the sky in shades of gold make beach mornings the perfect escape from the ordinary.",
      image: "/images/beachside.jpg",
    },
    {
      id: 4,
      title: "Tech Trends 2025",
      content:
        "Technology is moving faster than ever. From AI assistants shaping how we live to blockchain transforming industries, and green tech driving sustainability, the year 2025 promises groundbreaking shifts.",
      image: "/images/tech2025.jpg",
    },
    {
      id: 5,
      title: "Culinary Journey",
      content:
        "Food tells stories of cultures and traditions. Join me as I explore vibrant street food festivals where spices, aromas, and flavors collide to create unforgettable experiences for the taste buds.",
      image: "/images/cutlery.jpg",
    },
    {
      id: 6,
      title: "Art in Motion",
      content:
        "Art has evolved beyond the canvas. Step into modern exhibits where sound, visuals, and interactivity blend together to create immersive experiences that engage all your senses.",
      image: "/images/abstractart.jpg",
    },
    {
      id: 7,
      title: "Mindful Living",
      content:
        "In a fast-paced world, mindfulness offers balance. Discover practical tips to slow down, breathe deeply, and cultivate a lifestyle centered around intention and gratitude.",
      image: "/images/mindful.jpeg",
    },
    {
      id: 8,
      title: "Travel Hacks",
      content:
        "Travel smarter, not harder. Learn the best hacks to save money, pack efficiently, and get the most out of every trip without breaking the bank.",
      image: "/images/travelltips.jpg",
    },
    {
      id: 9,
      title: "Gardening 101",
      content:
        "Start your green journey with easy-to-grow herbs and flowers. Whether you have a balcony or a backyard, gardening is a fulfilling way to connect with nature.",
      image: "/images/gardening101.jpg",
    },
    {
      id: 10,
      title: "Fitness at Home",
      content:
        "No gym? No problem! Explore quick, effective workouts that you can do from the comfort of your home, keeping your body active and your mind energized.",
      image: "/images/homefiteness.jpg",
    },
    {
      id: 11,
      title: "Photography Secrets",
      content:
        "Turn everyday moments into stunning photographs. These simple techniques will help you capture professional-quality shots using just your smartphone.",
      image: "/images/photography.jpg",
    },
    {
      id: 12,
      title: "Night Sky Wonders",
      content:
        "The night sky is a canvas of wonders. From constellations and planets to dazzling meteor showers, stargazing connects us to the universe beyond.",
      image: "/images/nightsky.jpg",
    },
    {
      id: 13,
      title: "Startup Stories",
      content:
        "Every big company starts with an idea. Explore inspiring stories of entrepreneurs who overcame challenges and turned their visions into reality.",
      image: "/images/startupstories.jpg",
    },
    {
      id: 14,
      title: "Minimalist Lifestyle",
      content:
        "Less is more. Learn how decluttering your home and mind can help you focus on what truly matters, leading to a simpler and more fulfilling life.",
      image: "/images/minimilst.jpg",
    },
    {
      id: 15,
      title: "Adventure Sports",
      content:
        "Adrenaline seekers, this one’s for you. From skydiving and white-water rafting to extreme mountain biking, adventure sports push the limits of courage and thrill.",
      image: "/images/sports.jpg",
    },
    {
      id: 16,
      title: "Café Culture",
      content:
        "Coffee is more than a drink—it’s an experience. Explore hidden cafés where stories are shared, art thrives, and coffee is brewed to perfection.",
      image: "/images/cafeculture.jpg",
    },
    {
      id: 17,
      title: "Remote Work Tips",
      content:
        "The future of work is remote. Discover strategies to stay productive, maintain balance, and thrive while working from home or anywhere in the world.",
      image: "/images/remoteworking.jpg",
    },
    {
      id: 18,
      title: "Books That Inspire",
      content:
        "Books open doors to new worlds. Here’s a list of life-changing reads that will broaden your perspective, spark creativity, and inspire growth.",
      image: "/images/inspiringBooks.jpg",
    },
    {
      id: 19,
      title: "Music Vibes",
      content:
        "Music shapes moods and sparks creativity. Explore how different genres can influence your focus, energy, and emotions throughout the day.",
      image: "/images/musicvibes.jpg",
    },
    {
      id: 20,
      title: "Cultural Festivals",
      content:
        "Festivals bring people together through traditions, food, and performances. Join the celebration of diversity that unites communities worldwide.",
      image: "/images/culturalfest.jpg",
    },
    {
      id: 21,
      title: "Sustainable Living",
      content:
        "Sustainability starts at home. From reducing plastic waste to embracing renewable energy, learn simple ways to live a more eco-friendly life.",
      image: "/images/sustainableliving.jpg",
    },
    {
      id: 22,
      title: "Hidden Waterfalls",
      content:
        "Some of nature’s most beautiful treasures are hidden away. Embark on a journey to find secluded waterfalls tucked deep within lush forests.",
      image: "/images/hiddenwaterfall.jpg",
    },
    {
      id: 23,
      title: "Street Art Diaries",
      content:
        "Street art brings walls to life. Explore how colorful murals tell stories, raise awareness, and transform ordinary spaces into vibrant expressions.",
      image: "/images/streetart.jpg",
    },
    {
      id: 24,
      title: "Food Photography",
      content:
        "Taking pictures of food is an art. Learn how to play with lighting, angles, and styling to capture mouthwatering shots of every dish.",
      image: "/images/foodPhotography.jpg",
    },
    {
      id: 25,
      title: "History Revisited",
      content:
        "Step back in time and explore the fascinating stories behind ancient ruins, monuments, and civilizations that shaped our present world.",
      image: "/images/historyRevisited.jpg",
    },
    {
      id: 26,
      title: "Weekend Getaways",
      content:
        "Need a quick escape? From mountain retreats to beachside cabins, discover short trips that refresh your mind and spirit without long travel plans.",
      image: "/images/weekendGetaway.jpg",
    },
    {
      id: 27,
      title: "Coding Journey",
      content:
        "Learning to code is like solving puzzles. Follow along as we explore practical tips, projects, and resources to build your coding skills step by step.",
      image: "/images/codingJourney.jpg",
    },
    {
      id: 28,
      title: "Healthy Recipes",
      content:
        "Eating healthy doesn’t mean sacrificing taste. Try these simple and delicious recipes that fuel your body while satisfying your cravings.",
      image: "/images/healtyrecipes.jpg",
    },
    {
      id: 29,
      title: "Ocean Wonders",
      content:
        "Dive deep into the ocean to explore coral reefs, colorful fish, and mysterious marine creatures that remind us of the beauty beneath the surface.",
      image: "/images/oceanwonders.jpg",
    },
    {
      id: 30,
      title: "Future of Work",
      content:
        "The workplace is evolving. Discover how AI, automation, and digital transformation are shaping the future of jobs and the skills we’ll need.",
      image: "/images/futureofwork.jpg",
    },
  ],
};


export async function GET() {
  return NextResponse.json({ posts: blogs.posts });
}
