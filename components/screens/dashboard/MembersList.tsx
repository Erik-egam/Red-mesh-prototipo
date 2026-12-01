"use client";

type Member = {
  name: string;
  status: string;
  avatarColor: string;
  avatarText: string;
  online: boolean;
};

const MEMBERS: Member[] = [
  { name: "Sarah (Tú)", status: "En casa", avatarColor: "bg-tertiary", avatarText: "SJ", online: true },
  { name: "Carlos", status: "1.2 km • Móvil", avatarColor: "bg-primary", avatarText: "CM", online: true },
  { name: "Elena", status: "350m • Segura", avatarColor: "bg-tertiary", avatarText: "ER", online: true },
  { name: "Mateo", status: "Escuela", avatarColor: "bg-tertiary", avatarText: "MM", online: true },
];

export default function MembersList() {
  return (
    <section className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="material-symbols text-[18px] text-primary">diversity_3</span>
          <h3 className="font-semibold text-sm text-on-surface">Red Cercana</h3>
        </div>
        <span className="text-[10px] font-mono text-on-surface-variant uppercase">4 de 5 en línea</span>
      </div>
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {MEMBERS.map((m) => (
          <div key={m.name} className="flex flex-col items-center bg-surface-container rounded-xl p-2 min-w-[96px] text-center shadow-sm shrink-0">
            <div className="relative mb-1.5">
              <div className={`${m.avatarColor} flex items-center justify-center text-on-primary font-mono font-bold text-xs w-12 h-12 rounded-full`}>
                {m.avatarText}
              </div>
              <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-surface-container ${m.online ? "bg-tertiary" : "bg-primary"}`} />
            </div>
            <p className="text-[12px] text-on-surface font-semibold truncate w-full">{m.name}</p>
            <span className={`text-[10px] font-mono text-on-surface-variant mt-0.5 truncate w-full ${m.online ? "text-tertiary" : "text-on-surface-variant"}`}>
              {m.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
