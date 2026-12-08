import Link from "next/link";

export default function LegalNote() {
  return (
    <p className="fine legal-note">
      Requests follow our{" "}
      <Link href="/terms" prefetch={false}>
        terms and conditions
      </Link>{" "}
      and{" "}
      <Link href="/privacy" prefetch={false}>
        privacy policy
      </Link>
      .
    </p>
  );
}
