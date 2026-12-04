import type { Leader } from '@workspace/content/schemas';

interface LeadershipCardProps {
  member: Leader;
}

function initials(name: string): string {
  return name
    .split(' ')
    .filter((part) => /^[A-Za-z]/.test(part))
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function LeadershipCard({ member }: LeadershipCardProps) {
  return (
    <article
      className="premium-surface premium-outline rounded-2xl p-7 h-full transition-transform duration-300 hover:-translate-y-1"
      aria-labelledby={`leader-${member.slug}`}
    >
      <div
        className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center mb-5"
        aria-hidden="true"
      >
        <span className="font-display font-bold text-primary text-lg tracking-tight">
          {initials(member.name)}
        </span>
      </div>
      <h3
        id={`leader-${member.slug}`}
        className="font-display font-semibold text-lg tracking-tight text-foreground"
      >
        {member.name}
      </h3>
      <p className="text-sm text-primary font-semibold mb-4 mt-1">
        {member.role}
      </p>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {member.bio}
      </p>
    </article>
  );
}
