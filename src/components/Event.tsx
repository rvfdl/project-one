
const events = [
  {
    category: 'Competition',
    description:
      'Show your creativity, skills, and innovative ideas through exciting digital competitions.',
    items: [
      {
        title: 'UI/UX Design Competition',
        description:
          'Design intuitive and impactful digital experiences by solving real-world problems.',
        link: 'https://example.com/register-uiux',
        tag: 'Design',
      },
      {
        title: 'Web Development Competition',
        description:
          'Build creative, functional, and innovative websites that bring your ideas to life.',
        link: 'https://example.com/register-webdev',
        tag: 'Development',
      },
    ],
  },
  {
    category: 'Workshop',
    description:
      'Learn new skills and explore the latest technologies with hands-on learning sessions.',
    items: [
      {
        title: 'UI/UX Design Workshop',
        description:
          'Learn the fundamentals of user research, wireframing, prototyping, and interface design.',
        link: 'https://example.com/register-workshop-uiux',
        tag: 'Design',
      },
      {
        title: 'Artificial Intelligence Workshop',
        description:
          'Explore AI concepts, discover useful tools, and understand how AI can support innovation.',
        link: 'https://example.com/register-workshop-ai',
        tag: 'Artificial Intelligence',
      },
      {
        title: 'Cybersecurity Workshop',
        description:
          'Discover cybersecurity fundamentals, common digital threats, and ways to protect your data.',
        link: 'https://example.com/register-workshop-cyber',
        tag: 'Security',
      },
    ],
  },
  {
    category: 'Seminar',
    description:
      'Gain insights and inspiration from discussions about technology and the future of the digital ecosystem.',
    items: [
      {
        title: 'Empowering a Sustainable Digital Future',
        description:
          'Explore how technology and digital innovation can create a more sustainable future.',
        link: 'https://example.com/register-seminar',
        tag: 'General Seminar',
      },
    ],
  },
]

export default function Event() {
  return (
    <section
      id="events"
      className="scroll-mt-20 bg-gradient-to-r from-[#3D66D2] via-[#071F5D] to-[#831496] px-6 py-20 text-white md:px-10 lg:px-16"
    >
      {/* Section Heading */}
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
          Explore UINIC 8.0
        </p>

        <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">
          Our Events
        </h2>

        <p className="mt-4 text-sm leading-relaxed text-white/60 sm:text-base">
          Discover opportunities to learn, compete, and connect
          with the digital community.
        </p>
      </div>

      {/* Event Categories */}
      <div className="mx-auto max-w-7xl space-y-16">
        {events.map((event) => (
          <div key={event.category}>
            {/* Category Heading */}
            <div className="mb-6">
              <h3 className="text-2xl font-bold sm:text-3xl">
                {event.category}
              </h3>

              <p className="mt-2 max-w-2xl text-sm text-white/60 sm:text-base">
                {event.description}
              </p>
            </div>

            {/* Product Cards */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {event.items.map((item) => (
                <article
                  key={item.title}
                  className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/60 hover:bg-white/[0.07] hover:shadow-xl hover:shadow-blue-900/10"
                >
                  {/* Card Top */}
                  <div className="mb-6 flex items-center justify-between">
                    <span className="rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1 text-xs font-semibold text-blue-300">
                      {item.tag}
                    </span>

                    <span className="text-sm text-white/30 transition group-hover:text-blue-400">
                      ↗
                    </span>
                  </div>

                  {/* Card Content */}
                  <h4 className="text-xl font-bold leading-snug transition group-hover:text-blue-300">
                    {item.title}
                  </h4>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60">
                    {item.description}
                  </p>

                  {/* Registration Button */}
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:from-blue-500 hover:to-violet-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  >
                    Register Now
                    <span aria-hidden="true">→</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
