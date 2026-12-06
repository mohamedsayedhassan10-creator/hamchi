import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Calendar, Clock, Users } from 'lucide-react';

const SEATING_OPTIONS = [
  {
    id: 'early',
    time: '17:30',
    label: 'First Seating',
    courses: '16-Course Edomae Omakase',
    price: 195,
  },
  {
    id: 'mid',
    time: '19:15',
    label: 'Main Counter',
    courses: '18-Course Seasonal Tasting',
    price: 225,
  },
  {
    id: 'late',
    time: '20:45',
    label: 'Late Tasting',
    courses: '18-Course + Aged Sake Flight Option',
    price: 225,
  },
];

function getTomorrowDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export function ReservationFooter() {
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [date, setDate] = useState(getTomorrowDate);
  const [seatingTime, setSeatingTime] = useState('19:15');
  const [partySize, setPartySize] = useState(2);
  const [dietaryNote, setDietaryNote] = useState('');
  const [error, setError] = useState('');
  const [confirmationId, setConfirmationId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!guestName.trim()) {
      setError('Please enter your full name for the counter seating list.');
      return;
    }
    if (!emailPattern.test(guestEmail.trim())) {
      setError('Please enter a valid email address for booking confirmation.');
      return;
    }
    if (!date) {
      setError('Please select a preferred evening date.');
      return;
    }

    setError('');
    const num = Math.floor(100 + Math.random() * 899);
    setConfirmationId(`KR-${num}`);
  };

  return (
    <>
      <section id="reserve" className="py-16 lg:py-24 border-b border-[#2A2824]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Info & Seating Schedule */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-[#C84B31] mb-3">
                  Counter Reservations
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#F3EFE6] leading-tight text-balance mb-4">
                  Twelve Seats Along the Hinoki Counter
                </h2>
                <p className="text-sm sm:text-base text-[#B5AFA4] leading-relaxed">
                  Each seating begins promptly so warm shari and dry-aged cuts arrive at peak
                  synchronization. Reserve your seats directly below.
                </p>
              </div>

              <div className="border-t border-[#2A2824] divide-y divide-[#24221E]">
                {SEATING_OPTIONS.map((seat) => (
                  <div
                    key={seat.id}
                    className="py-4 flex items-center justify-between gap-4 text-sm"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[#F3EFE6] tabular-nums">
                          {seat.time}
                        </span>
                        <span aria-hidden="true" className="text-[#7E786E]">
                          ·
                        </span>
                        <span className="text-[#E5E0D5]">{seat.label}</span>
                      </div>
                      <p className="text-xs text-[#8D877D] mt-0.5">{seat.courses}</p>
                    </div>
                    <span className="font-semibold text-[#F3EFE6] tabular-nums shrink-0">
                      ${seat.price} / guest
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive Reservation Card */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 bg-[#171614] border border-[#2A2824] rounded-lg">
                {confirmationId ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6 py-4"
                  >
                    <div className="flex items-center gap-3 text-[#65A383]">
                      <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                      <span className="text-sm font-semibold">
                        Counter Reservation {confirmationId} Confirmed
                      </span>
                    </div>

                    <p className="text-sm text-[#B5AFA4] leading-relaxed">
                      We look forward to welcoming{' '}
                      <strong className="text-[#F3EFE6]">{guestName}</strong> for our{' '}
                      <span className="text-[#F3EFE6] tabular-nums">{seatingTime}</span> omakase
                      seating. A calendar invitation has been sent to{' '}
                      <span className="text-[#F3EFE6]">{guestEmail}</span>.
                    </p>

                    <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#2A2824] text-sm">
                      <div>
                        <span className="block text-xs text-[#8D877D] mb-1">Date</span>
                        <span className="font-medium text-[#F3EFE6] tabular-nums">{date}</span>
                      </div>
                      <div>
                        <span className="block text-xs text-[#8D877D] mb-1">Seating</span>
                        <span className="font-medium text-[#F3EFE6] tabular-nums">
                          {seatingTime}
                        </span>
                      </div>
                      <div>
                        <span className="block text-xs text-[#8D877D] mb-1">Guests</span>
                        <span className="font-medium text-[#F3EFE6] tabular-nums">
                          {partySize} {partySize === 1 ? 'Seat' : 'Seats'}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setConfirmationId(null)}
                      className="px-5 py-2.5 min-h-[40px] bg-[#23211E] hover:bg-[#C84B31] text-[#F3EFE6] text-xs font-semibold border border-[#34312C] hover:border-[#C84B31] rounded transition-colors cursor-pointer"
                    >
                      Modify Reservation
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="res-name"
                          className="block text-xs font-medium text-[#B5AFA4] mb-1.5"
                        >
                          Guest Name
                        </label>
                        <input
                          id="res-name"
                          type="text"
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder="Hana Kobayashi"
                          className="w-full h-11 px-3.5 bg-[#11100F] border border-[#2A2824] focus:border-[#C84B31] rounded text-sm text-[#F3EFE6] placeholder:text-[#666057] outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="res-email"
                          className="block text-xs font-medium text-[#B5AFA4] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="res-email"
                          type="email"
                          value={guestEmail}
                          onChange={(e) => setGuestEmail(e.target.value)}
                          placeholder="hana@example.com"
                          className="w-full h-11 px-3.5 bg-[#11100F] border border-[#2A2824] focus:border-[#C84B31] rounded text-sm text-[#F3EFE6] placeholder:text-[#666057] outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="res-date"
                          className="flex items-center gap-1.5 text-xs font-medium text-[#B5AFA4] mb-1.5"
                        >
                          <Calendar className="w-3.5 h-3.5 text-[#8D877D]" aria-hidden="true" />
                          <span>Preferred Evening</span>
                        </label>
                        <input
                          id="res-date"
                          type="date"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full h-11 px-3.5 bg-[#11100F] border border-[#2A2824] focus:border-[#C84B31] rounded text-sm text-[#F3EFE6] tabular-nums outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="res-guests"
                          className="flex items-center gap-1.5 text-xs font-medium text-[#B5AFA4] mb-1.5"
                        >
                          <Users className="w-3.5 h-3.5 text-[#8D877D]" aria-hidden="true" />
                          <span>Party Size</span>
                        </label>
                        <select
                          id="res-guests"
                          value={partySize}
                          onChange={(e) => setPartySize(Number(e.target.value))}
                          className="w-full h-11 px-3.5 bg-[#11100F] border border-[#2A2824] focus:border-[#C84B31] rounded text-sm text-[#F3EFE6] tabular-nums outline-none cursor-pointer"
                        >
                          {[1, 2, 3, 4, 5, 6].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? 'Guest' : 'Guests'}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Interactive Time Slot Buttons */}
                    <div>
                      <span className="flex items-center gap-1.5 text-xs font-medium text-[#B5AFA4] mb-2">
                        <Clock className="w-3.5 h-3.5 text-[#8D877D]" aria-hidden="true" />
                        <span>Seating Time</span>
                      </span>
                      <div className="grid grid-cols-3 gap-2.5">
                        {SEATING_OPTIONS.map((seat) => {
                          const selected = seatingTime === seat.time;
                          return (
                            <button
                              key={seat.id}
                              type="button"
                              onClick={() => setSeatingTime(seat.time)}
                              className={`h-11 px-3 rounded text-sm font-medium tabular-nums border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C84B31] ${
                                selected
                                  ? 'bg-[#C84B31] border-[#C84B31] text-[#F3EFE6]'
                                  : 'bg-[#11100F] border-[#2A2824] text-[#B5AFA4] hover:text-[#F3EFE6] hover:border-[#3E3A33]'
                              }`}
                            >
                              {seat.time}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="res-note"
                        className="block text-xs font-medium text-[#B5AFA4] mb-1.5"
                      >
                        Dietary Restrictions or Occasion (Optional)
                      </label>
                      <input
                        id="res-note"
                        type="text"
                        value={dietaryNote}
                        onChange={(e) => setDietaryNote(e.target.value)}
                        placeholder="No shellfish, celebrating anniversary..."
                        className="w-full h-11 px-3.5 bg-[#11100F] border border-[#2A2824] focus:border-[#C84B31] rounded text-sm text-[#F3EFE6] placeholder:text-[#666057] outline-none"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs text-[#E2745D]">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full h-11 bg-[#C84B31] hover:bg-[#D9563B] text-[#F3EFE6] text-sm font-semibold rounded transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F3EFE6]"
                    >
                      Request Counter Reservation
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="py-12 bg-[#0E0E0D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <a
              href="#top"
              className="font-display text-xl font-semibold tracking-[0.14em] text-[#F3EFE6]"
            >
              KUROSHIO
            </a>
            <p className="text-xs text-[#8D877D] mt-1.5">
              418 Maiden Lane, San Francisco · Tue–Sun, 17:30 – 22:30
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#B5AFA4]">
            <a href="#menu" className="hover:text-[#F3EFE6] transition-colors">
              Menu
            </a>
            <a href="#omakase" className="hover:text-[#F3EFE6] transition-colors">
              Omakase
            </a>
            <a href="#craft" className="hover:text-[#F3EFE6] transition-colors">
              Craft
            </a>
            <a href="#reserve" className="hover:text-[#F3EFE6] transition-colors">
              Reservations
            </a>
            <span className="text-[#7E786E]">
              © {new Date().getFullYear()} Kuroshio Sushi &amp; Omakase
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
