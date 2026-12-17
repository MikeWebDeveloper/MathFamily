import Link from "next/link";
import { TEESSIDE_PARKING_NOTICE, TEESSIDE_PARKING_SLUG, TEESSIDE_PARKING_URL } from "@/lib/unpublished-parking";

export function UnpublishedParkingGuide({ days }: { days?: number }) {
  return (
    <article className="space-y-5">
      <h1 className="text-3xl font-bold text-ink">
        {days ? `${days}-day parking at Teesside International` : "Teesside International airport parking"}
      </h1>
      <p>{TEESSIDE_PARKING_NOTICE}</p>
      <p>
        <a className="font-medium text-accent-strong underline underline-offset-4" href={TEESSIDE_PARKING_URL}>
          Official Teesside Airport parking and booking
        </a>
      </p>
      <p>
        <Link className="font-medium text-accent-strong underline underline-offset-4" href={`/drop-off-charges/${TEESSIDE_PARKING_SLUG}`}>
          See verified short-stay and drop-off options
        </Link>
      </p>
    </article>
  );
}
