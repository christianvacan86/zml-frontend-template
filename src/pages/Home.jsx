import { PageHeader, SectionCard } from '../components';
import DashboardIcon from '@mui/icons-material/Dashboard';

export default function HomePage() {
  return (
    <div className="w-full flex flex-col gap-6 max-w-7xl mx-auto pb-8">
      <PageHeader
        title="Inicio"
        subtitle="Plantilla base — reemplaza este contenido con tu módulo"
      />

      <SectionCard
        headerContent={
          <div className="flex items-center gap-2">
            <DashboardIcon fontSize="small" />
            <span className="font-bold text-[14px]">Componentes disponibles</span>
          </div>
        }
        bodyClassName="p-6"
      >
        <ul className="text-[14px] text-ink-soft space-y-2 font-medium">
          <li><code className="bg-surface-input px-1.5 py-0.5 rounded text-brand font-mono">KPICard</code> — Tarjeta de indicador con borde de color e ícono</li>
          <li><code className="bg-surface-input px-1.5 py-0.5 rounded text-brand font-mono">PageHeader</code> — Cabecera de página con título, subtítulo y slot derecho</li>
          <li><code className="bg-surface-input px-1.5 py-0.5 rounded text-brand font-mono">SectionCard</code> — Contenedor blanco con barra de color configurable</li>
          <li><code className="bg-surface-input px-1.5 py-0.5 rounded text-brand font-mono">Modal</code> — Overlay modal con cabecera oscura y tamaño configurable</li>
        </ul>

        <p className="mt-6 text-[13px] text-gray-400 border-t border-ui pt-4">
          Tokens disponibles: <code className="font-mono">bg-brand</code>, <code className="font-mono">bg-surface</code>,{' '}
          <code className="font-mono">border-ui</code>, <code className="font-mono">text-ink</code>, y más — ver <code className="font-mono">src/index.css</code>.
        </p>
      </SectionCard>
    </div>
  );
}
