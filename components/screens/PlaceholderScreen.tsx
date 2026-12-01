"use client";

type PlaceholderScreenProps = {
  title: string;
  icon: string;
};

export default function PlaceholderScreen({ title, icon }: PlaceholderScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full pt-20 text-center px-4">
      <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center text-primary mb-4">
        <span className="material-symbols-outlined text-[32px]">{icon}</span>
      </div>
      <h3 className="text-lg font-semibold text-on-surface mb-2">{title}</h3>
      <p className="text-sm text-on-surface-variant max-w-xs">
        Esta sección se está implementando. Próximamente con funcionalidad completa.
      </p>
    </div>
  );
}
