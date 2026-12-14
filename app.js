/**
 * SkillSwap — Peer Skill Exchange & Time-Credit Platform
 * Complete 5 Interfaces + Dark Landing Page + Email OTP Verification + localStorage Persistence
 */

const STORAGE_KEY = "skillswap_full_ui_state_v1";
const STARTING_CREDITS = 10;
const MAX_ACTIVE_BOOKINGS = 3;
const ROLL_NUMBER = "2024CS0421"; // Update with your Roll Number

function isoFromOffset(hoursOffset, minutesOffset = 0) {
  const d = new Date(Date.now() + (hoursOffset * 60 + minutesOffset) * 60 * 1000);
  d.setSeconds(0, 0);
  return d.toISOString();
}

function formatDateTime(isoString) {
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return "Invalid Date";
  return d.toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function toLocalInputValue(isoString) {
  const d = new Date(isoString);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function createInitialState() {
  const members = [
    {
      id: "m1",
      name: "Aarav Sharma",
      email: "aarav@skillswap.edu",
      avatar: "🐍",
      roll: "2024CS0421",
      course: "B.Tech CSE, 3rd year",
      skills: ["Python", "Git & GitHub", "Algorithms"],
      bio: "Computer science student. I like clean code and hard problems."
    },
    {
      id: "m2",
      name: "Diya Verma",
      email: "diya@skillswap.edu",
      avatar: "🎨",
      roll: "2023DS0117",
      course: "B.Des Interaction Design, 4th year",
      skills: ["Figma", "CSS Grid", "Design Systems"],
      bio: "Design student. I turn rough ideas into clean wireframes."
    },
    {
      id: "m3",
      name: "Rohan Nair",
      email: "rohan@skillswap.edu",
      avatar: "💬",
      roll: "2024EE0223",
      course: "B.Tech EEE, 2nd year",
      skills: ["Spanish", "Japanese", "Linear Algebra"],
      bio: "Language nerd. Happy to practise Spanish or Japanese with you."
    },
    {
      id: "m4",
      name: "Ananya Iyer",
      email: "ananya@skillswap.edu",
      avatar: "🎸",
      roll: "2022ME0098",
      course: "B.Tech Mechanical, 4th year",
      skills: ["Guitar", "Music Theory", "Ear Training"],
      bio: "Music club lead. I teach guitar basics and rhythm work."
    }
  ];

  const offers = [
    {
      id: "off-1",
      icon: "🐍",
      title: "Python Data Structures & Problem Solving",
      mentorId: "m1",
      category: "Programming",
      level: "Beginner",
      duration: 30,
      cost: 3,
      ratingSum: 24,
      ratingCount: 5,
      slots: [
        { id: "sl-101", startIso: isoFromOffset(4), bookedBy: null },
        { id: "sl-102", startIso: isoFromOffset(26), bookedBy: null }
      ]
    },
    {
      id: "off-2",
      icon: "🎨",
      title: "Figma UI Wireframing & Auto-Layout",
      mentorId: "m2",
      category: "Design",
      level: "Intermediate",
      duration: 30,
      cost: 2,
      ratingSum: 24.5,
      ratingCount: 5,
      slots: [
        { id: "sl-103", startIso: isoFromOffset(6), bookedBy: null },
        { id: "sl-104", startIso: isoFromOffset(30), bookedBy: null }
      ]
    },
    {
      id: "off-3",
      icon: "💬",
      title: "Conversational Spanish",
      mentorId: "m3",
      category: "Languages",
      level: "Advanced",
      duration: 60,
      cost: 2,
      ratingSum: 14.1,
      ratingCount: 3,
      slots: [
        { id: "sl-105", startIso: isoFromOffset(8), bookedBy: null },
        { id: "sl-106", startIso: isoFromOffset(48), bookedBy: null }
      ]
    },
    {
      id: "off-4",
      icon: "🖥️",
      title: "Modern CSS Grid",
      mentorId: "m2",
      category: "Web Development",
      level: "Beginner",
      duration: 60,
      cost: 2,
      ratingSum: 14.1,
      ratingCount: 3,
      slots: [
        { id: "sl-107", startIso: isoFromOffset(10), bookedBy: null },
        { id: "sl-108", startIso: isoFromOffset(36), bookedBy: null }
      ]
    },
    {
      id: "off-5",
      icon: "🌿",
      title: "Git & GitHub Essentials",
      mentorId: "m1",
      category: "Programming",
      level: "Intermediate",
      duration: 45,
      cost: 2,
      ratingSum: 16,
      ratingCount: 4,
      slots: [
        { id: "sl-109", startIso: isoFromOffset(14), bookedBy: null },
        { id: "sl-110", startIso: isoFromOffset(54), bookedBy: null }
      ]
    },
    {
      id: "off-6",
      icon: "🎸",
      title: "Acoustic Guitar Basics",
      mentorId: "m4",
      category: "Music",
      level: "Beginner",
      duration: 60,
      cost: 2,
      ratingSum: 14.1,
      ratingCount: 3,
      slots: [
        { id: "sl-111", startIso: isoFromOffset(12), bookedBy: "m1" }
      ]
    },
    {
      id: "off-7",
      icon: "📐",
      title: "Linear Algebra & Eigenvalues",
      mentorId: "m3",
      category: "Academics",
      level: "Intermediate",
      duration: 60,
      cost: 4,
      ratingSum: 13.8,
      ratingCount: 3,
      slots: [
        { id: "sl-112", startIso: isoFromOffset(18), bookedBy: null },
        { id: "sl-113", startIso: isoFromOffset(72), bookedBy: null }
      ]
    },
    {
      id: "off-8",
      icon: "🇯🇵",
      title: "Japanese Hiragana & Phrases",
      mentorId: "m3",
      category: "Languages",
      level: "Beginner",
      duration: 30,
      cost: 2,
      ratingSum: 9.2,
      ratingCount: 2,
      slots: [
        { id: "sl-114", startIso: isoFromOffset(16), bookedBy: null },
        { id: "sl-115", startIso: isoFromOffset(60), bookedBy: null }
      ]
    },
    {
      id: "off-9",
      icon: "🎹",
      title: "Music Theory & Chord Progressions",
      mentorId: "m4",
      category: "Music",
      level: "Intermediate",
      duration: 60,
      cost: 3,
      ratingSum: 14.4,
      ratingCount: 3,
      slots: [
        { id: "sl-116", startIso: isoFromOffset(20), bookedBy: null },
        { id: "sl-117", startIso: isoFromOffset(84), bookedBy: null }
      ]
    },
    {
      id: "off-10",
      icon: "⚡",
      title: "Dynamic Programming Patterns",
      mentorId: "m1",
      category: "Programming",
      level: "Advanced",
      duration: 60,
      cost: 5,
      ratingSum: 19.2,
      ratingCount: 4,
      slots: [
        { id: "sl-118", startIso: isoFromOffset(24), bookedBy: null },
        { id: "sl-119", startIso: isoFromOffset(96), bookedBy: null }
      ]
    },
    {
      id: "off-11",
      icon: "✍️",
      title: "Design Systems & Typography",
      mentorId: "m2",
      category: "Design",
      level: "Advanced",
      duration: 60,
      cost: 4,
      ratingSum: 9.0,
      ratingCount: 2,
      slots: [
        { id: "sl-120", startIso: isoFromOffset(28), bookedBy: null },
        { id: "sl-121", startIso: isoFromOffset(110), bookedBy: null }
      ]
    },
    {
      id: "off-12",
      icon: "🎧",
      title: "Ear Training & Rhythm Sight-Reading",
      mentorId: "m4",
      category: "Music",
      level: "Advanced",
      duration: 30,
      cost: 3,
      ratingSum: 5.0,
      ratingCount: 1,
      slots: [
        { id: "sl-122", startIso: isoFromOffset(-1), bookedBy: "m2" },
        { id: "sl-123", startIso: isoFromOffset(40), bookedBy: null }
      ]
    }
  ];

  const bookings = [
    {
      id: "BK-100021",
      offerId: "off-6",
      slotId: "sl-111",
      learnerId: "m1",
      mentorId: "m4",
      startIso: isoFromOffset(12),
      cost: 2,
      status: "Booked",
      rating: null,
      createdAt: isoFromOffset(-24)
    },
    {
      id: "BK-100204",
      offerId: "off-12",
      slotId: "sl-122",
      learnerId: "m2",
      mentorId: "m4",
      startIso: isoFromOffset(-1),
      cost: 3,
      status: "Booked",
      rating: null,
      createdAt: isoFromOffset(-26)
    }
  ];

  const ledger = [
    {
      id: "LG-100021",
      memberId: "m1",
      type: "booking",
      delta: -2,
      bookingId: "BK-100021",
      offerTitle: "Acoustic Guitar Basics",
      timestamp: isoFromOffset(-24)
    },
    {
      id: "LG-100204",
      memberId: "m2",
      type: "booking",
      delta: -3,
      bookingId: "BK-100204",
      offerTitle: "Ear Training & Rhythm Sight-Reading",
      timestamp: isoFromOffset(-26)
    }
  ];

  return {
    isAuthenticated: false,
    verifiedEmail: null,
    activeMemberId: "m1",
    activeTab: "marketplace",
    lastBookingConfirmation: null,
    lastMentorCompletion: null,
    members,
    offers,
    bookings,
    ledger,
    messages: []
  };
}

class SkillSwapStore {
  constructor() {
    this.state = this.loadState();
    this.pendingOtp = null;
  }

  loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.members) || !Array.isArray(parsed.offers)) {
        return createInitialState();
      }
      if (!Array.isArray(parsed.bookings)) parsed.bookings = [];
      if (!Array.isArray(parsed.ledger)) parsed.ledger = [];
      if (!Array.isArray(parsed.messages)) parsed.messages = [];
      parsed.members.forEach((m) => {
        if (!m.avatar) m.avatar = "🙂";
        if (!m.roll) m.roll = ROLL_NUMBER;
        if (!m.course) m.course = "";
        if (!Array.isArray(m.skills)) m.skills = [];
        if (typeof m.bio !== "string") m.bio = "";
      });
      parsed.bookings.forEach((b) => {
        if (!b.mode) b.mode = "chat";
        if (!b.access) b.access = { status: "none", requestedAt: null, respondedAt: null };
      });
      return parsed;
    } catch {
      return createInitialState();
    }
  }

  save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
  }

  resetDemo() {
    this.state = createInitialState();
    this.state.isAuthenticated = true;
    this.save();
    return { ok: true, message: "Demo state reset to initial seed data." };
  }

  requestEmailOtp(name, email) {
    const cleanName = String(name || "").trim();
    const cleanEmail = String(email || "").trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes("@")) {
      return { ok: false, error: "Please enter a valid email address." };
    }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    this.pendingOtp = {
      name: cleanName || cleanEmail.split("@")[0],
      email: cleanEmail,
      code,
      expiresAt: Date.now() + 5 * 60 * 1000
    };
    return { ok: true, pendingOtp: this.pendingOtp };
  }

  verifyEmailOtp(codeInput) {
    if (!this.pendingOtp) {
      return { ok: false, error: "No active OTP request found. Please send an OTP first." };
    }
    if (Date.now() > this.pendingOtp.expiresAt) {
      return { ok: false, error: "OTP has expired. Please click Resend OTP." };
    }
    if (String(codeInput || "").trim() !== this.pendingOtp.code) {
      return { ok: false, error: "Invalid 6-digit OTP. Please check the code and try again." };
    }

    let member = this.state.members.find((m) => m.email.toLowerCase() === this.pendingOtp.email);
    if (!member) {
      member = {
        id: `m-${Date.now()}`,
        name: this.pendingOtp.name,
        email: this.pendingOtp.email
      };
      this.state.members.push(member);
    }

    this.state.activeMemberId = member.id;
    this.state.verifiedEmail = this.pendingOtp.email;
    this.state.isAuthenticated = true;
    this.pendingOtp = null;
    this.save();
    return { ok: true, member };
  }

  getMemberById(id) {
    return this.state.members.find((m) => m.id === id) || null;
  }

  getActiveMember() {
    return this.getMemberById(this.state.activeMemberId) || this.state.members[0];
  }

  getOfferById(id) {
    return this.state.offers.find((o) => o.id === id) || null;
  }

  getAverageRating(offer) {
    if (!offer || !offer.ratingCount) return "New";
    return (offer.ratingSum / offer.ratingCount).toFixed(1);
  }

  getOpenSlots(offer, nowMs = Date.now()) {
    return (offer.slots || []).filter((s) => !s.bookedBy && new Date(s.startIso).getTime() > nowMs);
  }

  getMemberLedger(memberId) {
    return this.state.ledger
      .filter((entry) => entry.memberId === memberId)
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }

  getBalance(memberId) {
    const sum = this.state.ledger
      .filter((e) => e.memberId === memberId)
      .reduce((acc, e) => acc + Number(e.delta || 0), 0);
    return STARTING_CREDITS + sum;
  }

  addLedgerEntry({ memberId, type, delta, bookingId, offerTitle }) {
    this.state.ledger.push({
      id: `LG-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      memberId,
      type,
      delta,
      bookingId,
      offerTitle,
      timestamp: new Date().toISOString()
    });
  }

  getActiveBookingsForLearner(learnerId) {
    return this.state.bookings.filter((b) => b.learnerId === learnerId && b.status === "Booked");
  }

  bookSlot(offerId, slotId, sessionMode = "chat") {
    const learner = this.getActiveMember();
    const offer = this.getOfferById(offerId);
    if (!learner || !offer) {
      return { ok: false, error: "Invalid member or skill offer." };
    }

    if (offer.mentorId === learner.id) {
      return { ok: false, error: "Blocked: You cannot book your own skill offer." };
    }

    if (!["chat", "video", "both"].includes(sessionMode)) {
      return { ok: false, error: "Blocked: Please choose a valid session type." };
    }

    const slot = (offer.slots || []).find((s) => s.id === slotId);
    if (!slot) {
      return { ok: false, error: "Blocked: Selected slot was not found." };
    }

    if (slot.bookedBy) {
      return { ok: false, error: "Blocked: Slot unavailable — already booked by another learner." };
    }

    const nowMs = Date.now();
    const startMs = new Date(slot.startIso).getTime();
    if (Number.isNaN(startMs) || startMs <= nowMs) {
      return { ok: false, error: "Blocked: Slot unavailable — cannot book a past or started slot." };
    }

    const activeBookings = this.getActiveBookingsForLearner(learner.id);
    if (activeBookings.length >= MAX_ACTIVE_BOOKINGS) {
      return { ok: false, error: `Blocked: Booking limit reached — max ${MAX_ACTIVE_BOOKINGS} active bookings allowed.` };
    }

    const newStart = startMs;
    const newEnd = newStart + Number(offer.duration) * 60 * 1000;
    const hasOverlap = activeBookings.some((existing) => {
      const exOffer = this.getOfferById(existing.offerId);
      const exDur = exOffer ? Number(exOffer.duration) : 60;
      const exStart = new Date(existing.startIso).getTime();
      const exEnd = exStart + exDur * 60 * 1000;
      return newStart < exEnd && exStart < newEnd;
    });
    if (hasOverlap) {
      return { ok: false, error: "Blocked: Time conflict — overlaps another active session." };
    }

    const balance = this.getBalance(learner.id);
    if (balance < offer.cost) {
      return {
        ok: false,
        error: `Blocked: Not enough credits — costs ${offer.cost} cr, wallet has ${balance} cr.`
      };
    }

    slot.bookedBy = learner.id;
    const bookingId = `BK-${Date.now().toString().slice(-6)}`;
    this.state.bookings.push({
      id: bookingId,
      offerId: offer.id,
      slotId: slot.id,
      learnerId: learner.id,
      mentorId: offer.mentorId,
      startIso: slot.startIso,
      cost: offer.cost,
      status: "Booked",
      mode: sessionMode,
      access: { status: "none", requestedAt: null, respondedAt: null },
      rating: null,
      createdAt: new Date().toISOString()
    });

    this.addLedgerEntry({
      memberId: learner.id,
      type: "booking",
      delta: -offer.cost,
      bookingId,
      offerTitle: offer.title
    });

    const newBalance = this.getBalance(learner.id);
    this.state.lastBookingConfirmation = {
      bookingId,
      offerTitle: offer.title,
      cost: offer.cost,
      newBalance
    };

    this.save();
    return {
      ok: true,
      message: `Booking Confirmed! ID: ${bookingId} (${offer.cost} cr deducted).`
    };
  }

  cancelBooking(bookingId) {
    const member = this.getActiveMember();
    const booking = this.state.bookings.find((b) => b.id === bookingId);
    if (!booking) return { ok: false, error: "Booking not found." };
    if (booking.learnerId !== member.id) {
      return { ok: false, error: "Only the booking learner can cancel this session." };
    }
    if (booking.status !== "Booked") {
      return { ok: false, error: `Cannot cancel a ${booking.status} session.` };
    }

    const hoursUntilStart = (new Date(booking.startIso).getTime() - Date.now()) / (1000 * 60 * 60);
    const refundAmount = hoursUntilStart >= 2 ? booking.cost : Math.floor(booking.cost * 0.5);

    booking.status = "Cancelled";
    const offer = this.getOfferById(booking.offerId);
    if (offer) {
      const slot = (offer.slots || []).find((s) => s.id === booking.slotId);
      if (slot && slot.bookedBy === booking.learnerId) {
        slot.bookedBy = null;
      }
    }

    if (refundAmount > 0) {
      this.addLedgerEntry({
        memberId: booking.learnerId,
        type: "refund",
        delta: refundAmount,
        bookingId: booking.id,
        offerTitle: offer ? offer.title : "Skill Session"
      });
    }

    this.save();
    return {
      ok: true,
      message: `Session ${booking.id} cancelled. Refunded ${refundAmount} cr and reopened slot.`
    };
  }

  rateBooking(bookingId, ratingValue) {
    const member = this.getActiveMember();
    const booking = this.state.bookings.find((b) => b.id === bookingId);
    if (!booking) return { ok: false, error: "Booking not found." };
    if (booking.learnerId !== member.id) {
      return { ok: false, error: "Only the learner can rate this session." };
    }
    if (booking.status !== "Completed") {
      return { ok: false, error: "Only Completed sessions can be rated." };
    }
    if (booking.rating !== null && booking.rating !== undefined) {
      return { ok: false, error: "Blocked: You have already rated this session once." };
    }

    const rating = Number(ratingValue);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return { ok: false, error: "Rating must be between 1 and 5." };
    }

    booking.rating = rating;
    const offer = this.getOfferById(booking.offerId);
    if (offer) {
      offer.ratingSum = (offer.ratingSum || 0) + rating;
      offer.ratingCount = (offer.ratingCount || 0) + 1;
    }

    this.save();
    return { ok: true, message: `Rated ${rating}/5! Offer average rating updated.` };
  }

  updateProfile({ name, avatar, roll, course, skills, bio }) {
    const member = this.getActiveMember();
    if (!member) return { ok: false, error: "No active member found." };
    const cleanName = String(name || "").trim();
    if (!cleanName) return { ok: false, error: "Name cannot be empty." };

    member.name = cleanName;
    member.avatar = String(avatar || "").trim() || "🙂";
    member.roll = String(roll || "").trim();
    member.course = String(course || "").trim();
    member.bio = String(bio || "").trim();
    member.skills = String(skills || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    this.save();
    return { ok: true, message: "Profile saved." };
  }

  getBookingById(id) {
    return this.state.bookings.find((b) => b.id === id) || null;
  }

  deleteBooking(bookingId) {
    const member = this.getActiveMember();
    const index = this.state.bookings.findIndex((b) => b.id === bookingId);
    if (index === -1) return { ok: false, error: "Booking not found." };

    const booking = this.state.bookings[index];
    if (booking.learnerId !== member.id) {
      return { ok: false, error: "Only the learner can delete this booking." };
    }

    let refund = 0;
    if (booking.status === "Booked") {
      refund = booking.cost;
      const offer = this.getOfferById(booking.offerId);
      if (offer) {
        const slot = (offer.slots || []).find((s) => s.id === booking.slotId);
        if (slot && slot.bookedBy === booking.learnerId) slot.bookedBy = null;
      }
      this.addLedgerEntry({
        memberId: booking.learnerId,
        type: "refund",
        delta: refund,
        bookingId: booking.id,
        offerTitle: offer ? offer.title : "Skill Session"
      });
    }

    this.state.bookings.splice(index, 1);
    this.state.messages = this.state.messages.filter((m) => m.bookingId !== bookingId);
    this.save();

    return {
      ok: true,
      message: refund > 0
        ? `Booking ${bookingId} deleted. ${refund} cr refunded and the slot is open again.`
        : `Booking ${bookingId} deleted from your list.`
    };
  }

  requestMentorAccess(bookingId) {
    const member = this.getActiveMember();
    const booking = this.getBookingById(bookingId);
    if (!booking) return { ok: false, error: "Booking not found." };
    if (booking.learnerId !== member.id) {
      return { ok: false, error: "Only the learner can send this request." };
    }
    if (booking.status !== "Booked") {
      return { ok: false, error: `Cannot send a request on a ${booking.status} session.` };
    }
    if (booking.access.status === "pending") {
      return { ok: false, error: "Request already sent. Please wait for the mentor to accept." };
    }
    if (booking.access.status === "accepted") {
      return { ok: false, error: "The mentor already accepted this session." };
    }

    booking.access = {
      status: "pending",
      requestedAt: new Date().toISOString(),
      respondedAt: null
    };
    this.save();
    const mentor = this.getMemberById(booking.mentorId);
    return {
      ok: true,
      message: `Request sent to ${mentor ? mentor.name : "the mentor"}. Chat and video call open after the mentor accepts.`
    };
  }

  respondMentorAccess(bookingId, accept) {
    const member = this.getActiveMember();
    const booking = this.getBookingById(bookingId);
    if (!booking) return { ok: false, error: "Booking not found." };
    if (booking.mentorId !== member.id) {
      return { ok: false, error: "Only this session's mentor can answer the request." };
    }
    if (booking.access.status !== "pending") {
      return { ok: false, error: "There is no pending request on this session." };
    }

    booking.access.status = accept ? "accepted" : "declined";
    booking.access.respondedAt = new Date().toISOString();
    this.save();

    const learner = this.getMemberById(booking.learnerId);
    return {
      ok: true,
      message: accept
        ? `Request accepted. ${learner ? learner.name : "The learner"} can now chat or join the video call.`
        : "Request declined. The learner can send a new request later."
    };
  }

  getInteractionAccess(booking) {
    const accepted = Boolean(booking && booking.access && booking.access.status === "accepted");
    const mode = booking ? booking.mode : "chat";
    return {
      accepted,
      chat: accepted && (mode === "chat" || mode === "both"),
      video: accepted && (mode === "video" || mode === "both")
    };
  }

  getMessages(bookingId) {
    return this.state.messages
      .filter((m) => m.bookingId === bookingId)
      .sort((a, b) => new Date(a.at) - new Date(b.at));
  }

  sendMessage(bookingId, text) {
    const member = this.getActiveMember();
    const booking = this.getBookingById(bookingId);
    if (!booking) return { ok: false, error: "Booking not found." };
    if (booking.learnerId !== member.id && booking.mentorId !== member.id) {
      return { ok: false, error: "Only the learner and the mentor can use this chat." };
    }
    if (!this.getInteractionAccess(booking).chat) {
      return { ok: false, error: "Chat is locked until the mentor accepts the request." };
    }

    const clean = String(text || "").trim();
    if (!clean) return { ok: false, error: "Message cannot be empty." };
    if (clean.length > 500) return { ok: false, error: "Message is too long (max 500 characters)." };

    this.state.messages.push({
      id: `MSG-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      bookingId,
      senderId: member.id,
      text: clean,
      at: new Date().toISOString()
    });
    this.save();
    return { ok: true };
  }

  createOffer({ title, category, level, duration, cost, slotIsoList }) {
    const mentor = this.getActiveMember();
    const cleanTitle = String(title || "").trim();
    const cleanCategory = String(category || "").trim();
    const cleanLevel = String(level || "").trim();
    const numDuration = Number(duration);
    const numCost = Number(cost);

    if (!cleanTitle) return { ok: false, error: "Rejected: Offer title is required." };
    if (!cleanCategory) return { ok: false, error: "Rejected: Category is required." };
    if (!["Beginner", "Intermediate", "Advanced"].includes(cleanLevel)) {
      return { ok: false, error: "Rejected: Invalid level." };
    }
    if (![30, 45, 60].includes(numDuration)) {
      return { ok: false, error: "Rejected: Duration must be 30 or 60 minutes." };
    }
    if (!Number.isInteger(numCost) || numCost < 1 || numCost > 5) {
      return { ok: false, error: "Rejected: Credit cost must be between 1 and 5." };
    }

    const validSlots = (slotIsoList || [])
      .map((s) => new Date(String(s || "").trim()).getTime())
      .filter((ms) => !Number.isNaN(ms) && ms > Date.now());

    if (validSlots.length === 0) {
      return { ok: false, error: "Rejected: At least one valid future time slot is required." };
    }

    const uniqueMs = Array.from(new Set(validSlots)).sort((a, b) => a - b);
    const newOffer = {
      id: `off-${Date.now()}`,
      icon: "✨",
      title: cleanTitle,
      mentorId: mentor.id,
      category: cleanCategory,
      level: cleanLevel,
      duration: numDuration,
      cost: numCost,
      ratingSum: 0,
      ratingCount: 0,
      slots: uniqueMs.map((ms, idx) => ({
        id: `sl-${Date.now()}-${idx}`,
        startIso: new Date(ms).toISOString(),
        bookedBy: null
      }))
    };

    this.state.offers.unshift(newOffer);
    this.save();
    return { ok: true, message: `Published "${cleanTitle}" with ${newOffer.slots.length} slot(s).` };
  }

  completeBookingByMentor(bookingId) {
    const mentor = this.getActiveMember();
    const booking = this.state.bookings.find((b) => b.id === bookingId);
    if (!booking) return { ok: false, error: "Booking not found." };
    if (booking.mentorId !== mentor.id) {
      return { ok: false, error: "Only the offer's mentor can mark it completed." };
    }
    if (booking.status === "Cancelled") {
      return { ok: false, error: "Blocked: Cancelled sessions cannot be marked Completed." };
    }
    if (booking.status !== "Booked") {
      return { ok: false, error: `Session is already ${booking.status}.` };
    }
    if (Date.now() < new Date(booking.startIso).getTime()) {
      return { ok: false, error: "Blocked: Session can only be marked Completed after its start time." };
    }

    booking.status = "Completed";
    const offer = this.getOfferById(booking.offerId);
    this.addLedgerEntry({
      memberId: mentor.id,
      type: "earning",
      delta: booking.cost,
      bookingId: booking.id,
      offerTitle: offer ? offer.title : "Skill Session"
    });

    this.state.lastMentorCompletion = {
      bookingId: booking.id,
      credits: booking.cost,
      mentorName: mentor.name
    };

    this.save();
    return {
      ok: true,
      message: `Session ${booking.id} Marked Completed! +${booking.cost} credits added to ${mentor.name}'s wallet.`
    };
  }
}

const store = new SkillSwapStore();

const els = {
  landingView: document.getElementById("landing-view"),
  appView: document.getElementById("app-view"),
  openSigninBtn: document.getElementById("open-signin-btn"),
  openStartBtn: document.getElementById("open-start-btn"),
  heroStartBtn: document.getElementById("hero-start-btn"),
  heroExploreBtn: document.getElementById("hero-explore-btn"),
  navExploreLink: document.getElementById("nav-explore-link"),
  navPartnerLink: document.getElementById("nav-partner-link"),
  backToLandingBtn: document.getElementById("back-to-landing-btn"),

  otpModal: document.getElementById("otp-modal"),
  closeOtpModal: document.getElementById("close-otp-modal"),
  otpFeedback: document.getElementById("otp-feedback"),
  emailStepForm: document.getElementById("email-step-form"),
  otpStepForm: document.getElementById("otp-step-form"),
  authName: document.getElementById("auth-name"),
  authEmail: document.getElementById("auth-email"),
  simulatedInboxCard: document.getElementById("simulated-inbox-card"),
  authOtpInput: document.getElementById("auth-otp-input"),
  resendOtpBtn: document.getElementById("resend-otp-btn"),
  changeEmailBtn: document.getElementById("change-email-btn"),

  rollBadge: document.getElementById("roll-number-badge"),
  memberSelect: document.getElementById("member-select"),
  headerWalletPill: document.getElementById("header-wallet-pill"),
  resetBtn: document.getElementById("reset-demo-btn"),
  logoutBtn: document.getElementById("logout-btn"),
  tabs: document.querySelectorAll(".nav-tab"),
  sections: document.querySelectorAll(".module-section"),
  banner: document.getElementById("feedback-banner"),

  searchInput: document.getElementById("search-input"),
  categoryFilter: document.getElementById("category-filter"),
  levelFilter: document.getElementById("level-filter"),
  sortSelect: document.getElementById("sort-select"),
  marketplaceGrid: document.getElementById("marketplace-grid"),
  marketplaceCount: document.getElementById("marketplace-count"),

  walletSummary: document.getElementById("wallet-summary"),
  ledgerSearchInput: document.getElementById("ledger-search-input"),
  ledgerContainer: document.getElementById("ledger-container"),

  bookingOfferSelect: document.getElementById("booking-offer-select"),
  bookingOfferDetails: document.getElementById("booking-offer-details"),
  bookingSlotSelect: document.getElementById("booking-slot-select"),
  confirmBookingBtn: document.getElementById("confirm-booking-btn"),
  bookingConfirmationBox: document.getElementById("booking-confirmation-box"),

  mySessionsContainer: document.getElementById("my-sessions-container"),

  createOfferForm: document.getElementById("create-offer-form"),
  offerTitle: document.getElementById("offer-title"),
  offerCategory: document.getElementById("offer-category"),
  offerLevel: document.getElementById("offer-level"),
  offerDuration: document.getElementById("offer-duration"),
  offerCost: document.getElementById("offer-cost"),
  slotInputsList: document.getElementById("slot-inputs-list"),
  addSlotRowBtn: document.getElementById("add-slot-row-btn"),
  mentorBookingsContainer: document.getElementById("mentor-bookings-container"),
  mentorCompletionBanner: document.getElementById("mentor-completion-banner"),
  mentorOffersContainer: document.getElementById("mentor-offers-container"),

  bookingModeSelect: document.getElementById("booking-mode-select"),

  profileCard: document.getElementById("profile-card"),
  profileForm: document.getElementById("profile-form"),
  profileName: document.getElementById("profile-name"),
  profileAvatar: document.getElementById("profile-avatar"),
  profileEmail: document.getElementById("profile-email"),
  profileRoll: document.getElementById("profile-roll"),
  profileCourse: document.getElementById("profile-course"),
  profileSkills: document.getElementById("profile-skills"),
  profileBio: document.getElementById("profile-bio"),

  chatModal: document.getElementById("chat-modal"),
  closeChatModal: document.getElementById("close-chat-modal"),
  chatTitle: document.getElementById("chat-title"),
  chatSubtitle: document.getElementById("chat-subtitle"),
  chatLog: document.getElementById("chat-log"),
  chatForm: document.getElementById("chat-form"),
  chatInput: document.getElementById("chat-input"),

  callModal: document.getElementById("call-modal"),
  callBookingId: document.getElementById("call-booking-id"),
  callTimer: document.getElementById("call-timer"),
  callSelfName: document.getElementById("call-self-name"),
  callSelfAvatar: document.getElementById("call-self-avatar"),
  callPeerName: document.getElementById("call-peer-name"),
  callPeerAvatar: document.getElementById("call-peer-avatar"),
  callLocalVideo: document.getElementById("call-local-video"),
  callMuteBtn: document.getElementById("call-mute-btn"),
  callCameraBtn: document.getElementById("call-camera-btn"),
  callEndBtn: document.getElementById("call-end-btn")
};

const SESSION_MODE_LABELS = { chat: "Chat", video: "Video Call", both: "Chat + Video" };

let activeChatBookingId = null;
let callState = { bookingId: null, seconds: 0, timerId: null, stream: null, micOn: true, cameraOn: false };

function showFeedback(message, type = "success") {
  els.banner.textContent = message;
  els.banner.className = `feedback-banner ${type}`;
}

function clearFeedback() {
  els.banner.className = "feedback-banner hidden";
  els.banner.textContent = "";
}

function openOtpModal() {
  els.otpFeedback.className = "modal-alert hidden";
  els.emailStepForm.classList.remove("hidden");
  els.otpStepForm.classList.add("hidden");
  els.authOtpInput.value = "";
  els.otpModal.classList.remove("hidden");
}

function closeOtpModal() {
  els.otpModal.classList.add("hidden");
}

function enterDashboard(tab = "marketplace") {
  store.state.isAuthenticated = true;
  store.state.activeTab = tab;
  store.save();
  els.landingView.classList.add("hidden");
  els.appView.classList.remove("hidden");
  setActiveTab(tab);
}

function setActiveTab(tabName) {
  store.state.activeTab = tabName;
  store.save();
  els.tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === tabName));
  els.sections.forEach((s) => s.classList.toggle("active", s.id === `tab-${tabName}`));
  renderAll();
}

function addSlotInputRow(defaultIso = isoFromOffset(24)) {
  const row = document.createElement("div");
  row.className = "slot-row";

  const input = document.createElement("input");
  input.type = "datetime-local";
  input.className = "slot-datetime-input";
  input.value = toLocalInputValue(defaultIso);

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "btn btn-outline btn-sm";
  removeBtn.textContent = "Remove";
  removeBtn.addEventListener("click", () => {
    if (els.slotInputsList.children.length > 1) {
      row.remove();
    } else {
      showFeedback("At least one time slot input is required.", "error");
    }
  });

  row.appendChild(input);
  row.appendChild(removeBtn);
  els.slotInputsList.appendChild(row);
}

function renderHeader() {
  els.rollBadge.textContent = `Roll No: ${ROLL_NUMBER}`;
  const active = store.getActiveMember();

  els.memberSelect.innerHTML = store.state.members
    .map((m) => `<option value="${m.id}" ${m.id === active.id ? "selected" : ""}>${m.name}</option>`)
    .join("");

  const balance = store.getBalance(active.id);
  const activeCount = store.getActiveBookingsForLearner(active.id).length;
  els.headerWalletPill.textContent = `Wallet: ${balance} cr · Active: ${activeCount}/${MAX_ACTIVE_BOOKINGS}`;
}

function renderCategoryOptions() {
  const selected = els.categoryFilter.value || "ALL";
  const cats = Array.from(new Set(store.state.offers.map((o) => o.category))).sort();
  els.categoryFilter.innerHTML =
    `<option value="ALL">Category: All</option>` +
    cats.map((c) => `<option value="${c}" ${c === selected ? "selected" : ""}>${c}</option>`).join("");
}

function renderMarketplace() {
  renderCategoryOptions();
  const active = store.getActiveMember();
  const q = (els.searchInput.value || "").trim().toLowerCase();
  const cat = els.categoryFilter.value;
  const lvl = els.levelFilter.value;
  const sort = els.sortSelect.value;

  let list = store.state.offers.filter((offer) => {
    const mentor = store.getMemberById(offer.mentorId);
    const mentorName = mentor ? mentor.name.toLowerCase() : "";
    const matchSearch =
      !q ||
      offer.title.toLowerCase().includes(q) ||
      offer.category.toLowerCase().includes(q) ||
      mentorName.includes(q);
    const matchCat = cat === "ALL" || offer.category === cat;
    const matchLvl = lvl === "ALL" || offer.level === lvl;
    return matchSearch && matchCat && matchLvl;
  });

  const avgNum = (o) => (o.ratingCount ? o.ratingSum / o.ratingCount : 0);
  if (sort === "cost-asc") list.sort((a, b) => a.cost - b.cost);
  if (sort === "cost-desc") list.sort((a, b) => b.cost - a.cost);
  if (sort === "rating-desc") list.sort((a, b) => avgNum(b) - avgNum(a));
  if (sort === "rating-asc") list.sort((a, b) => avgNum(a) - avgNum(b));

  els.marketplaceCount.textContent = `(${list.length} available offers)`;

  if (list.length === 0) {
    els.marketplaceGrid.innerHTML = `<div class="empty-state">No skill offers match your search or filter.</div>`;
    return;
  }

  els.marketplaceGrid.innerHTML = list
    .map((offer) => {
      const mentor = store.getMemberById(offer.mentorId);
      const openSlots = store.getOpenSlots(offer);
      const isFull = openSlots.length === 0;
      const isOwn = offer.mentorId === active.id;
      const avgDisplay = offer.ratingCount ? `${(offer.ratingSum / offer.ratingCount).toFixed(1)} ★` : "New";

      let btnText = "Book Slot";
      let disabled = "";
      if (isOwn) {
        btnText = "Your Offer";
        disabled = "disabled";
      } else if (isFull) {
        btnText = "Fully Booked";
        disabled = "disabled";
      }

      return `
        <article class="offer-card">
          <div class="offer-card-body">
            <div class="skill-icon-box">${offer.icon || "📘"}</div>
            <div style="flex:1;min-width:0;">
              <div class="offer-pills">
                <span class="tag">${offer.category}</span>
                <span class="tag level-${offer.level}">${offer.level}</span>
              </div>
              <h3 class="offer-title">${offer.title}</h3>
              <div class="offer-meta-line">👤 ${mentor ? mentor.name : "Mentor"} · ${isFull ? "Fully Booked" : `${openSlots.length} Open Slot${openSlots.length > 1 ? "s" : ""}`}</div>
              <div class="offer-meta-line">⏱ ${offer.duration} min · 🪙 ${offer.cost} cr</div>
            </div>
          </div>
          <div class="offer-footer">
            <span class="rating-chip">${avgDisplay}</span>
            <button type="button" class="btn btn-primary btn-sm" data-book-offer="${offer.id}" ${disabled}>${btnText}</button>
          </div>
        </article>
      `;
    })
    .join("");

  els.marketplaceGrid.querySelectorAll("[data-book-offer]").forEach((btn) => {
    btn.addEventListener("click", () => {
      els.bookingOfferSelect.value = btn.dataset.bookOffer;
      setActiveTab("booking");
    });
  });
}

function renderWallet() {
  const active = store.getActiveMember();
  const balance = store.getBalance(active.id);
  const allEntries = store.getMemberLedger(active.id);
  const earned = allEntries.filter((e) => e.delta > 0 && e.type === "earning").reduce((s, e) => s + e.delta, 0);
  const spent = allEntries.filter((e) => e.delta < 0).reduce((s, e) => s + Math.abs(e.delta), 0);

  els.walletSummary.innerHTML = `
    <div class="kpi-card">
      <div>
        <div class="kpi-label">Current Balance:</div>
        <div class="kpi-value">${balance} cr</div>
        <div class="kpi-sub">Available for booking</div>
      </div>
      <div class="kpi-icon">🪙</div>
    </div>
    <div class="kpi-card">
      <div>
        <div class="kpi-label">Starting Credits:</div>
        <div class="kpi-value">${STARTING_CREDITS} cr</div>
        <div class="kpi-sub">Initial platform allocation</div>
      </div>
      <div class="kpi-icon">🎁</div>
    </div>
    <div class="kpi-card">
      <div>
        <div class="kpi-label">Earned as Mentor:</div>
        <div class="kpi-value">+${earned} cr</div>
        <div class="kpi-sub">From peer tutoring sessions</div>
      </div>
      <div class="kpi-icon">⭐</div>
    </div>
    <div class="kpi-card">
      <div>
        <div class="kpi-label">Spent / Net Outflow:</div>
        <div class="kpi-value">-${spent} cr</div>
        <div class="kpi-sub">Sessions booked</div>
      </div>
      <div class="kpi-icon">↗️</div>
    </div>
  `;

  const q = (els.ledgerSearchInput.value || "").trim().toLowerCase();
  const entries = allEntries.filter(
    (e) =>
      !q ||
      e.type.toLowerCase().includes(q) ||
      e.bookingId.toLowerCase().includes(q) ||
      e.offerTitle.toLowerCase().includes(q)
  );

  if (entries.length === 0) {
    els.ledgerContainer.innerHTML = `<div class="empty-state">No matching ledger transactions found.</div>`;
    return;
  }

  els.ledgerContainer.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Date &amp; Time</th>
          <th>Type</th>
          <th>Amount</th>
          <th>Booking ID</th>
          <th>Related Session / Offer</th>
        </tr>
      </thead>
      <tbody>
        ${entries
          .map(
            (e) => `
          <tr>
            <td>${formatDateTime(e.timestamp)}</td>
            <td><span class="status-pill status-${e.type}">${e.type.toUpperCase()}</span></td>
            <td><strong>${e.delta > 0 ? `+${e.delta}` : e.delta} cr</strong></td>
            <td><code>${e.bookingId}</code></td>
            <td>${e.offerTitle}</td>
          </tr>
        `
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function renderBookingTab() {
  const prevId = els.bookingOfferSelect.value;
  els.bookingOfferSelect.innerHTML = store.state.offers
    .map((o) => {
      const mentor = store.getMemberById(o.mentorId);
      return `<option value="${o.id}">${o.title} — ${o.cost} cr (Mentor: ${mentor ? mentor.name : "Mentor"})</option>`;
    })
    .join("");

  if (prevId && store.getOfferById(prevId)) {
    els.bookingOfferSelect.value = prevId;
  }

  const offer = store.getOfferById(els.bookingOfferSelect.value);
  if (!offer) return;

  const mentor = store.getMemberById(offer.mentorId);
  els.bookingOfferDetails.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
      <div>
        <div><strong>${offer.title}</strong></div>
        <div class="muted">Mentor: ${mentor ? mentor.name : "Mentor"} · Duration: ${offer.duration} min · Cost: ${offer.cost} cr · Rating: ${store.getAverageRating(offer)} ★</div>
      </div>
      <span style="font-size:1.6rem;">${offer.icon || "📘"}</span>
    </div>
  `;

  els.bookingSlotSelect.innerHTML = (offer.slots || [])
    .map((s) => {
      const isPast = new Date(s.startIso).getTime() <= Date.now();
      const statusLabel = s.bookedBy ? "[TAKEN]" : isPast ? "[PAST]" : "[AVAILABLE]";
      return `<option value="${s.id}">${formatDateTime(s.startIso)} ${statusLabel}</option>`;
    })
    .join("");

  const conf = store.state.lastBookingConfirmation;
  if (conf) {
    els.bookingConfirmationBox.className = "confirmation-box success-box mt-md";
    els.bookingConfirmationBox.innerHTML = `
      <div><strong>Booking Confirmed!</strong></div>
      <div>ID: <code>${conf.bookingId}</code> | Skill: ${conf.offerTitle}</div>
      <div>Cost: ${conf.cost} cr | Wallet Balance: <strong>${conf.newBalance} cr</strong></div>
    `;
  }
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function accessStatusTag(booking) {
  const status = booking.access ? booking.access.status : "none";
  if (status === "accepted") return `<span class="status-pill status-Completed">Accepted</span>`;
  if (status === "pending") return `<span class="status-pill status-Booked">Pending</span>`;
  if (status === "declined") return `<span class="status-pill status-Cancelled">Declined</span>`;
  return `<span class="muted small">Not requested</span>`;
}

function learnerConnectCell(booking) {
  if (booking.status === "Cancelled") return `<span class="muted">—</span>`;
  const status = booking.access ? booking.access.status : "none";
  const access = store.getInteractionAccess(booking);
  const parts = [];

  if (status === "none" || status === "declined") {
    parts.push(
      `<button type="button" class="btn btn-primary btn-sm" data-request-id="${booking.id}">${status === "declined" ? "Request Again" : "Send Request"}</button>`
    );
  } else if (status === "pending") {
    parts.push(`<span class="muted small">Waiting for mentor</span>`);
  }

  if (access.chat) {
    parts.push(`<button type="button" class="btn btn-outline btn-sm" data-chat-id="${booking.id}">Chat</button>`);
  }
  if (access.video) {
    parts.push(`<button type="button" class="btn btn-outline btn-sm" data-call-id="${booking.id}">Video Call</button>`);
  }

  return `<div class="row-actions">${parts.join("")}</div>`;
}

function mentorAccessCell(booking) {
  const status = booking.access ? booking.access.status : "none";
  const access = store.getInteractionAccess(booking);
  const parts = [];

  if (status === "pending") {
    parts.push(`<button type="button" class="btn btn-primary btn-sm" data-accept-id="${booking.id}">Accept</button>`);
    parts.push(`<button type="button" class="btn btn-danger-outline btn-sm" data-decline-id="${booking.id}">Decline</button>`);
  } else if (status === "accepted") {
    if (access.chat) {
      parts.push(`<button type="button" class="btn btn-outline btn-sm" data-chat-id="${booking.id}">Chat</button>`);
    }
    if (access.video) {
      parts.push(`<button type="button" class="btn btn-outline btn-sm" data-call-id="${booking.id}">Join Call</button>`);
    }
  } else {
    parts.push(`<span class="muted small">No request</span>`);
  }

  return `<div class="row-actions">${parts.join("")}</div>`;
}

function bindSessionActionButtons(container) {
  container.querySelectorAll("[data-request-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const res = store.requestMentorAccess(btn.dataset.requestId);
      showFeedback(res.ok ? res.message : res.error, res.ok ? "success" : "error");
      renderAll();
    });
  });

  container.querySelectorAll("[data-accept-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const res = store.respondMentorAccess(btn.dataset.acceptId, true);
      showFeedback(res.ok ? res.message : res.error, res.ok ? "success" : "error");
      renderAll();
    });
  });

  container.querySelectorAll("[data-decline-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const res = store.respondMentorAccess(btn.dataset.declineId, false);
      showFeedback(res.ok ? res.message : res.error, res.ok ? "success" : "error");
      renderAll();
    });
  });

  container.querySelectorAll("[data-chat-id]").forEach((btn) => {
    btn.addEventListener("click", () => openChat(btn.dataset.chatId));
  });

  container.querySelectorAll("[data-call-id]").forEach((btn) => {
    btn.addEventListener("click", () => startVideoCall(btn.dataset.callId));
  });
}

function renderMySessions() {
  const active = store.getActiveMember();
  const mine = store.state.bookings
    .filter((b) => b.learnerId === active.id)
    .sort((a, b) => new Date(b.startIso) - new Date(a.startIso));

  if (mine.length === 0) {
    els.mySessionsContainer.innerHTML = `<div class="empty-state">No sessions found for ${active.name}. Book a slot in Session Booking.</div>`;
    return;
  }

  els.mySessionsContainer.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Booking ID</th>
          <th>Skill</th>
          <th>Mentor</th>
          <th>Time</th>
          <th>Credits</th>
          <th>Session</th>
          <th>Status</th>
          <th>Mentor Access</th>
          <th>Action / Rating</th>
        </tr>
      </thead>
      <tbody>
        ${mine
          .map((b) => {
            const offer = store.getOfferById(b.offerId);
            const mentor = store.getMemberById(b.mentorId);
            let actionCol = `<span class="muted">—</span>`;

            const deleteBtn = `<button type="button" class="btn btn-danger-outline btn-sm" data-delete-id="${b.id}">Delete</button>`;

            if (b.status === "Booked") {
              actionCol = `
                <div class="row-actions">
                  <button type="button" class="btn btn-outline btn-sm" data-cancel-id="${b.id}">Cancel</button>
                  ${deleteBtn}
                </div>
              `;
            } else if (b.status === "Completed") {
              if (b.rating !== null && b.rating !== undefined) {
                actionCol = `
                  <div class="row-actions">
                    <span class="tag">Rated: ${b.rating}/5 ★</span>
                    ${deleteBtn}
                  </div>
                `;
              } else {
                actionCol = `
                  <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                    <select data-rating-for="${b.id}">
                      <option value="5">5 ★</option>
                      <option value="4">4 ★</option>
                      <option value="3">3 ★</option>
                      <option value="2">2 ★</option>
                      <option value="1">1 ★</option>
                    </select>
                    <button type="button" class="btn btn-primary btn-sm" data-rate-id="${b.id}">Rate</button>
                    ${deleteBtn}
                  </div>
                `;
              }
            } else {
              actionCol = `<div class="row-actions">${deleteBtn}</div>`;
            }

            return `
              <tr>
                <td><code>${b.id}</code></td>
                <td><strong>${offer ? offer.title : "Skill"}</strong></td>
                <td>${mentor ? mentor.name : "Mentor"}</td>
                <td>${formatDateTime(b.startIso)}</td>
                <td>${b.cost} cr</td>
                <td>${SESSION_MODE_LABELS[b.mode] || "Chat"}</td>
                <td><span class="status-pill status-${b.status}">${b.status}</span></td>
                <td>${accessStatusTag(b)}${learnerConnectCell(b)}</td>
                <td>${actionCol}</td>
              </tr>
            `;
          })
          .join("")}
      </tbody>
    </table>
  `;

  els.mySessionsContainer.querySelectorAll("[data-cancel-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const res = store.cancelBooking(btn.dataset.cancelId);
      showFeedback(res.ok ? res.message : res.error, res.ok ? "success" : "error");
      renderAll();
    });
  });

  els.mySessionsContainer.querySelectorAll("[data-rate-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.rateId;
      const sel = els.mySessionsContainer.querySelector(`[data-rating-for="${id}"]`);
      const res = store.rateBooking(id, sel ? sel.value : 5);
      showFeedback(res.ok ? res.message : res.error, res.ok ? "success" : "error");
      renderAll();
    });
  });

  els.mySessionsContainer.querySelectorAll("[data-delete-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const ok = window.confirm("Delete this booking from your list? A booked session is refunded and its slot reopens.");
      if (!ok) return;
      const res = store.deleteBooking(btn.dataset.deleteId);
      showFeedback(res.ok ? res.message : res.error, res.ok ? "success" : "error");
      renderAll();
    });
  });

  bindSessionActionButtons(els.mySessionsContainer);
}

function renderMentorDesk() {
  const active = store.getActiveMember();

  const incoming = store.state.bookings
    .filter((b) => b.mentorId === active.id)
    .sort((a, b) => new Date(a.startIso) - new Date(b.startIso));

  if (incoming.length === 0) {
    els.mentorBookingsContainer.innerHTML = `<div class="empty-state">No incoming bookings on ${active.name}'s offers yet.</div>`;
  } else {
    els.mentorBookingsContainer.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Start Time</th>
            <th>Booking ID</th>
            <th>Skill</th>
            <th>Learner</th>
            <th>Session</th>
            <th>Credits</th>
            <th>Status</th>
            <th>Request</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${incoming
            .map((b) => {
              const offer = store.getOfferById(b.offerId);
              const learner = store.getMemberById(b.learnerId);
              const showComplete = b.status === "Booked";
              return `
                <tr>
                  <td>${formatDateTime(b.startIso)}</td>
                  <td><code>${b.id}</code></td>
                  <td>${offer ? offer.title : "Skill"}</td>
                  <td>${learner ? learner.name : "Learner"}</td>
                  <td>${SESSION_MODE_LABELS[b.mode] || "Chat"}</td>
                  <td>${b.cost} cr</td>
                  <td><span class="status-pill status-${b.status}">${b.status}</span></td>
                  <td>${mentorAccessCell(b)}</td>
                  <td>
                    ${
                      showComplete
                        ? `<button type="button" class="btn btn-primary btn-sm" data-complete-id="${b.id}">Mark Completed</button>`
                        : `<span class="muted">—</span>`
                    }
                  </td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    `;

    els.mentorBookingsContainer.querySelectorAll("[data-complete-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const res = store.completeBookingByMentor(btn.dataset.completeId);
        showFeedback(res.ok ? res.message : res.error, res.ok ? "success" : "error");
        renderAll();
      });
    });
    bindSessionActionButtons(els.mentorBookingsContainer);
  }

  if (store.state.lastMentorCompletion) {
    const mc = store.state.lastMentorCompletion;
    els.mentorCompletionBanner.className = "confirmation-box success-box mt-md";
    els.mentorCompletionBanner.innerHTML = `
      <div><strong>Session ${mc.bookingId} Marked Completed!</strong></div>
      <div>+${mc.credits} credits added to ${mc.mentorName}'s wallet</div>
    `;
  } else {
    els.mentorCompletionBanner.className = "confirmation-box success-box hidden mt-md";
  }

  const myOffers = store.state.offers.filter((o) => o.mentorId === active.id);
  if (myOffers.length === 0) {
    els.mentorOffersContainer.innerHTML = `<div class="empty-state">No offers published by ${active.name} yet.</div>`;
  } else {
    els.mentorOffersContainer.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Level</th>
            <th>Credits</th>
            <th>Rating</th>
            <th>Open Slots</th>
          </tr>
        </thead>
        <tbody>
          ${myOffers
            .map((o) => {
              const open = store.getOpenSlots(o).length;
              return `
                <tr>
                  <td><strong>${o.title}</strong></td>
                  <td>${o.category}</td>
                  <td>${o.level}</td>
                  <td>${o.cost} cr</td>
                  <td>${store.getAverageRating(o)} ★</td>
                  <td>${open}</td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    `;
  }
}

function renderProfile() {
  const active = store.getActiveMember();
  const asLearner = store.state.bookings.filter((b) => b.learnerId === active.id);
  const asMentor = store.state.bookings.filter((b) => b.mentorId === active.id);
  const completed = asLearner.filter((b) => b.status === "Completed");
  const rated = completed.filter((b) => b.rating !== null && b.rating !== undefined);
  const avgGiven = rated.length
    ? (rated.reduce((sum, b) => sum + b.rating, 0) / rated.length).toFixed(1)
    : "—";
  const myOffers = store.state.offers.filter((o) => o.mentorId === active.id);
  const ratedOffers = myOffers.filter((o) => o.ratingCount > 0);
  const avgReceived = ratedOffers.length
    ? (
        ratedOffers.reduce((sum, o) => sum + o.ratingSum / o.ratingCount, 0) / ratedOffers.length
      ).toFixed(1)
    : "New";

  els.profileCard.innerHTML = `
    <div class="profile-identity">
      <div class="profile-avatar">${escapeHtml(active.avatar || "🙂")}</div>
      <div>
        <h3>${escapeHtml(active.name)}</h3>
        <p class="muted small">${escapeHtml(active.email)}</p>
        <p class="muted small">${escapeHtml(active.course || "Course not set")} · Roll No ${escapeHtml(active.roll || ROLL_NUMBER)}</p>
      </div>
    </div>
    <p class="profile-bio">${active.bio ? escapeHtml(active.bio) : "No bio yet. Add a short intro in the form."}</p>
    <div class="profile-skills">
      ${(active.skills || []).length
        ? active.skills.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join("")
        : `<span class="muted small">No skills added yet.</span>`}
    </div>
    <div class="profile-stats">
      <div><strong>${store.getBalance(active.id)} cr</strong><span>Wallet</span></div>
      <div><strong>${asLearner.length}</strong><span>Sessions booked</span></div>
      <div><strong>${completed.length}</strong><span>Completed</span></div>
      <div><strong>${asMentor.length}</strong><span>Taught</span></div>
      <div><strong>${avgGiven} ★</strong><span>Avg rating given</span></div>
      <div><strong>${avgReceived} ★</strong><span>Mentor rating</span></div>
    </div>
  `;

  if (els.profileForm.contains(document.activeElement)) return;
  els.profileName.value = active.name;
  els.profileAvatar.value = active.avatar || "";
  els.profileEmail.value = active.email;
  els.profileRoll.value = active.roll || "";
  els.profileCourse.value = active.course || "";
  els.profileSkills.value = (active.skills || []).join(", ");
  els.profileBio.value = active.bio || "";
}

function openChat(bookingId) {
  const booking = store.getBookingById(bookingId);
  if (!booking) {
    showFeedback("Booking not found.", "error");
    return;
  }
  if (!store.getInteractionAccess(booking).chat) {
    showFeedback("Chat is locked. Send a request and wait for the mentor to accept it.", "error");
    return;
  }
  activeChatBookingId = bookingId;
  els.chatModal.classList.remove("hidden");
  renderChat();
  els.chatInput.focus();
}

function closeChat() {
  activeChatBookingId = null;
  els.chatModal.classList.add("hidden");
}

function renderChat() {
  if (!activeChatBookingId) return;
  const booking = store.getBookingById(activeChatBookingId);
  if (!booking) {
    closeChat();
    return;
  }

  const active = store.getActiveMember();
  const isLearner = booking.learnerId === active.id;
  const other = store.getMemberById(isLearner ? booking.mentorId : booking.learnerId);
  const offer = store.getOfferById(booking.offerId);

  els.chatTitle.textContent = `Chat with ${other ? other.name : "member"}`;
  els.chatSubtitle.textContent = `${offer ? offer.title : "Session"} · ${booking.id} · ${SESSION_MODE_LABELS[booking.mode] || "Chat"} session`;

  const messages = store.getMessages(booking.id);
  if (messages.length === 0) {
    els.chatLog.innerHTML = `<div class="empty-state">No messages yet. Say hello and agree on the session plan.</div>`;
  } else {
    els.chatLog.innerHTML = messages
      .map((m) => {
        const mine = m.senderId === active.id;
        const sender = store.getMemberById(m.senderId);
        return `
          <div class="chat-msg ${mine ? "mine" : "theirs"}">
            <div class="chat-meta">${mine ? "You" : escapeHtml(sender ? sender.name : "Member")} · ${formatDateTime(m.at)}</div>
            <div class="chat-bubble">${escapeHtml(m.text)}</div>
          </div>
        `;
      })
      .join("");
    els.chatLog.scrollTop = els.chatLog.scrollHeight;
  }
}

function endVideoCall(keepQuiet = false) {
  if (callState.timerId) clearInterval(callState.timerId);
  if (callState.stream) callState.stream.getTracks().forEach((t) => t.stop());

  const minutes = Math.floor(callState.seconds / 60);
  const seconds = callState.seconds % 60;
  callState = { bookingId: null, seconds: 0, timerId: null, stream: null, micOn: true, cameraOn: false };

  els.callLocalVideo.srcObject = null;
  els.callLocalVideo.classList.remove("active");
  els.callModal.classList.add("hidden");
  els.callTimer.textContent = "00:00";
  els.callMuteBtn.textContent = "Mic On";
  els.callCameraBtn.textContent = "Camera Off";

  if (!keepQuiet) {
    showFeedback(`Video call ended. Duration ${minutes}m ${String(seconds).padStart(2, "0")}s.`, "success");
  }
}

function startVideoCall(bookingId) {
  const booking = store.getBookingById(bookingId);
  if (!booking) {
    showFeedback("Booking not found.", "error");
    return;
  }
  if (!store.getInteractionAccess(booking).video) {
    showFeedback("Video call is locked. Send a request and wait for the mentor to accept it.", "error");
    return;
  }

  if (callState.timerId) endVideoCall(true);

  const active = store.getActiveMember();
  const isLearner = booking.learnerId === active.id;
  const other = store.getMemberById(isLearner ? booking.mentorId : booking.learnerId);

  callState = { bookingId, seconds: 0, timerId: null, stream: null, micOn: true, cameraOn: false };
  els.callBookingId.textContent = booking.id;
  els.callSelfName.textContent = active.name;
  els.callSelfAvatar.textContent = active.avatar || "🙂";
  els.callPeerName.textContent = `${other ? other.name : "Member"} · ${isLearner ? "Mentor" : "Learner"}`;
  els.callPeerAvatar.textContent = other && other.avatar ? other.avatar : "🎓";
  els.callTimer.textContent = "00:00";
  els.callMuteBtn.textContent = "Mic On";
  els.callCameraBtn.textContent = "Camera Off";
  els.callModal.classList.remove("hidden");

  callState.timerId = setInterval(() => {
    callState.seconds += 1;
    const m = String(Math.floor(callState.seconds / 60)).padStart(2, "0");
    const s = String(callState.seconds % 60).padStart(2, "0");
    els.callTimer.textContent = `${m}:${s}`;
  }, 1000);

  showCameraPreview();
}

function showCameraPreview() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
  navigator.mediaDevices
    .getUserMedia({ video: true, audio: false })
    .then((stream) => {
      if (!callState.timerId) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      callState.stream = stream;
      callState.cameraOn = true;
      els.callLocalVideo.srcObject = stream;
      els.callLocalVideo.classList.add("active");
      els.callCameraBtn.textContent = "Camera On";
    })
    .catch(() => {
      callState.cameraOn = false;
      els.callCameraBtn.textContent = "Camera Off";
    });
}

function stopCameraPreview() {
  if (callState.stream) {
    callState.stream.getTracks().forEach((t) => t.stop());
    callState.stream = null;
  }
  callState.cameraOn = false;
  els.callLocalVideo.srcObject = null;
  els.callLocalVideo.classList.remove("active");
  els.callCameraBtn.textContent = "Camera Off";
}

function renderAll() {
  renderHeader();
  renderMarketplace();
  renderWallet();
  renderBookingTab();
  renderMySessions();
  renderMentorDesk();
  renderProfile();
  if (activeChatBookingId) renderChat();
}

// ==================== EVENT LISTENERS ====================

[els.openSigninBtn, els.openStartBtn, els.heroStartBtn].forEach((btn) => {
  btn.addEventListener("click", openOtpModal);
});

[els.heroExploreBtn, els.navExploreLink, els.navPartnerLink].forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    enterDashboard("marketplace");
  });
});

els.backToLandingBtn.addEventListener("click", () => {
  els.appView.classList.add("hidden");
  els.landingView.classList.remove("hidden");
});

els.closeOtpModal.addEventListener("click", closeOtpModal);

els.emailStepForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const res = store.requestEmailOtp(els.authName.value, els.authEmail.value);
  if (!res.ok) {
    els.otpFeedback.textContent = res.error;
    els.otpFeedback.className = "modal-alert error";
    return;
  }
  els.otpFeedback.textContent = `6-digit OTP sent to ${res.pendingOtp.email}`;
  els.otpFeedback.className = "modal-alert success";
  els.simulatedInboxCard.innerHTML = `
    <div>Simulated Email Inbox for <strong>${res.pendingOtp.email}</strong>:</div>
    <div class="otp-code-highlight">${res.pendingOtp.code}</div>
  `;
  els.emailStepForm.classList.add("hidden");
  els.otpStepForm.classList.remove("hidden");
});

els.resendOtpBtn.addEventListener("click", () => {
  const res = store.requestEmailOtp(els.authName.value, els.authEmail.value);
  if (res.ok) {
    els.simulatedInboxCard.innerHTML = `
      <div>New OTP sent to <strong>${res.pendingOtp.email}</strong>:</div>
      <div class="otp-code-highlight">${res.pendingOtp.code}</div>
    `;
    els.otpFeedback.textContent = "A fresh 6-digit OTP has been generated.";
    els.otpFeedback.className = "modal-alert success";
  }
});

els.changeEmailBtn.addEventListener("click", () => {
  els.otpStepForm.classList.add("hidden");
  els.emailStepForm.classList.remove("hidden");
});

els.otpStepForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const res = store.verifyEmailOtp(els.authOtpInput.value);
  if (!res.ok) {
    els.otpFeedback.textContent = res.error;
    els.otpFeedback.className = "modal-alert error";
    return;
  }
  closeOtpModal();
  enterDashboard("marketplace");
  showFeedback(`Signed in as ${res.member.name} (${res.member.email}) with 10 starting credits.`, "success");
});

els.memberSelect.addEventListener("change", (e) => {
  store.state.activeMemberId = e.target.value;
  store.state.lastMentorCompletion = null;
  store.save();
  clearFeedback();
  renderAll();
});

els.resetBtn.addEventListener("click", () => {
  const res = store.resetDemo();
  showFeedback(res.message, "success");
  renderAll();
});

els.logoutBtn.addEventListener("click", () => {
  store.state.isAuthenticated = false;
  store.save();
  els.appView.classList.add("hidden");
  els.landingView.classList.remove("hidden");
});

els.tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    clearFeedback();
    setActiveTab(tab.dataset.tab);
  });
});

[els.searchInput, els.categoryFilter, els.levelFilter, els.sortSelect].forEach((ctrl) => {
  ctrl.addEventListener("input", renderMarketplace);
  ctrl.addEventListener("change", renderMarketplace);
});

els.ledgerSearchInput.addEventListener("input", renderWallet);

els.bookingOfferSelect.addEventListener("change", renderBookingTab);

els.confirmBookingBtn.addEventListener("click", () => {
  const res = store.bookSlot(
    els.bookingOfferSelect.value,
    els.bookingSlotSelect.value,
    els.bookingModeSelect.value
  );
  showFeedback(res.ok ? res.message : res.error, res.ok ? "success" : "error");
  renderAll();
});

els.addSlotRowBtn.addEventListener("click", () => {
  addSlotInputRow(isoFromOffset(48));
});

els.createOfferForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const slotIsoList = Array.from(document.querySelectorAll(".slot-datetime-input")).map((i) => i.value);
  const res = store.createOffer({
    title: els.offerTitle.value,
    category: els.offerCategory.value,
    level: els.offerLevel.value,
    duration: els.offerDuration.value,
    cost: els.offerCost.value,
    slotIsoList
  });
  showFeedback(res.ok ? res.message : res.error, res.ok ? "success" : "error");
  if (res.ok) {
    els.createOfferForm.reset();
    els.offerCost.value = "3";
    els.slotInputsList.innerHTML = "";
    addSlotInputRow(isoFromOffset(24));
    renderAll();
  }
});

els.profileForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const res = store.updateProfile({
    name: els.profileName.value,
    avatar: els.profileAvatar.value,
    roll: els.profileRoll.value,
    course: els.profileCourse.value,
    skills: els.profileSkills.value,
    bio: els.profileBio.value
  });
  showFeedback(res.ok ? res.message : res.error, res.ok ? "success" : "error");
  if (res.ok) renderAll();
});

els.closeChatModal.addEventListener("click", closeChat);

els.chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!activeChatBookingId) return;
  const res = store.sendMessage(activeChatBookingId, els.chatInput.value);
  if (!res.ok) {
    showFeedback(res.error, "error");
    return;
  }
  els.chatInput.value = "";
  renderChat();
  renderMySessions();
  renderMentorDesk();
});

els.callEndBtn.addEventListener("click", () => endVideoCall());

els.callMuteBtn.addEventListener("click", () => {
  callState.micOn = !callState.micOn;
  els.callMuteBtn.textContent = callState.micOn ? "Mic On" : "Mic Off";
});

els.callCameraBtn.addEventListener("click", () => {
  if (callState.cameraOn) {
    stopCameraPreview();
  } else {
    showCameraPreview();
  }
});

addSlotInputRow(isoFromOffset(24));
if (store.state.isAuthenticated) {
  els.landingView.classList.add("hidden");
  els.appView.classList.remove("hidden");
  setActiveTab(store.state.activeTab || "marketplace");
} else {
  renderAll();
}

// Landing page call-to-action buttons (extra bindings for this page build)
["landing-cta-btn", "cta-start-btn"].forEach((id) => {
  const btn = document.getElementById(id);
  if (btn) btn.addEventListener("click", openOtpModal);
});
