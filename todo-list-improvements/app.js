const express = require("express")
const { engine } = require("express-handlebars")
const path = require("path")

const app = express()
const PORT = process.env.PORT || 3000

// Sample news articles data
const articles = [
  {
    id: 1,
    title: "Breaking: New Technology Revolutionizes Web Development",
    author: "John Smith",
    publishedDate: new Date("2024-01-15"),
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    summary: "A groundbreaking technology is changing how we approach web development...",
  },
  {
    id: 2,
    title: "Climate Change Summit Reaches Historic Agreement",
    author: "Sarah Johnson",
    publishedDate: new Date("2024-01-14"),
    content:
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
    summary: "World leaders unite in unprecedented climate action plan...",
  },
  {
    id: 3,
    title: "Local Sports Team Wins Championship",
    author: "Mike Davis",
    publishedDate: new Date("2024-01-13"),
    content:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.",
    summary: "After a thrilling season, our local team brings home the trophy...",
  },
  {
    id: 4,
    title: "Economic Markets Show Strong Recovery",
    author: "Emily Chen",
    publishedDate: new Date("2024-01-12"),
    content:
      "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?",
    summary: "Financial experts optimistic about continued growth trends...",
  },
  {
    id: 5,
    title: "Space Exploration Reaches New Milestone",
    author: "Dr. Robert Wilson",
    publishedDate: new Date("2024-01-11"),
    content:
      "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.",
    summary: "Historic space mission opens new frontiers for humanity...",
  },
]

// Configure Handlebars
app.engine(
  "handlebars",
  engine({
    defaultLayout: "main",
    layoutsDir: path.join(__dirname, "views/layouts"),
    partialsDir: path.join(__dirname, "views/partials"),
    helpers: {
      // Helper to format dates
      formatDate: (date) => {
        const options = {
          year: "numeric",
          month: "long",
          day: "numeric",
          timeZone: "UTC",
        }
        return new Date(date).toLocaleDateString("en-US", options)
      },
      // Helper to format date with time
      formatDateTime: (date) => {
        const options = {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "UTC",
        }
        return new Date(date).toLocaleDateString("en-US", options)
      },
      // Helper to truncate text
      truncate: (text, length) => {
        if (text.length > length) {
          return text.substring(0, length) + "..."
        }
        return text
      },
    },
  }),
)

app.set("view engine", "handlebars")
app.set("views", path.join(__dirname, "views"))

// Static files middleware
app.use(express.static(path.join(__dirname, "public")))

// Routes

// Exercise 1: Basic Hello World route
app.get("/hello", (req, res) => {
  res.render("hello", {
    title: "Hello World",
    message: "Hello, World! Welcome to our Handlebars application!",
  })
})

// Exercise 2 & 3: Homepage with news articles
app.get("/", (req, res) => {
  res.render("home", {
    title: "Daily News - Your Trusted Source",
    heading: "Latest News",
    articles: articles,
    welcomeMessage: "Stay informed with the latest news and updates from around the world.",
  })
})

// Exercise 5: Individual article pages
app.get("/articles/:id", (req, res) => {
  const articleId = Number.parseInt(req.params.id)
  const article = articles.find((a) => a.id === articleId)

  if (!article) {
    return res.status(404).render("404", {
      title: "Article Not Found",
      message: "The article you are looking for does not exist.",
    })
  }

  res.render("article", {
    title: article.title + " - Daily News",
    article: article,
  })
})

// About page
app.get("/about", (req, res) => {
  res.render("about", {
    title: "About Us - Daily News",
    heading: "About Daily News",
  })
})

// Contact page
app.get("/contact", (req, res) => {
  res.render("contact", {
    title: "Contact Us - Daily News",
    heading: "Contact Us",
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).render("404", {
    title: "Page Not Found",
    message: "The page you are looking for does not exist.",
  })
})

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).render("error", {
    title: "Server Error",
    message: "Something went wrong on our end. Please try again later.",
  })
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
  console.log("Available routes:")
  console.log("- GET / (Homepage with articles)")
  console.log("- GET /hello (Hello World example)")
  console.log("- GET /articles/:id (Individual articles)")
  console.log("- GET /about (About page)")
  console.log("- GET /contact (Contact page)")
})
