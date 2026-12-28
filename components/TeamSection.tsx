import Image from "next/image";
import { IconMap, type TeamMember } from "@/components/ui/team-grid";
import { TEAM_GROUP_SHOTS, TEAM_LEADERSHIP } from "@/lib/team";

/** What each founder handles on a client's project, in the client's terms. */
const ON_YOUR_PROJECT: Record<string, string> = {
  ceo: "leads your AI, website, and business-system work, from the first call to launch.",
  coo: "leads your 3D product animation: motion, lighting, and how your product looks on screen.",
};

const PORTRAIT_POSITION: Record<string, string> = {
  ceo: "50% 30%",
  coo: "60% 40%",
};

/* Group photos shown at their own shape, so none is cropped. */
const SHOT_ORDER = ["combine2", "combine3", "combine4"];
const SHOT_ALT: Record<string, string> = {
  combine2: "The AllOfTech co-founders outside at night",
  combine3: "The AllOfTech co-founders in a café meeting",
  combine4: "Three AllOfTech team members on the coast",
};

function LeadCard({ member }: { member: TeamMember }) {
  const linkedin = member.socials?.find((social) => social.icon === "linkedin");
  const LinkedInIcon = IconMap.linkedin;
  const MailIcon = IconMap.email;

  return (
    <li className="aot-crew__lead">
      <div className={`aot-crew__portrait aot-crew__portrait--${member.id}`}>
        <Image
          src={member.image}
          alt={`${member.name}, ${member.role} of AllOfTech`}
          width={member.imageWidth ?? 800}
          height={member.imageHeight ?? 1000}
          sizes="(max-width: 639px) 40vw, 220px"
          style={{ objectPosition: PORTRAIT_POSITION[member.id] ?? "50% 30%" }}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="aot-crew__info">
        <h3 className="aot-crew__name">{member.name}</h3>
        <p className="aot-crew__role">{member.role}</p>
        {ON_YOUR_PROJECT[member.id] ? (
          <p className="aot-crew__focus">
            <strong>On your project:</strong> {ON_YOUR_PROJECT[member.id]}
          </p>
        ) : null}
        {member.signals && member.signals.length > 0 ? (
          <ul className="aot-crew__chips" aria-label={`${member.name}'s skills`}>
            {member.signals.map((signal) => (
              <li key={signal}>{signal}</li>
            ))}
          </ul>
        ) : null}
        <div className="aot-crew__links">
          {member.email ? (
            <a href={`mailto:${member.email}`} className="aot-crew__link">
              <MailIcon aria-hidden="true" />
              Email
              <span className="sr-only"> {member.name}</span>
            </a>
          ) : null}
          {linkedin ? (
            <a
              href={linkedin.url}
              className="aot-crew__link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon aria-hidden="true" />
              LinkedIn
              <span className="sr-only"> profile of {member.name} (opens in a new tab)</span>
            </a>
          ) : null}
        </div>
      </div>
    </li>
  );
}

export default function TeamSection() {
  const shots = SHOT_ORDER.map((id) => TEAM_GROUP_SHOTS.find((shot) => shot.id === id)).filter(
    (shot): shot is (typeof TEAM_GROUP_SHOTS)[number] => Boolean(shot),
  );

  return (
    <section className="aot-team section-major" id="team" aria-labelledby="team-heading">
      <div className="aot-team__container">
        <div className="aot-crew">
          <div className="aot-crew__head">
            <p className="aot-crew__eyebrow">Our team</p>
            <h2 className="aot-crew__title" id="team-heading">
              The people who&rsquo;ll build your project.
            </h2>
            <p className="aot-crew__intro">
              You work directly with the founders. No account managers in between, so
              decisions are quick and nothing gets lost along the way.
            </p>
          </div>

          <ul className="aot-crew__leads">
            {TEAM_LEADERSHIP.map((member) => (
              <LeadCard key={member.id} member={member} />
            ))}
          </ul>

          <div className="aot-crew__team">
            <div className="aot-crew__team-text">
              <h3 className="aot-crew__team-title">A team of 8, led by the founders</h3>
              <p className="aot-crew__team-copy">
                Specialists across AI, web development, design, and 3D animation. Every
                project is led by one of the founders from start to finish, so you always
                know who is responsible.
              </p>
            </div>
            <ul className="aot-crew__shots" aria-label="The AllOfTech team">
              {shots.map((shot) => (
                <li
                  key={shot.id}
                  className={`aot-crew__shot aot-crew__shot--${shot.width >= shot.height ? "wide" : "tall"}`}
                  style={{ flexGrow: shot.width / shot.height, aspectRatio: `${shot.width} / ${shot.height}` }}
                >
                  <Image
                    src={shot.src}
                    alt={SHOT_ALT[shot.id] ?? shot.alt}
                    width={shot.width}
                    height={shot.height}
                    sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 300px"
                    loading="lazy"
                    decoding="async"
                  />
                </li>
              ))}
            </ul>
          </div>

          <div className="aot-crew__foot">
            <a href="/contact" className="btn-primary">
              Talk to the founders
            </a>
            <p className="aot-crew__note">We reply within 24 hours.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
