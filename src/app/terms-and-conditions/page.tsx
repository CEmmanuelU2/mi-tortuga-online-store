import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Terms and Conditions - Mi Tortuga Online",
    description: "Read our terms of service.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="prose prose-lg max-w-4xl mx-auto">
        <h1 className="font-headline">Terms and Conditions</h1>
        <p>
          Please read these terms and conditions carefully before using Our
          Service.
        </p>

        <h2>1. Agreement to Terms</h2>
        <p>
          By accessing or using our website, you agree to be bound by these Terms. If
          you disagree with any part of the terms, then you may not access the
          Service.
        </p>

        <h2>2. Purchases</h2>
        <p>
          If you wish to purchase any product or service made available through
          the Service ("Purchase"), you may be asked to supply certain
          information relevant to your Purchase including, without limitation,
          your credit card number, the expiration date of your credit card, your
          billing address, and your shipping information.
        </p>

        <h2>3. Content</h2>
        <p>
          Our Service allows you to post, link, store, share and otherwise make
          available certain information, text, graphics, videos, or other
          material ("Content"). You are responsible for the Content that you
          post on or through the Service, including its legality, reliability,
          and appropriateness.
        </p>

        <h2>4. Accounts</h2>
        <p>
          When you create an account with us, you guarantee that you are above
          the age of 18, and that the information you provide us is accurate,
          complete, and current at all times. Inaccurate, incomplete, or
          obsolete information may result in the immediate termination of your
          account on the Service.
        </p>

        <h2>5. Intellectual Property</h2>
        <p>
          The Service and its original content, features and functionality are
          and will remain the exclusive property of Mi Tortuga Online and its
          licensors. The Service is protected by copyright, trademark, and other
          laws of both the United States and foreign countries.
        </p>
        
        <h2>6. Limitation of Liability</h2>
        <p>
          In no event shall Mi Tortuga Online, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
        </p>

        <h2>7. Changes</h2>
        <p>
          We reserve the right, at our sole discretion, to modify or replace
          these Terms at any time. What constitutes a material change will be
          determined at our sole discretion.
        </p>
      </div>
    </div>
  );
}
