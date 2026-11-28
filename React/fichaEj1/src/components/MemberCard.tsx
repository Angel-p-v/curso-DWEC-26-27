import type { MemberCardProps } from "../types/Member";
import Avatar from "./Avatar";

function MemberCard({ member }: MemberCardProps) {
  return (
    <article className="rounded-xl bg-white p-5">
      <div className="flex items-center gap-4">
        <Avatar nombre={member.name} />

        <div>
          <h3 className="text-lg font-bold text-slate-900">{member.name}</h3>
          <p className="text-sm text-slate-500">
            Nivel {member.level} · Pista {member.court}
          </p>

          {member.paid ? (
            <p className="mt-2 inline-block w-fit rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
              Al día
            </p>
          ) : (
            <p className="mt-2 inline-block w-fit rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
              Pendiente
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 flex gap-6">
        <div>
          <p className="text-xs text-slate-400">Partidos jugados</p>
          <p className="text-2xl font-bold text-indigo-600">{member.matches}</p>
        </div>
        <div>
          <p className="text-xs text-slate-400">Soci@ desde</p>
          <p className="text-2xl font-bold text-indigo-600">{member.since}</p>
        </div>
      </div>
    </article>
  );
}

export default MemberCard;
