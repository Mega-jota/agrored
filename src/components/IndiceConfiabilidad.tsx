interface Props {
  indice: number;
  total: number;
  size?: "sm" | "md" | "lg";
}

export default function IndiceConfiabilidad({
  indice,
  total,
  size = "md",
}: Props) {
  const porcentaje = (indice / 5) * 100;

  const colorBarra =
    indice >= 4
      ? "bg-verde-claro"
      : indice >= 3
        ? "bg-tierra-claro"
        : indice >= 2
          ? "bg-orange-400"
          : "bg-red-400";

  const sizeClasses = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  };

  const barHeight = {
    sm: "h-1.5",
    md: "h-2",
    lg: "h-3",
  };

  if (total === 0) {
    return (
      <div className={`${sizeClasses[size]} text-gray-400`}>
        <div className="flex items-center gap-1">
          <span className="text-gray-300">★</span>
          <span>Sin calificaciones</span>
        </div>
      </div>
    );
  }

  return (
    <div className={sizeClasses[size]}>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1">
          <span className="text-tierra-claro font-bold">
            {indice.toFixed(1)}
          </span>
          <span className="text-tierra-claro">★</span>
        </div>
        <div className={`flex-1 bg-gray-200 rounded-full ${barHeight[size]}`}>
          <div
            className={`${colorBarra} ${barHeight[size]} rounded-full transition-all`}
            style={{ width: `${porcentaje}%` }}
          />
        </div>
        <span className="text-gray-500">({total})</span>
      </div>
    </div>
  );
}
