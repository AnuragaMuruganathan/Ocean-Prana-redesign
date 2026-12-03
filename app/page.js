import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CourseExplorer from "@/components/CourseExplorer";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import ResponsiveImage from "@/components/ResponsiveImage";
import { accommodation } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Header />
      <Motion />
      <main className="page">
        <Hero />

        <section id="about" className="section about-section" aria-labelledby="about-title">
          <div className="section-frame page-shell about-grid">
            <div className="about-copy" data-reveal>
              <h2 id="about-title">A lifetime in freediving</h2>
              <p>
                Ocean Prana delivers AIDA-certified freediving courses in Bali, led by instructor-trainer Yoram Zekri.
              </p>
              <div className="instructor-facts">
                <h3>Yoram Zekri</h3>
                <p>Former world vice-champion and French national multi-record holder.</p>
                <ul>
                  <li>More than 35 years in freediving</li>
                  <li>AIDA-certified instruction</li>
                  <li>English, French, Korean and Indonesian</li>
                </ul>
              </div>
              <a className="text-link" href="#freediving">Find your course</a>
            </div>
            <div className="about-media" data-reveal>
              <ResponsiveImage
                name="freediver-dolphin"
                alt="Freediver swimming beside a dolphin"
                availableWidths={[480, 900, 1400]}
                width={1400}
                height={933}
                sizes="100vw"
              />
              <ResponsiveImage
                name="freediving-pair"
                alt="Two freedivers training together underwater"
                availableWidths={[480, 900, 1400]}
                width={1400}
                height={1050}
                sizes="100vw"
              />
            </div>
          </div>
        </section>

        <section id="freediving" className="section courses-section" aria-labelledby="courses-title">
          <div className="section-frame page-shell">
            <div className="section-heading split-heading" data-reveal>
              <h2 id="courses-title">Master the art of freediving</h2>
              <p>From your first breath-hold to assistant instructor training.</p>
            </div>
            <CourseExplorer />
          </div>
        </section>

        <section id="yoga" className="section yoga-section" aria-labelledby="yoga-title">
          <div className="section-frame page-shell yoga-grid">
            <div className="yoga-copy" data-reveal>
              <h2 id="yoga-title">Yoga for everybody</h2>
              <p>Sessions for all levels, designed to support breath control, flexibility and mental focus.</p>
              <div className="yoga-benefits" aria-label="Yoga benefits">
                <span>Breathe</span>
                <span>Move</span>
                <span>Restore</span>
              </div>
              <a className="button button-dark" href="#contact">Ask about yoga</a>
            </div>
            <div className="yoga-media" data-reveal>
              <div className="yoga-photo">
                <ResponsiveImage
                  name="yoga"
                  alt="Ocean Prana yoga instructor practising by the sea"
                  availableWidths={[480, 900, 1400]}
                  width={900}
                  height={1350}
                  sizes="100vw"
                />
              </div>
              <div className="schedule-card">
                <h3>Weekly class schedule</h3>
                <ResponsiveImage
                  name="yoga-schedule"
                  alt="Ocean Prana weekly yoga class schedule"
                  availableWidths={[480, 900]}
                  width={900}
                  height={900}
                  sizes="100vw"
                />
                <p>Classes start at 5:00 pm. Please book before 3:00 pm.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="restaurant" className="section restaurant-section" aria-labelledby="restaurant-title">
          <div className="section-frame restaurant-grid">
            <div className="restaurant-image" data-reveal>
              <ResponsiveImage
                name="poolside-dining"
                alt="Dessert served at Ocean Prana's poolside restaurant"
                availableWidths={[480, 900, 1400]}
                width={1400}
                height={1400}
                sizes="100vw"
              />
            </div>
            <div className="restaurant-copy" data-reveal>
              <h2 id="restaurant-title">Dine by the pool</h2>
              <p>Local and international flavours for breakfast, lunch, dinner or a relaxed break after your dive.</p>
              <div className="opening-hours">
                <strong>7:00–22:00</strong>
                <span>Open every day</span>
              </div>
              <a className="button button-light" href="#contact">Plan your visit</a>
            </div>
          </div>
        </section>

        <section id="accommodation" className="section stay-section" aria-labelledby="stay-title">
          <div className="section-frame page-shell">
            <div className="section-heading stay-heading" data-reveal>
              <h2 id="stay-title">Stay in comfort and style</h2>
              <p>Peaceful tropical accommodation for solo travellers, couples and families. Hotel rooms are also available.</p>
            </div>
            <div className="stay-grid">
              {accommodation.map((room) => (
                <article className="stay-card" key={room.title} data-reveal>
                  <div className="stay-image">
                    <ResponsiveImage
                      name={room.image}
                      alt={room.alt}
                      availableWidths={[480, 900]}
                      width={900}
                      height={700}
                      sizes="100vw"
                    />
                  </div>
                  <div className="stay-card-copy">
                    <h3>{room.title}</h3>
                    <p>{room.text}</p>
                    <a className="text-link" href="#contact">Check availability</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="offers" className="section offers-section" aria-labelledby="offers-title">
          <div className="section-frame page-shell">
            <div className="section-heading split-heading" data-reveal>
              <h2 id="offers-title">Special offers</h2>
              <p>Current experiences from the Ocean Prana team.</p>
            </div>
            <div className="offer-grid">
              <article className="offer-card" data-reveal>
                <div className="offer-image">
                  <ResponsiveImage
                    name="mermaid-class"
                    alt="Ocean Prana after-school mermaid class poster"
                    availableWidths={[480, 900]}
                    width={900}
                    height={900}
                    sizes="(max-width: 800px) 100vw, 38vw"
                  />
                </div>
                <div className="offer-copy">
                  <h3>After-school mermaid classes</h3>
                  <p>Learn, play and grow in the water with Ocean Prana.</p>
                  <a className="text-link" href="#contact">Ask about classes</a>
                </div>
              </article>
              <article className="offer-card" data-reveal>
                <div className="offer-image">
                  <ResponsiveImage
                    name="deep-training"
                    alt="Ocean Prana freediving autonomous deep training offer"
                    availableWidths={[480, 900]}
                    width={900}
                    height={754}
                    sizes="(max-width: 800px) 100vw, 38vw"
                  />
                </div>
                <div className="offer-copy">
                  <h3>Autonomous deep training</h3>
                  <p>Freediving deep-training packages for autonomous divers.</p>
                  <a className="text-link" href="#contact">Ask about training</a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section" aria-labelledby="contact-title">
          <div className="section-frame page-shell contact-grid">
            <div className="contact-copy" data-reveal>
              <h2 id="contact-title">Contact Ocean Prana</h2>
              <p>Plan your freediving course, stay or yoga session in Amed.</p>
              <address>
                <strong>Jemeluk Bay, Amed</strong>
                <span>Karangasem, Bali, Indonesia</span>
              </address>
              <div className="contact-links">
                <a href="mailto:contact@oceanprana.com">contact@oceanprana.com</a>
                <a href="https://wa.me/6281237652887" target="_blank" rel="noreferrer">
                  Freediving WhatsApp <span>+62 812 3765 2887</span>
                </a>
                <a href="https://wa.me/6282235393144" target="_blank" rel="noreferrer">
                  Yoga & hotel WhatsApp <span>+62 822 3539 3144</span>
                </a>
              </div>
            </div>
            <div data-reveal>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
