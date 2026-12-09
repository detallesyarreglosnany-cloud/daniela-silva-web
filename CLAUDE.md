# kubiav.com · KubIA Soluciones

Sitio estático (HTML/CSS/JS) publicado en Vercel desde la raíz del repo. Sin build.

## Antes de trabajar
- La memoria del proyecto (estado, plan, decisiones, ideas en espera, bitácora) vive en la rama **`kubia-hq`** de este repo.
  Al empezar: `git fetch origin kubia-hq && git show origin/kubia-hq:ESTADO.md`
  Al terminar una tarea: `git worktree add ../kubia-hq kubia-hq` (si no existe), actualizar `ESTADO.md` y `BITACORA.md`, commit y push a `kubia-hq`.
- Este repo es **público**: no guardar aquí estrategia, propuestas a terceros ni datos sensibles.

## Cómo se reparte el trabajo (obligatorio en toda sesión)
Objetivo: gastar menos tokens. Cada modelo hace solo lo que le toca.

| Modelo | Papel | Hace | No hace |
|---|---|---|---|
| **Opus** (sesión principal) | Orquestador | Decide, diseña, escribe textos importantes, revisa el diff y verifica el resultado, hace commit y push | Leer archivos largos para buscar algo, escribir código repetitivo |
| **Sonnet** (`programador` y agentes de módulo) | Ejecutor | Implementa tareas ya decididas, con archivos y criterio de terminado | Decidir estrategia, hacer commit |
| **Haiku** (`lector`) | Lector | Ubica archivos, textos, precios y nombres; responde con `ruta:línea` | Modificar archivos, auditar, opinar de diseño |

Flujo de una tarea grande:
1. `lector` ubica lo necesario.
2. Opus decide qué hacer.
3. `programador` implementa con instrucciones completas: archivos, texto exacto y criterio de terminado, porque empieza sin contexto.
4. Opus revisa el diff y verifica antes del commit.

Reglas:
- Tarea pequeña de 1 o 2 líneas: Opus la hace directo, porque lanzar un agente cuesta más.
- Antes de abrir un archivo largo, Opus manda a `lector` con una pregunta concreta. Nunca "lee todo el proyecto".
- Tareas independientes entre sí: lanzar los agentes en paralelo.
- Opus no repite en el chat lo que ya está en un archivo; resume en pocas líneas.

## Reglas de contenido
- No inventar títulos, fechas, cifras, clientes ni logos. Lo no confirmado: `[POR CONFIRMAR]`.
- No presentar como disponible lo que no existe (integración bancaria, SENIAT).
- No usar la palabra "startup".
- Estilo de Daniela: **prohibido usar guiones largos (— o –) en textos**, ni para incisos ni para rangos ("de 9 a 11", no "9–11"). Tampoco paréntesis o corchetes para incisos. Frases cortas y naturales; que no suene a texto hecho con IA. Colores de marca: solo verde (#10B981 / #34D399), blanco y fondos oscuros. Para resaltar, verde o negrita blanca; nunca naranja, azul ni otros colores.
