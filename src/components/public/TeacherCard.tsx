import { Photo } from "@/components/ui/Photo";
import type { Teacher } from "@/content/teachers";
import { cn } from "@/lib/utils";

export function TeacherCard({ teacher, className, priority }: { teacher: Teacher; className?: string; priority?: boolean }) {
  return (
    <figure className={cn("group", className)}>
      <div className="photo-zoom relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sage-light shadow-soft sm:aspect-[3/4] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-lift">
        <Photo id={teacher.photoId} sizes="(min-width:1024px) 22rem, 80vw" priority={priority} position="center 20%" />
        <div aria-hidden className="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-forest/10" />
      </div>
      <figcaption className="mt-5">
        <p className="font-heading text-lg font-bold text-forest">{teacher.name}</p>
        <p className="mt-0.5 flex items-center gap-2 text-sm font-medium text-gold-deep">
          <span aria-hidden className="h-px w-6 bg-gold" />
          {teacher.role}
        </p>
      </figcaption>
    </figure>
  );
}
