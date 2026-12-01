type DurumSatiriProps = {
    baslik: string;
    aciklama: string;
};

export default function DurumSatiri({ baslik, aciklama }: DurumSatiriProps) {
  return (
    <li className="flex items-start gap-3 py-4">
      <span className="mt-2 size-2.5 shrink-0 rounded-full bg-sinyal" aria-hidden="true" />
      <div>
        <p className="font-medium">{baslik}</p>
        <p className="text-sm text-murekkep/60">{aciklama}</p>
      </div>
    </li>
  );
}