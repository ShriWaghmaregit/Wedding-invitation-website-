import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check, MessageCircle, Send } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { OrnamentalDivider } from './decorations/OrnamentalDivider';
import { FloralCorner } from './decorations/FloralCorner';

type AttendanceChoice = 'attending' | 'declining';

interface SavedRsvp {
  guestName: string;
  phone: string;
  attendance: AttendanceChoice;
  guestCount: number;
  selectedEvents: string[];
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = 'jayvardhan-anushka-rsvp-v1';

export const RsvpSection: React.FC = () => {
  const { rsvp, events, contact, couple } = weddingConfig;

  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [attendance, setAttendance] = useState<AttendanceChoice>('attending');
  const [guestCount, setGuestCount] = useState(2);
  const [selectedEvents, setSelectedEvents] = useState<string[]>(() =>
    events.map((ev) => ev.title)
  );
  const [message, setMessage] = useState('');
  const [errorText, setErrorText] = useState('');
  const [savedRsvp, setSavedRsvp] = useState<SavedRsvp | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedRsvp;
        if (parsed && parsed.guestName) {
          setSavedRsvp(parsed);
          setGuestName(parsed.guestName);
          setPhone(parsed.phone || '');
          setAttendance(parsed.attendance);
          setGuestCount(parsed.guestCount || 1);
          setSelectedEvents(
            Array.isArray(parsed.selectedEvents) && parsed.selectedEvents.length > 0
              ? parsed.selectedEvents
              : events.map((ev) => ev.title)
          );
          setMessage(parsed.message || '');
        }
      }
    } catch {
      // Ignore localStorage parse errors
    }
  }, [events]);

  const toggleEvent = (eventTitle: string) => {
    setSelectedEvents((prev) =>
      prev.includes(eventTitle)
        ? prev.filter((item) => item !== eventTitle)
        : [...prev, eventTitle]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = guestName.trim();
    if (!trimmedName) {
      setErrorText('Please enter your name so our families know who is responding.');
      return;
    }

    setErrorText('');
    const record: SavedRsvp = {
      guestName: trimmedName,
      phone: phone.trim(),
      attendance,
      guestCount: attendance === 'attending' ? guestCount : 0,
      selectedEvents: attendance === 'attending' ? selectedEvents : [],
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Non-fatal if storage is restricted
    }

    setSavedRsvp(record);
    setIsEditing(false);
  };

  const buildWhatsAppRsvpUrl = (record: SavedRsvp): string | null => {
    if (!contact.whatsappNumber) return null;
    const statusLine =
      record.attendance === 'attending'
        ? `Joyfully Accepts (${record.guestCount} ${record.guestCount === 1 ? 'Guest' : 'Guests'})`
        : 'Regretfully Unable to Attend';
    const eventsLine =
      record.attendance === 'attending' && record.selectedEvents.length > 0
        ? `\nEvents: ${record.selectedEvents.join(', ')}`
        : '';
    const noteLine = record.message ? `\nBlessings: "${record.message}"` : '';

    const text = `Namaste! RSVP for ${couple.groomFirstName} & ${couple.brideFirstName}'s Wedding:\nName: ${record.guestName}\nResponse: ${statusLine}${eventsLine}${noteLine}`;
    return `https://wa.me/${contact.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
  };

  const showConfirmation = savedRsvp !== null && !isEditing;

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden bg-[#FDFBF7] py-24 sm:py-32 px-5 sm:px-8 border-t border-[#D9D0C5]/70"
    >
      <FloralCorner position="top-right" tone="ivory" className="opacity-75" />
      <FloralCorner position="bottom-left" tone="ivory" className="opacity-75" />

      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="font-[var(--font-label)] text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase text-[#6E1423]">
            {rsvp.kicker}
          </p>
          <h2 className="mt-3 font-[var(--font-display)] font-light text-4xl sm:text-5xl md:text-6xl text-[#302A2B]">
            {rsvp.title}
          </h2>
          <OrnamentalDivider tone="ivory" compact />
          <p className="font-[var(--font-body)] font-light text-sm sm:text-base leading-relaxed text-[#6E635F] max-w-xl mx-auto">
            {rsvp.subtitle}
          </p>
          <p className="mt-2 font-[var(--font-label)] text-[10px] tracking-[0.22em] uppercase text-[#C6A266]">
            {rsvp.respondByNote}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 bg-[#FFFFFF] border border-[#D9D0C5] p-3 sm:p-5 shadow-[0_24px_56px_-28px_rgba(48,42,43,0.16)]"
        >
          <div className="border border-[#C6A266]/40 px-5 py-8 sm:px-10 sm:py-12">
            {showConfirmation && savedRsvp ? (
              <div className="text-center py-4">
                <div className="w-12 h-12 mx-auto flex items-center justify-center border border-[#C6A266] bg-[#FAF8F2] text-[#6E1423]">
                  <Check className="w-5 h-5" />
                </div>

                <p className="mt-5 font-[var(--font-label)] text-[11px] tracking-[0.26em] uppercase text-[#C6A266]">
                  RSVP RECEIVED WITH GRATITUDE
                </p>

                <h3 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl text-[#302A2B]">
                  Thank You, {savedRsvp.guestName}
                </h3>

                <p className="mt-3 font-[var(--font-body)] font-light text-sm sm:text-base text-[#5C5350] max-w-md mx-auto">
                  {savedRsvp.attendance === 'attending'
                    ? `We are delighted to welcome you (${savedRsvp.guestCount} ${
                        savedRsvp.guestCount === 1 ? 'guest' : 'guests'
                      }) to celebrate ${couple.groomFirstName} & ${couple.brideFirstName}.`
                    : `We will miss your presence and deeply cherish your warm wishes for ${couple.groomFirstName} & ${couple.brideFirstName}.`}
                </p>

                {savedRsvp.attendance === 'attending' && savedRsvp.selectedEvents.length > 0 && (
                  <p className="mt-4 font-[var(--font-label)] text-[10px] tracking-[0.2em] uppercase text-[#8A7D78]">
                    Events ·{' '}
                    <span className="text-[#302A2B]">{savedRsvp.selectedEvents.join(' · ')}</span>
                  </p>
                )}

                {savedRsvp.message && (
                  <blockquote className="mt-5 font-[var(--font-display)] italic text-lg text-[#8A7D78] max-w-md mx-auto">
                    “{savedRsvp.message}”
                  </blockquote>
                )}

                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                  {buildWhatsAppRsvpUrl(savedRsvp) && (
                    <a
                      href={buildWhatsAppRsvpUrl(savedRsvp) ?? '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] bg-[#6E1423] hover:bg-[#550E1B] text-[#FAF8F2] font-[var(--font-label)] text-[11px] font-medium tracking-[0.2em] uppercase transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsEditing(true)}
                    className="px-6 py-3 min-h-[44px] border border-[#D9D0C5] hover:border-[#6E1423] text-[#302A2B] hover:text-[#6E1423] font-[var(--font-label)] text-[11px] font-medium tracking-[0.2em] uppercase transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Update Response
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Attendance Choice */}
                <div>
                  <span className="block font-[var(--font-label)] text-[10px] font-medium tracking-[0.24em] uppercase text-[#8A7D78] mb-3">
                    Will You Be Joining Us?
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAttendance('attending')}
                      className={`px-4 py-3.5 min-h-[46px] border font-[var(--font-label)] text-[11px] tracking-[0.18em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                        attendance === 'attending'
                          ? 'bg-[#6E1423] border-[#6E1423] text-[#FAF8F2]'
                          : 'bg-[#FAF8F2] border-[#D9D0C5] text-[#302A2B] hover:border-[#C6A266]'
                      }`}
                    >
                      Joyfully Accepts
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttendance('declining')}
                      className={`px-4 py-3.5 min-h-[46px] border font-[var(--font-label)] text-[11px] tracking-[0.18em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                        attendance === 'declining'
                          ? 'bg-[#6E1423] border-[#6E1423] text-[#FAF8F2]'
                          : 'bg-[#FAF8F2] border-[#D9D0C5] text-[#302A2B] hover:border-[#C6A266]'
                      }`}
                    >
                      Regretfully Declines
                    </button>
                  </div>
                </div>

                {/* Guest Name & Optional Contact */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block font-[var(--font-label)] text-[10px] font-medium tracking-[0.22em] uppercase text-[#8A7D78] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => {
                        setGuestName(e.target.value);
                        if (errorText) setErrorText('');
                      }}
                      placeholder="e.g., Aarav & Meera Joshi"
                      className="w-full min-h-[46px] px-4 py-3 bg-[#FAF8F2] border border-[#D9D0C5] text-[#302A2B] placeholder:text-[#8A7D78]/70 font-[var(--font-body)] text-sm focus:outline-none focus:border-[#6E1423] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-phone"
                      className="block font-[var(--font-label)] text-[10px] font-medium tracking-[0.22em] uppercase text-[#8A7D78] mb-2"
                    >
                      Phone / WhatsApp (Optional)
                    </label>
                    <input
                      id="rsvp-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full min-h-[46px] px-4 py-3 bg-[#FAF8F2] border border-[#D9D0C5] text-[#302A2B] placeholder:text-[#8A7D78]/70 font-[var(--font-body)] text-sm focus:outline-none focus:border-[#6E1423] transition-colors"
                    />
                  </div>
                </div>

                {/* Guest Count & Events Attending */}
                {attendance === 'attending' && (
                  <>
                    <div>
                      <span className="block font-[var(--font-label)] text-[10px] font-medium tracking-[0.22em] uppercase text-[#8A7D78] mb-2">
                        Number of Guests
                      </span>
                      <div className="grid grid-cols-6 gap-2">
                        {[1, 2, 3, 4, 5, 6].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setGuestCount(num)}
                            className={`min-h-[44px] border font-[var(--font-display)] text-xl tabular-nums transition-colors cursor-pointer ${
                              guestCount === num
                                ? 'bg-[#6E1423] border-[#6E1423] text-white'
                                : 'bg-[#FAF8F2] border-[#D9D0C5] text-[#302A2B] hover:border-[#C6A266]'
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="block font-[var(--font-label)] text-[10px] font-medium tracking-[0.22em] uppercase text-[#8A7D78] mb-2.5">
                        Celebrations You Plan To Attend
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {events.map((ev) => {
                          const checked = selectedEvents.includes(ev.title);
                          return (
                            <label
                              key={ev.id}
                              className={`flex items-center gap-3 px-3.5 py-3 min-h-[44px] border cursor-pointer transition-colors ${
                                checked
                                  ? 'border-[#C6A266] bg-[#FAF8F2]'
                                  : 'border-[#D9D0C5]/80 bg-white hover:border-[#D9D0C5]'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleEvent(ev.title)}
                                className="w-4 h-4 accent-[#6E1423]"
                              />
                              <span className="font-[var(--font-body)] text-sm text-[#302A2B]">
                                {ev.title}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {/* Blessings Message */}
                <div>
                  <label
                    htmlFor="rsvp-message"
                    className="block font-[var(--font-label)] text-[10px] font-medium tracking-[0.22em] uppercase text-[#8A7D78] mb-2"
                  >
                    Blessings &amp; Wishes For {couple.groomFirstName} &amp; {couple.brideFirstName}
                  </label>
                  <textarea
                    id="rsvp-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a warm blessing or dietary note..."
                    className="w-full px-4 py-3 bg-[#FAF8F2] border border-[#D9D0C5] text-[#302A2B] placeholder:text-[#8A7D78]/70 font-[var(--font-body)] text-sm focus:outline-none focus:border-[#6E1423] transition-colors resize-none"
                  />
                </div>

                {errorText && (
                  <p role="alert" className="text-sm text-[#C91432] font-[var(--font-body)]">
                    {errorText}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-10 py-3.5 min-h-[48px] bg-[#6E1423] hover:bg-[#550E1B] text-[#FAF8F2] border border-[#C6A266]/55 font-[var(--font-label)] text-xs font-medium tracking-[0.24em] uppercase transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1423] focus-visible:ring-offset-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Confirm Attendance</span>
                  </button>

                  {savedRsvp && isEditing && (
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="w-full sm:w-auto px-6 py-3.5 min-h-[48px] border border-[#D9D0C5] text-[#8A7D78] hover:text-[#302A2B] font-[var(--font-label)] text-xs tracking-[0.2em] uppercase transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
