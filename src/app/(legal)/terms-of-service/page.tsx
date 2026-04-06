import { ClientDate } from '@/components/client-date';

export default function TermsOfServicePage() {
  return (
    <>
      <h1 className="font-headline text-4xl font-bold text-primary">Terms of Service</h1>
      <p className="text-sm text-muted-foreground">Last updated: <ClientDate /></p>

      <h2 className="mt-8 font-headline text-3xl font-bold">1. Acceptance of Terms</h2>
      <p>
        By accessing or using the Don8Food platform ("Service"), you agree to be bound by these Terms of Service ("Terms"). If you disagree with any part of the terms, then you may not access the Service.
      </p>

      <h2 className="mt-8 font-headline text-3xl font-bold">2. User Accounts</h2>
      <p>
        When you create an account with us, you must provide information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service. You are responsible for safeguarding the password that you use to access the Service and for any activities or actions under your password.
      </p>

      <h2 className="mt-8 font-headline text-3xl font-bold">3. User Conduct</h2>
      <p>
        You agree not to use the Service to:
      </p>
      <ul>
        <li>Post any content that is unlawful, harmful, or fraudulent.</li>
        <li>List food that is unsafe for consumption or does not meet local health and safety standards.</li>
        <li>Impersonate any person or entity, or falsely state or otherwise misrepresent your affiliation with a person or entity.</li>
      </ul>

      <h2 className="mt-8 font-headline text-3xl font-bold">4. Food Donations</h2>
      <p>
        Don8Food is a platform to facilitate connections between food donors and recipients (NGOs/Volunteers). We are not responsible for the quality, safety, or legality of the food items listed. Donors are responsible for ensuring their donations comply with all applicable laws and regulations. Recipients are responsible for inspecting all food before distribution.
      </p>

      <h2 className="mt-8 font-headline text-3xl font-bold">5. Limitation of Liability</h2>
      <p>
        In no event shall Don8Food, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
      </p>

      <h2 className="mt-8 font-headline text-3xl font-bold">6. Changes</h2>
      <p>
        We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will try to provide at least 30 days' notice prior to any new terms taking effect.
      </p>

      <h2 className="mt-8 font-headline text-3xl font-bold">Contact Us</h2>
      <p>
        If you have any questions about these Terms, please contact us at legal@don8food.com.
      </p>
    </>
  );
}
