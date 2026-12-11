import type { BookingClinic } from "./bookingData";

/**
 * "Or call our Abuja clinic on …" under a booking calendar. It follows the
 * clinic the patient picked, so someone booking Abuja is never handed the
 * Lagos line, and the number is a tel: link so a tap on a phone dials it.
 */
export default function ClinicCallLine({
  clinic,
  className = "",
}: {
  clinic: BookingClinic;
  className?: string;
}) {
  return (
    <p className={`text-[12px] text-[#8a857e] ${className}`}>
      Or call our {clinic.city} clinic on{" "}
      <a
        href={`tel:${clinic.phoneTel}`}
        className="whitespace-nowrap font-semibold text-[var(--color-clinic-teal)] underline-offset-2 hover:text-[var(--color-clinic-teal-dark)] hover:underline"
      >
        {clinic.phoneDisplay}
      </a>
    </p>
  );
}
