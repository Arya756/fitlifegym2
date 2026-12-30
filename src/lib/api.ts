/**
 * Backend seam for the free day-pass form.
 *
 * The UI calls `submitBooking()` and waits for it to resolve. Right now it
 * only simulates a network round-trip — nothing is stored or sent anywhere.
 *
 * TODO(backend): replace the body with a real request, e.g.
 *
 *   const res = await fetch("/api/day-pass", {
 *     method: "POST",
 *     headers: { "Content-Type": "application/json" },
 *     body: JSON.stringify(request),
 *   });
 *   if (!res.ok) throw new Error("Booking failed");
 *   return res.json();
 *
 * Throwing from here shows the form's error state automatically.
 */

export type BookingRequest = {
  name: string;
  phone: string;
  email: string | null;
  /** YYYY-MM-DD, India time */
  date: string;
  session: "Full Day" | "Morning" | "Evening";
  /** "floor" for open gym, otherwise a class id from data/gym.ts */
  activity: string;
  ageGroup: "18+" | "16-17";
  parentalConsent: boolean;
  fitToExercise: boolean;
};

export async function submitBooking(request: BookingRequest): Promise<{ ok: true }> {
  void request;
  await new Promise((resolve) => setTimeout(resolve, 900));
  return { ok: true };
}
