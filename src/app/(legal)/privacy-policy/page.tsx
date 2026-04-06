import { ClientDate } from '@/components/client-date';

export default function PrivacyPolicyPage() {
  return (
    <>
      <h1 className="font-headline text-4xl font-bold text-primary">Privacy Policy</h1>
      <p className="text-sm text-muted-foreground">Last updated: <ClientDate /></p>

      <p className="mt-6">
        Don8Food ("us", "we", or "our") operates the https://don8food.com website (the "Service"). This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.
      </p>

      <h2 className="mt-8 font-headline text-3xl font-bold">Information Collection and Use</h2>
      <p>
        We collect several different types of information for various purposes to provide and improve our Service to you.
      </p>

      <h3 className="mt-6 font-headline text-2xl font-semibold">Types of Data Collected</h3>
      <h4>Personal Data</h4>
      <p>
        While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you ("Personal Data"). Personally identifiable information may include, but is not limited to:
      </p>
      <ul>
        <li>Email address</li>
        <li>First name and last name</li>
        <li>Phone number</li>
        <li>Address, State, Province, ZIP/Postal code, City</li>
        <li>Cookies and Usage Data</li>
      </ul>

      <h2 className="mt-8 font-headline text-3xl font-bold">Use of Data</h2>
      <p>
        Don8Food uses the collected data for various purposes:
      </p>
      <ul>
        <li>To provide and maintain the Service</li>
        <li>To notify you about changes to our Service</li>
        <li>To allow you to participate in interactive features of our Service when you choose to do so</li>
        <li>To provide customer care and support</li>
        <li>To provide analysis or valuable information so that we can improve the Service</li>
        <li>To monitor the usage of the Service</li>
        <li>To detect, prevent and address technical issues</li>
      </ul>

      <h2 className="mt-8 font-headline text-3xl font-bold">Security of Data</h2>
      <p>
        The security of your data is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
      </p>

      <h2 className="mt-8 font-headline text-3xl font-bold">Changes to This Privacy Policy</h2>
      <p>
        We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.
      </p>

      <h2 className="mt-8 font-headline text-3xl font-bold">Contact Us</h2>
      <p>
        If you have any questions about this Privacy Policy, please contact us by email: privacy@don8food.com.
      </p>
    </>
  );
}
