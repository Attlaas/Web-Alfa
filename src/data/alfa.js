import {
  Mic,
  ListChecks,
  Brain,
  Library,
  Globe,
  MonitorCog,
  ShieldCheck,
  Lightbulb,
  Cpu,
  ShieldAlert,
  HardDrive,
  Orbit,
  AudioLines,
  GraduationCap,
  Smartphone,
} from 'lucide-react';

export const VERSION = '0.84.0-beta «¿Cuánto falta?»';

// ─── Ajustes que tiene que rellenar Atlas ──────────────────────────────────────────────
// Enlace de donación (Ko-fi, PayPal.me, Buy Me a Coffee…). Mientras esté vacío, el botón
// «Donar» explica que los donativos vuelven en unos días. Ejemplo: 'https://ko-fi.com/alfa'.
export const DONATE_URL = '';

// Correo público donde llegan los mensajes del formulario de contacto y las candidaturas.
// Mientras esté vacío, los formularios avisan de que el buzón se está mudando.
export const CONTACT_EMAIL = '';

// Cifras de donativos que se muestran en la web. Ya no hay base de datos: se actualizan a mano
// (o en la rutina diaria) leyendo el panel de Ko-fi o PayPal.
export const DONATION_STATS = {
  total: 0,
  supporters: 0,
  updated: '4 nov 2026',
};
// ────────────────────────────────────────────────────────────────────────────────────────

const IMG = `${import.meta.env.BASE_URL}img/`;

export const IMAGES = {
  core: `${IMG}core.png`,
  hero: `${IMG}hero.jpg`,
  hood: `${IMG}hood.jpg`,
  team: `${IMG}team.jpg`,
  capturaCompra: `${IMG}captura-compra.jpg`,
  capturaAviso: `${IMG}captura-aviso.jpg`,
};

export const HERO_STATS = [
  { value: '84', label: 'versiones entregadas' },
  { value: '15.839', label: 'líneas de código Python' },
  { value: '77', label: 'módulos propios' },
  { value: '0', label: 'cuotas para el usuario' },
];

export const HERO_CONSOLE = [
  { prompt: 'alfa, ¿qué tengo hoy?', lines: ['viernes 6 de noviembre · 14 grados y nublado', '2 tareas: pan a las 09:15 · médico a las 10:00'] },
  { prompt: 'abre el navegador y busca el tiempo en Madrid', lines: ['[guardian] seguro · ejecutando'] },
  { prompt: 'apunta que el jueves tengo revisión', lines: ['guardado en memoria · lo recordaré'] },
];

export const CAPABILITIES = [
  {
    icon: Mic,
    title: 'Habla y escucha',
    text: 'Atiende órdenes por voz desde la palabra «Alfa» o por escrito, y responde en pantalla con una voz femenina realista generada en tu propio PC. Las cuentas («¿cuánto es el 15 % de 230?») las fechas («¿cuánto falta para Navidad?») las unidades («10 millas a km») y el cambio de moneda («20 € a dólares», al tipo oficial del día) los hace exactos, sin inventar.',
  },
  {
    icon: ListChecks,
    title: 'Tareas y recordatorios',
    text: 'Crea, guarda y te avisa en voz alta cuando toca, también cada día, cada lunes o cada mes; si te pilla ocupado, dile «pospónlo» y te lo recuerda más tarde. Y para la cocina, «pon un temporizador de 10 minutos»; para dormir, «despiértame a las 7». Pregúntale «¿qué tengo hoy?», «¿qué tengo mañana?» o «¿qué tengo esta semana?» y te lo cuenta; por la mañana te da los buenos días y por la noche te repasa el día siguiente.',
  },
  {
    icon: Brain,
    title: 'Memoria permanente',
    text: 'Recuerda lo que le cuentas y lo mantiene entre sesiones, guardado en tu propio ordenador.',
  },
  {
    icon: Library,
    title: 'Base de conocimiento',
    text: 'Indexa tus documentos, apuntes y webs y los consulta cuando le preguntas, con búsqueda híbrida.',
  },
  {
    icon: Globe,
    title: 'Internet sin cuentas',
    text: 'Busca y lee información en la web, el tiempo y las noticias, sin claves ni registros.',
  },
  {
    icon: MonitorCog,
    title: 'Control del ordenador',
    text: 'Abre programas, webs y carpetas, gestiona ventanas y procesos y ejecuta órdenes, siempre con el Guardián por delante.',
  },
  {
    icon: ShieldCheck,
    title: 'Seguridad del equipo',
    text: 'Vigila el ordenador apoyándose en Windows Defender, sin instalar nada ajeno al sistema.',
  },
  {
    icon: Lightbulb,
    title: 'Toma la iniciativa',
    text: 'Vive en una ventana flotante sobre tus programas y toma la palabra cuando tiene algo útil que decir.',
  },
];

export const HOOD = [
  {
    icon: Cpu,
    tag: '[ LOCAL ]',
    title: 'Motor propio, cero cuotas',
    text: 'Razona con ALFA-Core, el modelo propio de ALFA derivado de Qwen3 (licencia Apache-2.0), servido en tu equipo. Sin cuentas y sin servicios de pago: el razonamiento, la memoria y la voz funcionan sin conexión.',
  },
  {
    icon: ShieldAlert,
    tag: '[ GUARDIÁN ]',
    title: 'Cuatro niveles antes de tocar nada',
    text: 'Cada orden del sistema se clasifica antes de ejecutarse: bloqueado, crítico, peligroso o seguro. Lo crítico siempre pide permiso y se explica en lenguaje llano, con los riesgos concretos.',
  },
  {
    icon: HardDrive,
    tag: '[ MEMORIA ]',
    title: 'Todo queda en tu carpeta',
    text: 'La memoria vive en los archivos JSON de ALFA con escritura atómica, copias diarias en ZIP y copias cifradas con AES-256-GCM cuando lo activas.',
  },
  {
    icon: Orbit,
    tag: '[ NÚCLEO ]',
    title: 'Reflexión en segundo plano',
    text: 'Cada diez minutos reúne lo que ha pasado, saca lecciones y pequeños cambios de estado, y cuando no la usas estudia sola temas nuevos. Es experimental y el propio programa declara que no es consciencia real.',
  },
  {
    icon: AudioLines,
    tag: '[ VOZ ]',
    title: 'Una voz que no suena a robot',
    text: 'Desde la versión 0.27 habla con una voz femenina realista que se genera en tu propio PC con un modelo de voz abierto (Pocket TTS, licencia CC-BY-4.0), y el ojo de la interfaz se anima al ritmo de lo que dice. Los sonidos, la estética de sala de mando y la tríada LÓGICA·1 / CAUTELA·2 / INTUICIÓN·3 son originales.',
  },
  {
    icon: GraduationCap,
    tag: '[ APRENDIZAJE ]',
    title: 'Aprende de lo que vive',
    text: 'Cada intercambio se registra y se valora después. Al «dormir», lo bueno se convierte en ejemplos y lo problemático en lecciones. Reentrenar su modelo es siempre decisión tuya.',
  },
];

export const MOBILE = {
  icon: Smartphone,
  title: 'ALFA Móvil, el mando a distancia',
  text: 'Aplicación para Android que muestra y edita las tareas, la memoria y el diario de ALFA, te avisa de tus recordatorios (también los de cada lunes o cada día, con botón de «+10 min»), te deja hablarle desde el teléfono y ver el estado de tu PC y del Núcleo. El razonamiento sigue ocurriendo en el ordenador; los mensajes viajan firmados y las acciones peligrosas se confirman siempre en el PC.',
};

export const FUNDING_USE = [
  {
    num: '01',
    title: 'Equipo para entrenar ALFA-Core',
    text: 'El modelo propio se reentrena con lo que ALFA ha aprendido. Sin una tarjeta gráfica en condiciones, cada entrenamiento se hace a ciegas y a la mitad.',
  },
  {
    num: '02',
    title: 'Créditos de IA para seguir programando',
    text: 'Cada versión la escribe una IA trabajando codo con codo con el autor. Los créditos de programación son, literalmente, horas de desarrollo.',
  },
  {
    num: '03',
    title: 'Instalador firmado y distribución',
    text: 'Un certificado de firma de código para que Windows no avise con sustos al instalar ALFA, y para publicar el instalador sin fricción.',
  },
  {
    num: '04',
    title: 'Pruebas en equipos reales',
    text: 'Probar en ordenadores, micrófonos y tarjetas gráficas distintas: lo que se rompe en un PC ajeno es lo que hay que arreglar aquí.',
  },
];

export const MILESTONES = [
  {
    version: '0.84.0-beta',
    name: '«¿Cuánto falta?»',
    status: 'entregada',
    text: 'ALFA calcula Semana Santa, Carnaval, Pascua y el Día de la Madre de cada año, y te dice cuánto falta para los cumpleaños que recuerda.',
  },
  {
    version: '0.83.0-beta',
    name: '«También en el móvil»',
    status: 'entregada',
    text: 'El móvil también felicita el Año Nuevo, Reyes, Nochebuena, Navidad y Nochevieja, con un aviso al día junto a los cumpleaños.',
  },
  {
    version: '0.82.0-beta',
    name: '«Feliz 2027»',
    status: 'entregada',
    text: 'ALFA felicita los días señalados (Nochebuena, Navidad, Año Nuevo, Reyes) y en enero te ofrece el resumen del año que acaba de terminar.',
  },
  {
    version: '0.81.0-beta',
    name: '«Buenas noches, al grano»',
    status: 'entregada',
    text: 'El repaso de la noche también se puede pedir corto, y los cumpleaños de mañana van lo primero.',
  },
  {
    version: '0.80.0-beta',
    name: '«Mi año con ALFA»',
    status: 'entregada',
    text: 'Versión 80. Pregúntale «¿cómo ha ido mi año?» y ALFA te resume vuestro año juntos: conversaciones, tareas, lo que le has contado y lo que más compras.',
  },
  {
    version: '0.79.0-beta',
    name: '«A tu medida»',
    status: 'entregada',
    text: 'Di «quiero el saludo corto» y por las mañanas ALFA te dirá solo lo importante. Con «saludo completo», vuelve a contártelo todo.',
  },
  {
    version: '0.78.0-beta',
    name: '«Al grano»',
    status: 'entregada',
    text: 'El saludo de la mañana se queda en unos 25 segundos: lo importante siempre, lo demás solo si cabe. Los lunes, la semana sin repetir lo de hoy.',
  },
  {
    version: '0.77.0-beta',
    name: '«Los tuyos también»',
    status: 'entregada',
    text: 'ALFA recuerda también la salud de tu familia y tus mascotas: «¿puede comer gambas mi hermana?» → «Mejor no: me contaste que es alérgica al marisco».',
  },
  {
    version: '0.76.0-beta',
    name: '«¿Puedo comer esto?»',
    status: 'entregada',
    text: 'Pregúntale «¿puedo comer gambas?» y ALFA te contesta según tus alergias y tu dieta. Ya sabe que el marisco incluye las gambas y los frutos secos, el turrón.',
  },
  {
    version: '0.75.0-beta',
    name: '«Ojo con eso»',
    status: 'entregada',
    text: 'Si apuntas en la lista de la compra algo que choca con tu salud (una alergia, ser vegetariano o celíaco), ALFA te avisa al momento.',
  },
  {
    version: '0.74.0-beta',
    name: '«Con tacto»',
    status: 'entregada',
    text: 'Si le has contado que eres alérgico o vegetariano, ALFA lo tiene presente en todo lo que te propone. Y usa lo que sabe de ti cuando viene al caso.',
  },
  {
    version: '0.73.0-beta',
    name: '«Corregido»',
    status: 'entregada',
    text: '«No, mi hermana se llama Lucía, no Lucas»: ALFA corrige lo que tenía mal en su memoria y te dice qué ha cambiado.',
  },
  {
    version: '0.72.0-beta',
    name: '«Lo que sé de ti»',
    status: 'entregada',
    text: '«¿Qué sabes de mí?» responde ordenado por temas (familia, gustos, salud…), y puedes preguntar por uno: «¿qué sabes de mi familia?».',
  },
  {
    version: '0.71.0-beta',
    name: '«Cumpleaños a mano»',
    status: 'entregada',
    text: 'Pregunta «¿qué cumpleaños hay esta semana?» o «¿cuándo es el cumpleaños de mi madre?», y apaga los avisos con una frase.',
  },
  {
    version: '0.70.0-beta',
    name: '«Fechas que importan»',
    status: 'entregada',
    text: 'Cumpleaños y aniversarios guardados en la memoria salen a tiempo: en el buenos días, en el repaso de la noche y en una notificación del móvil.',
  },
  {
    version: '0.69.0-beta',
    name: '«Memoria fiel»',
    status: 'entregada',
    text: 'En el PC, recordar, buscar y olvidar ya no dependen del modelo: lo hace ALFA directamente, como en el móvil.',
  },
  {
    version: '0.68.0-beta',
    name: '«Memoria de bolsillo»',
    status: 'entregada',
    text: 'El móvil recuerda lo que le cuentas sin el PC: «recuerda que mi coche es azul», «¿qué sabes de mí?».',
  },
  {
    version: '0.67.0-beta',
    name: '«Sin agobios»',
    status: 'entregada',
    text: '«No me avises de la compra» y ALFA deja de recordártelo por su cuenta; preguntar sigue funcionando.',
  },
  {
    version: '0.66.0-beta',
    name: '«Aviso de bolsillo»',
    status: 'entregada',
    text: 'El móvil te avisa con una notificación de lo que toca comprar, una vez al día.',
  },
  {
    version: '0.65.0-beta',
    name: '«A la vista»',
    status: 'entregada',
    text: 'El panel COMPRA del PC enseña lo que toca comprar: un clic y queda apuntado.',
  },
  {
    version: '0.64.0-beta',
    name: '«Antes de que falte»',
    status: 'entregada',
    text: 'ALFA aprende cada cuánto compras cada cosa y te avisa cuando toca, antes de que se acabe.',
  },
  {
    version: '0.63.0-beta',
    name: '«Entre los dos»',
    status: 'entregada',
    text: '«Lo de siempre» suma lo que compras en el PC y en el móvil, sin duplicar nada al sincronizar.',
  },
  {
    version: '0.62.0-beta',
    name: '«Mismo súper»',
    status: 'entregada',
    text: 'Lo que le enseñas de la compra en el PC lo sabe también el móvil, y al revés.',
  },
  {
    version: '0.61.0-beta',
    name: '«Cada cosa en su sitio»',
    status: 'entregada',
    text: 'Enséñale dónde va cada cosa («las pilas van en droguería») y la lista por pasillos lo recuerda.',
  },
  {
    version: '0.60.0-beta',
    name: '«Por pasillos»',
    status: 'entregada',
    text: 'La lista de la compra se ordena por secciones del súper (fruta y verdura, panadería, lácteos…), por voz y en el panel de Windows.',
  },
  {
    version: '0.59.0-beta',
    name: '«Al peso»',
    status: 'entregada',
    text: 'La lista de la compra entiende cantidades («2 litros de leche», «una docena de huevos») y las cambia sin duplicar.',
  },
  {
    version: '0.58.0-beta',
    name: '«Lo de siempre»',
    status: 'entregada',
    text: 'ALFA aprende lo que sueles comprar: «añade lo de siempre a la lista» lo apunta de golpe y «¿qué suelo comprar?» te lo dice.',
  },
  {
    version: '0.57.0-beta',
    name: '«Parte completo»',
    status: 'entregada',
    text: 'El resumen del día, el saludo de la mañana y el repaso de la noche te recuerdan lo que hay en la lista de la compra.',
  },
  {
    version: '0.56.0-beta',
    name: '«Carrito»',
    status: 'entregada',
    text: 'Panel de la lista de la compra en Windows: tacha con un clic, añade escribiendo y se actualiza solo si añades algo por voz o desde el móvil.',
  },
  {
    version: '0.55.0-beta',
    name: '«Lista de la compra»',
    status: 'entregada',
    text: 'ALFA lleva tu lista de la compra por voz, la misma en el PC y en el móvil, y en el súper funciona sin el PC.',
  },
  {
    version: '0.54.0-beta',
    name: '«A un clic»',
    status: 'entregada',
    text: 'Los recordatorios de Windows traen botones: posponer 10 minutos, una hora o darlos por hechos con un clic.',
  },
  {
    version: '0.53.0-beta',
    name: '«¿Qué hay de nuevo?»',
    status: 'entregada',
    text: 'Pregúntale a ALFA «¿qué hay de nuevo?» o «¿qué versión tienes?» y te cuenta sus novedades en voz alta, leídas de su propia lista de cambios.',
  },
  {
    version: '0.52.0-beta',
    name: '«¿Y mañana?»',
    status: 'entregada',
    text: 'El móvil sigue la conversación: después de «¿qué tengo hoy?» o «¿qué tiempo hace?», basta con «¿y mañana?» o «¿y en Madrid?».',
  },
  {
    version: '0.51.0-beta',
    name: '«Parte del día»',
    status: 'entregada',
    text: '«¿Qué tengo hoy?» en el móvil ya incluye el tiempo de tu ciudad, como el resumen de Windows. Y en Windows, «¿qué tiempo hace en Sevilla?» ya no depende del modelo.',
  },
  {
    version: '0.50.0-beta',
    name: '«Cielo de bolsillo»',
    status: 'entregada',
    text: 'El tiempo en el móvil sin el PC: «¿qué tiempo hace en Sevilla?», «¿va a llover mañana?». Se acuerda de tu ciudad y funciona sin cuentas ni claves.',
  },
  {
    version: '0.49.0-beta',
    name: '«¿Cuándo era?»',
    status: 'entregada',
    text: 'Pregunta «¿cuándo tengo el dentista?» o «¿tengo apuntado comprar pan?» y ALFA te dice el día y la hora al momento. En el móvil sin el PC y en Windows.',
  },
  {
    version: '0.48.0-beta',
    name: '«Hora con sentido»',
    status: 'entregada',
    text: '«El dentista a las 5» es a las 17:00: las horas de las tareas se entienden como las dice la gente. La madrugada, si la pides («a las 5 de la mañana»).',
  },
  {
    version: '0.47.0-beta',
    name: '«Cambio de planes»',
    status: 'entregada',
    text: 'Cambia de día u hora una tarea hablando: «pasa lo del dentista al viernes», «cambia lo de mamá a las 9 y media». Conserva la hora o el día que no digas. En el móvil sin el PC y en Windows.',
  },
  {
    version: '0.46.0-beta',
    name: '«Tachado»',
    status: 'entregada',
    text: 'Tacha y quita tareas hablando: «ya he llamado a mamá», «tacha comprar pan», «borra la tarea del gimnasio». Encuentra la tarea aunque no lo digas igual. En el móvil sin el PC y en Windows.',
  },
  {
    version: '0.45.0-beta',
    name: '«Cada lunes»',
    status: 'entregada',
    text: 'Tareas que se repiten, dichas de palabra: «recuérdame cada lunes a las 8 ir al gimnasio», «todos los días a las 9», «de lunes a viernes», «cada mes el día 1». En el móvil y en Windows.',
  },
  {
    version: '0.44.0-beta',
    name: '«Apúntalo»',
    status: 'entregada',
    text: 'Apunta tareas con fecha y hora desde el móvil, sin el PC: «apúntame llamar a mamá mañana a las 9», «recuérdame el lunes que tengo dentista». Suenan a su hora.',
  },
  {
    version: '0.43.0-beta',
    name: '«Agenda de bolsillo»',
    status: 'entregada',
    text: '«¿Qué tengo hoy?», «¿y mañana?» y «pospónlo» en ALFA Móvil sin el PC: el mismo resumen del día que en Windows, en el bolsillo.',
  },
  {
    version: '0.42.0-beta',
    name: '«Reloj de bolsillo»',
    status: 'entregada',
    text: 'Temporizadores y alarmas en ALFA Móvil sin el PC: «pon un temporizador de 10 minutos para la pasta», «despiértame a las 7 y media». Suenan al segundo y se ven en los dos.',
  },
  {
    version: '0.41.0-beta',
    name: '«Cuentas de bolsillo»',
    status: 'entregada',
    text: 'ALFA Móvil contesta solo, sin el PC: cuentas, unidades, cambio de moneda y «¿cuánto falta para Navidad?», al instante aunque el ordenador esté apagado.',
  },
  {
    version: '0.40.0-beta',
    name: '«Al cambio»',
    status: 'entregada',
    text: 'Cambio de moneda con el tipo oficial del Banco Central Europeo: «20 € a dólares», «¿cuántos euros son 30 dólares?». Sin conexión usa el último que guardó y te avisa.',
  },
  {
    version: '0.39.0-beta',
    name: '«Cambio de unidades»',
    status: 'entregada',
    text: 'Conversión de unidades exacta: «10 millas a km», «100 Fahrenheit en Celsius», «¿cuántos gramos son 3 onzas?». Distancia, peso, temperatura, cocina, velocidad y datos.',
  },
  {
    version: '0.38.0-beta',
    name: '«Cuentas claras»',
    status: 'entregada',
    text: 'Cuentas exactas («¿cuánto es el 15 % de 230?», «23 por 47») y «¿cuánto falta para Navidad?». Ya no las hace de cabeza: las resuelve con aritmética de verdad.',
  },
  {
    version: '0.37.0-beta',
    name: '«Despiértame»',
    status: 'entregada',
    text: 'Alarmas a una hora: «despiértame a las 7» o «alarma a las 8 menos cuarto». Y pregúntale «¿cuánto queda?» o dile «cancela el temporizador».',
  },
  {
    version: '0.36.0-beta',
    name: '«Cuenta atrás»',
    status: 'entregada',
    text: 'Temporizadores por voz: «pon un temporizador de 10 minutos», «cuenta atrás de 30 segundos» o «media hora para la pasta». Avisa al segundo y desaparece solo de la lista.',
  },
  {
    version: '0.35.0-beta',
    name: '«En el bolsillo»',
    status: 'entregada',
    text: 'ALFA Móvil entiende los recordatorios que se repiten igual que el PC y deja posponerlos diez minutos con un botón. Arreglado un fallo que dejaba callado el aviso de «cada lunes» si sonaba primero en el móvil.',
  },
  {
    version: '0.34.0-beta',
    name: '«Pospónlo»',
    status: 'entregada',
    text: 'Cuando te avisa de algo y no es buen momento, dile «pospónlo» o «recuérdamelo en media hora» y te lo vuelve a recordar. Sin repetir qué era.',
  },
  {
    version: '0.33.0-beta',
    name: '«Cámbialo»',
    status: 'entregada',
    text: 'Cambia tus recordatorios hablando: «cambia lo del pan a las 8» o «ya no me recuerdes el gimnasio cada lunes». ALFA cambia la tarea que ya tienes en vez de crear otra.',
  },
  {
    version: '0.32.0-beta',
    name: '«Cada lunes»',
    status: 'entregada',
    text: 'Recordatorios que se repiten: «recuérdame el gimnasio cada lunes a las 19» o «la pastilla todos los días a las 9». Te avisa cada vez y deja programada la siguiente.',
  },
  {
    version: '0.31.0-beta',
    name: '«Mi semana»',
    status: 'entregada',
    text: 'Pregúntale «¿qué tengo esta semana?» y te cuenta día a día lo que tienes apuntado. Los lunes, además, te lo adelanta ella sola en el saludo de la mañana.',
  },
  {
    version: '0.30.0-beta',
    name: '«Buenas noches»',
    status: 'entregada',
    text: 'Si estás con ella por la noche, una vez te repasa lo que te queda de hoy y cómo viene mañana: el tiempo y lo que tienes apuntado con sus horas.',
  },
  {
    version: '0.29.0-beta',
    name: '«Mi día»',
    status: 'entregada',
    text: 'Pregúntale «¿qué tengo hoy?» o «¿qué tengo mañana?» a cualquier hora y te cuenta el día: fecha, tiempo donde estás, tus tareas con su hora y una noticia, sin inventarse nada.',
  },
  {
    version: '0.28.0-beta',
    name: '«Buenos días»',
    status: 'entregada',
    text: 'Cada mañana, la primera vez que estás con ella, ALFA te dice qué día es, qué tiempo hace donde estás, lo que tienes apuntado para hoy y una noticia. Y ya conoce su propia web para compartirla.',
  },
  {
    version: '0.27.0-beta',
    name: '«Voz real»',
    status: 'entregada',
    text: 'Voz femenina realista generada en local, ojo que se anima con la voz, razonamiento a fondo y un Núcleo que estudia solo. Se suma a la ventana flotante, la memoria permanente, el Guardián de cuatro niveles y ALFA Móvil sincronizado con el PC.',
  },
  {
    version: 'beta cerrada',
    name: 'Con usuarios reales',
    status: 'en curso',
    text: 'Abrir ALFA a un grupo reducido para que la use en su día a día y detectar lo que solo se ve fuera de mi ordenador.',
  },
  {
    version: 'ALFA-Core',
    name: 'Reentrenamiento del modelo propio',
    status: 'necesita financiación',
    text: 'Entrenar el modelo con los ejemplos y las lecciones acumuladas, para que su voz y su criterio sean suyos por completo.',
  },
  {
    version: 'instalador',
    name: 'Instalación sin sustos',
    status: 'necesita financiación',
    text: 'Firmar el paquete de instalación para que cualquier persona con Windows pueda probar ALFA con un doble clic.',
  },
  {
    version: '1.0',
    name: 'Primera versión pública',
    status: 'siguiente',
    text: 'Descarga abierta, guía de instalación y lista de requisitos para Windows 10 y 11.',
  },
];

export const TIERS = [
  { id: 'chispa', key: 'CHISPA', amount: 3, text: 'Un café para la sesión de trabajo de hoy.' },
  { id: 'impulso', key: 'IMPULSO', amount: 10, text: 'Créditos de IA para escribir la próxima versión.' },
  { id: 'modulo', key: 'MÓDULO', amount: 25, text: 'Horas de pruebas y depuración en equipos reales.' },
  { id: 'nucleo', key: 'NÚCLEO', amount: 60, text: 'Un paso más hacia el equipo de entrenamiento.' },
];

export const FAQ = [
  {
    tag: 'tecnología',
    q: '¿Qué es exactamente ALFA?',
    a: 'Un asistente personal de inteligencia artificial para Windows. Se instala en tu ordenador, vive en una ventana flotante sobre tus programas, arranca con Windows y te atiende por voz o por escrito: conversa, gestiona tareas y recordatorios, recuerda lo que le cuentas, consulta tus documentos, busca en internet, controla el equipo con permiso y vigila su seguridad.',
  },
  {
    tag: 'propósito',
    q: 'Si funciona sin cuotas, ¿para qué hacen falta donativos?',
    a: 'Porque ALFA no cobra por usarse, pero desarrollar sí cuesta. Los donativos pagan el equipo con el que se entrena su modelo, los créditos de IA con los que se escribe cada versión, la firma del instalador y las pruebas en equipos reales. No hay empresa, inversores ni nóminas detrás: hay una persona y una IA, y se buscan voluntarios que colaboren a cambio de crédito, no de dinero. Por eso todo lo que entra va íntegro al desarrollo.',
  },
  {
    tag: 'tecnología',
    q: '¿Necesito un ordenador potente?',
    a: 'Windows 10 u 11 de 64 bits. Lo recomendable son 16 GB de RAM y una tarjeta gráfica con 8 GB de memoria, además de micrófono y altavoces para el uso por voz. El instalador prepara Python 3.12 si no lo tienes y el motor de IA se ejecuta en tu propio equipo.',
  },
  {
    tag: 'tecnología',
    q: '¿Mis datos salen de mi ordenador?',
    a: 'No. La memoria, el razonamiento y la voz funcionan sin conexión, y todo se guarda en tu carpeta de ALFA en tu propio disco. Solo se conecta a internet para buscar información, leer noticias y descargar el modelo la primera vez.',
  },
  {
    tag: 'propósito',
    q: '¿Quién está detrás de ALFA?',
    a: 'Una persona, que firma como «Atlas», y una IA. Él concibe la obra, decide cómo se comporta, la prueba en su equipo y valida cada versión; la IA escribe la mayor parte del código siguiendo sus indicaciones. Las ideas son humanas, el código es de la máquina, y no hay empresa ni famosos: es una persona normal con un proyecto grande. El programa está en trámite de registro como obra de programa de ordenador, con su código fuente y su logotipo.',
  },
  {
    tag: 'donativos',
    q: '¿Qué recibo a cambio de mi donativo?',
    a: 'Nada material: es un donativo voluntario, puntual y sin contrapartidas. Lo que sostienes, en realidad, es que la próxima versión exista antes y que el proyecto siga siendo independiente.',
  },
  {
    tag: 'colaborar',
    q: '¿Se puede colaborar con el proyecto?',
    a: 'Sí, y es lo que más falta hace. Se buscan voluntarios para programar en Python, diseñar la interfaz, probar cada versión en equipos distintos, documentar, traducir y difundir. La candidatura pide una carta de presentación, un CV y un documento que demuestre que eres una persona real; todo se trata de forma confidencial y solo se usa para verificar la identidad.',
  },
  {
    tag: 'colaborar',
    q: '¿Vas a pagar a los que colaboren?',
    a: 'No, y lo digo antes de que nadie pierda el tiempo: no hay sueldo, ni pago por horas, ni promesas de pagos futuros. No tengo empresa ni ingresos, y todo el dinero que entra por donativos va al desarrollo. A cambio, el equipo recibe crédito por escrito: su nombre en esta web, en los créditos de las versiones en las que participa y en la documentación del proyecto.',
  },
  {
    tag: 'tecnología',
    q: '¿ALFA funciona con ChatGPT o con alguna nube?',
    a: 'No. Razona con ALFA-Core, el modelo propio de pesos abiertos derivado de Qwen3 (licencia Apache-2.0) que se ejecuta en tu equipo. Ni cuenta, ni clave, ni cuota: si se cae internet, ALFA sigue respondiendo. Solo se conecta para buscar información, leer noticias y descargar el modelo la primera vez.',
  },
  {
    tag: 'tecnología',
    q: '¿Puede ALFA hacer lo que quiera en mi ordenador?',
    a: 'No sin tu permiso. Cada orden pasa antes por el Guardián, que la clasifica en cuatro niveles: bloqueado, crítico, peligroso o seguro. Lo crítico siempre pide permiso y se explica en lenguaje llano, con los riesgos concretos. Las acciones peligrosas se confirman siempre en el PC, nunca desde el móvil.',
  },
  {
    tag: 'tecnología',
    q: '¿ALFA es consciente?',
    a: 'No, y el propio programa lo declara. El Núcleo es un experimento: cada diez minutos reúne lo que ha pasado, saca lecciones y pequeños cambios de estado. Es reflexión en segundo plano, no consciencia real.',
  },
  {
    tag: 'propósito',
    q: '¿Por qué existe esta web si ALFA se instala en el PC?',
    a: 'Porque ALFA no se vende: no hay tienda ni empresa detrás. Esta página existe para contar qué es y en qué se está trabajando, para que quien quiera pueda empujar el desarrollo con un donativo y para que quien quiera construirlo pueda ofrecerse. Es el expediente público de un proyecto independiente.',
  },
  {
    tag: 'propósito',
    q: '¿Qué pasa con mis datos si dono o me apunto?',
    a: 'Nada tuyo se publica. De los donativos solo se muestran cifras agregadas: cuánto se ha reunido y cuántos apoyos, nunca quién ha dado ni cuánto ha dado cada persona. El pago se hace en la plataforma de donativos (Ko-fi o PayPal), así que los datos de la tarjeta nunca pasan por esta web, y las candidaturas de voluntariado se tratan de forma confidencial y solo se usan para valorarlas.',
  },
  {
    tag: 'propósito',
    q: '¿Cuándo podré descargar ALFA?',
    a: 'La beta está cerrada y ALFA todavía se prueba en el ordenador del autor. Las dos etapas que faltan son un instalador firmado, para que Windows no avise con sustos, y la primera versión pública de descarga. Van en ese orden y dependen de la financiación.',
  },
];
