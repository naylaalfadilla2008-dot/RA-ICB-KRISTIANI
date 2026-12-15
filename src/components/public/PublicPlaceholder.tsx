import { PageHero } from "./PageHero";
import { StageNote } from "./StageNote";
import type { Crumb } from "@/components/ui/Breadcrumb";

export function PublicPlaceholder({
  title,
  eyebrow,
  description,
  crumbs,
  stage,
  note,
}: {
  title: string;
  eyebrow?: string;
  description?: string;
  crumbs: Crumb[];
  stage: number;
  note?: React.ReactNode;
}) {
  return (
    <>
      <PageHero title={title} eyebrow={eyebrow} description={description} crumbs={crumbs} />
      <StageNote stage={stage}>{note}</StageNote>
    </>
  );
}
