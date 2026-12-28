import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

const icons = {
  brand: "c3c1e84f04e66b9c",
  tab: "d5fe4be8b4de94cd",
  new: "dbac2a20b40a0fa4",
  darkLeft: "2b23a2d76550f5be",
  left: "6e28f25aa360687e",
  right: "b18d33002e477caf",
  month: "168a82af8627b717",
  down: "b6c09d9a25ada6be",
  date: "05df161c38f5c8d0",
  people: "0e27f70011600521",
  diagonal: "15cf0d04e002d572",
  next: "9b69878b8ff1300e",
  close: "e4350c450e6cb41a",
  back: "6f020a40c0876bc4",
  selected: "8aaecdb47bb759f0",
  minus: "68953e2d267df817",
  plus: "eeec2110a6ac8234",
  forward: "929428487f398641",
};
const venues = [
  {
    name: "Male Student Lounge",
    capacity: 40,
    photo: "Male Student Lounge.jpeg",
    dot: "8aaecdb47bb759f0",
    color: "#c7b8fb",
  },
  {
    name: "Female Student Lounge",
    capacity: 40,
    photo: "Female Student Lounge.jpeg",
    dot: "8a94250fa48e3932",
    color: "#ffd38d",
  },
  {
    name: "ICT LT1",
    capacity: 80,
    photo: "ICT LT1.jpeg",
    dot: "e50200ee54b2ecc2",
    color: "#a9dec5",
  },
  {
    name: "ICT LT2",
    capacity: 80,
    photo: "ICT LT2.jpeg",
    dot: "284ac5eb9c01d771",
    color: "#f4b3c4",
  },
  {
    name: "Multipurpose Hall",
    capacity: 240,
    photo: "MPH Hall.jpeg",
    dot: "0000000000795f6d",
    color: "#79f56d",
  },
  {
    name: "Lecture Rooms",
    capacity: 30,
    photo: "LR.jpeg",
    dot: "0000000000444aff",
    color: "#444aff",
  },
];
type Entry = { 
  date: string; 
  venue: number; 
  id?: string; 
  request?: boolean 
};
const rawExamples =
  [
    [2026, 12, 2, 2],
    [2026, 12, 4, 0],
    [2026, 12, 5, 3],
    [2026, 12, 9, 1],
    [2026, 12, 9, 0],
    [2027, 1, 12, 2],
    [2027, 1, 11, 1],
    [2027, 1, 12, 3],
    [2027, 1, 14, 2],
    [2027, 1, 16, 0],
    [2027, 1, 18, 5],
    [2027, 1, 19, 3],
    [2027, 1, 21, 4],
    [2027, 1, 23, 2],
    [2027, 1, 23, 0],
    [2027, 1, 23, 1],
    [2027, 1, 26, 3],
    [2027, 1, 28, 4],
    [2027, 1, 30, 1],
    [2027, 1, 31, 0],
    [2027, 1, 31, 5],
  ] as const

const examples: Entry[] = rawExamples.map(([year, month, day, venue]) => ({
  date: `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
  venue,
}))

const dateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const asDate = (value: string) => new Date(`${value}T12:00:00`);
const formatDate = (date: Date) =>
  date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days, 12);
const payments = ["QR payment", "Bank transfer"] as const;
const outline =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line bg-paper px-[13px] font-semibold text-[13px] text-plum hover:bg-lilac disabled:cursor-not-allowed disabled:opacity-50";
const primary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-plum px-[13px] font-semibold text-sm text-white hover:bg-[#39284e]";
const eyebrow = "font-semibold text-[12px] tracking-[.14em]";
const gutter = "px-4 sm:px-8 lg:px-12";

function ImageIcon({ id }: { id: string }) {
  return <img className="block max-w-none shrink-0" src={`/assets/${id}.svg`} alt="" />;
}
function Icon({ name }: { name: keyof typeof icons }) {
  return <ImageIcon id={icons[name]} />;
}
function VenuePhoto({ index, light }: { index: number; light: boolean }) {
  const [failed, setFailed] = useState(false);
  const venue = venues[index];
  if (!venue?.photo) {
    return ( 
    <div className={`relative grid place-items-center bg-[#192d23] text-sm text-white ${light ? "h-[106px]" : "h-[121px]"}`}> 
      <span>{venue?.name ?? "Venue"} photo unavailable</span> 
    </div> 
    ); 
  }
  const src = `/assets/${venue.photo}`;
  return (
    <div
      className={`relative grid place-items-center bg-[#443c50] text-sm text-white ${light ? "h-[106px]" : "h-[121px]"}`}
    >
      {failed ? (
        <span>{venue.name} photo unavailable</span>
      ) : (
        <img
          className="absolute inset-0 size-full object-cover"
          src={src}
          alt=""
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
function VenueCard({
  index,
  onClick,
  schedule,
  disabled,
}: {
  index: number;
  onClick: () => void;
  schedule?: string;
  disabled? : boolean;
}) {
  const venue = venues[index];
  const light = schedule !== undefined;
  const isBooked = disabled || schedule === "Booked";
  return (
    <button
      type="button"
      disabled={isBooked}
      onClick={onClick}
      className={`min-w-0 overflow-hidden rounded-xl border text-left transition-all ${ 
        isBooked ? 
        "border-line bg-sand/60 opacity-50 cursor-not-allowed" // 👈 ⚡ Disabled styling 
        : light ? "border-line bg-sand hover:bg-lilac" 
        : "border-[#443c50] bg-[#2b2538] hover:bg-[#393147]"
      }`}
    >
      <VenuePhoto index={index} light={light} />
      <div className={`flex flex-col px-[13px] py-[11px] ${light ? "gap-1" : "gap-2"}`}>
        <div className="flex items-center justify-between gap-2">
          <span className="flex min-w-0 items-center gap-2 text-base font-semibold">
            <ImageIcon id={venue.dot} />
            {venue.name}
          </span>
          <Icon name={light ? "next" : "diagonal"} />
        </div>
        <div
          className={`flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[12px] ${light ? "text-muted" : "text-[#c7bed1]"}`}
        >
          <span>
            {light ? ` · ${venue.capacity} guests` : ""}
          </span>
          {light ? (
            <span className={`font-semibold ${isBooked ? "text-red-500" : "text-plum"}`}>
              {schedule}
            </span>
          ) : (
            <span className="flex items-center gap-1">
              <Icon name="people" />
              {venue.capacity} guests
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

function VenueCollection({ onVenue }: { onVenue: (index: number) => void }) {
  const [page, setPage] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false); 
  
  const itemsPerPage = 4; 
  const totalPages = Math.ceil(venues.length / itemsPerPage); 

  function changePage(nextPage: number) { 
    if (isAnimating || totalPages <= 1) 
      return; 
    setIsAnimating(true); 
    setPage(nextPage); 
    setTimeout(() => setIsAnimating(false), 300); // matches CSS duration 
  }

  const carouselButton = "grid size-11 shrink-0 place-items-center rounded-lg border border-[#443c50] bg-[#2b2538] hover:bg-[#393147] disabled:opacity-40 disabled:cursor-not-allowed";  
  return (
    <section
      id="venues"
      aria-labelledby="venues-heading"
      className={`scroll-mt-4 bg-ink pb-[29px] pt-[25px] text-[#faf7f2] ${gutter}`}
    >
      <div className="mb-[18px] flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            id="venues-heading"
            className="mt-1 font-display text-[36px] leading-tight tracking-[-.8px] sm:text-[42px]"
          >
            Explore venues
          </h2>
          <p className="mt-1 text-[13px] text-[#c7bed1]">
            Find the right space and see when it's free.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous venues"
            className={carouselButton}
            onClick={() => changePage((page + totalPages - 1) % totalPages)}
          >
            <Icon name="darkLeft" />
          </button>
          <button
            type="button"
            aria-label="Next venues"
            className={`${carouselButton} !border-[#e0d4ff] !bg-[#e0d4ff] hover:!bg-[#f1ebf8]`}
            onClick={() => changePage((page + 1) % totalPages)}
          >
            <Icon name="right" />
          </button>
        </div>
      </div>
      <div className="overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-in-out" 
          style={{ transform: `translateX(-${page * 100}%)` }}
        >
          {Array.from({ length: totalPages }).map((_, pIndex) => (
            <div
              key={pIndex} 
              className="grid w-full shrink-0 content-start grid-cols-1 gap-4 min-[410px]:grid-cols-2 lg:grid-cols-4"
            >
              {venues
                .slice(pIndex * itemsPerPage, (pIndex + 1) * itemsPerPage)
                .map((_, i) => {
                  const venueIndex = pIndex * itemsPerPage + i; 
                  return (
                    <VenueCard
                      key={venueIndex} 
                      index={venueIndex} 
                      onClick={() => onVenue(venueIndex)}
                    />
                  );
                })
              }
            </div>
          
          ))}
        </div>
      </div>
      {totalPages > 1  && (
        <div className="mt-[17px] flex items-center gap-1.5" aria-hidden="true">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button 
              key={i} 
              type="button" 
              onClick={() => changePage(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === page ? "w-6 bg-[#e0d4ff]" : "w-1.5 bg-[#655871] hover:bg-[#9686a7]"}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function BookingCalendar({
  month,
  setMonth,
  entries,
  selected,
  onDay,
}: {
  month: Date;
  setMonth: (date: Date) => void;
  entries: Entry[];
  selected: string;
  onDay: (date: string) => void;
}) {
  const [view, setView] = useState("month");
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const leading = (first.getDay() + 6) % 7;
  const length = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const monthEntries = entries.filter((entry) => entry.date.startsWith(dateKey(first).slice(0, 7)));
  const count = monthEntries.filter((entry) => !entry.id).length;
  const requests = monthEntries.filter((entry) => entry.request).length;
  const holds = monthEntries.length - count - requests;
  const today = dateKey(new Date());
  const days = Array.from({ length: Math.ceil((leading + length) / 7) * 7 }, (_, i) =>
    addDays(first, i - leading),
  );
  function renderDay(day: Date, compact: boolean) {
    const key = dateKey(day);
    const dayEntries = entries.filter((entry) => entry.date === key);
    const other = day.getMonth() !== first.getMonth();
    return (
      <button
        key={key}
        type="button"
        onClick={() => onDay(key)}
        aria-current={key === today ? "date" : undefined}
        aria-label={`${formatDate(day)}${dayEntries.length ? `, ${dayEntries.map((entry) => `${venues[entry.venue]?.name ?? "Venue"}, ${entry.request ? "booking request" : entry.id ? "calendar hold" : "booked"}`).join("; ")}` : ""}`}        
        className={`relative flex min-w-0 flex-col items-start gap-1 text-left focus-visible:z-10 focus-visible:-outline-page-2 ${compact ? "min-h-[62px] px-1 py-1 sm:min-h-[79px] sm:px-[7px] sm:py-[6px]" : "min-h-11 w-full p-3"} ${key === selected ? "bg-[#f4effa] ring-1 ring-inset ring-[#b39dd0]" : other || day.getDay() === 0 || day.getDay() === 6 ? "bg-[#f9f7f4] hover:bg-lilac" : "bg-paper hover:bg-lilac"}`}
      >
        <span
          className={`inline-flex min-h-[21px] min-w-[21px] items-center justify-center rounded-md text-[12px] ${key === selected || key === today ? "bg-[#392b4c] font-semibold text-white" : other ? "text-muted" : "font-semibold"}`}
        >
          {compact ? day.getDate() : formatDate(day)}
        </span>
        <span
          className={`${compact ? "flex flex-wrap gap-1 sm:grid sm:gap-1" : "grid gap-1"} w-full`}
        >
          {dayEntries.map((entry) => (
            <span
              key={entry.id ?? `${entry.venue}-${entry.date}`}
              title={`${venues[entry.venue]?.name ?? "Venue"} · ${entry.date}`}
              style={{ backgroundColor: venues[entry.venue]?.color ?? "#00a74f" }}
              className={
                compact
                  ? "flex size-2 items-center justify-between gap-1 rounded-full text-[10px] leading-[15px] sm:h-auto sm:w-full sm:rounded-sm sm:px-1 sm:py-[2px]"
                  : "flex w-full items-center justify-between gap-2 rounded-sm px-2 py-1 text-sm"
              }
            >
              <span className="font-medium truncate">
                {venues[entry.venue]?.name ?? "Venue"}
              </span>
            </span>
            ))}
        </span>
      </button>
    );
  }
  return (
    <section
      id="calendar"
      aria-labelledby="calendar-heading"
      className={`scroll-mt-4 bg-sand pb-[23px] pt-6 ${gutter}`}
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className={`${eyebrow} text-[#65547d]`}>BOOKING CALENDAR</p>
          <div className="mt-[3px] flex flex-wrap items-center gap-x-[13px] gap-y-1">
            <h2
              id="calendar-heading"
              className="font-display text-[35px] leading-[43px] tracking-[-.8px]"
            >
              {month.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
            </h2>
            <span className="rounded-full bg-lilac px-[9px] py-1 text-xs font-semibold text-[#584670]">
              {count} {count === 1 ? "booking" : "bookings"}
              {requests > 0 && ` · ${requests} ${requests === 1 ? "request" : "requests"}`}
              {holds > 0 && ` · ${holds} ${holds === 1 ? "hold" : "holds"}`}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className={`${outline} !text-ink`}
            onClick={() => setMonth(new Date())}
          >
            Today
          </button>
          <div className="flex rounded-lg border border-line bg-paper">
            <button
              type="button"
              aria-label="Previous month"
              className="grid size-11 place-items-center rounded-l-lg hover:bg-lilac"
              onClick={() => setMonth(new Date(first.getFullYear(), first.getMonth() - 1, 1))}
            >
              <Icon name="left" />
            </button>
            <button
              type="button"
              aria-label="Next month"
              className="grid size-11 place-items-center rounded-r-lg border-l border-line hover:bg-lilac"
              onClick={() => setMonth(new Date(first.getFullYear(), first.getMonth() + 1, 1))}
            >
              <Icon name="right" />
            </button>
          </div>
          <div className="relative flex items-center rounded-lg border border-line bg-paper">
            <span className="pointer-events-none absolute left-3">
              <Icon name="month" />
            </span>
            <select
              aria-label="Calendar view"
              value={view}
              onChange={(event) => setView(event.target.value)}
              className="min-h-11 cursor-pointer appearance-none rounded-lg pl-9 pr-8 text-[13px] font-semibold"
            >
              <option value="month">Month</option>
              <option value="list">List</option>
            </select>
            <span className="pointer-events-none absolute right-2">
              <Icon name="down" />
            </span>
          </div>
        </div>
      </div>
      <div className="my-[13px] flex flex-wrap items-center justify-between gap-2 text-[12px] text-muted">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="font-semibold tracking-widest">VENUES</span>
          {venues.map((venue) => (
            <span key={venue.name} className="flex items-center gap-1.5 font-medium">
              <ImageIcon id={venue.dot} />
              {venue.name}
            </span>
          ))}
        </div>
        <p>Select a date to start a booking</p>
      </div>
      {view === "month" ? (
        <div className="overflow-hidden rounded-xl border border-line bg-line">
          <div className="grid grid-cols-7 gap-px border-b border-line">
            {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((day) => (
              <div
                key={day}
                className="bg-[#f1eee9] px-1 py-2 text-center text-[10px] font-semibold tracking-wider text-muted sm:px-2.5 sm:text-left"
              >
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-px">{days.map((day) => renderDay(day, true))}</div>
        </div>
      ) : (
        <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2">
          {days
            .filter((day) => day.getMonth() === first.getMonth())
            .map((day) => renderDay(day, false))}
        </div>
      )}
    </section>
  );
}

const steps = {
  date: ["STEP 1 OF 3", "Choose a date", "Select the day you'd like to hold your event."],
  venue: [
    "STEP 2 OF 3",
    "Choose a venue",
    "Pick a space for your selected date. Existing bookings are shown below.",
  ],
  details: [
    "STEP 3 OF 3",
    "Booking details",
    "Review your date and venue, then add your event details.",
  ],
  review: [
    "REVIEW",
    "Review booking details",
    "Check your selections before confirming a demo booking request.",
  ],
} as const;
type Step = keyof typeof steps;
type Draft = {
  id: string;
  date: string;
  venue: number | null;
  event: string;
  society: string;
  matricNo: string;
  phone: string;
  email: string;
  payment: (typeof payments)[number];
};
type Profile = { 
  name: string; 
  email: string;
  matricNo: string; 
  society: string; 
  phone: string;
};
type Booking = Pick<Draft, "id" | "date" | "event" > & { venue: number; stage: number };
type ToastNotification = {
  id: string;
  message: string;
  type: "info" | "success";
}
const bookingStages = [
  "Sent Booking",
  "Pending Review",
  "Approved",
  "Key Ready for Pickup",
] as const;
const input =
  "min-h-11 w-full min-w-0 rounded-lg border border-line bg-sand px-3 text-sm font-normal text-ink";
function NotificationToast({ 
  notifications, 
  onDismiss, 
}: { notifications: ToastNotification[]; 
  onDismiss: (id: string) => void; 
}) {
  if (!notifications.length) return null;
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2.5 max-w-sm w-full px-4"> 
      {notifications.map((n) => (
        <div
          key={n.id} 
          className={`flex items-start justify-between gap-3 p-4 rounded-xl border shadow-xl transition-all duration-300 animate-in fade-in slide-in-from-top-3 ${ n.type === "success" ? "bg-[#192d23] border-[#00a74f] text-white" : "bg-[#2b2538] border-[#b39dd0] text-white" 
          }`}
        >
          <div className="flex items-start gap-2.5">
            <span className="text-base">{n.type === "success" ? "🎉" : "📋"}</span>
            <p className="text-sm font-medium leading-snug">{n.message}</p>
          </div>
          <button
            type="button" 
            onClick={() => onDismiss(n.id)} 
            className="text-xs text-white/60 hover:text-white font-bold p-1"
          >
            x
          </button>
        </div>
      ))}
    </div>
  )
}
function SignUp({
  onCreate,
  onBack,
}: {
  onCreate: (profile: Profile) => void;
  onBack: () => void;
}) {
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const frame = requestAnimationFrame(() => title.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <main className="grid min-h-[calc(100dvh_-_62px)] place-items-center bg-sand px-4 py-10">
      <section
        aria-labelledby="signup-title"
        className="w-full max-w-[460px] rounded-[20px] border border-line bg-paper p-6 shadow-[0_14px_40px_#170d2112] sm:p-8"
      >
        <button type="button" onClick={onBack} className={outline}>
          <Icon name="back" />
          Back to calendar
        </button>
        <p className={`mt-6 ${eyebrow} text-plum`}>TEMPORARY PROFILE</p>
        <h1 id="signup-title" ref={title} tabIndex={-1} className="mt-1 font-display text-4xl">
          Sign up
        </h1>
        <p className="mt-2 text-sm text-muted">
          Create a profile to try the booking flow. No password is needed, and your details reset
          when you reload.
        </p>
        <form
          className="mt-6 grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            onCreate({
              name: String(data.get("name")).trim(),
              matricNo: String(data.get("matricNo")).trim(),
              society: String(data.get("society")).trim(),
              email: String(data.get("email")).trim(),
              phone: String(data.get("phone")).trim(),
            });
          }}
        >
          <label className="grid gap-1.5 text-sm font-semibold">
            Name
            <input
              name="name"
              autoComplete="name"
              placeholder="e.g. Ahsan bin Halim"
              required
              pattern={".*\\S.*"}
              maxLength={80}
              className={input}
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-semibold">
              Matric No
              <input
                name="matricNo" 
                required 
                maxLength={20} 
                placeholder="e.g. 2515432" 
                className={input}
              />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold">
              Society / Club
              <input
                name="society" 
                required 
                maxLength={50} 
                placeholder="e.g. CET Club / Nadi" 
                className={input} 
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-semibold">
              Phone number
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="e.g. +60 12 345 6789"
                required
                maxLength={20}
                className={input}
              />
            </label>            
            <label className="grid gap-1.5 text-sm font-semibold">
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="e.g. ahsan@example.com"
                required
                maxLength={150}
                className={input}
              />
            </label>
          </div>
          <button type="submit" className={primary}>
            Create temporary profile
            <Icon name="forward" />
          </button>
        </form>
      </section>
    </main>
  );
}

function BookingStatus({
  profile,
  bookings,
  onSignUp,
  onBook,
}: {
  profile: Profile | null;
  bookings: Booking[];
  onSignUp: () => void;
  onBook: () => void;
}) {
  return (
    <section
      aria-labelledby="status"
      className={`border-t border-line bg-sand pb-12 pt-6 ${gutter}`}
    >
      <p className={`${eyebrow} text-plum`}>YOUR REQUESTS</p>
      <h2 id="status" tabIndex={-1} className="mt-1 font-display text-[32px] leading-tight">
        Booking status
      </h2>
      <div className="mt-4 grid gap-4">
        {!bookings.length ? (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-paper p-5">
            <div>
              <p className="text-base font-semibold">No bookings yet</p>
              <p className="mt-1 text-sm text-muted">
                {profile
                  ? "Confirm a booking request to see its status here."
                  : "Create a temporary profile to track your booking requests here."}
              </p>
            </div>
            <button type="button" className={primary} onClick={onBook}>
              New booking
            </button>
          </div>
        ) : (
          bookings.map((booking) => {
            const venue = venues[booking.venue];
            return (
              <article
                key={booking.id}
                className="rounded-xl border border-line bg-paper p-4 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 [overflow-wrap:anywhere]">
                    <p className={`${eyebrow} text-plum`}>DEMO BOOKING REQUEST</p>
                    <h3 className="mt-1 font-display text-2xl">{booking.event}</h3>
                    <p className="mt-1 text-sm font-medium">{venue.name}</p>
                    <p className="mt-1 text-sm text-muted">
                      {formatDate(asDate(booking.date))} · {venue.capacity} guests max
                    </p>
                  </div>
                  <div className="w-20 shrink-0 overflow-hidden rounded-lg sm:w-32">
                    <VenuePhoto index={booking.venue} light />
                  </div>
                </div>
                <ol
                  aria-label="Booking progress"
                  className="mt-5 grid grid-cols-4 gap-y-3 text-center text-sm"
                >
                  {bookingStages.map((label, index) => {
                    const isCompleted = index <= (booking.stage ?? 0); 
                    const isCurrent = index === (booking.stage ?? 0);

                    return (
                      <li
                        key={label} aria-current={isCurrent ? "step" : undefined} 
                        className={`relative grid justify-items-center gap-2 px-0.5 leading-tight ${ 
                          isCurrent ? "font-semibold text-plum" 
                          : isCompleted 
                          ? "font-medium text-ink" 
                          : "text-muted" }`}
                      >
                        {index < bookingStages.length - 1 && (
                          <span 
                            aria-hidden="true" 
                            className={`absolute left-1/2 top-3 h-px w-full transition-colors duration-500 ${ 
                              index < (booking.stage ?? 0) ? "bg-plum" : "bg-line" 
                          }`}
                          />
                        )}
                        <span
                          aria-hidden="true" 
                          className={`z-10 grid size-6 place-items-center rounded-full border transition-all duration-300 ${ 
                            isCompleted 
                            ? "border-plum bg-plum text-white scale-105" 
                            : "border-[#9e93a7] bg-paper text-muted" 
                          }`}
                          > 
                          {isCompleted ? "✓" : index + 1}
                          </span>
                          <span>{label}</span>
                      </li>
                    )
                  })}
                  {bookingStages.map((label, index) => (
                    <li
                      key={label}
                      aria-current={index === 0 ? "step" : undefined}
                      className={`relative grid justify-items-center gap-2 px-0.5 leading-tight ${index === 0 ? "font-semibold text-plum" : "text-muted"}`}
                    >
                      {index < bookingStages.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute left-1/2 top-3 h-px w-full bg-line"
                        />
                      )}
                      <span
                        aria-hidden="true"
                        className={`z-10 grid size-6 place-items-center rounded-full border ${index === 0 ? "border-plum bg-plum text-white" : "border-[#9e93a7] bg-paper"}`}
                      >
                        {index === 0 && "✓"}
                      </span>
                      <span>{label}</span>
                    </li>
                  ))}
                </ol>
              </article>
            );
          })
        )}
      </div>
      {!!bookings.length && (
        <p className="mt-3 text-sm text-muted">
          Requests are kept for this session only. Review, approval, and pickup are not processed in
          this preview.
        </p>
      )}
    </section>
  );
}

// Cookie Helper: Read profile from browser cookie 
function getProfileCookie(): Profile | null { 
  const match = document.cookie.match(/(?:^|; )kict_user_profile=([^;]*)/); 
  if (!match) return null; 
  try { 
    return JSON.parse(decodeURIComponent(match[1])); 
  } catch { 
    return null; 
  } 
}
// Cookie Helper: Save or delete profile cookie (valid for 7 days) 
function setProfileCookie(profile: Profile | null) { 
  if (!profile) { document.cookie = "kict_user_profile=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"; 

  } else { 
    const value = encodeURIComponent(JSON.stringify(profile)); 
    document.cookie = `kict_user_profile=${value}; max-age=${7 * 86400}; path=/; SameSite=Lax`; 
  } 
}

export default function App() {
  const [month, setMonth] = useState(new Date(2026, 11, 1));
  const [selected, setSelected] = useState("2026-12-18");
  const [step, setStep] = useState<Step | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [holds, setHolds] = useState<Entry[]>([]);
  const [notifications, setNotifications] = useState<ToastNotification[]>([]);
  const [profile, setProfile] = useState<Profile | null>(() => getProfileCookie());
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [signup, setSignup] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const signupTrigger = useRef<HTMLElement | null>(null);
  const resumeReview = useRef(false);
  const showStatus = useRef(false);
  const entries = [
    ...examples,
    ...holds.filter((hold) => !bookings.some((booking) => booking.id === hold.id)),
    ...bookings.map((booking) => ({ ...booking, request: true })),
  ];
  const venue = draft?.venue != null ? venues[draft.venue] : null;
  const active = step !== null && !signup;

  useEffect(() => {
    const panel = dialog.current;
    if (active && panel && !panel.open) panel.showModal();
    if (!active && panel?.open) {
      panel.close();
      if (showStatus.current) {
        showStatus.current = false;
        const title = document.getElementById("status");
        title?.focus({ preventScroll: true });
        title?.scrollIntoView({ block: "start" });
      } else if (!signup) trigger.current?.focus();
    }
  }, [active, signup]);
  useEffect(() => {
    if (active) heading.current?.focus();
  }, [active, step]);

  function addToast(message: string, type: "info" | "success" = "info") {
    const id = crypto.randomUUID(); 
    setNotifications((prev) => [...prev, { id, message, type }]); 
    // Auto dismiss toast after 4 seconds 
    setTimeout(() => { 
      setNotifications((prev) => prev.filter((n) => n.id !== id)); }, 
      4000);
  }
  useEffect(() => {
    if (!bookings.length) return; 
    const timers: NodeJS.Timeout[] = []; 
    bookings.forEach((booking) => {
      if (booking.stage === 0) { 
        const t1 = setTimeout(() => { 
          setBookings((prev) => 
            prev.map((b) => (b.id === booking.id ? { ...b, stage: 1 } : b)) 
        ); 
        addToast(`Status update: "${booking.event}" is now Pending Review!`, "info"); }, 3000); timers.push(t1); 
      }
      if (booking.stage === 1) { 
        const t2 = setTimeout(() => { 
          setBookings((prev) => prev.map((b) => (b.id === booking.id ? { ...b, stage: 2 } : b)) ); 
          addToast(`Great news! Your booking for "${booking.event}" has been Approved!`, "success"); }, 4000); 
          timers.push(t2); 
      }
    });

    return () => timers.forEach((t) => clearTimeout(t));
  }, [bookings]);

  function start(initialStep: Step, date: string, index: number | null = null) {
    trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setDraft({
      id: crypto.randomUUID(),
      date,
      venue: index,
      event: "",
      society: profile?.society ?? "",
      matricNo: profile?.matricNo ?? "",
      phone: profile?.phone ?? "",
      email: profile?.email ?? "",
      payment: "QR payment",
    });
    if (initialStep !== "date") setSelected(date);
    setStep(initialStep);
  }
  function schedule(index: number) {
    const isBooked = entries.some( 
      (entry) => entry.venue === index && entry.date === draft?.date 
    ); 
    return isBooked ? "Booked" : "No bookings shown";  
  }
  function update(patch: Partial<Draft>) {
    setDraft((value) => value && { ...value, ...patch });
  }
  function close() {
    setStep(null);
  }
  function submitDate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft?.date) return;
    setSelected(draft.date);
    setMonth(asDate(draft.date));
    setStep(venue ? "details" : "venue");
    const isBooked = venue !== null && entries.some((entry) => entry.venue === draft.venue && entry.date === draft.date);
    setStep(venue && !isBooked ? "details" : "venue");
  }

  function openSignup(fromReview = false) {
    resumeReview.current = fromReview;
    signupTrigger.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSignup(true);
  }
  function finishSignup(created?: Profile) {
    if (created) {
      setProfile(created);
      setProfileCookie(created);
      if (resumeReview.current)
        setDraft((current) =>
          current
            ? {
              ...current,
              email: created.email,
              society: created.society,
              matricNo: created.matricNo,
              phone: created.phone
            } 
            : current,
        );
    }
    setSignup(false);
    if (!resumeReview.current)
      requestAnimationFrame(() => {
        const target = signupTrigger.current;
        if (target?.isConnected) target.focus();
        else document.getElementById("profile-action")?.focus();
      });
    resumeReview.current = false;
  }
  function confirmBooking() {
    if (!draft || draft.venue === null || !venue ) return;
    if (!profile) {
      openSignup(true);
      return;
    }
    const booking = {
      id: draft.id,
      date: draft.date,
      venue: draft.venue,
      event: draft.event.trim(),
      guests: venue.capacity,
      stage: 0,
    };
    setBookings((current) => [booking, ...current.filter((item) => item.id !== booking.id)]);
    setMonth(asDate(booking.date));
    setSelected(booking.date);
    showStatus.current = true;
    close();
  }

  return (
    <div className="min-h-dvh bg-sand text-ink">
      <NotificationToast
        notifications={notifications} 
        onDismiss={(id) => setNotifications((prev) => prev.filter((n) => n.id !== id))} 
      />
      <header
        className={`flex items-center justify-between border-b border-white/15 bg-ink py-[9px] text-[#faf7f2] ${gutter}`}
      >
        <div className="flex min-h-11 w-fit items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-[9px] bg-[#e0d4ff]">
            <Icon name="brand" />
          </span>
          <span className="text-[21px] font-bold leading-6 tracking-[-.8px]">
            venuebook
          </span>
        </div>
        
        {profile ? (
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-[#c7bed1]">
              {profile.name} ({profile.society})
            </span>
            <button
              type="button"
              className={`${outline} !border-[#443c50] !bg-[#2b2538] !text-white hover:!bg-[#393147]`}
              onClick={() => {
                setProfile(null);
                setProfileCookie(null);
              }}
            >
              Sign out
            </button>
          </div>
        ) : (
          <button
            id="profile-action"
            type="button"
            className={primary}
            onClick={() => openSignup()}
          >
            Sign up
          </button>
        )}
      </header>
      {signup && <SignUp onCreate={finishSignup} onBack={() => finishSignup()} />}
      <main hidden={signup}>
        <VenueCollection onVenue={(index) => start("date", selected, index)} />
        <BookingCalendar
          month={month}
          setMonth={setMonth}
          entries={entries}
          selected={selected}
          onDay={(day) => {
            setMonth(asDate(day));
            start("venue", day);
          }}
        />
        <BookingStatus
          profile={profile}
          bookings={bookings}
          onSignUp={() => openSignup()}
          onBook={() => start("date", selected)}
        />
      </main>
      <dialog
        ref={dialog}
        aria-labelledby="booking-title"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className={`fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] overflow-auto rounded-[20px] border border-line bg-paper text-ink shadow-[0_14px_40px_#170d213b] backdrop:bg-[#191522]/85 ${step === "review" ? "max-w-[724px]" : step === "date" ? "max-w-[540px]" : "max-w-[884px]"}`}
      >
        {step && draft && (
          <div className="flex flex-col gap-[18px] px-4 py-[26px] sm:px-7">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <p className={`${eyebrow} text-plum`}>
                  BOOK A VENUE &nbsp;/&nbsp; {steps[step][0]}
                </p>
                <h2
                  ref={heading}
                  tabIndex={-1}
                  id="booking-title"
                  className="font-display text-[29px] leading-tight focus:outline-none sm:text-[34px] sm:leading-[43px]"
                >
                  {steps[step][1]}
                </h2>
                <p className="text-[13px] text-muted">{steps[step][2]}</p>
              </div>
              <button
                type="button"
                aria-label="Close booking flow"
                className={`${outline} w-11 shrink-0 !px-0`}
                onClick={close}
              >
                <Icon name="close" />
              </button>
            </div>
            {step === "date" && (
              <form onSubmit={submitDate} className="flex flex-col gap-[18px]">
                <label className="grid gap-1.5 text-sm font-semibold">
                  Booking date
                  <input
                    type="date"
                    required
                    value={draft.date}
                    onChange={(event) => update({ date: event.target.value })}
                    className="min-h-11 w-full min-w-0 rounded-lg border border-line bg-sand px-3 font-normal"
                  />
                </label>
                {venue && (
                  <p className="text-sm text-muted">
                    Selected venue: <strong className="font-semibold text-ink">{venue.name}</strong>
                  </p>
                )}
                <div className="flex justify-end">
                  <button className={primary} type="submit">
                    {venue ? "Continue to details" : "Choose a venue"}
                    <Icon name="forward" />
                  </button>
                </div>
              </form>
            )}
            {step === "venue" && (
              <>
                <p className="flex w-fit items-center gap-2 rounded-lg bg-[#eee8f7] px-[10px] py-[7px] text-[12px] font-semibold text-plum">
                  <Icon name="date" />
                  {formatDate(asDate(draft.date))}
                </p>
                <div className="grid gap-x-3.5 gap-y-[18px] sm:grid-cols-2">
                  {venues.map((item, index) => {
                    const isBooked = schedule(index) === "Booked";
                    return (
                      <VenueCard
                        key={item.name}
                        index={index}
                        schedule={schedule(index)}
                        disabled={isBooked}
                        onClick={() => {
                          if (isBooked) return;
                          update({ venue: index });
                          setStep("details");
                        }}
                      />
                    );
                  })}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button type="button" className={outline} onClick={close}>
                    <Icon name="back" />
                    Change date
                  </button>
                </div>
              </>
            )}
            {step === "details" && venue && (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  setStep("review");
                }}
                className="grid gap-[18px]"
              >
                <div className="grid items-start gap-5 md:grid-cols-[minmax(190px,251px)_minmax(0,1fr)]">
                  <aside className="grid gap-[13px] rounded-xl bg-[#f1ebf8] px-4 py-[17px]">
                    <p className="flex items-center gap-2 text-[10px] font-semibold tracking-widest text-plum">
                      <ImageIcon id={draft.venue === 0 ? icons.selected : venue.dot} />
                      SELECTED VENUE
                    </p>
                    <div className="grid gap-1">
                      <p className="font-display text-[22px]">{venue.name}</p>
                      <p className="text-[13px] text-muted">{venue.capacity} guests max</p>
                    </div>
                    <div>
                      <p className="mb-1 text-[11px] font-semibold tracking-wide text-plum">
                        BOOKING DATE
                      </p>
                      <p className="text-[13px] font-medium">{formatDate(asDate(draft.date))}</p>
                    </div>
                    <div>
                      <p className="mb-1 text-[11px] font-semibold tracking-wide text-plum">
                        EXISTING BOOKINGS
                      </p>
                      <p className="text-[13px] font-medium">{schedule(draft.venue!)}</p>
                    </div>
                  </aside>
                  <div className="grid gap-[13px]">
                    <label className="grid gap-1.5 text-sm font-semibold">
                      Event name
                      <input
                        required
                        maxLength={100}
                        pattern={".*\\S.*"}
                        placeholder="e.g. Team dinner"
                        value={draft.event}
                        onChange={(event) => update({ event: event.target.value })}
                        className={input}
                      />
                    </label>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {(
                        [
                          ["society", "Society / Club", "text", "e.g. CET Club / Nadi"], 
                          ["matricNo", "Matric No", "text", "e.g. 2115432"], 
                          ["phone", "Phone number", "tel", "e.g. +60 12 345 6789"], 
                          ["email", "Email", "email", "e.g. student@live.iium.edu.my"],                        
                        ] as const
                      ).map(([key, label, type, placeholder]) => {
                        const isLocked = Boolean(profile && profile[key as keyof Profile]);

                        {label}
                        return (                        
                        <label key={key} className="grid min-w-0 gap-1.5 text-[13px] font-semibold">
                          {label}
                          <input
                            type={type}
                            autoComplete={type}
                            placeholder={placeholder}
                            required
                            readOnly={(isLocked)}
                            value={draft[key]}
                            onChange={(event) => update({ [key]: event.target.value })}
                            className={`min-h-11 w-full min-w-0 rounded-lg border border-line bg-sand px-3 text-sm font-medium ${ 
                              isLocked 
                                ? "bg-sand/70 text-muted cursor-not-allowed select-none" 
                                : "bg-sand text-ink"
                            }`}
                          />
                        </label>
)
                      })}
                    </div>
                    <p className="text-sm text-muted">
                      {profile
                        ? "Your profile email is prefilled. You can edit the contact details."
                        : "Sample contact details are prefilled. You can edit them."}
                    </p>
                    <fieldset>
                      <legend className="mb-1.5 text-[13px] font-semibold">Payment method</legend>
                      <div className="flex flex-wrap gap-2">
                        {payments.map((payment) => (
                          <button
                            key={payment}
                            type="button"
                            aria-pressed={draft.payment === payment}
                            className={`${outline} ${draft.payment === payment ? "!border-[#b39dd0] !bg-lilac" : ""}`}
                            onClick={() => update({ payment })}
                          >
                            {payment}
                          </button>
                        ))}
                      </div>
                      <p className="mt-1.5 text-[12px] text-muted">
                        Selected:{" "}
                        <strong className="font-semibold text-plum">{draft.payment}</strong>
                      </p>
                    </fieldset>
                  </div>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <button type="button" className={outline} onClick={() => setStep("venue")}>
                    <Icon name="back" />
                    Back to venues
                  </button>
                  <button type="submit" className={primary}>
                    Review details
                    <Icon name="forward" />
                  </button>
                </div>
              </form>
            )}
            {step === "review" && venue && (
              <>
                <dl className="grid gap-3 rounded-xl border border-line bg-sand p-4 text-[13px]">
                  {[
                    ["Event", draft.event.trim()],
                    ["Venue", venue.name],
                    ["Date", formatDate(asDate(draft.date))],
                    ["Estimated guests", `${venue.capacity} guests`],
                    ["Payment method", draft.payment],
                  ].map(([label, value]) => (
                    <div key={label} className="flex flex-wrap justify-between gap-x-4 gap-y-1">
                      <dt className="font-medium text-muted">{label}</dt>
                      <dd className="max-w-full font-semibold [overflow-wrap:anywhere]">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button type="button" className={outline} onClick={() => setStep("details")}>
                    <Icon name="back" />
                    Edit details
                  </button>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      className={outline}
                      onClick={() => {
                        close();
                      }}
                    >
                      Return to calendar
                    </button>
                    <button type="button" className={primary} onClick={confirmBooking}>
                      {profile ? "Confirm booking" : "Sign up to confirm"}
                    </button>
                  </div>
                </div>
                <p role="status" className="text-sm text-muted">
                  Confirming submits your booking request to ICTSS for review.
                </p>
              </>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
}
