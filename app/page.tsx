import Link from 'next/link';

export default function HomePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'FormHook',
    description: 'Form backend for developers. Accept submissions without a backend.',
    url: 'https://formhook.dev',
    applicationCategory: 'DeveloperApplication',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Header */}
      <header className="border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <span className="text-2xl">📬</span>
            <span className="text-xl font-bold">Form<span className="text-sky-500">Hook</span></span>
          </a>
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/docs" className="text-gray-600 hover:text-sky-500">Docs</Link>
            <Link href="/dashboard" className="text-gray-600 hover:text-sky-500">Dashboard</Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 sm:py-28">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-sky-50 text-sky-700 text-sm font-medium px-4 py-2 rounded-full mb-6">
            🚀 FormForge + FormHook = Complete Solution
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
            Form backend for <span className="text-sky-500">developers</span>
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-xl mx-auto">
            Point your HTML form to our endpoint. We handle submissions, spam filtering, email notifications, and webhooks. No backend code needed.
          </p>

          {/* Code Example */}
          <div className="mt-10 bg-gray-900 rounded-2xl p-6 text-left font-mono text-sm max-w-lg mx-auto">
            <p className="text-gray-400">{'<!-- Just change your form action -->'}</p>
            <p className="text-green-400 mt-2">{'<form'}</p>
            <p className="text-green-400 pl-4">{'action="'}
              <span className="text-yellow-300">https://formhook.dev/api/f/YOUR_ID</span>
              {'"'}</p>
            <p className="text-green-400 pl-4">{'method="POST">'}</p>
            <p className="text-gray-500 pl-6 mt-1">{'<input name="email" type="email" />'}</p>
            <p className="text-gray-500 pl-6">{'<input name="message" />'}</p>
            <p className="text-gray-500 pl-6">{'<button type="submit">Send</button>'}</p>
            <p className="text-green-400">{'</form>'}</p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/docs" className="px-8 py-3 bg-sky-500 text-white rounded-xl font-semibold hover:bg-sky-600 shadow-lg shadow-sky-200">
              Get Started Free →
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-center mb-10">Everything you need</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '📧', title: 'Email Notifications', desc: 'Get an email every time someone submits your form.' },
              { icon: '🛡️', title: 'Spam Protection', desc: 'Built-in honeypot + pattern detection. No CAPTCHAs needed.' },
              { icon: '🔗', title: 'Webhooks', desc: 'Forward submissions to Slack, Discord, Zapier, or any URL.' },
              { icon: '↩️', title: 'Custom Redirects', desc: 'Redirect users to a thank-you page after submission.' },
              { icon: '🌐', title: 'CORS Support', desc: 'Works from any website. Restrict to specific domains if needed.' },
              { icon: '📊', title: 'Dashboard', desc: 'View, search, and export all submissions in one place.' },
            ].map(f => (
              <div key={f.title} className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-extrabold mb-8">Simple Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-2xl p-8">
              <h3 className="text-lg font-bold">Free</h3>
              <p className="text-4xl font-extrabold mt-2">$0</p>
              <ul className="mt-6 space-y-3 text-sm text-gray-600 text-left">
                <li>✓ 3 forms</li>
                <li>✓ 50 submissions/month</li>
                <li>✓ Email notifications</li>
                <li>✓ Spam protection</li>
              </ul>
            </div>
            <div className="border-2 border-sky-500 rounded-2xl p-8">
              <h3 className="text-lg font-bold text-sky-600">Pro</h3>
              <p className="text-4xl font-extrabold mt-2">$9<span className="text-lg font-normal text-gray-500">/mo</span></p>
              <ul className="mt-6 space-y-3 text-sm text-gray-600 text-left">
                <li>✓ Unlimited forms</li>
                <li>✓ 10,000 submissions/month</li>
                <li>✓ Webhooks (Slack, Discord, custom)</li>
                <li>✓ File uploads</li>
                <li>✓ Export CSV</li>
                <li>✓ Priority support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 border-t py-8">
        <div className="max-w-5xl mx-auto px-4 text-center text-sm text-gray-500">
          <div className="flex flex-wrap justify-center gap-4 mb-4">
            <Link href="/docs" className="hover:text-sky-500">Docs</Link>
            <a href="https://formforge.co" target="_blank" rel="noopener" className="hover:text-sky-500">FormForge (Form Builder)</a>
            <a href="https://hitools.dev" target="_blank" rel="noopener" className="hover:text-sky-500">HiTools</a>
          </div>
          <p>© 2026 FormHook. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
