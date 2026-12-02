import type { Metadata } from "next";
import Image from "next/image";
import {
  AudioWaveform,
  Ban,
  Check,
  Clock3,
  Disc3,
  Gem,
  IdCard,
  Lightbulb,
  ShieldCheck,
  Shirt,
  Speaker,
  Users,
  Volume2,
  X,
} from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "About the Club",
  description:
    "The story behind BlackoutClub, our Funktion-One sound system and 36-laser lighting rig, plus house rules and dress code.",
};

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";

const SOUND_SPECS = [
  { icon: Speaker, label: "Main room", value: "Funktion-One Vero VX", detail: "Line-array tops flown above the floor for clear, even coverage from booth to bar." },
  { icon: AudioWaveform, label: "Low end", value: "8 × F221 Bass Enclosures", detail: "Twin 21-inch drivers that hit hard in the chest without ever getting muddy." },
  { icon: Volume2, label: "Processing", value: "XTA DP448 + Dante", detail: "Room-tuned, time-aligned and limited for long nights at safe levels." },
  { icon: Disc3, label: "DJ booth", value: "Pioneer CDJ-3000 × 4", detail: "DJM-V10 and an Allen & Heath rotary mixer on request, plus Technics turntables." },
];

const LIGHT_SPECS = [
  { value: "36", label: "Full-colour RGB lasers" },
  { value: "48", label: "Moving-head beams & washes" },
  { value: "400", label: "Pixel LED ceiling tiles" },
  { value: "1", label: "grandMA3 console, operated live" },
];

const RULES = [
  { icon: IdCard, title: "Strictly 21+", text: "A valid government photo ID is required for everyone, every night. No exceptions." },
  { icon: ShieldCheck, title: "Respect everyone", text: "Zero tolerance for harassment of any kind. Ask a staff member in a black-and-gold lanyard for help." },
  { icon: Ban, title: "No outside drinks or substances", text: "Bags are checked at the door. Anyone found with prohibited items will be refused entry or removed." },
  { icon: Clock3, title: "Last entry 1:30 AM", text: "Doors close to new guests at 1:30 AM on Friday and Saturday nights." },
  { icon: Users, title: "Right of admission reserved", text: "Our door team makes the final call to keep the room safe and the vibe right." },
  { icon: Lightbulb, title: "Phones down on Laser Ritual", text: "Selected nights are phone-free on the floor. Stickers for your camera are provided at the door." },
];

const DRESS_DO = ["Tailored, all-black or monochrome looks", "Smart shoes, clean designer sneakers or heels", "Cocktail dresses, sharp shirts and statement jackets", "Theme-night costumes (check the event page)"];
const DRESS_DONT = ["Sportswear, gym wear or team jerseys", "Flip-flops, slides or beachwear", "Ripped or heavily distressed clothing", "Caps or hoods on the main floor"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title={
          <>
            Born in the <span className="font-serif font-normal italic text-gradient">dark</span>
          </>
        }
        description="BlackoutClub started with a simple idea: build the room around the music. Six years on, it's where Los Angeles comes to lose track of time."
        image={IMAGES.redSilhouette}
        imageAlt="Silhouettes on the dancefloor under crimson light"
      />

      {/* Story */}
      <section className={`${container} py-24 sm:py-32`}>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Since 2019"
              title={
                <>
                  From a warehouse to a <span className="font-serif font-normal italic text-gold">landmark</span>
                </>
              }
            />
            <Reveal delay={0.1} className="mt-8 space-y-5 text-base leading-relaxed text-mist sm:text-lg">
              <p>
                In 2019 a group of DJs, sound engineers and hospitality obsessives took over a disused 1920s textile
                warehouse on Obsidian Avenue. They wanted to build the club they had always wanted to dance in.
              </p>
              <p>
                They spent eighteen months on acoustic treatment before a single drink was poured. The result is a room
                where the bass reaches every corner of the dancefloor, and you can still hold a conversation at your
                table ten metres away.
              </p>
              <p>
                Today BlackoutClub hosts more than 200 nights a year with residents and touring headliners. The rules
                haven&apos;t changed: great sound, great people and no compromises.
              </p>
            </Reveal>
          </div>
          <Reveal className="relative" x={30} y={0}>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-3xl">
                <Image src={IMAGES.barGlow} alt="The backlit main bar" fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
                <Image src={IMAGES.djSmoke} alt="A resident DJ performing through haze" fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
              </div>
            </div>
            <div className="glass absolute -bottom-6 left-1/2 w-max -translate-x-1/2 rounded-2xl px-6 py-4 text-center">
              <p className="text-gradient font-display text-3xl font-extrabold">200+</p>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mist">Nights a year</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sound system */}
      <section className="relative py-24 sm:py-32">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-violet/15 blur-[140px]" aria-hidden />
        <div className={container}>
          <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
            <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[2rem]" x={-30} y={0}>
              <Image src={IMAGES.speaker} alt="Close-up of a professional loudspeaker cabinet" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-obsidian/80 via-transparent to-transparent" aria-hidden />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="eyebrow">Tuned by ear</p>
                <p className="mt-2 font-serif text-2xl italic">&ldquo;A sound system you feel before you hear.&rdquo;</p>
              </div>
            </Reveal>
            <div>
              <SectionHeading
                eyebrow="The Sound System"
                title={
                  <>
                    86,000 watts of <span className="font-serif font-normal italic text-gradient">Funktion-One</span>
                  </>
                }
                description="Designed with the same engineering philosophy found in the world's most respected clubs: point-source clarity, phase-coherent bass and zero listener fatigue."
              />
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {SOUND_SPECS.map((spec, i) => (
                  <Reveal key={spec.label} delay={i * 0.08} className="glass h-full rounded-2xl p-5">
                    <spec.icon className="size-6 text-crimson" aria-hidden />
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-haze">{spec.label}</p>
                    <p className="mt-1 font-display text-lg font-bold">{spec.value}</p>
                    <p className="mt-2 text-sm leading-relaxed text-mist">{spec.detail}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lighting */}
      <section className={`${container} py-24 sm:py-32`}>
        <div className="relative isolate overflow-hidden rounded-[2.5rem] p-6 sm:p-12 lg:p-16">
          <Image src={IMAGES.neonLaser} alt="" fill sizes="100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-obsidian via-obsidian/85 to-obsidian/30" aria-hidden />
          <div className="max-w-2xl">
            <SectionHeading
              eyebrow="Lighting & Visuals"
              title={
                <>
                  A light show that <span className="font-serif font-normal italic text-gradient">breathes</span> with the music
                </>
              }
              description="Our in-house lighting designers improvise live every night, reacting to the DJ in real time rather than running pre-programmed loops. The result is different every single night."
            />
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {LIGHT_SPECS.map((spec, i) => (
              <Reveal key={spec.label} delay={i * 0.08} className="glass rounded-2xl p-5 sm:p-6">
                <p className="text-gradient font-display text-4xl font-extrabold sm:text-5xl">{spec.value}</p>
                <p className="mt-2 text-sm text-mist">{spec.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Rules */}
      <section className={`${container} py-24 sm:py-32`}>
        <SectionHeading
          eyebrow="House Rules"
          align="center"
          title={
            <>
              A few rules that keep the <span className="font-serif font-normal italic text-gold">magic</span> alive
            </>
          }
          description="Our door policy exists for one reason: to make sure every guest on the floor has the best night of their year."
        />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RULES.map((rule, i) => (
            <Reveal key={rule.title} delay={(i % 3) * 0.08} className="glow-border glass h-full rounded-3xl p-7">
              <span className="grid size-12 place-items-center rounded-2xl bg-linear-to-br from-crimson/25 to-violet/25">
                <rule.icon className="size-5 text-ivory" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">{rule.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{rule.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Dress code */}
      <section className={`${container} py-24 sm:py-32`}>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Dress Code"
              title={
                <>
                  Upscale. Elegant. <span className="font-serif font-normal italic text-gradient">Unforgettable.</span>
                </>
              }
              description="Dress like the night matters, because it does. Theme nights have their own codes, listed on each event."
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <Reveal className="glass h-full rounded-3xl p-6">
                <p className="flex items-center gap-2 font-display font-bold text-emerald-300">
                  <Shirt className="size-5" aria-hidden /> Welcome
                </p>
                <ul className="mt-4 space-y-3 text-sm text-mist">
                  {DRESS_DO.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-emerald-400" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.08} className="glass h-full rounded-3xl p-6">
                <p className="flex items-center gap-2 font-display font-bold text-[#ff8aa0]">
                  <Ban className="size-5" aria-hidden /> Not tonight
                </p>
                <ul className="mt-4 space-y-3 text-sm text-mist">
                  {DRESS_DONT.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <X className="mt-0.5 size-4 shrink-0 text-crimson" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[2rem]" x={30} y={0}>
            <Image src={IMAGES.partyToast} alt="Well-dressed guests toasting at a VIP table" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-obsidian/70 to-transparent" aria-hidden />
            <div className="glass absolute bottom-6 left-6 right-6 flex items-center gap-4 rounded-2xl p-4">
              <Gem className="size-8 shrink-0 text-amber" aria-hidden />
              <p className="text-sm text-mist">
                <span className="font-semibold text-ivory">VIP tip:</span> table guests are always welcome in smart-casual.
                Your host can advise on theme nights.
              </p>
            </div>
          </Reveal>
        </div>
        <Reveal className="mt-20 flex justify-center">
          <MagneticButton href="/events">Plan Your Night</MagneticButton>
        </Reveal>
      </section>
    </>
  );
}
