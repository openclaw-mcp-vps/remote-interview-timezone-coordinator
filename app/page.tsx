export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">

      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6">
          For HR Managers &amp; Recruiters
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Schedule interviews across timezones<br />without confusion
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Generate shareable interview links with automatic timezone detection. Candidates see slots in their local time and book instantly — calendar invites go to everyone.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Get Started — $8/mo
        </a>
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          {[
            ["Auto TZ", "Detects local timezone"],
            ["1-Click Link", "Share with candidates"],
            ["Cal Invites", "Sent to all parties"]
          ].map(([title, desc]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="text-[#58a6ff] font-semibold text-sm mb-1">{title}</div>
              <div className="text-[#8b949e] text-xs">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$8</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited interview links",
              "Automatic timezone conversion",
              "Calendar invites (Google & Outlook)",
              "Candidate self-booking",
              "Email reminders",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff]">&#10003;</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Start Free Trial
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            [
              "How does timezone detection work?",
              "When a candidate opens your interview link, we automatically detect their browser timezone and display all available slots converted to their local time — no manual input needed."
            ],
            [
              "Which calendar apps are supported?",
              "We support Google Calendar and Microsoft Outlook. Once a slot is booked, calendar invites with video call links are sent automatically to both the recruiter and the candidate."
            ],
            [
              "Can I cancel anytime?",
              "Yes. There are no long-term contracts. Cancel your subscription at any time from your account dashboard and you won't be charged again."
            ]
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Interview Timezone Coordinator. All rights reserved.
      </footer>
    </main>
  );
}
