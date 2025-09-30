export default function Contact() {
  return (
    <main className="min-h-screen p-8">
      <div className="container mx-auto max-w-2xl">
        <h1 className="text-4xl font-bold text-accent mb-4 text-center">Contact Us</h1>
        <p className="text-lg text-foreground mb-8 text-center">
          Get in touch with the Wolf Pack. We'd love to hear from you!
        </p>
        <div className="bg-secondary p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold text-accent mb-4">Send us a message</h2>
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-foreground font-medium mb-2">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full p-3 bg-background border border-secondary rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-foreground font-medium mb-2">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full p-3 bg-background border border-secondary rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-foreground font-medium mb-2">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="w-full p-3 bg-background border border-secondary rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                placeholder="Tell us about your wolf-related questions or concerns..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-accent text-background font-semibold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
        <div className="mt-8 text-center">
          <h3 className="text-xl font-semibold text-accent mb-2">Other Ways to Reach Us</h3>
          <p className="text-foreground">Email: info@wolfpack.com</p>
          <p className="text-foreground">Phone: (555) 123-WOLF</p>
        </div>
      </div>
    </main>
  );
}