const { MongoClient } = require("mongodb");
const url = "mongodb://localhost:27017";
const dbName = "Newspaper";

async function run() {
  const client = new MongoClient(url);
  try {
    await client.connect();
    const db = client.db(dbName);
    const articles = db.collection("articles");
    const videos = db.collection("video");

    // --- ARTICLES CRUD ---
    // CREATE: Insert one article
    const articleResult = await articles.insertOne({
      id: 1,
      title: "Exploring the Hidden Gems of Paris",
      date: "2023-06-02",
      author: "Jane Doe",
      content:
        "Paris is known for its iconic landmarks like the Eiffel Tower and Louvre, but the city also hides some lesser-known treasures. In this article, we'll explore some hidden gems of Paris that offer unique experiences away from the tourist crowds. From charming cafes tucked away in narrow lanes to serene gardens, Paris is full of surprises waiting to be discovered.",
      comments: [
        {
          commenter: "Alex",
          date: "2023-06-03",
          content:
            "Absolutely love this guide! Can't wait to explore these places.",
        },
        {
          commenter: "Sam",
          date: "2023-06-04",
          content: "Paris is always full of surprises. Great article!",
        },
      ],
    });
    console.log("Inserted article:", articleResult.insertedId);

    // CREATE: Insert many articles
    const manyArticles = [
      {
        id: 2,
        title: "The Evolution of Web Development",
        date: "2023-06-03",
        author: "John Smith",
        content:
          "Web development has significantly evolved over the past few decades. From static HTML pages to dynamic, interactive web applications, the field has seen rapid changes. This article delves into the history of web development, the emergence of modern frameworks and tools, and what the future holds for web developers. We'll also explore how these advancements have transformed user experience and opened up new possibilities for creating web content.",
        comments: [
          {
            commenter: "Linda",
            date: "2023-06-05",
            content:
              "This is a great overview of web development's journey. The future is indeed exciting!",
          },
        ],
      },
      {
        id: 3,
        title: "Sustainable Living: Tips for Reducing Your Carbon Footprint",
        date: "2023-06-05",
        author: "Alice Johnson",
        content:
          "As awareness about environmental issues grows, more people are looking for ways to live sustainably and reduce their carbon footprint. This article provides practical tips for living more eco-friendly, including reducing waste, conserving energy, and making conscious choices about transportation and consumption. Whether you're a beginner or already on the path to sustainability, these tips can help you make a positive impact on the planet.",
        comments: [
          {
            commenter: "Mike",
            date: "2023-06-06",
            content:
              "Great advice for those looking to make a difference. Every little bit helps!",
          },
          {
            commenter: "Emma",
            date: "2023-06-07",
            content:
              "I've started implementing some of these tips, and it feels great to contribute to a healthier planet.",
          },
        ],
      },
    ];
    await articles.insertMany(manyArticles);
    console.log("Inserted many articles");

    // READ: Find one article by id
    const foundArticle = await articles.findOne({ id: 1 });
    console.log("Found article:", foundArticle);

    // UPDATE: Add a comment to article id 1
    await articles.updateOne(
      { id: 1 },
      {
        $push: {
          comments: {
            commenter: "Emma",
            date: "2024-06-02",
            content: "Nice read!",
          },
        },
      }
    );
    console.log("Added comment to article id 1");

    // DELETE: Remove a comment by Alex from article id 1
    await articles.updateOne(
      { id: 1 },
      { $pull: { comments: { commenter: "Alex" } } }
    );
    console.log("Deleted comment by Alex from article id 1");

    // --- VIDEOS CRUD ---
    // CREATE: Insert one video
    const videoResult = await videos.insertOne({
      id: 1,
      title: "Exploring the Hidden Gems of Paris",
      date: "2023-06-02",
      author: "Jane Doe",
      video: "https://www.youtube.com/embed/hLluNp5xlJE",
      content:
        "Paris is known for its iconic landmarks like the Eiffel Tower and Louvre, but the city also hides some lesser-known treasures. In this article, we'll explore some hidden gems of Paris that offer unique experiences away from the tourist crowds. From charming cafes tucked away in narrow lanes to serene gardens, Paris is full of surprises waiting to be discovered.",
      comments: [
        {
          commenter: "Alex",
          date: "2023-06-03",
          content:
            "Absolutely love this guide! Can't wait to explore these places.",
        },
        {
          commenter: "Sam",
          date: "2023-06-04",
          content: "Paris is always full of surprises. Great article!",
        },
      ],
    });
    console.log("Inserted video:", videoResult.insertedId);

    // CREATE: Insert many videos
    const manyVideos = [
      {
        id: 2,
        title: "The Evolution of Web Development",
        date: "2023-06-03",
        author: "John Smith",
        video: "https://www.youtube.com/embed/7R6oAzie4Lc",
        content:
          "Web development has significantly evolved over the past few decades. From static HTML pages to dynamic, interactive web applications, the field has seen rapid changes. This article delves into the history of web development, the emergence of modern frameworks and tools, and what the future holds for web developers. We'll also explore how these advancements have transformed user experience and opened up new possibilities for creating web content.",
        comments: [
          {
            commenter: "Linda",
            date: "2023-06-05",
            content:
              "This is a great overview of web development's journey. The future is indeed exciting!",
          },
        ],
      },
      {
        id: 3,
        title: "Sustainable Living: Tips for Reducing Your Carbon Footprint",
        date: "2023-06-05",
        author: "Alice Johnson",
        video: "https://www.youtube.com/embed/J8kGzt9X-TA",
        content:
          "As awareness about environmental issues grows, more people are looking for ways to live sustainably and reduce their carbon footprint. This article provides practical tips for living more eco-friendly, including reducing waste, conserving energy, and making conscious choices about transportation and consumption. Whether you're a beginner or already on the path to sustainability, these tips can help you make a positive impact on the planet.",
        comments: [
          {
            commenter: "Mike",
            date: "2023-06-06",
            content:
              "Great advice for those looking to make a difference. Every little bit helps!",
          },
          {
            commenter: "Emma",
            date: "2023-06-07",
            content:
              "I've started implementing some of these tips, and it feels great to contribute to a healthier planet.",
          },
        ],
      },
    ];
    await videos.insertMany(manyVideos);
    console.log("Inserted many videos");

    // READ: Find one video by id
    const foundVideo = await videos.findOne({ id: 1 });
    console.log("Found video:", foundVideo);

    // UPDATE: Add a comment to video id 1
    await videos.updateOne(
      { id: 1 },
      {
        $push: {
          comments: {
            commenter: "Emma",
            date: "2024-06-02",
            content: "Great video!",
          },
        },
      }
    );
    console.log("Added comment to video id 1");

    // DELETE: Remove a comment by Alex from video id 1
    await videos.updateOne(
      { id: 1 },
      { $pull: { comments: { commenter: "Alex" } } }
    );
    console.log("Deleted comment by Alex from video id 1");
  } finally {
    await client.close();
  }
}

run().catch(console.dir);
