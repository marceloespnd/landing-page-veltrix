/* Exemplos de landing page, modernização, chatbot e materiais publicitários. */

function Cake({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className}>
      <ellipse cx="100" cy="178" rx="92" ry="14" fill="#e58fa0" />
      <path d="M84 168h32l10 14H74z" fill="#fff" />
      <ellipse cx="100" cy="164" rx="86" ry="12" fill="#fff" />
      <path d="M36 96h128v60c0 14-128 14-128 0z" fill="#fff4e6" />
      <path d="M136 96h28v60c0 5-12 8-28 9z" fill="#f3d9c0" />
      <path d="M36 122c30 9 98 9 128 0v12c-30 9-98 9-128 0z" fill="#d8455f" />
      <path
        d="M36 92c0-20 128-20 128 0v14c0 12-12 12-12 0 0 22-18 22-18 4 0 14-16 14-16 0 0 24-20 24-20 2 0 14-18 14-18 0 0 20-18 20-18 0-2 12-26 8-26-6z"
        fill="#8a2f45"
      />
      <ellipse cx="100" cy="90" rx="64" ry="13" fill="#a53d55" />
      <g fill="#e32f45">
        <circle cx="66" cy="78" r="13" />
        <circle cx="100" cy="72" r="15" />
        <circle cx="134" cy="78" r="13" />
      </g>
      <g fill="#ff8d99">
        <circle cx="62" cy="74" r="4" />
        <circle cx="95" cy="67" r="5" />
        <circle cx="130" cy="74" r="4" />
      </g>
      <path
        d="M100 58c2-14 10-20 20-22M66 66c0-10 4-16 12-20M134 66c2-8 6-12 12-14"
        fill="none"
        stroke="#4c8a3f"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LandingDesktop() {
  return (
    <div className="flex h-full flex-col bg-[#ffd3da] text-[#4d1224]">
      <b className="px-[1.4em] pt-[1em] font-heading text-[1.5em]">
        Doce Ofício
      </b>
      <div className="relative flex-1 px-[2em]">
        <p className="mt-[0.7em] w-[7em] font-heading text-[2.7em] leading-none font-bold">
          Aprenda a fazer bolos que vendem
        </p>
        <p className="mt-[1.1em] w-[16em] text-[1.1em]">
          Curso presencial de confeitaria em um fim de semana.
        </p>
        <span className="mt-[1.3em] inline-block rounded-[0.6em] bg-[#4d1224] px-[1.2em] py-[0.7em] font-bold text-white">
          Garantir minha vaga
        </span>
        <Cake className="absolute top-[-2em] right-[5.5em] w-[17em]" />
      </div>
      <div className="flex gap-[3em] bg-white px-[2em] py-[1.4em]">
        <b>2 dias de aula</b>
        <b>12 vagas</b>
        <b>Material incluso</b>
      </div>
    </div>
  );
}

export function LandingPhone() {
  return (
    <div className="flex h-full flex-col bg-[#ffd3da] px-[1em] pt-[1.8em] text-[#4d1224]">
      <b className="font-heading text-[1.8em] leading-none">
        Aprenda a fazer bolos que vendem
      </b>
      <Cake className="mx-auto my-auto w-[10em]" />
      <b className="text-center">12 vagas</b>
      <div className="my-[0.8em] rounded-[0.6em] bg-[#4d1224] py-[0.8em] text-center font-bold text-white">
        Garantir vaga
      </div>
    </div>
  );
}

function Car({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 100" className={className}>
      <ellipse cx="110" cy="88" rx="104" ry="7" fill="#000" opacity=".25" />
      <path
        d="M10 62c0-12 8-16 34-19 14-18 28-27 60-27 30 0 44 8 62 27 28 3 44 8 44 24v10c0 4-3 6-7 6H18c-5 0-8-3-8-8z"
        fill="#ffc21a"
      />
      <path d="M10 64h200v13c0 4-3 6-7 6H18c-5 0-8-3-8-8z" fill="#e09b00" />
      <path
        d="M58 43c10-13 20-18 42-18v18zM107 25c22 0 32 6 44 18h-44z"
        fill="#22374a"
      />
      <path d="M70 43l16-17h8L78 43zM116 43l8-17 8 2-7 15z" fill="#54738d" />
      <path d="M196 52c8 1 13 4 14 9h-13z" fill="#fff6d8" />
      <g fill="#15191e">
        <circle cx="54" cy="80" r="17" />
        <circle cx="166" cy="80" r="17" />
      </g>
      <g fill="#cfd6dc">
        <circle cx="54" cy="80" r="8" />
        <circle cx="166" cy="80" r="8" />
      </g>
    </svg>
  );
}

export function RedesignDesktop() {
  return (
    <div className="flex h-full">
      {/* O site antigo é feio de propósito. */}
      <div className="flex w-[38%] flex-col bg-[#c9c9c9] font-serif text-[#111]">
        <b className="bg-white px-[1em] py-[0.8em] font-sans">Antes</b>
        <div className="m-[0.8em] flex-1 border-2 border-[#7d7d7d] bg-[#f4f0d8] p-[0.8em] text-center">
          <b className="block bg-[#1c1c8c] py-[0.4em] text-[1.2em] text-[#ffff66]">
            OFICINA MOURA
          </b>
          <p className="mt-[0.8em] text-[#b00000]">
            *** Bem-vindo ao nosso site ***
          </p>
          <p className="mt-[0.8em] text-[#0000c0] underline">
            Home | Empresa | Fotos | Contato
          </p>
          <Car className="mx-auto mt-[1em] w-[8em] opacity-60 grayscale" />
          <p className="mt-[1em] text-left">
            Somos uma oficina mecânica com serviços de motor, freio, suspensão,
            elétrica, troca de óleo, alinhamento e balanceamento.
          </p>
          <p className="mt-[0.8em] text-[#0000c0] underline">Clique aqui</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col bg-[#1d2329] text-white">
        <b className="bg-[#ffc21a] px-[1.4em] py-[0.8em] text-[#1d2329]">
          Depois
        </b>
        <div className="relative flex-1 p-[1.6em]">
          <b className="font-heading text-[1.4em]">Oficina Moura</b>
          <p className="mt-[0.6em] w-[7em] font-heading text-[3em] leading-none font-bold">
            Seu carro pronto no prazo
          </p>
          <span className="mt-[1.3em] inline-block rounded-[0.6em] bg-[#ffc21a] px-[1.2em] py-[0.7em] font-bold text-[#1d2329]">
            Agendar revisão
          </span>
          <Car className="absolute bottom-[1.2em] left-[1em] w-[16em]" />
        </div>
      </div>
    </div>
  );
}

export function RedesignPhone() {
  return (
    <div className="flex h-full flex-col bg-[#1d2329] px-[1em] pt-[1.8em] text-white">
      <b className="font-heading text-[1.1em]">Oficina Moura</b>
      <b className="mt-[0.6em] font-heading text-[1.8em] leading-none">
        Seu carro pronto no prazo
      </b>
      <Car className="my-auto w-full" />
      {["Revisão", "Freios", "Troca de óleo"].map((s) => (
        <span key={s} className="border-t border-white/25 py-[0.5em]">
          {s}
        </span>
      ))}
      <div className="mt-[0.4em] mb-[0.8em] rounded-[0.6em] bg-[#ffc21a] py-[0.8em] text-center font-bold text-[#1d2329]">
        Agendar
      </div>
    </div>
  );
}

function Dog({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className}>
      <path d="M38 200c0-44 24-66 62-66s62 22 62 66z" fill="#c98548" />
      <path d="M76 200c0-30 8-48 24-48s24 18 24 48z" fill="#fff4e3" />
      <path d="M50 60C22 54 14 82 20 112c4 18 24 18 30 2z" fill="#8a5227" />
      <path d="M150 60c28-6 36 22 30 52-4 18-24 18-30 2z" fill="#8a5227" />
      <path
        d="M100 28c38 0 56 26 56 58 0 36-24 58-56 58s-56-22-56-58c0-32 18-58 56-58z"
        fill="#dc9a5b"
      />
      <path
        d="M100 28c8 0 12 24 14 44 18 4 28 18 28 34 0 24-20 38-42 38s-42-14-42-38c0-16 10-30 28-34 2-20 6-44 14-44z"
        fill="#fff4e3"
      />
      <g fill="#2b1a10">
        <circle cx="74" cy="80" r="8" />
        <circle cx="126" cy="80" r="8" />
        <path d="M84 98c0-8 32-8 32 0 0 9-10 14-16 14s-16-5-16-14z" />
      </g>
      <g fill="#fff">
        <circle cx="77" cy="77" r="3" />
        <circle cx="129" cy="77" r="3" />
      </g>
      <path d="M90 121h20v10c0 14-20 14-20 0z" fill="#f0707c" />
      <path
        d="M100 110v8c-4 8-16 8-20 1M100 118c4 8 16 8 20 1"
        fill="none"
        stroke="#2b1a10"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M56 142c26 16 62 16 88 0v13c-26 16-62 16-88 0z" fill="#e8472f" />
      <circle cx="100" cy="166" r="9" fill="#ffc93c" />
    </svg>
  );
}

export function PetDesktop() {
  return (
    <div className="flex h-full flex-col bg-[#bfeee0] text-[#0d3b3a]">
      <b className="px-[1.4em] pt-[1em] font-heading text-[1.5em]">
        Pet Jardim
      </b>
      <div className="relative flex-1 overflow-hidden px-[2em]">
        <p className="mt-[0.6em] w-[7.5em] font-heading text-[2.7em] leading-none font-bold">
          Banho e tosa sem sair de casa
        </p>
        <p className="mt-[1.1em] w-[16em] text-[1.1em]">
          Buscamos o seu cachorro e devolvemos limpo e seco.
        </p>
        <span className="mt-[1.3em] inline-block rounded-[0.6em] bg-[#e8472f] px-[1.2em] py-[0.7em] font-bold text-white">
          Agendar banho
        </span>
        <Dog className="absolute right-[8.4em] bottom-0 w-[15em]" />
      </div>
      <div className="flex gap-[2em] bg-[#0d3b3a] px-[2em] py-[1.4em] text-white">
        <b>1. Escolha o dia</b>
        <b>2. Nós buscamos</b>
        <b>3. Volta limpo</b>
      </div>
    </div>
  );
}

export function PetPhone() {
  return (
    <div className="flex h-full flex-col bg-[#bfeee0] pt-[1.8em] text-[#0d3b3a]">
      <b className="px-[0.55em] font-heading text-[1.8em] leading-none">
        Banho e tosa sem sair de casa
      </b>
      <Dog className="mx-auto mt-auto w-[10em]" />
      <div className="bg-[#0d3b3a] p-[0.8em] text-center text-white">
        <b>Buscamos e levamos</b>
        <div className="mt-[0.7em] rounded-[0.6em] bg-[#e8472f] py-[0.8em] font-bold">
          Agendar banho
        </div>
      </div>
    </div>
  );
}

const chat = [
  ["bot", "Olá! Como posso ajudar?"],
  ["cliente", "Quero marcar uma consulta"],
  ["bot", "Tenho terça às 14h ou quinta às 9h."],
  ["cliente", "Terça às 14h"],
  ["bot", "Pronto, consulta marcada!"],
] as const;

function Chat() {
  return (
    <div className="flex flex-1 flex-col justify-evenly px-[1em] py-[0.6em]">
      {chat.map(([who, text]) => (
        <span
          key={text}
          className={
            who === "bot"
              ? "mr-[1.6em] self-start rounded-[0.9em] rounded-bl-none bg-white px-[0.9em] py-[0.6em]"
              : "ml-[1.6em] self-end rounded-[0.9em] rounded-br-none bg-[#5a2a82] px-[0.9em] py-[0.6em] text-white"
          }
        >
          {text}
        </span>
      ))}
    </div>
  );
}

export function ChatbotDesktop() {
  return (
    <div className="flex h-full bg-[#ffd9a0] text-[#34134f]">
      <div className="flex w-[40%] flex-col px-[2em] pt-[1em]">
        <b className="font-heading text-[1.5em]">Clínica Vila Nova</b>
        <p className="mt-[1.4em] font-heading text-[2.7em] leading-none font-bold">
          Marque sua consulta pelo chat
        </p>
        <p className="mt-[1.1em] text-[1.1em]">
          Respostas automáticas a qualquer hora.
        </p>
      </div>
      <div className="my-[1.6em] flex w-[37%] flex-col overflow-hidden rounded-[1em] bg-[#f3eaf9]">
        <b className="bg-[#34134f] px-[1em] py-[0.9em] text-white">
          Assistente virtual
        </b>
        <Chat />
        <span className="m-[1em] mt-0 rounded-[0.6em] bg-white px-[0.9em] py-[0.7em] text-[#6a5a78]">
          Escreva sua mensagem
        </span>
      </div>
    </div>
  );
}

export function ChatbotPhone() {
  return (
    <div className="flex h-full flex-col bg-[#f3eaf9] text-[#34134f]">
      <b className="bg-[#34134f] px-[1em] pt-[1.8em] pb-[0.8em] text-white">
        Assistente virtual
      </b>
      <Chat />
    </div>
  );
}

function Acai({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 170" className={className}>
      <ellipse cx="100" cy="160" rx="70" ry="8" fill="#000" opacity=".18" />
      <path d="M14 72h172c0 50-34 86-86 86S14 122 14 72z" fill="#fff" />
      <path d="M186 72c0 50-34 86-86 86 40-14 58-44 60-86z" fill="#e4dcea" />
      <ellipse cx="100" cy="72" rx="86" ry="26" fill="#f4eef7" />
      <ellipse cx="100" cy="70" rx="76" ry="21" fill="#4a1650" />
      <path
        d="M40 66c10-34 40-44 62-42 30 2 52 18 58 42-20 18-98 20-120 0z"
        fill="#642069"
      />
      <path
        d="M62 52c8-14 22-20 36-20"
        fill="none"
        stroke="#8b3c91"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <g fill="#ffe08a" stroke="#e8b93f" strokeWidth="3">
        <ellipse cx="62" cy="70" rx="16" ry="11" />
        <ellipse cx="88" cy="76" rx="16" ry="11" />
        <ellipse cx="114" cy="75" rx="16" ry="11" />
      </g>
      <path
        d="M130 70c-4-16 6-26 18-24 12 4 12 18-2 30-6 4-14 2-16-6z"
        fill="#e8304a"
      />
      <path d="M140 48c2-8 8-10 14-10 0 8-4 12-14 10z" fill="#4c9a3f" />
    </svg>
  );
}

export function AdsDesktop() {
  return (
    <div className="relative h-full bg-[#e9e4ec] text-white">
      {/* cartaz */}
      <div className="absolute top-[2em] left-[2em] flex h-[26em] w-[17em] flex-col bg-[#ff5a36] p-[1.4em] shadow-xl">
        <b className="font-heading text-[1.2em]">Açaí da Praça</b>
        <b className="mt-[0.4em] font-heading text-[4em] leading-[0.95]">
          Verão pede açaí
        </b>
        <Acai className="mx-auto mt-auto w-[14em]" />
        <b className="mt-[0.8em] text-center text-[1.2em] text-[#3b0f40]">
          500 ml por R$ 19
        </b>
      </div>
      {/* post quadrado */}
      <div className="absolute top-[2em] left-[21em] flex size-[12.4em] flex-col items-center justify-between bg-[#ffd23f] p-[1em] text-[#3b0f40] shadow-xl">
        <b className="font-heading text-[1.7em] leading-none">Terça em dobro</b>
        <Acai className="w-[8.4em]" />
      </div>
      {/* cartão de visita */}
      <div className="absolute top-[17em] left-[21em] flex h-[7.2em] w-[12.4em] flex-col justify-between bg-[#4a1650] p-[1.1em] shadow-xl">
        <b className="font-heading text-[1.4em] leading-none">Açaí da Praça</b>
        <span>Aberto todos os dias</span>
      </div>
    </div>
  );
}

export function AdsPhone() {
  return (
    <div className="flex h-full flex-col bg-white pt-[1.8em] text-[#3b0f40]">
      <div className="flex items-center gap-[0.6em] px-[0.8em] pb-[0.8em]">
        <i className="size-[1.8em] rounded-full bg-[#4a1650]" />
        <b>Açaí da Praça</b>
      </div>
      <div className="flex flex-1 flex-col items-center justify-evenly bg-[#ff5a36] p-[0.8em] text-center">
        <b className="font-heading text-[2.2em] leading-none text-white">
          Verão pede açaí
        </b>
        <Acai className="w-[10em]" />
        <b className="text-[1.1em]">500 ml por R$ 19</b>
      </div>
      <div className="m-[0.8em] rounded-[0.6em] bg-[#4a1650] py-[0.8em] text-center font-bold text-white">
        Pedir agora
      </div>
    </div>
  );
}
