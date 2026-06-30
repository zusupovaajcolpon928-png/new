const news = [
    {
        id: 1,
        categoryId: 1,
        title: "Global Summit Opens",
        description: "World leaders gather for urgent talks on climate and economic recovery.",
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80",
        date: "Jan 25, 2025",
        source: "BBC",
        link: "https://www.bbc.com/news"
    },
    {
        id: 2,
        categoryId: 1,
        title: "New Environmental Policies Take Effect",
        description: "Governments announce stronger rules to cut emissions and protect cities.",
        image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80",
        date: "Feb 2, 2025",
        source: "CNN",
        link: "https://edition.cnn.com/world"
    },
    {
        id: 3,
        categoryId: 1,
        title: "City Health Program Expanded",
        description: "A new public health program improves access to clinics and screenings.",
        image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
        date: "Feb 8, 2025",
        source: "Reuters",
        link: "https://www.reuters.com/world/"
    },
    {
        id: 4,
        categoryId: 1,
        title: "Education Reform Approved",
        description: "Schools receive new funding and digital tools to support students.",
        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
        date: "Mar 1, 2025",
        source: "AP News",
        link: "https://apnews.com/"
    },
    {
        id: 5,
        categoryId: 1,
        title: "Local Economy Shows Recovery",
        description: "Businesses report stronger growth as tourism and retail rebound.",
        image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=800&q=80",
        date: "Mar 14, 2025",
        source: "The Guardian",
        link: "https://www.theguardian.com/international"
    },
    {
        id: 6,
        categoryId: 2,
        title: "Real Madrid Wins Derby",
        description: "Real Madrid secure a dramatic victory in the latest El Clásico showdown.",
        image: "https://images.unsplash.com/photo-1547347298-4074fc3086f0?auto=format&fit=crop&w=800&q=80",
        date: "Jan 28, 2025",
        source: "ESPN",
        link: "https://www.espn.com/"
    },
    {
        id: 7,
        categoryId: 2,
        title: "Championship Final Set",
        description: "Two top teams advance to the championship after a fierce semifinal weekend.",
        image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80",
        date: "Feb 5, 2025",
        source: "Sky Sports",
        link: "https://www.skysports.com/"
    },
    {
        id: 8,
        categoryId: 2,
        title: "Olympic Qualifiers Announced",
        description: "Athletes from across the world earn spots in the upcoming Olympic Games.",
        image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
        date: "Feb 12, 2025",
        source: "Olympics.com",
        link: "https://olympics.com/"
    },
    {
        id: 9,
        categoryId: 2,
        title: "New Record in Marathon",
        description: "A young runner sets a new personal record at the spring marathon event.",
        image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
        date: "Mar 4, 2025",
        source: "BBC Sport",
        link: "https://www.bbc.com/sport"
    },
    {
        id: 10,
        categoryId: 2,
        title: "Football Club Announces New Coach",
        description: "The club unveils a veteran coach aimed at rebuilding the team for next season.",
        image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=800&q=80",
        date: "Mar 18, 2025",
        source: "Goal",
        link: "https://www.goal.com/"
    },
    {
        id: 11,
        categoryId: 3,
        title: "AI Startup Raises Major Funding",
        description: "A new artificial intelligence company secures fresh investment for next-gen tools.",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
        date: "Jan 30, 2025",
        source: "TechCrunch",
        link: "https://techcrunch.com/"
    },
    {
        id: 12,
        categoryId: 3,
        title: "New Chip Design Unveiled",
        description: "Engineers reveal a more efficient chip architecture for mobile devices.",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
        date: "Feb 6, 2025",
        source: "The Verge",
        link: "https://www.theverge.com/tech"
    },
    {
        id: 13,
        categoryId: 3,
        title: "Robotics Lab Launches Assistant",
        description: "A humanoid robot enters the market with improved household automation features.",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80",
        date: "Feb 20, 2025",
        source: "Wired",
        link: "https://www.wired.com/"
    },
    {
        id: 14,
        categoryId: 3,
        title: "Cloud Security Update Released",
        description: "Major platforms roll out new defense tools to address evolving cyber threats.",
        image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=800&q=80",
        date: "Mar 3, 2025",
        source: "CNET",
        link: "https://www.cnet.com/"
    },
    {
        id: 15,
        categoryId: 3,
        title: "Battery Breakthrough Announced",
        description: "Researchers develop a longer-lasting battery for electric vehicles and laptops.",
        image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=800&q=80",
        date: "Mar 19, 2025",
        source: "MIT Technology Review",
        link: "https://www.technologyreview.com/"
    },
    {
        id: 16,
        categoryId: 4,
        title: "Film Festival Opens in Cannes",
        description: "Stars arrive for a glamorous premiere with premieres and red-carpet events.",
        image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80",
        date: "May 12, 2025",
        source: "Variety",
        link: "https://variety.com/"
    },
    {
        id: 17,
        categoryId: 4,
        title: "World Tour Announces New Dates",
        description: "A popular singer reveals a global concert schedule for the upcoming season.",
        image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80",
        date: "May 20, 2025",
        source: "Billboard",
        link: "https://www.billboard.com/"
    },
    {
        id: 18,
        categoryId: 4,
        title: "Streaming Service Debuts New Series",
        description: "The latest original drama becomes the top trending release on streaming.",
        image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80",
        date: "Jun 1, 2025",
        source: "The Hollywood Reporter",
        link: "https://www.hollywoodreporter.com/"
    },
    {
        id: 19,
        categoryId: 4,
        title: "Gaming Expo Draws Huge Crowds",
        description: "Developers showcase new consoles, indie hits, and immersive virtual worlds.",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
        date: "Jun 8, 2025",
        source: "IGN",
        link: "https://www.ign.com/"
    },
    {
        id: 20,
        categoryId: 4,
        title: "Theater Season Announces Top Plays",
        description: "Critics celebrate the upcoming season featuring major Broadway productions.",
        image: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=800&q=80",
        date: "Jun 16, 2025",
        source: "BroadwayWorld",
        link: "https://www.broadwayworld.com/"
    }
];

export default news;