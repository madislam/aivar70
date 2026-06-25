const mapsHref = "https://maps.app.goo.gl/PAYZyULY83gAofds6";

export default function Home() {
  return (
    <main className="poster-page">
      <section className="poster" aria-labelledby="page-title">
        <div className="poster__photo" aria-hidden="true" />
        <div className="poster__paper">
          <div className="title-block">
            <p className="script script--small">Aivar saab</p>
            <h1 id="page-title">70</h1>
            <p className="script script--large">Sünnipäev</p>
          </div>

          <div className="ornament" aria-hidden="true">
            <span />
          </div>

          <div className="event-list" aria-label="Sündmuse info">
            <p className="event-list__datetime">
              <span>Kuupäev ja kellaaeg</span>
              <strong>
                09.08.2026 · kell 17.00
                <a className="inline-link" href="/aivari-70.ics" type="text/calendar">
                  Lisa kalendrisse
                </a>
              </strong>
            </p>
            <p>
              <span>Asukoht</span>
              <strong>
                Lemmerga talu, Võigaste
                <a
                  className="map-link"
                  href={mapsHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  Näita asukohta
                </a>
              </strong>
            </p>
          </div>
        </div>

        <aside className="closing" aria-labelledby="rsvp-title">
          <p className="closing__invite">
            Ootan Sind seda päeva tähistama koos kaaslasega.
          </p>
          <p id="rsvp-title" className="closing__rsvp">
            Palun anna oma tulekust teada hiljemalt 20.07.2026.
          </p>
          <div className="closing__contacts">
            <a href="mailto:aivar@ll.ee">aivar@ll.ee</a>
            <a href="tel:+37256612700">566 12700</a>
          </div>
        </aside>
      </section>
    </main>
  );
}
