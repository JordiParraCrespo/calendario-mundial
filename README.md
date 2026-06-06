# 🇪🇸 Calendario Mundial 2026 · Selección Española

Web para seguir a **La Roja** en la **Copa Mundial de la FIFA 2026™**: descubre
cuándo es el próximo partido, sigue la cuenta atrás en directo, consulta el
calendario y añade los encuentros a tu calendario con un solo clic.

![Next.js](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![TailwindCSS](https://img.shields.io/badge/Tailwind-3-38bdf8)

## ✨ Funcionalidades

- **Próximo partido destacado** — se calcula automáticamente según la fecha actual.
- **Cuenta atrás en directo** — días, horas, minutos y segundos hasta el saque inicial.
- **Añadir al calendario** — Google Calendar y descarga `.ics` (Apple Calendar, Outlook, etc.), con recordatorio 1 hora antes.
- **Descargar todos los partidos** en un único archivo `.ics`.
- **Vista de calendario** — rejilla mensual navegable con los días de partido marcados.
- **Tarjetas de partido** con rival, fecha, hora peninsular y estadio.
- **Clasificación del Grupo H**.
- Diseño responsive inspirado en los colores de la Selección (rojo, oro y azul marino).

## 🏟️ Calendario de España (Grupo H)

Horas en **hora peninsular española (CEST)**.

| Jornada | Partido | Fecha | Hora | Sede |
|---|---|---|---|---|
| 1 | 🇪🇸 España – Cabo Verde 🇨🇻 | Lun. 15 jun. 2026 | 18:00 | Mercedes-Benz Stadium, Atlanta 🇺🇸 |
| 2 | 🇪🇸 España – Arabia Saudí 🇸🇦 | Dom. 21 jun. 2026 | 18:00 | Mercedes-Benz Stadium, Atlanta 🇺🇸 |
| 3 | 🇺🇾 Uruguay – España 🇪🇸 | Sáb. 27 jun. 2026 | 02:00 | Estadio Akron, Guadalajara 🇲🇽 |

> Fuentes: FIFA, Sky Sports, FOX Sports, Mercedes-Benz Stadium. Los horarios pueden
> cambiar; el del tercer partido es 20:00 ET del viernes 26, que en España es la
> madrugada del sábado 27.

## 🎨 Paleta de color

Inspirada en la identidad de la Real Federación Española de Fútbol / La Roja:

| Color | Hex | Uso |
|---|---|---|
| Rojo selección | `#C8102E` | Acentos principales |
| Azul marino | `#0A1A3F` | Fondo |
| Oro / amarillo | `#F4C430` | Detalles y botones |

## 🚀 Puesta en marcha

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo  -> http://localhost:3000
npm run build    # compilar para producción
npm run start    # servir la build de producción
```

## 🛠️ Stack

- [Next.js 14](https://nextjs.org/) (App Router) + React 18
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- Generación de `.ics` y enlaces de Google Calendar sin dependencias externas.

## 📁 Estructura

```
src/
├── app/
│   ├── layout.tsx        # metadatos y layout raíz
│   ├── page.tsx          # página principal
│   └── globals.css       # estilos globales + tema
├── components/
│   ├── Hero.tsx          # próximo partido + cuenta atrás
│   ├── Countdown.tsx     # temporizador en directo (cliente)
│   ├── AddToCalendar.tsx # menú añadir al calendario
│   ├── DownloadAllButton.tsx
│   ├── MatchCard.tsx
│   ├── CalendarView.tsx  # rejilla mensual (cliente)
│   ├── GroupTable.tsx
│   └── TeamBadge.tsx
├── data/
│   └── matches.ts        # calendario de partidos (fuente única de datos)
└── lib/
    ├── calendar.ts       # generación de .ics / Google Calendar
    └── format.ts         # formato de fechas en español
```

### ¿Cómo actualizar los partidos?

Edita **`src/data/matches.ts`**. Es la única fuente de datos: añade objetos al
array `MATCHES` (por ejemplo, los partidos de octavos si España se clasifica) y
toda la web —próximo partido, cuenta atrás, tarjetas y calendario— se actualiza
sola.

---

*Web no oficial creada por aficionados. Copa Mundial de la FIFA 2026™ es una
marca de la FIFA. ¡Vamos España! 🇪🇸*
