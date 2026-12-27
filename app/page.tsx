
const occasions = [
  { icon: "🎂", title: "Birthday", description: "Make their birthday unforgettable." },
  { icon: "💍", title: "Wedding", description: "Celebrate a beautiful new beginning." },
  { icon: "🌙", title: "Eid Mubarak", description: "Share the joy of Eid." },
  { icon: "🎓", title: "Graduation", description: "Celebrate their achievement." },
  { icon: "💖", title: "Anniversary", description: "Make love feel special again." },
  { icon: "🎉", title: "Congratulations", description: "Celebrate every little victory." },
  { icon: "👶", title: "New Baby", description: "Welcome a beautiful new life." },
  { icon: "🤝", title: "Friendship", description: "Send a smile to your best friend." },
];

const steps = [
  { number: "01", icon: "🎨", title: "Choose a Design", text: "Pick a beautiful envelope and greeting template." },
  { number: "02", icon: "💌", title: "Make It Personal", text: "Add names, your message, photos and special touches." },
  { number: "03", icon: "🎁", title: "Share the Surprise", text: "Create a private link and send happiness to someone." },
];

const faqs = [
  {
    question: "What is Khushi Nama?",
    answer: "Khushi Nama is an online greeting card creator that helps you create personalized digital greetings for birthdays, weddings, anniversaries, Eid and other special occasions.",
  },
  {
    question: "Can I create greeting cards for free?",
    answer: "Yes. You can use Khushi Nama to create and share digital greetings without creating an account.",
  },
  {
    question: "Can I add my own personal message?",
    answer: "Yes. You can add the recipient's name, sender's name, a personal message and other available custom details to your greeting.",
  },
  {
    question: "How can I share my greeting?",
    answer: "After creating your greeting, you can share its private link with someone through WhatsApp or another messaging platform.",
  },
  {
    question: "Which occasions can I celebrate?",
    answer: "You can create greetings for birthdays, weddings, Eid, graduations, anniversaries, congratulations, new babies and friendship.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fffaf6] text-[#29213a]">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <a href="/" className="text-2xl font-extrabold tracking-tight text-[#6d3ac7]">
          Khushi<span className="text-[#f08b75]">Nama</span>
          <span className="ml-1 text-xl">✦</span>
        </a>

        <nav className="hidden items-center gap-9 text-sm font-medium text-[#655d70] md:flex">
          <a href="/" className="transition hover:text-[#6d3ac7]">Home</a>
          <a href="#occasions" className="transition hover:text-[#6d3ac7]">Occasions</a>
          <a href="#how-it-works" className="transition hover:text-[#6d3ac7]">How It Works</a>
          <a href="#faq" className="transition hover:text-[#6d3ac7]">FAQ</a>
        </nav>

        <a
          href="/create"
          className="rounded-full bg-[#6d3ac7] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-1 hover:bg-[#572ba7]"
        >
          Create a Surprise
        </a>
      </header>

      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-24 pt-16 lg:grid-cols-2 lg:px-10 lg:pb-32 lg:pt-24">
        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#eadcfb] bg-white px-4 py-2 text-sm font-medium text-[#7546bd] shadow-sm">
            <span>✦</span>
            Every celebration deserves a surprise
          </div>

          <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Create Free Online Greeting Cards and{" "}
            <span className="text-[#8a55d5]">Beautiful Surprises.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-[#766e80]">
            Create personalized digital greeting cards for birthdays, weddings,
            anniversaries, Eid and every special occasion. Add your own message,
            make a memorable surprise and share happiness with the people you love.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="/create"
              className="rounded-full bg-[#6d3ac7] px-8 py-4 font-semibold text-white shadow-xl shadow-purple-200 transition hover:-translate-y-1 hover:bg-[#572ba7]"
            >
              Create Your Greeting <span className="ml-2">→</span>
            </a>

            <a
              href="#how-it-works"
              className="rounded-full border border-[#e8dff0] bg-white px-8 py-4 font-semibold text-[#51475f] transition hover:border-[#8a55d5]"
            >
              How It Works
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3 text-sm text-[#82798b]">
            <span className="flex -space-x-2 text-xl">
              <span>💗</span>
              <span>🌸</span>
              <span>🎁</span>
            </span>
            <span>No account needed. Just create and share!</span>
          </div>
        </div>

        <div className="relative flex min-h-[420px] items-center justify-center">
          <div className="absolute h-80 w-80 rounded-full bg-[#f1e5ff] blur-3xl" />
          <div className="absolute right-8 top-6 text-4xl text-[#e6a3a8]">✦</div>
          <div className="absolute bottom-10 left-5 text-3xl text-[#d9a85c]">✧</div>
          <div className="absolute left-12 top-16 text-3xl">🌸</div>
          <div className="absolute bottom-16 right-12 text-3xl">💖</div>

          <div className="relative w-full max-w-[390px] rotate-[-3deg] rounded-[32px] border border-white bg-white p-5 shadow-2xl shadow-purple-200/70">
            <div className="rounded-[24px] bg-gradient-to-br from-[#f9d9e8] via-[#f4e5fb] to-[#e6dcff] px-6 py-10 text-center">
              <div className="text-5xl">💌</div>
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.3em] text-[#9462a9]">
                A little surprise for you
              </p>
              <h2 className="mt-4 text-4xl font-extrabold text-[#71418f]">
                Someone special
              </h2>
              <p className="mt-3 text-sm text-[#896c98]">
                has sent you a little happiness...
              </p>
              <div className="mx-auto mt-8 w-fit rounded-full bg-white/80 px-7 py-3 text-sm font-bold text-[#8a55b5] shadow-sm">
                Open Your Gift ✨
              </div>
            </div>
            <div className="pt-4 text-center text-sm font-medium text-[#a18da9]">
              Made with love on Khushi Nama
            </div>
          </div>
        </div>
      </section>

      <section id="occasions" className="bg-white px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#9868d2]">
              Make every moment special
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Free Digital Greeting Cards for Every Occasion
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#81788b]">
              Discover beautiful online greeting card ideas for life's biggest
              milestones and everyday celebrations. Create a personal greeting
              and make someone smile.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {occasions.map((occasion) => (
              <a
                href="/create"
                key={occasion.title}
                className="group rounded-3xl border border-[#f0e9f5] bg-[#fffdfd] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#d9c4f5] hover:shadow-xl hover:shadow-purple-100"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f5edff] text-3xl transition group-hover:scale-110">
                  {occasion.icon}
                </div>
                <h3 className="mt-6 text-xl font-bold">{occasion.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#82798b]">
                  {occasion.description}
                </p>
                <div className="mt-5 text-sm font-bold text-[#8651cc]">
                  Explore designs →
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fffaf6] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#9868d2]">
              A personal touch
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Make Your Own Personalized Greeting Cards Online
            </h2>
          </div>

          <div className="mt-8 space-y-5 text-base leading-8 text-[#766e80]">
            <p>
              Sometimes a simple message can make someone's entire day.
              Khushi Nama makes it easy to create digital greeting cards with
              personal messages for the people who matter most. Whether you
              are celebrating a birthday, sending Eid wishes, congratulating
              a friend or remembering an anniversary, you can create a
              meaningful surprise in just a few steps.
            </p>
            <p>
              Choose your greeting, personalize it with names and your own
              words, and share the private greeting link with your loved ones.
              You do not need to create an account to get started. Make every
              celebration more memorable with a thoughtful digital greeting.
            </p>
          </div>

          <div className="mt-9 text-center">
            <a
              href="/create"
              className="inline-flex rounded-full bg-[#6d3ac7] px-8 py-4 font-semibold text-white transition hover:-translate-y-1 hover:bg-[#572ba7]"
            >
              Create Your Personalized Greeting →
            </a>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-[36px] bg-[#f2eaff] px-7 py-16 sm:px-12">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#9565cf]">
              Simple and magical
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight">
              How to Create and Share an Online Greeting Card
            </h2>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-white text-4xl shadow-lg shadow-purple-100">
                  {step.icon}
                </div>
                <p className="mt-6 text-xs font-bold tracking-[0.2em] text-[#9b78c6]">
                  STEP {step.number}
                </p>
                <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-[#786c89]">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="bg-white px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#9868d2]">
              Frequently asked questions
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight">
              Questions About Khushi Nama
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#81788b]">
              Find answers about creating, personalizing and sharing digital greetings.
            </p>
          </div>

          <div className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-[#eee5f2] bg-[#fffdfd] p-6"
              >
                <summary className="cursor-pointer list-none font-bold text-[#51475f]">
                  <span className="flex items-center justify-between gap-4">
                    {faq.question}
                    <span className="text-xl text-[#8651cc] transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-4 leading-7 text-[#82798b]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 lg:px-10">
        <div className="mx-auto max-w-5xl rounded-[36px] bg-gradient-to-r from-[#7140c4] to-[#a16ad7] px-8 py-16 text-center text-white shadow-xl shadow-purple-200">
          <div className="text-4xl">💝</div>
          <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">
            Ready to Make Someone Smile?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-purple-100">
            Create a beautiful digital greeting card and send happiness to someone special.
          </p>
          <a
            href="/create"
            className="mt-8 inline-flex rounded-full bg-white px-8 py-4 font-bold text-[#7040bd] transition hover:-translate-y-1 hover:bg-[#fff6ff]"
          >
            Create a Greeting Now →
          </a>
        </div>
      </section>

      <footer className="border-t border-[#eee5f2] bg-white px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row">
          <p className="text-xl font-extrabold text-[#6d3ac7]">
            Khushi<span className="text-[#f08b75]">Nama</span> ✦
          </p>
          <p className="text-sm text-[#8b8293]">
            Har khushi ka ek khoobsurat paigham. Made with ♥
          </p>
          <p className="text-xs text-[#a49aaa]">© 2026 Khushi Nama</p>
        </div>
      </footer>
    </main>
  );
}
