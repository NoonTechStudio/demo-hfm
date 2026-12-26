import Image from "next/image";
import Link from "next/link";
import { Baloo_2 } from "next/font/google";
import { InstagramIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { SevFall, SevHeap } from "@/components/sev";
import { site, waLink } from "@/lib/site";

const hindi = Baloo_2({ subsets: ["devanagari"], weight: "800" });

const snacks = [
  "Sev",
  "Bhujia",
  "Gathiya",
  "Papdi",
  "Chakli",
  "Potato chips",
  "Banana chips",
];

const textLink =
  "inline-flex min-h-11 items-center gap-2 font-bold underline decoration-2 underline-offset-[6px]";

export default function Home() {
  return (
    <div className="-mb-16 overflow-x-clip">
      {/* The machine stands across the yellow/maroon edge and drops sev into the next section. */}
      <div className="showroom-hero relative overflow-clip">
        <section className="showroom-stage relative bg-brand">
          <div className="mx-auto max-w-6xl px-5 pt-8 md:pt-[clamp(3rem,7vw,6.5rem)]">
            <div className="relative z-20 md:max-w-[27rem] lg:max-w-[31rem]">
              <h1 className="font-display text-[2.7rem] font-extrabold leading-[1.02] tracking-[-0.02em] text-balance text-maroon md:text-[3.4rem] lg:text-[4.4rem]">
                We build the machines behind your namkeen.
              </h1>
              <p className="mt-4 max-w-sm text-[17px] leading-relaxed text-maroon/85">
                Sev machines, fryers and dryers in stainless steel, from Indore.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-maroon">
                <a
                  href={waLink(
                    "Hello Hariom Food Machinery, I would like to talk about machines for my namkeen business.",
                  )}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-13 items-center gap-2 rounded-full bg-maroon px-6 font-bold text-brand hover:bg-maroon-deep"
                >
                  <WhatsAppIcon className="size-5" /> Talk to us
                </a>
                <Link href="/machines" className={textLink}>
                  See the machines
                </Link>
              </div>
            </div>
          </div>
          <div className="showroom-machine z-10">
            <SevFall className="showroom-fall" />
            <Image
              src="/cutouts/sev.png"
              alt="Hariom 8.5 inch sev machine"
              width={1114}
              height={629}
              sizes="(min-width: 768px) 58vw, 580px"
              className="relative h-auto w-full max-w-none"
              preload
            />
          </div>
        </section>

        <section className="relative bg-maroon text-brand-soft">
          <div className="mx-auto grid max-w-6xl px-5 pt-28 pb-44 pl-[9.75rem] md:grid-cols-2 md:pt-36 md:pb-64 md:pl-5">
            <p
              lang="hi"
              className={`${hindi.className} text-[2.9rem] leading-[1.12] text-brand md:text-[clamp(4rem,8vw,7rem)]`}
            >
              बेसन अंदर,
              <br />
              सेव बाहर।
            </p>
            <div className="mt-5 md:mt-3 md:ml-auto md:max-w-60 lg:max-w-xs">
              <p className="text-[17px] leading-relaxed">
                Dough goes in, sev comes out: 100 to 180 kg every hour. Change
                the disc and the same machine makes your next namkeen.
              </p>
              <Link
                href="/machines/sev-machine-8-5-inch"
                className={`${textLink} mt-3 text-brand`}
              >
                Meet the sev machine
              </Link>
            </div>
          </div>
          <SevHeap className="showroom-heap z-20" />
        </section>
      </div>

      <section className="relative">
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-14 md:pt-28 md:pb-24">
          <div className="md:grid md:grid-cols-[1fr_1.7fr] md:items-center">
            <div className="relative z-10">
              <h2 className="font-display text-[3.4rem] font-extrabold leading-[0.95] tracking-[-0.02em] text-maroon md:text-[clamp(4.5rem,8vw,7rem)]">
                Into the hot oil.
              </h2>
              <p className="mt-4 max-w-xs text-[17px] leading-relaxed text-ink/80">
                Our round fryer holds the batch in a perforated basket, and the
                chute carries it out. Built to the size you need.
              </p>
              <Link
                href="/machines/namkeen-batch-fryer"
                className={`${textLink} mt-3 text-maroon`}
              >
                Meet the fryer
              </Link>
            </div>
            <Image
              src="/cutouts/fryer.png"
              alt="Hariom round namkeen fryer with discharge chute"
              width={885}
              height={578}
              sizes="(min-width: 768px) 65vw, 460px"
              className="mt-8 h-auto w-[122%] max-w-none md:mt-0 md:w-[118%]"
            />
          </div>

          <div className="mt-16 flex flex-col gap-6 md:mt-24 md:flex-row-reverse md:items-center md:justify-end md:gap-14">
            <div className="md:max-w-sm">
              <h3 className="font-display text-3xl font-extrabold leading-tight text-balance text-maroon md:text-4xl">
                Heat it with pellets, not LPG.
              </h3>
              <p className="mt-3 max-w-sm text-[17px] leading-relaxed text-ink/80">
                The biomass burner feeds itself and holds the temperature you
                set. It can cut fuel cost by up to 50% against LPG and diesel.
              </p>
              <Link
                href="/machines/biomass-pellet-burner#savings"
                className={`${textLink} mt-3 text-maroon`}
              >
                Work out your saving
              </Link>
            </div>
            <Image
              src="/cutouts/burner.png"
              alt="Hariom biomass pellet burner on wheels"
              width={1018}
              height={766}
              sizes="(min-width: 768px) 480px, 90vw"
              className="h-auto w-full md:w-[30rem]"
            />
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-brand text-maroon">
        <div className="mx-auto grid max-w-6xl px-5 pt-16 md:grid-cols-[1.15fr_1fr] md:items-center md:gap-10 md:pt-0">
          <div className="md:order-2 md:py-24">
            <h2 className="font-display text-[3.4rem] font-extrabold leading-[0.95] tracking-[-0.02em] md:text-[clamp(4.5rem,8vw,7rem)]">
              Spin the oil off.
            </h2>
            <p className="mt-4 max-w-sm text-[17px] leading-relaxed text-maroon/85">
              Three to five minutes at 900 RPM. Extra oil runs out of the spout,
              and crisp namkeen comes out of the drum.
            </p>
            <Link href="/machines/dryer-machine" className={`${textLink} mt-3`}>
              Meet the dryer
            </Link>
          </div>
          <Image
            src="/cutouts/dryer-2.png"
            alt="Hariom dryer seen from above, showing the perforated drum"
            width={879}
            height={948}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="mt-8 -mb-24 h-auto w-full md:order-1 md:mt-16 md:-mb-32"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-28">
        <h2 className="font-display text-3xl font-extrabold text-maroon md:text-4xl">
          What do you make?
        </h2>
        <p className="mt-2 max-w-md text-[17px] text-ink/80">
          Tap it, and we will talk machines on WhatsApp.
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1 font-display text-[2.4rem] font-extrabold leading-tight tracking-[-0.02em] text-maroon md:gap-x-10 md:text-[4.2rem]">
          {[...snacks, "Something else"].map((s) => (
            <li key={s}>
              <a
                href={waLink(
                  s === "Something else"
                    ? "Hello Hariom Food Machinery, I need a machine for my snack business. I make: "
                    : `Hello Hariom Food Machinery, I make ${s.toLowerCase()}. Which machines do you suggest?`,
                )}
                target="_blank"
                rel="noopener"
                className="block py-1 decoration-brand-deep decoration-[5px] underline-offset-8 hover:underline focus-visible:underline"
              >
                {s}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-maroon text-brand-soft">
        <div className="mx-auto max-w-6xl px-5 py-16 md:flex md:items-end md:justify-between md:gap-12 md:py-24">
          <div>
            <h2 className="font-display text-[2.7rem] font-extrabold leading-[1.02] tracking-[-0.02em] text-balance text-brand md:text-6xl">
              Come and see them in Indore.
            </h2>
            <p className="mt-4 max-w-sm text-[17px] leading-relaxed">
              {site.address}
            </p>
          </div>
          <div className="mt-5 flex flex-col items-start gap-1 text-brand md:mt-0 md:shrink-0">
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener"
              className={textLink}
            >
              <PinIcon className="size-5" /> Get directions
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener"
              className={textLink}
            >
              <InstagramIcon className="size-5" /> See more on Instagram
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
