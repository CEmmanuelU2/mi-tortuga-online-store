import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy - Mi Tortuga Online",
    description: "Learn how we handle your data.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="prose prose-lg max-w-4xl mx-auto">
        <h1 className="font-headline">Privacy Policy</h1>
        <p>
          Your privacy is important to us. It is Mi Tortuga Online's policy to
          respect your privacy regarding any information we may collect from you
          across our website.
        </p>

        <h2>1. Information We Collect</h2>
        <p>
          We only ask for personal information when we truly need it to provide a
          service to you. We collect it by fair and lawful means, with your
          knowledge and consent. We also let you know why we’re collecting it and
          how it will be used.
        </p>
        
        <h3>Log Data</h3>
        <p>
            When you visit our website, our servers may automatically log the standard data provided by your web browser. It may include your computer’s Internet Protocol (IP) address, your browser type and version, the pages you visit, the time and date of your visit, the time spent on each page, and other details.
        </p>

        <h3>Personal Information</h3>
        <p>
            We may ask for personal information, such as your: Name, Email, Shipping Address, Payment Information.
        </p>
        
        <h2>2. How We Use Your Information</h2>
        <p>
            We use the information we collect in various ways, including to:
        </p>
        <ul>
            <li>Provide, operate, and maintain our website</li>
            <li>Improve, personalize, and expand our website</li>
            <li>Understand and analyze how you use our website</li>
            <li>Develop new products, services, features, and functionality</li>
            <li>Process your transactions and send you related information, including purchase confirmations and invoices</li>
            <li>Send you marketing and promotional communications</li>
            <li>Find and prevent fraud</li>
        </ul>

        <h2>3. Security</h2>
        <p>
          We take security seriously and take reasonable precautions to protect
          your information. We use SSL technology to encrypt sensitive information
          during your online transactions.
        </p>
        
        <h2>4. Changes to This Policy</h2>
        <p>
            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.
        </p>
      </div>
    </div>
  );
}
