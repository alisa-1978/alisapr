import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({ title: "Privacy Policy | ALISA PR", description: "How ALISA PR collects and uses personal information submitted through this website.", path: "/privacy" });

export default function Privacy() {
  return (
    <>
      <PageHero crumbs={[{ label: "Privacy", href: "/privacy" }]} title="Privacy policy" intro="Plain-English summary of how we handle your information." />
      <section className="container-x prose-alisa max-w-3xl pb-24">
        <h2>What we collect</h2>
        <p>When you send a message or book a call, we collect the details you provide: your name, email, phone number, company, the services you&apos;re interested in and your message.</p>
        <h2>How we use it</h2>
        <p>We use your details only to reply to you, schedule and run your consultation (via Google Calendar and Google Meet), and prepare a proposal if you request one. We never sell your information or add you to marketing lists without consent.</p>
        <h2>Who we share it with</h2>
        <p>Your information is processed by the services that power this website: our email provider and Google Workspace for calendar invites. They act on our behalf.</p>
        <h2>Your choices</h2>
        <p>You can ask us to access, correct or delete your information at any time by emailing <a className="text-orange-deep underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </section>
    </>
  );
}
