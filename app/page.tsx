import Image from "next/image";

const mapsHref = "https://maps.app.goo.gl/PAYZyULY83gAofds6";

const details = [
  {
    label: "Kuupäev",
    value: "Pühapäev, 9. august 2026",
  },
  {
    label: "Kellaaeg",
    value: "Kell 17.00",
  },
  {
    label: "Asukoht",
    value: "Lemmerga talu, Võigaste",
  },
];

export default function Home() {
  return (
    <main className="invitation-page">
      <section className="hero" aria-labelledby="page-title">
        <div className="hero__mark" aria-hidden="true">
          70
        </div>

        <div className="hero__content">
          <p className="eyebrow">Juubelikutse</p>
          <h1 id="page-title">Aivar saab 70</h1>
          <p className="lead">
            Meil on suur rõõm kutsuda Sind koos kaaslasega tähistama Aivari
            70. sünnipäeva.
          </p>

          <div className="detail-list" aria-label="Sündmuse info">
            {details.map((item) => (
              <div className="detail-row" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>

          <div className="actions" aria-label="Tegevused">
            <a
              className="button button--primary"
              href={mapsHref}
              target="_blank"
              rel="noreferrer"
            >
              Ava Google Maps
            </a>
            <a
              className="button button--secondary"
              href="/aivari-70.ics"
              download
            >
              Lisa kalendrisse
            </a>
          </div>
        </div>
      </section>

      <section className="rsvp" aria-labelledby="rsvp-title">
        <p className="eyebrow">RSVP</p>
        <h2 id="rsvp-title">
          Palun anna oma tulekust teada hiljemalt 20.07.2026.
        </h2>

        <div className="contact-list">
          <a href="tel:+37256612700">
            <span>Telefon</span>
            <strong>566 12700</strong>
          </a>
          <a href="mailto:aivar@ll.ee">
            <span>E-post</span>
            <strong>aivar@ll.ee</strong>
          </a>
        </div>
      </section>

      <section className="invitation-image" aria-label="Täissuuruses kutse pilt">
        <Image
          src="/aivari-70-kutse.png"
          alt="Kutse Aivari 70. sünnipäevale"
          width="1484"
          height="1060"
          priority
          unoptimized
        />
      </section>
    </main>
  );
}
