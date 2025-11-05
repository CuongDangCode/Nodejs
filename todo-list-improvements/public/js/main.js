// Main JavaScript file for additional functionality

document.addEventListener("DOMContentLoaded", () => {
  // Smooth scrolling for anchor links
  const links = document.querySelectorAll('a[href^="#"]')
  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Add loading animation for article cards
  const articleCards = document.querySelectorAll(".article-card")
  articleCards.forEach((card, index) => {
    card.style.opacity = "0"
    card.style.transform = "translateY(20px)"

    setTimeout(() => {
      card.style.transition = "opacity 0.6s ease, transform 0.6s ease"
      card.style.opacity = "1"
      card.style.transform = "translateY(0)"
    }, index * 100)
  })

  // Form submission handling
  const contactForm = document.querySelector("form")
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault()

      // Simple form validation
      const formData = new FormData(this)
      const name = formData.get("name")
      const email = formData.get("email")
      const message = formData.get("message")

      if (!name || !email || !message) {
        alert("Please fill in all required fields.")
        return
      }

      // Simulate form submission
      alert("Thank you for your message! We'll get back to you soon.")
      this.reset()
    })
  }

  // Add active class to current navigation item
  const currentPath = window.location.pathname
  const navLinks = document.querySelectorAll(".nav-link")

  navLinks.forEach((link) => {
    if (link.getAttribute("href") === currentPath) {
      link.style.backgroundColor = "rgba(255,255,255,0.2)"
    }
  })

  // Share functionality
  const shareButtons = document.querySelectorAll(".share-btn")
  shareButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault()
      const url = window.location.href
      const title = document.title

      if (this.classList.contains("facebook")) {
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, "_blank")
      } else if (this.classList.contains("twitter")) {
        window.open(
          `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
          "_blank",
        )
      } else if (this.classList.contains("linkedin")) {
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, "_blank")
      }
    })
  })
})
