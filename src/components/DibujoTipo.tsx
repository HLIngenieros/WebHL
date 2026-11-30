// Sello de cada tipo de proyecto (maqueta del plan V, 30-nov): la misma planta (torre, silo, banda y horno) en tres
// momentos. Nueva: dibujada entera sobre sus estacas. Ampliación: la planta en gris y el módulo nuevo en naranja.
// Repotenciación: la planta en gris y el horno modernizado en naranja con su giro. Sin estado: Astro lo compila a
// HTML y el explorador (Preact) lo reutiliza en las placas. Con `trazo`, revela.ts lo dibuja al entrar en pantalla.

export type TipoProyecto = 'nueva' | 'ampliacion' | 'repotenciacion';

const PLANTA = [
  'M40 140V40h34v100M40 70h34M40 100h34M57 40V24',
  'M110 140V78c0-8 30-8 30 0v62',
  'M74 52 110 82M78 58 110 86',
  'M170 112l100 12v14l-100-12zM190 126v14M240 132v8',
];

const MARCA: Record<TipoProyecto, string[]> = {
  nueva: [],
  ampliacion: ['M150 140V84c0-7 24-7 24 0v56', 'M140 96l10 6M140 100l10 6', 'M174 100h18v40'],
  repotenciacion: ['M170 112l100 12v14l-100-12z', 'M206 94a22 22 0 1 1 30 4M236 98l2-8-8 1'],
};

interface Props { tipo: TipoProyecto; trazo?: boolean; clase?: string }

export default function DibujoTipo({ tipo, trazo = false, clase }: Props) {
  const nueva = tipo === 'nueva';
  return (
    <svg viewBox="0 0 300 160" className={`dibujo-tipo${trazo ? ' trazo' : ''}${clase ? ` ${clase}` : ''}`} aria-hidden="true" focusable="false">
      <path className="dt-piso" d="M0 140H300" />
      <g className={nueva ? 'dt-base' : 'dt-base dt-tenue'}>
        {PLANTA.map((d, i) => <path key={d} className="t" style={nueva ? `--i:${i}` : undefined} d={d} />)}
      </g>
      {nueva && <path className="dt-estacas" d="M20 140v8M150 140v8M285 140v8M20 152h265" />}
      {MARCA[tipo].length > 0 && (
        <g className="dt-marca">
          {MARCA[tipo].map((d, i) => <path key={d} className="t" style={`--i:${i + 2}`} d={d} />)}
        </g>
      )}
    </svg>
  );
}
