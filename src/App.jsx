import { useState, useRef, useEffect } from "react";
import items from "./data";
function Booking({ stay, close }) {
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState(stay ? "1" : "18:00");
  const [guests, setGuests] = useState("2");
  const [preview, setPreview] = useState(false);
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  const min = now.toISOString().slice(0, 10);
  return (
    <>
      <h3>{stay?.name || "Stay"}</h3>
      {preview ? (
        <>
          <p>
            {date} · {duration}
            {stay ? " night(s)" : ""} · {guests} guest(s)
          </p>
          {stay && <p>Stay total · ${stay.price * duration}</p>}Demo complete.
          No reservation was sent.
          <button className="btn" onClick={close}>
            Done
          </button>
        </>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPreview(true);
          }}
        >
          <label>
            {stay ? "Arrival" : "Dinner date"}
            <input
              required
              type="date"
              min={min}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
          <label>
            {stay ? "Nights" : "Time"}
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            >
              {(stay ? [1, 2, 3, 4, 5, 6, 7] : ["18:00", "19:30", "21:00"]).map(
                (n) => (
                  <option key={n}>{n}</option>
                ),
              )}
            </select>
          </label>
          <label>
            Guests
            <select value={guests} onChange={(e) => setGuests(e.target.value)}>
              {[1, 2, 3, 4].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          {stay && <b>Stay total · ${stay.price * duration}</b>}
          <button className="btn">Preview reservation →</button>No live booking
          will be made.
        </form>
      )}
    </>
  );
}

export default function App() {
  const [view, setView] = useState(null);
  const dialog = useRef(null);
  const close = () => setView(null);
  useEffect(() => {
    if (view) dialog.current.showModal();
    else dialog.current.close();
  }, [view]);
  const [index, setIndex] = useState(0);
  const slide = (n) => setIndex((i) => (i + n + items.length) % items.length);
  return (
    <>
      <div className="hero">
        <img id="scene" src={items[index].image} alt={items[index].name} />
        <header className="flex items-center justify-between gap-5">
          <a className="logo" href="#">
            Vela
          </a>
          <nav className="flex items-center justify-between gap-5 max-[851px]:hidden">
            <a href="#stays">Our stays</a>
            <button onClick={() => setView("info")}>Our philosophy</button>
          </nav>
          <button className="btn" onClick={() => setView("book")}>
            Book a stay ↗
          </button>
        </header>
        <main>
          <small>VELA &nbsp; / &nbsp; Private escapes</small>
          <h1>
            Somewhere
            <br />
            <i>slower.</i>
          </h1>
          <a className="btn" href="#stays">
            Explore homes ↓
          </a>
        </main>
        <div className="bar flex items-center justify-between gap-5">
          <small id="counter">0{index + 1} / 04</small>
          <span id="place">
            {items[index].name} · {items[index].description}
          </span>
          <button aria-label="Previous" onClick={() => slide(-1)}>
            ←
          </button>
          <button aria-label="Next" onClick={() => slide(1)}>
            →
          </button>
        </div>
      </div>
      <section id="stays">
        <h2>Handpicked stays</h2>
        <div className="grid grid-cols-1 min-[531px]:grid-cols-2 min-[851px]:grid-cols-4 gap-9 min-[531px]:gap-[22px] mt-[38px]">
          {items.map((item, i) => (
            <article key={item.name} className="group">
              <img
                className="w-full aspect-square object-cover mb-4 transition-transform duration-300 group-hover:-translate-y-1"
                src={item.image}
                alt={item.name}
              />
              <h3>{item.name}</h3>
              <p>
                {item.description} · ${item.price} / night
              </p>
              <button
                onClick={() => {
                  setIndex(i);
                  setView("book");
                }}
              >
                Select dates ↗
              </button>
            </article>
          ))}
        </div>
      </section>
      <footer className="flex items-center justify-between gap-5">
        <a href="#">Vela ↑</a>Portfolio demo · Fictional brand
      </footer>
      <dialog ref={dialog} onCancel={close} aria-label="Details">
        <button className="close" aria-label="Close" onClick={close}>
          ×
        </button>
        <small>Vela / Demo</small>
        {view === "info" && (
          <>
            <h3>The Vela collection</h3>
            <p>
              Four private homes chosen for their connection to the landscape.
              Each stay includes the entire home, space for four and a local
              host to meet you on arrival.
            </p>
          </>
        )}
        {view === "book" && <Booking close={close} stay={items[index]} />}
      </dialog>
    </>
  );
}
