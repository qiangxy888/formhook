import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Documentation — FormHook',
  description: 'How to set up FormHook form backend. HTML forms, AJAX, React, webhooks.',
};

export default function DocsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <a href="/" className="text-sky-500 hover:underline text-sm">← Home</a>
      <h1 className="text-3xl font-extrabold mt-4 mb-8">Documentation</h1>

      <div className="prose prose-gray max-w-none space-y-8">
        {/* Quick Start */}
        <section>
          <h2 className="text-2xl font-bold">Quick Start</h2>
          <p className="text-gray-600">3 steps to accept form submissions:</p>
          <ol className="list-decimal pl-6 text-gray-600 space-y-2">
            <li>Create a form endpoint (via API or dashboard)</li>
            <li>Point your HTML form to the endpoint</li>
            <li>Submissions appear in your dashboard and inbox</li>
          </ol>
        </section>

        {/* Create Endpoint */}
        <section>
          <h2 className="text-2xl font-bold">1. Create a Form Endpoint</h2>
          <div className="bg-gray-900 rounded-xl p-4 font-mono text-sm text-green-400">
            <p>curl -X POST https://formhook.dev/api/forms \</p>
            <p>{'  -H "Content-Type: application/json" \\'}</p>
            <p>{'  -d \'{"name": "Contact Form", "email": "you@example.com"}\''}</p>
          </div>
          <p className="text-gray-600 mt-2">Response includes your form ID and endpoint URL.</p>
        </section>

        {/* HTML Form */}
        <section>
          <h2 className="text-2xl font-bold">2. HTML Form</h2>
          <div className="bg-gray-900 rounded-xl p-4 font-mono text-sm text-green-400">
            <pre>{`<form action="https://formhook.dev/api/f/YOUR_ID" method="POST">
  <input name="name" placeholder="Name" required />
  <input name="email" type="email" required />
  <textarea name="message"></textarea>

  <!-- Honeypot (anti-spam, hide with CSS) -->
  <input name="_honey" style="display:none" />

  <button type="submit">Send</button>
</form>`}</pre>
          </div>
        </section>

        {/* AJAX */}
        <section>
          <h2 className="text-2xl font-bold">3. AJAX / Fetch</h2>
          <div className="bg-gray-900 rounded-xl p-4 font-mono text-sm text-green-400">
            <pre>{`const res = await fetch("https://formhook.dev/api/f/YOUR_ID", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name: "John",
    email: "john@example.com",
    message: "Hello!"
  })
});

const data = await res.json();
// { success: true, message: "Submission received!" }`}</pre>
          </div>
        </section>

        {/* React */}
        <section>
          <h2 className="text-2xl font-bold">4. React</h2>
          <div className="bg-gray-900 rounded-xl p-4 font-mono text-sm text-green-400">
            <pre>{`function ContactForm() {
  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    await fetch("https://formhook.dev/api/f/YOUR_ID", {
      method: "POST",
      body: form,
    });
    alert("Sent!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" type="email" required />
      <textarea name="message" required />
      <button type="submit">Send</button>
    </form>
  );
}`}</pre>
          </div>
        </section>

        {/* Webhooks */}
        <section>
          <h2 className="text-2xl font-bold">5. Webhooks</h2>
          <p className="text-gray-600">Set a webhook URL to forward submissions to Slack, Discord, or any service:</p>
          <div className="bg-gray-900 rounded-xl p-4 font-mono text-sm text-green-400">
            <pre>{`// Webhook payload (POST to your URL):
{
  "form_id": "abc123",
  "form_name": "Contact Form",
  "data": {
    "name": "John",
    "email": "john@example.com",
    "message": "Hello!"
  },
  "submitted_at": "2026-03-29T12:00:00Z"
}`}</pre>
          </div>
        </section>

        {/* Spam Protection */}
        <section>
          <h2 className="text-2xl font-bold">6. Spam Protection</h2>
          <p className="text-gray-600">FormHook uses multiple layers of spam protection:</p>
          <ul className="list-disc pl-6 text-gray-600 space-y-1">
            <li><strong>Honeypot:</strong> Add a hidden field named <code className="bg-gray-100 px-1 rounded">_honey</code>. Bots fill it, humans don&apos;t.</li>
            <li><strong>Pattern detection:</strong> Blocks known spam keywords and URL stuffing.</li>
            <li><strong>Rate limiting:</strong> Max 10 submissions per minute per IP.</li>
            <li><strong>Silent rejection:</strong> Spammers get a &quot;success&quot; response so they don&apos;t retry.</li>
          </ul>
        </section>

        {/* API Reference */}
        <section>
          <h2 className="text-2xl font-bold">API Reference</h2>
          <table className="w-full text-sm">
            <thead><tr className="border-b"><th className="text-left py-2">Method</th><th className="text-left py-2">Endpoint</th><th className="text-left py-2">Description</th></tr></thead>
            <tbody>
              <tr className="border-b"><td className="py-2"><code>POST</code></td><td><code>/api/forms</code></td><td>Create form endpoint</td></tr>
              <tr className="border-b"><td className="py-2"><code>GET</code></td><td><code>/api/forms?email=you@</code></td><td>List your forms</td></tr>
              <tr className="border-b"><td className="py-2"><code>PATCH</code></td><td><code>/api/forms/:id</code></td><td>Update form settings</td></tr>
              <tr className="border-b"><td className="py-2"><code>DELETE</code></td><td><code>/api/forms/:id</code></td><td>Delete form</td></tr>
              <tr className="border-b"><td className="py-2"><code>POST</code></td><td><code>/api/f/:formId</code></td><td>Submit form data</td></tr>
              <tr><td className="py-2"><code>GET</code></td><td><code>/api/forms/:id/submissions</code></td><td>List submissions</td></tr>
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
