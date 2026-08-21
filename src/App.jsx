
import React, { useMemo, useState } from "react";
import {
  Search, MapPin, Clock3, ShieldCheck, Star, ChevronRight, Bell, UserRound,
  Pill, Home, HeartPulse, Bookmark, ShoppingBag, Building2, Navigation,
  SlidersHorizontal, Check, X, CalendarClock, ArrowRight, Stethoscope,
  BadgeCheck, PackageCheck, Phone, CarFront, WalletCards, CircleAlert,
  Store, Cross, Plus
} from "lucide-react";

const PHARMACIES = [
  {
    id: 1,
    name: "Rosebank Health Pharmacy",
    area: "Rosebank",
    address: "Oxford Road, Rosebank",
    distance: 1.2,
    rating: 4.9,
    closing: "20:00",
    photo: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=1200&q=85",
    services: ["Pickup", "Pharmacist", "Card"]
  },
  {
    id: 2,
    name: "Sandton Care Pharmacy",
    area: "Sandton",
    address: "Rivonia Road, Sandton",
    distance: 2.8,
    rating: 4.8,
    closing: "21:00",
    photo: "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=1200&q=85",
    services: ["Pickup", "Delivery", "Pharmacist"]
  },
  {
    id: 3,
    name: "Melrose Community Pharmacy",
    area: "Melrose",
    address: "Corlett Drive, Melrose",
    distance: 3.4,
    rating: 4.7,
    closing: "19:30",
    photo: "https://images.unsplash.com/photo-1580281658628-2d695e0a8d43?auto=format&fit=crop&w=1200&q=85",
    services: ["Pickup", "Card"]
  },
  {
    id: 4,
    name: "Braamfontein MedPoint",
    area: "Braamfontein",
    address: "Jorissen Street, Braamfontein",
    distance: 5.7,
    rating: 4.6,
    closing: "18:30",
    photo: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=1200&q=85",
    services: ["Pickup", "Pharmacist"]
  }
];

const MEDICINES = [
  {
    id: 1,
    name: "Paracetamol 500 mg",
    category: "Pain relief",
    form: "24 tablets",
    prescription: false,
    note: "For temporary relief of mild pain and fever.",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=900&q=85",
    prices: {1: 42.99, 2: 45.50, 3: 39.99, 4: 43.00},
    stock: {1: 18, 2: 9, 3: 4, 4: 0}
  },
  {
    id: 2,
    name: "Ibuprofen 200 mg",
    category: "Pain & inflammation",
    form: "20 tablets",
    prescription: false,
    note: "Common over-the-counter anti-inflammatory pain medicine.",
    image: "https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=900&q=85",
    prices: {1: 59.99, 2: 61.50, 3: 56.99, 4: 58.00},
    stock: {1: 7, 2: 12, 3: 2, 4: 6}
  },
  {
    id: 3,
    name: "Saline Nasal Spray",
    category: "Cold & allergy",
    form: "30 ml spray",
    prescription: false,
    note: "Saline spray for dry or congested nasal passages.",
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=900&q=85",
    prices: {1: 84.00, 2: 79.99, 3: 82.50, 4: 76.00},
    stock: {1: 5, 2: 8, 3: 0, 4: 3}
  },
  {
    id: 4,
    name: "Vitamin C 1000 mg",
    category: "Vitamins",
    form: "30 tablets",
    prescription: false,
    note: "Daily vitamin C supplement.",
    image: "https://images.unsplash.com/photo-1555633514-abcee6ab92e1?auto=format&fit=crop&w=900&q=85",
    prices: {1: 129.99, 2: 124.00, 3: 119.99, 4: 122.50},
    stock: {1: 21, 2: 15, 3: 10, 4: 8}
  },
  {
    id: 5,
    name: "Amoxicillin 500 mg",
    category: "Antibiotic",
    form: "15 capsules",
    prescription: true,
    note: "Prescription medicine shown for prototype purposes only.",
    image: "https://images.unsplash.com/photo-1563213126-a4273aed2016?auto=format&fit=crop&w=900&q=85",
    prices: {1: 112.00, 2: 118.00, 3: 109.50, 4: 115.00},
    stock: {1: 6, 2: 4, 3: 0, 4: 3}
  }
];

const NAV = [
  { key: "discover", label: "Find medicine", icon: Search },
  { key: "pickups", label: "My pickups", icon: ShoppingBag },
  { key: "saved", label: "Saved pharmacies", icon: Bookmark },
  { key: "pharmacy", label: "For pharmacies", icon: Building2 }
];

function App() {
  const [page, setPage] = useState("discover");
  const [query, setQuery] = useState("");
  const [medicine, setMedicine] = useState(MEDICINES[0]);
  const [pharmacy, setPharmacy] = useState(PHARMACIES[0]);
  const [saved, setSaved] = useState([1, 3]);
  const [modal, setModal] = useState(false);
  const [reservation, setReservation] = useState(null);
  const [mobile, setMobile] = useState(false);
  const [pharmacySubmitted, setPharmacySubmitted] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MEDICINES;
    return MEDICINES.filter(m =>
      `${m.name} ${m.category} ${m.form}`.toLowerCase().includes(q)
    );
  }, [query]);

  const reserve = () => {
    const code = `MS-${Math.floor(1000 + Math.random() * 9000)}`;
    setReservation({
      medicine,
      pharmacy,
      code,
      price: medicine.prices[pharmacy.id]
    });
    setModal("confirmed");
  };

  return (
    <div className="app">
      <aside className={"sidebar " + (mobile ? "open" : "")}>
        <div>
          <div className="brand" onClick={() => setPage("discover")}>
            <div className="brand-mark"><Cross size={24}/></div>
            <div><strong>MediStock</strong><span>FIND IT BEFORE YOU DRIVE</span></div>
          </div>
          <nav>
            {NAV.map(item => {
              const Icon = item.icon;
              return (
                <button key={item.key} className={page === item.key ? "active" : ""} onClick={() => {setPage(item.key); setMobile(false)}}>
                  <Icon size={18}/><span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
        <div className="sidebar-help">
          <div className="help-icon"><Stethoscope size={18}/></div>
          <div><b>Need help choosing?</b><p>Ask a pharmacist before purchasing medicine you're unsure about.</p></div>
          <button>Pharmacist help <ArrowRight size={14}/></button>
        </div>
      </aside>

      <main>
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobile(!mobile)}>☰</button>
          <div>
            <p className="eyebrow">JOHANNESBURG MEDICINE AVAILABILITY</p>
            <h1>{pageTitle(page)}</h1>
          </div>
          <div className="top-actions">
            <button className="location"><MapPin size={15}/> Rosebank <ChevronRight size={14}/></button>
            <button className="icon-btn"><Bell size={17}/><i/></button>
            <button className="profile"><UserRound size={17}/></button>
          </div>
        </header>

        {page === "discover" && (
          <Discover
            query={query}
            setQuery={setQuery}
            results={results}
            medicine={medicine}
            setMedicine={setMedicine}
            pharmacy={pharmacy}
            setPharmacy={setPharmacy}
            saved={saved}
            setSaved={setSaved}
            setModal={setModal}
          />
        )}

        {page === "pickups" && <Pickups reservation={reservation}/>}
        {page === "saved" && <Saved saved={saved} setSaved={setSaved} setPharmacy={setPharmacy} setPage={setPage}/>}
        {page === "pharmacy" && <ForPharmacies submitted={pharmacySubmitted} setSubmitted={setPharmacySubmitted}/>}

        {modal && (
          <ReserveModal
            medicine={medicine}
            pharmacy={pharmacy}
            state={modal}
            setState={setModal}
            reserve={reserve}
            reservation={reservation}
            goPickups={() => {setModal(false); setPage("pickups")}}
          />
        )}
      </main>
    </div>
  );
}

function pageTitle(page) {
  return {
    discover: "Search medicine stock",
    pickups: "My reservations",
    saved: "Saved pharmacies",
    pharmacy: "Pharmacy partner portal"
  }[page];
}

function Discover({query,setQuery,results,medicine,setMedicine,pharmacy,setPharmacy,saved,setSaved,setModal}) {
  const sortedPharmacies = [...PHARMACIES].sort((a,b) => {
    const sa = medicine.stock[a.id] > 0 ? 0 : 1;
    const sb = medicine.stock[b.id] > 0 ? 0 : 1;
    return sa - sb || a.distance - b.distance;
  });

  return (
    <section className="discover-grid">
      <div className="left-column">
        <div className="hero-card">
          <div className="hero-copy">
            <span className="hero-badge"><BadgeCheck size={14}/> FICTIONAL DEMO STOCK</span>
            <h2>Know who has it<br/><em>before you leave home.</em></h2>
            <p>Search one medicine and compare nearby pharmacy availability, distance and price in one place.</p>
            <div className="searchbar">
              <Search size={20}/>
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search medicine, vitamin or product…"/>
              <button><SlidersHorizontal size={17}/></button>
            </div>
          </div>
          <div className="hero-visual">
            <img src="https://images.unsplash.com/photo-1579165466741-7f35e4755660?auto=format&fit=crop&w=1000&q=85" alt="Pharmacist in a pharmacy"/>
            <div className="floating-stock">
              <span>Nearby pharmacies</span>
              <b>4</b>
              <small>3 currently have this item</small>
            </div>
          </div>
        </div>

        <div className="benefits">
          <div><div><Navigation size={17}/></div><span><b>Save unnecessary trips</b><small>Check availability first</small></span></div>
          <div><div><WalletCards size={17}/></div><span><b>Compare prices</b><small>See options side-by-side</small></span></div>
          <div><div><PackageCheck size={17}/></div><span><b>Reserve for pickup</b><small>Hold an item before driving</small></span></div>
        </div>

        <div className="section-head">
          <div><p className="eyebrow">SEARCH RESULTS</p><h3>{query ? `Matches for "${query}"` : "Commonly searched"}</h3></div>
          <span>{results.length} products</span>
        </div>

        <div className="medicine-grid">
          {results.map(m => (
            <article key={m.id} className={"medicine-card " + (medicine.id === m.id ? "selected" : "")} onClick={() => setMedicine(m)}>
              <div className="medicine-image">
                <img src={m.image} alt={m.name}/>
                {m.prescription && <span className="rx">Rx</span>}
              </div>
              <div className="medicine-body">
                <p>{m.category}</p>
                <h4>{m.name}</h4>
                <span>{m.form}</span>
                <div className="availability-mini">
                  <div>
                    {PHARMACIES.map(p => <i key={p.id} className={m.stock[p.id] > 0 ? "yes" : "no"}/>)}
                  </div>
                  <small>{PHARMACIES.filter(p => m.stock[p.id] > 0).length} of 4 pharmacies in stock</small>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <aside className="stock-panel">
        <div className="selected-product">
          <div className="selected-thumb"><img src={medicine.image} alt={medicine.name}/></div>
          <div>
            <p className="eyebrow">SELECTED MEDICINE</p>
            <h3>{medicine.name}</h3>
            <span>{medicine.form}</span>
          </div>
        </div>

        <div className="medical-note">
          <CircleAlert size={17}/>
          <p>{medicine.note} {medicine.prescription && <b>A valid prescription would be required for real dispensing.</b>}</p>
        </div>

        <div className="availability-title">
          <div><h3>Nearby availability</h3><p>Sorted by stock and distance</p></div>
          <button><Navigation size={15}/></button>
        </div>

        <div className="pharmacy-list">
          {sortedPharmacies.map(p => {
            const stock = medicine.stock[p.id];
            return (
              <article key={p.id} className={"pharmacy-card " + (pharmacy.id === p.id ? "selected" : "")} onClick={() => setPharmacy(p)}>
                <img src={p.photo} alt={p.name}/>
                <div className="pharmacy-info">
                  <div className="pharmacy-heading">
                    <div><h4>{p.name}</h4><p><MapPin size={12}/>{p.distance} km · closes {p.closing}</p></div>
                    <button className={saved.includes(p.id) ? "saved" : ""} onClick={e => {e.stopPropagation(); setSaved(s => s.includes(p.id) ? s.filter(id => id !== p.id) : [...s,p.id])}}>
                      <Bookmark size={14} fill={saved.includes(p.id) ? "currentColor" : "none"}/>
                    </button>
                  </div>
                  <div className="stock-row">
                    <span className={stock > 5 ? "good" : stock > 0 ? "low" : "out"}>
                      {stock > 5 ? `${stock} in stock` : stock > 0 ? `Only ${stock} left` : "Out of stock"}
                    </span>
                    <strong>{stock > 0 ? `R${medicine.prices[p.id].toFixed(2)}` : "—"}</strong>
                  </div>
                  <div className="pharmacy-footer">
                    <span><Star size={12} fill="currentColor"/>{p.rating}</span>
                    <div>{p.services.slice(0,2).map(s => <small key={s}>{s}</small>)}</div>
                    <button disabled={stock === 0} onClick={e => {e.stopPropagation(); setPharmacy(p); setModal("review")}}>Reserve</button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </aside>
    </section>
  );
}

function Pickups({reservation}) {
  const r = reservation || {
    medicine: MEDICINES[0],
    pharmacy: PHARMACIES[0],
    code: "MS-DEMO",
    price: MEDICINES[0].prices[1]
  };
  return (
    <div className="page-content">
      <div className="pickup-hero">
        <div className="pickup-photo"><img src={r.pharmacy.photo} alt={r.pharmacy.name}/><span><Check size={14}/> READY FOR COLLECTION</span></div>
        <div className="pickup-content">
          <p className="eyebrow">ACTIVE RESERVATION</p>
          <h2>{r.medicine.name}</h2>
          <p className="muted">{r.medicine.form} · {r.pharmacy.name}</p>
          <div className="pickup-code"><small>PICKUP CODE</small><b>{r.code}</b><span>Show this code at the pharmacy counter.</span></div>
          <div className="pickup-stats">
            <div><Clock3/><span><small>Hold until</small><b>18:30 today</b></span></div>
            <div><MapPin/><span><small>Distance</small><b>{r.pharmacy.distance} km away</b></span></div>
            <div><WalletCards/><span><small>Reserved price</small><b>R{r.price.toFixed(2)}</b></span></div>
          </div>
          <div className="pickup-actions"><button className="primary"><Navigation size={16}/> Directions</button><button className="secondary"><Phone size={16}/> Call pharmacy</button></div>
        </div>
      </div>

      <div className="pickup-how">
        <div><span>1</span><b>Go to the pharmacy</b><p>Your medicine is being held at the selected branch.</p></div>
        <div><span>2</span><b>Show your pickup code</b><p>The pharmacist confirms the reservation at the counter.</p></div>
        <div><span>3</span><b>Complete the purchase</b><p>Payment and any prescription checks happen at the pharmacy.</p></div>
      </div>
    </div>
  );
}

function Saved({saved,setSaved,setPharmacy,setPage}) {
  const list = PHARMACIES.filter(p => saved.includes(p.id));
  return (
    <div className="page-content">
      <div className="page-intro">
        <p className="eyebrow">YOUR SHORTLIST</p>
        <h2>Pharmacies you trust,<br/>one tap away.</h2>
        <p>Save nearby pharmacies so you can quickly check medicine availability next time.</p>
      </div>
      <div className="saved-grid">
        {list.map(p => (
          <article key={p.id} className="saved-card">
            <div className="saved-image"><img src={p.photo} alt={p.name}/><span><Store size={13}/> {p.area}</span></div>
            <div className="saved-body">
              <button className="remove-save" onClick={() => setSaved(s => s.filter(id => id !== p.id))}><X size={15}/></button>
              <h3>{p.name}</h3>
              <p><MapPin size={13}/>{p.address}</p>
              <div className="saved-meta"><span><Star size={13} fill="currentColor"/>{p.rating}</span><span><Clock3 size={13}/> Open until {p.closing}</span></div>
              <button className="check-stock" onClick={() => {setPharmacy(p); setPage("discover")}}>Check medicine stock <ArrowRight size={15}/></button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function ForPharmacies({submitted,setSubmitted}) {
  if (submitted) {
    return (
      <div className="page-content partner-success">
        <div className="success-icon"><Check size={38}/></div>
        <p className="eyebrow">DEMO APPLICATION RECEIVED</p>
        <h2>Your pharmacy is ready<br/>for the next step.</h2>
        <p>In a production version, MediStock would verify the pharmacy and connect to approved inventory data before any stock becomes visible to customers.</p>
        <button className="primary" onClick={() => setSubmitted(false)}>Add another pharmacy</button>
      </div>
    );
  }
  return (
    <div className="page-content partner-grid">
      <div className="partner-copy">
        <span className="partner-pill"><Building2 size={14}/> PHARMACY PARTNER NETWORK</span>
        <h2>Turn local searches<br/><em>into pharmacy visits.</em></h2>
        <p>Customers are already looking for medicine nearby. MediStock helps them find your branch before they drive elsewhere.</p>
        <div className="partner-photo">
          <img src="https://images.unsplash.com/photo-1576671081837-49000212a370?auto=format&fit=crop&w=1200&q=85" alt="Pharmacy team"/>
          <div><b>Stock visibility</b><span>Show customers what is available before they travel.</span></div>
        </div>
        <div className="partner-benefits">
          <div><PackageCheck/><span><b>Inventory visibility</b><small>Connect selected stock data.</small></span></div>
          <div><ShoppingBag/><span><b>Pickup reservations</b><small>Turn searches into store visits.</small></span></div>
          <div><HeartPulse/><span><b>Better patient experience</b><small>Reduce wasted trips and uncertainty.</small></span></div>
        </div>
      </div>

      <form className="partner-form" onSubmit={e => {e.preventDefault();setSubmitted(true)}}>
        <div className="form-heading"><div><p className="eyebrow">JOIN MEDISTOCK</p><h3>Add your pharmacy</h3></div><Plus size={20}/></div>
        <label>Pharmacy name<input required placeholder="e.g. Rosebank Health Pharmacy"/></label>
        <div className="form-two">
          <label>Area<input required placeholder="Rosebank"/></label>
          <label>Closing time<input required type="time"/></label>
        </div>
        <label>Street address<input required placeholder="Street and building"/></label>
        <label>Contact number<input required placeholder="+27 ..."/></label>
        <label>Stock connection<select><option>Manual demo stock updates</option><option>POS / inventory API</option><option>CSV import</option></select></label>
        <div className="form-note"><ShieldCheck size={17}/><span><b>Verification required</b><small>Only approved pharmacy partners would publish live inventory in a real deployment.</small></span></div>
        <button className="primary full" type="submit">Submit pharmacy <ArrowRight size={16}/></button>
      </form>
    </div>
  );
}

function ReserveModal({medicine,pharmacy,state,setState,reserve,reservation,goPickups}) {
  const stock = medicine.stock[pharmacy.id];
  return (
    <div className="modal-overlay" onMouseDown={e => e.target === e.currentTarget && setState(false)}>
      <div className="modal">
        <button className="modal-close" onClick={() => setState(false)}><X size={17}/></button>
        {state === "review" ? (
          <>
            <div className="modal-title-icon"><ShoppingBag size={22}/></div>
            <p className="eyebrow">RESERVE FOR PICKUP</p>
            <h2>Hold this medicine?</h2>
            <div className="reserve-product"><img src={medicine.image} alt={medicine.name}/><div><b>{medicine.name}</b><span>{medicine.form}</span></div><strong>R{medicine.prices[pharmacy.id].toFixed(2)}</strong></div>
            <div className="reserve-pharmacy"><img src={pharmacy.photo} alt={pharmacy.name}/><div><b>{pharmacy.name}</b><span>{pharmacy.address}</span><small><Check size={12}/> {stock} currently shown in stock</small></div></div>
            <div className="hold-box"><CalendarClock size={18}/><div><b>Reserved for 2 hours</b><span>Collect before the hold expires. Stock is fictional for this portfolio demo.</span></div></div>
            <button className="primary full" onClick={reserve}>Confirm reservation <ArrowRight size={16}/></button>
          </>
        ) : (
          <>
            <div className="confirmation-icon"><Check size={30}/></div>
            <p className="eyebrow center">RESERVATION CONFIRMED</p>
            <h2 className="center">Your pickup is reserved.</h2>
            <div className="code-box"><span>PICKUP CODE</span><b>{reservation?.code}</b><small>Show this at the pharmacy counter.</small></div>
            <div className="confirmation-lines">
              <div><span>Medicine</span><b>{medicine.name}</b></div>
              <div><span>Pharmacy</span><b>{pharmacy.name}</b></div>
              <div><span>Price</span><b>R{medicine.prices[pharmacy.id].toFixed(2)}</b></div>
            </div>
            <button className="primary full" onClick={goPickups}>Open My Pickups <ArrowRight size={16}/></button>
          </>
        )}
      </div>
    </div>
  );
}

export default App;