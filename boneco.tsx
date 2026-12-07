import React from 'react';

/**
 * Boneco stick cabeçudo (SVG).
 *
 * Cada parte é um <g> separado, com seu próprio pivô de rotação:
 *  - cabeça  -> gira em volta do pescoço
 *  - braços  -> giram em volta dos ombros
 *  - pernas  -> giram em volta do quadril
 *
 * Os ângulos são em graus. Em todos os membros 0° = reto pra baixo
 * e ângulo positivo = gira no sentido horário (na tela).
 * "Esq"/"Dir" = lado da TELA (esquerda/direita de quem olha).
 */

export type BonecoProps = {
  width?: number;
  rotCabeca?: number;
  rotBracoEsq?: number;
  rotBracoDir?: number;
  rotPernaEsq?: number;
  rotPernaDir?: number;
  corLinha?: string;
  corCabeca?: string;
};

// ---- Medidas (coordenadas do viewBox 400 x 660) ----
const CENTRO_X = 200;
const CABECA = {cx: 200, cy: 150, r: 120};
const PESCOCO_Y = CABECA.cy + CABECA.r; // 270
const OMBRO_Y = 305;
const QUADRIL_Y = 450;
const COMPR_BRACO = 150;
const COMPR_PERNA = 195;
const LINHA = 6; // espessura do palito
const CONTORNO_CABECA = 3; // contorno fino

type MembroProps = {
  pivoX: number;
  pivoY: number;
  comprimento: number;
  rotacao: number;
  cor: string;
  id: string;
};

// Um membro = linha reta saindo do pivô pra baixo, rotacionada em volta dele
const Membro: React.FC<MembroProps> = ({pivoX, pivoY, comprimento, rotacao, cor, id}) => (
  <g id={id} transform={`rotate(${rotacao} ${pivoX} ${pivoY})`}>
    <line
      x1={pivoX}
      y1={pivoY}
      x2={pivoX}
      y2={pivoY + comprimento}
      stroke={cor}
      strokeWidth={LINHA}
      strokeLinecap="round"
    />
  </g>
);

export const Boneco: React.FC<BonecoProps> = ({
  width = 400,
  rotCabeca = 0,
  rotBracoEsq = 25,
  rotBracoDir = -25,
  rotPernaEsq = 10,
  rotPernaDir = -10,
  corLinha = '#000000',
  corCabeca = '#ffffff',
}) => {
  return (
    <svg
      width={width}
      viewBox="0 0 400 660"
      xmlns="http://www.w3.org/2000/svg"
      style={{overflow: 'visible'}}
    >
      {/* PERNAS (atrás do tronco) */}
      <Membro
        id="perna-esq"
        pivoX={CENTRO_X}
        pivoY={QUADRIL_Y}
        comprimento={COMPR_PERNA}
        rotacao={rotPernaEsq}
        cor={corLinha}
      />
      <Membro
        id="perna-dir"
        pivoX={CENTRO_X}
        pivoY={QUADRIL_Y}
        comprimento={COMPR_PERNA}
        rotacao={rotPernaDir}
        cor={corLinha}
      />

      {/* TRONCO */}
      <g id="tronco">
        <line
          x1={CENTRO_X}
          y1={PESCOCO_Y}
          x2={CENTRO_X}
          y2={QUADRIL_Y}
          stroke={corLinha}
          strokeWidth={LINHA}
          strokeLinecap="round"
        />
      </g>

      {/* BRAÇOS */}
      <Membro
        id="braco-esq"
        pivoX={CENTRO_X}
        pivoY={OMBRO_Y}
        comprimento={COMPR_BRACO}
        rotacao={rotBracoEsq}
        cor={corLinha}
      />
      <Membro
        id="braco-dir"
        pivoX={CENTRO_X}
        pivoY={OMBRO_Y}
        comprimento={COMPR_BRACO}
        rotacao={rotBracoDir}
        cor={corLinha}
      />

      {/* CABEÇA (por cima de tudo, pivô no pescoço) */}
      <g id="cabeca" transform={`rotate(${rotCabeca} ${CENTRO_X} ${PESCOCO_Y})`}>
        <circle
          cx={CABECA.cx}
          cy={CABECA.cy}
          r={CABECA.r}
          fill={corCabeca}
          stroke={corLinha}
          strokeWidth={CONTORNO_CABECA}
        />
        {/* olhos (sem boca) */}
        <circle cx={160} cy={145} r={8} fill={corLinha} />
        <circle cx={240} cy={145} r={8} fill={corLinha} />
      </g>
    </svg>
  );
};
