import { useId } from "react";

/* Telas de exemplo do topo. Tamanhos em `em` para escalar com a moldura. */

function Pizza({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className}>
      <ellipse cx="106" cy="110" rx="92" ry="90" fill="#0d3b36" />
      <circle cx="100" cy="100" r="92" fill="#fff" />
      <circle cx="100" cy="100" r="80" fill="#c9782f" />
      <circle cx="98" cy="98" r="77" fill="#e9a74f" />
      <circle cx="100" cy="100" r="66" fill="#cf3d22" />
      <path
        d="M52 78c18-26 40-10 54-22s36 4 42 24-4 34 2 48-26 28-44 26-36 8-50-14-14-44-4-62z"
        fill="#ffd978"
      />
      <g fill="#fff6dc">
        <circle cx="78" cy="84" r="13" />
        <circle cx="122" cy="76" r="11" />
        <circle cx="128" cy="124" r="14" />
        <circle cx="84" cy="130" r="11" />
      </g>
      <g fill="#d8412a">
        <circle cx="102" cy="102" r="10" />
        <circle cx="142" cy="98" r="8" />
        <circle cx="64" cy="108" r="8" />
        <circle cx="104" cy="146" r="7" />
      </g>
      <g fill="#2f7d3b">
        <path d="M88 104c-14-12-6-22 2-26 6 8 8 18-2 26z" />
        <path d="M112 118c4-16 16-14 24-8-4 10-12 16-24 8z" />
        <path d="M106 66c-10 2-14-6-12-14 8 0 14 4 12 14z" />
      </g>
      <g stroke="#a9581f" strokeWidth="2.5">
        <path d="M100 20v160M31 60l138 80M31 140l138-80" />
      </g>
    </svg>
  );
}

function Pasta({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className}>
      <circle cx="50" cy="50" r="46" fill="#fff" />
      <circle cx="50" cy="50" r="35" fill="#eee3d3" />
      <g fill="none" stroke="#eab04a" strokeWidth="6" strokeLinecap="round">
        <path d="M25 52c4-26 46-26 50 0s-42 28-42 4 30-20 30-2-18 14-18 2" />
        <path d="M30 66c12 12 32 10 40-4" />
      </g>
      <path
        d="M36 44c8-12 24-10 28 2s-10 14-16 12-18-2-12-14z"
        fill="#c93a22"
      />
      <path d="M50 40c-6-8 2-14 8-14 2 8 0 14-8 14z" fill="#2f7d3b" />
    </svg>
  );
}

function Drink({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className}>
      <circle cx="50" cy="50" r="46" fill="#ffd3a8" />
      <path d="M32 24h36l-5 58H37z" fill="#fff" />
      <path d="M34 38h32l-4 40H38z" fill="#f0642f" />
      <path d="M56 38l8-24" stroke="#0d3b36" strokeWidth="4" />
      <circle cx="68" cy="32" r="12" fill="#ffb02e" />
      <circle cx="68" cy="32" r="8" fill="#ffd978" />
    </svg>
  );
}

const dishes = [
  {
    name: "Margherita",
    note: "Tomate, muçarela e manjericão",
    price: "R$ 49",
    Art: Pizza,
  },
  {
    name: "Espaguete ao sugo",
    note: "Molho da casa",
    price: "R$ 38",
    Art: Pasta,
  },
  {
    name: "Soda de laranja",
    note: "Copo de 400 ml",
    price: "R$ 14",
    Art: Drink,
  },
];

export function MenuDesktop() {
  return (
    <div className="flex h-full flex-col bg-[#14564e] text-white">
      <div className="flex justify-between px-[2em] py-[1.4em]">
        <b className="font-heading text-[1.5em]">Cantina Aurora</b>
        <span>Pizzas &nbsp; Massas &nbsp; Bebidas</span>
      </div>
      <div className="relative flex-1 px-[2em]">
        <p className="mt-[0.6em] w-[6.6em] font-heading text-[3.3em] leading-none font-bold">
          Hoje tem forno a lenha
        </p>
        <span className="mt-[1.6em] inline-block rounded-[0.6em] bg-[#ffd978] px-[1.2em] py-[0.7em] font-bold text-[#14322e]">
          Ver cardápio
        </span>
        <Pizza className="absolute -top-[1em] right-[-6em] w-[25em]" />
      </div>
      <div className="relative flex gap-[2em] bg-white px-[2em] py-[1.3em] pr-[13em] text-[#14322e]">
        {dishes.slice(0, 2).map((d) => (
          <div key={d.name} className="flex flex-1 items-center gap-[0.8em]">
            <d.Art className="w-[4em] shrink-0" />
            <span>
              <b className="block">{d.name}</b>
              {d.price}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MenuPhone() {
  return (
    <div className="flex h-full flex-col bg-white text-[#14322e]">
      <div className="bg-[#14564e] px-[1em] pt-[1.6em] pb-[1em] text-white">
        <b className="font-heading text-[1.4em]">Cardápio</b>
      </div>
      <div className="flex flex-1 flex-col justify-evenly px-[1em]">
        {dishes.map((d) => (
          <div key={d.name} className="flex items-center gap-[0.7em]">
            <d.Art className="w-[3.8em] shrink-0" />
            <span>
              <b className="block">{d.name}</b>
              {d.price}
            </span>
          </div>
        ))}
      </div>
      <div className="m-[0.8em] rounded-[0.6em] bg-[#ffd978] py-[0.8em] text-center font-bold">
        Fazer pedido
      </div>
    </div>
  );
}

function House({
  className,
  viewBox = "0 0 400 220",
}: {
  className?: string;
  viewBox?: string;
}) {
  const id = useId();
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="xMidYMax slice"
      className={className}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5fb4e6" />
          <stop offset="1" stopColor="#ffe3c2" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill={`url(#${id})`} />
      <circle cx="78" cy="62" r="22" fill="#fff4d6" />
      <path d="M0 150c60-40 120-34 180-10s150-40 220-6v86H0z" fill="#8fc3b0" />
      <path d="M0 184h400v36H0z" fill="#4f8f5b" />
      {/* volume térreo, pavimento em balanço e sombra */}
      <path d="M150 128h170v60H150z" fill="#d9c7b4" />
      <path d="M110 76h190v54H110z" fill="#fff" />
      <path d="M300 76h34v54h-34z" fill="#d5dce6" />
      <path d="M150 130h170v10H150z" fill="#a48f7c" />
      <path d="M104 70h236v8H104z" fill="#3a2b2b" />
      <path d="M124 88h78v34h-78z" fill="#2d5d7c" />
      <path d="M124 122l34-34h20l-34 34z" fill="#5f93b1" />
      <path d="M216 88h66v34h-66z" fill="#ffcf7a" />
      <path d="M249 88v34" stroke="#3a2b2b" strokeWidth="3" />
      <path d="M168 146h72v42h-72z" fill="#ffcf7a" />
      <path d="M204 146v42" stroke="#3a2b2b" strokeWidth="3" />
      <path d="M262 144h30v44h-30z" fill="#8a4a2b" />
      <path d="M60 188h84l16 14H40z" fill="#4cc3d9" />
      <g fill="none" stroke="#2f6b43" strokeWidth="7" strokeLinecap="round">
        <path d="M362 96c-14-14-30-10-36 2M362 96c14-14 28-8 34 4M362 96c-8-18-22-22-32-18M362 96c6-18 18-22 30-18" />
      </g>
      <path d="M359 96h6l4 94h-10z" fill="#7a5337" />
    </svg>
  );
}

export function HomesDesktop() {
  return (
    <div className="flex h-full flex-col bg-white text-[#1d2433]">
      <div className="flex justify-between px-[2em] py-[1.1em]">
        <b className="font-heading text-[1.5em]">Casa Praia Imóveis</b>
        <span>Comprar &nbsp; Alugar</span>
      </div>
      <div className="relative h-[47%]">
        <House viewBox="0 58 400 150" className="h-full w-full" />
        <div className="absolute right-[11em] -bottom-[1.8em] left-[2em] flex items-center justify-between rounded-[0.8em] bg-white p-[1em] shadow-lg">
          <span>
            <b className="block">Bairro</b>Jardim do Mar
          </span>
          <span>
            <b className="block">Quartos</b>3 ou mais
          </span>
          <span>
            <b className="block">Até</b>R$ 900 mil
          </span>
          <span className="rounded-[0.6em] bg-[#b3431c] px-[1.4em] py-[0.8em] font-bold text-white">
            Buscar
          </span>
        </div>
      </div>
      <div className="flex-1 px-[2em] pt-[3.4em]">
        <b className="font-heading text-[1.8em]">Casa com piscina</b>
        <p className="mt-[0.4em]">3 quartos, 2 vagas, 180 m²</p>
        <b className="mt-[0.5em] block font-heading text-[1.8em] text-[#b3431c]">
          R$ 840.000
        </b>
      </div>
    </div>
  );
}

export function HomesPhone() {
  return (
    <div className="flex h-full flex-col bg-white text-[#1d2433]">
      <House className="h-[42%] w-full" />
      <div className="flex-1 p-[1em]">
        <b className="block font-heading text-[1.4em]">Casa com piscina</b>
        <p className="mt-[0.4em]">Jardim do Mar</p>
        <b className="mt-[0.6em] block font-heading text-[1.4em] text-[#b3431c]">
          R$ 840.000
        </b>
        <p className="mt-[0.6em]">3 quartos, 180 m²</p>
      </div>
      <div className="m-[0.8em] rounded-[0.6em] bg-[#b3431c] py-[0.8em] text-center font-bold text-white">
        Agendar visita
      </div>
    </div>
  );
}

const week = [
  ["seg", 18],
  ["ter", 24],
  ["qua", 21],
  ["qui", 32],
  ["sex", 46],
  ["sáb", 58],
  ["dom", 41],
] as const;
const total = week.reduce((sum, [, n]) => sum + n, 0);

function Bars() {
  return (
    <div className="flex h-full items-end gap-[0.8em]">
      {week.map(([day, n]) => (
        <div
          key={day}
          className="flex h-full flex-1 flex-col justify-end text-center"
        >
          <b>{n}</b>
          <i
            className={`mt-[0.3em] rounded-t-[0.3em] ${n === 58 ? "bg-brand" : "bg-[#a9bdff]"}`}
            style={{ height: `${(n / 58) * 74}%` }}
          />
          <span className="mt-[0.4em]">{day}</span>
        </div>
      ))}
    </div>
  );
}

export function DashboardDesktop() {
  return (
    <div className="flex h-full bg-white text-ink">
      <div className="flex w-[22%] flex-col gap-[1.5em] bg-tint p-[1.6em]">
        <b className="font-heading text-[1.4em]">Gestão</b>
        <b>Pedidos</b>
        <span>Clientes</span>
        <span>Produtos</span>
        <span>Financeiro</span>
      </div>
      <div className="flex flex-1 flex-col p-[1.8em]">
        <span>Pedidos na semana</span>
        <b className="font-heading text-[4em] leading-none">{total}</b>
        <div className="mt-[1.4em] h-[42%] pr-[9em]">
          <Bars />
        </div>
        <div className="mt-[1.8em] flex flex-col gap-[0.9em] pr-[11em]">
          {["Pedido 1042, em preparo", "Pedido 1041, entregue"].map((row) => (
            <span key={row} className="border-t pt-[0.9em]">
              {row}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DashboardPhone() {
  return (
    <div className="flex h-full flex-col bg-white p-[1em] pt-[1.8em] text-ink">
      <span>Sábado</span>
      <b className="font-heading text-[3.6em] leading-none">58</b>
      <span>pedidos</span>
      <div className="mt-[1.4em] flex flex-1 flex-col gap-[0.7em]">
        {["1042", "1041", "1040"].map((n, i) => (
          <div
            key={n}
            className={`rounded-[0.6em] p-[0.8em] ${i ? "bg-muted" : "bg-tint"}`}
          >
            <b className="block">Pedido {n}</b>
            {i ? "Entregue" : "Em preparo"}
          </div>
        ))}
      </div>
    </div>
  );
}
