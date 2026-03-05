import Link from "next/link";

type Personaje = {
  id: number;
  name: string;        
  gender: string;
  wand: string;
  wood: string;
  image: string;
  length: number; 
}  

export default function CardPersonaje({ item }: { item: Personaje }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      {item.image && (<img
          src={item.image}
          alt={item.name}
          className="mb-3 h-40 w-full rounded-lg object-cover"
        />
      )}

      <h3 className="text-lg font-semibold text-slate-900">{item.name}</h3>

      {item.name && (
        <p className="mt-1 line-clamp-2 text-sm text-slate-600">
          {item.name}
        </p>
      )}
      
      {item.wand && (
        <p className="mt-1 line-clamp-2 text-sm text-slate-600">
          {item.wand[1]}
        </p>
      )}

       {item.wand && (
        <p className="mt-1 line-clamp-2 text-sm text-slate-600">
          {item.wand[0]}
        </p>
      )}
      {item.wand && (
        <p className="mt-1 line-clamp-2 text-sm text-slate-600">
          {item.wand[2]}
        </p>
      )}


        <Link
          href={`/items/${item.id}`} 
          className="text-sm font-semibold text-blue-600 hover:underline"
        >
          Ver →
        </Link>
    </article>
  );
}