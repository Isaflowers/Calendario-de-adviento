    // Preparación futura; NO está conectada a la apertura de las puertas.
    // Al activarla en otra etapa, un día publicado debe seguir disponible para siempre.

    // Objeto de configuración para una futura función de publicación progresiva.
    // Por ahora, esta configuración no interviene en la apertura de las puertas.
    
  const FUTURE_PUBLICATION = {
      enabled: true, // Indica si la función de publicación futura está activada.
      seasonYear: 2026, // Año de la temporada del calendario.
      timeZone: "America/Bogota", // Zona horaria oficial para calcular las fechas.
      cumulativeAvailability: true, // Los días publicados permanecen disponibles.
      lockedMessage: "¡Ups! Esta sorpresa todavía no está disponible. 💗", // Mensaje para los días bloqueados.

      testMode:false, // Activa la simulación manual de fechas.
      testDate: "2026-12-26" // Fecha simulada para realizar pruebas.
  };

    // Array que contiene los títulos iniciales de las actividades.
    // Cada posición corresponde a un día: la primera al día 1, la segunda al día 2, etc.
    const titles = [
      
   "Fondos de pantalla para celular", // DÍA 1
"personalidad", // DÍA 2
"sorpresa", // DÍA 3
"Separadores de libros", // DÍA 4
"sorpresa", // DÍA 5
"test Isa", // DÍA 6
"Tarjetas navideñas", // DÍA 7
"sorpresa", // DÍA 8
"póster de Isa", // DÍA 9
"sopaDeLetras", // DÍA 10
"sorpresa", // DÍA 11
"Caja de regalo", // DÍA 12
"sorpresa", // DÍA 13
"Sliders", // DÍA 14
"Colorear", // DÍA 15
"sorpresa", // DÍA 16
"Adornos navideños", // DÍA 17
"Descubre el mensaje", // DÍA 18
"sorpresa", // DÍA 19
"Istagram", // DÍA 20
"sorpresa", // DÍA 21
"rompecabezas" // DÍA 22
   
      
//  "Test «¿A qué personaje de Isa te pareces?»",  "Separadores de libros",  "Póster de Isa",  "Bingo IsaFlowers",    "Adornos navideños",


    ];
    const fondosPantalla = [
  { archivo: "Img/f1.jpg", nombre: "Fondo navideño 1" },
  { archivo: "Img/f2.jpg", nombre: "Fondo navideño 2" },
  { archivo: "Img/f3.jpg", nombre: "Fondo navideño 3" },
  { archivo: "Img/f4.jpg", nombre: "Fondo navideño 4" },
  { archivo: "Img/f5.jpg", nombre: "Fondo navideño 5" },
  { archivo: "Img/f6.jpg", nombre: "Fondo navideño 6" }
];


    const separadores= [


  { archivo: "Img/s1.png", nombre: "Separador navideño 1" },
  { archivo: "Img/s2.png", nombre: "Separador navideño 2" },
  { archivo: "Img/s3.png", nombre: "Separador navideño 3" },
  { archivo: "Img/s4.png", nombre: "Separador navideño 4" },
  { archivo: "Img/s5.png", nombre: "Separador navideño 5" },
  { archivo: "Img/s6.png", nombre: "Separador navideño 6" }
];



    const targetasD= [


  { archivo: "Img/r1.jpg", nombre: "Tarjetas De / Para" },
  
];

    const posterdeIsa= [


  { archivo: "Img/p1.jpg", nombre: "Póster animado navideño" },
  
];

    const cajar= [


  { archivo: "Img/r2.jpg", nombre: "Plantilla de cajita navideña" },
  
];

   const colorear= [


  { archivo: "Img/c1.jpg", nombre: "image para Colorear 1" },
  { archivo: "Img/c2.jpg", nombre: "image para Colorear 2" },
  { archivo: "Img/c3.jpg", nombre: "image para Colorear 3" },
  { archivo: "Img/c4.jpg", nombre: "image para Colorear 4" }
 
];

 const rompecabezas = [

  {
    archivo: "Img/rompecabezas_isa_12_piezas.pdf",
    nombre: "Rompecabezas IsaFlowers"
  },

];


 const esferas= [

  { archivo: "Img/e1.jpg", nombre: "Esferas navideñas imprimibles" },
  
];

 const insta= [

  { archivo: "Img/i1.jpeg", nombre: "Plantilla checklist navideña" },
  
];


// Preguntas y respuestas del test de personalidad

const PREGUNTAS_PERSONALIDAD = [
    {
        pregunta: "Cuando tienes mil cosas pendientes y todo parece acumularse, ¿qué haces?",
        respuestas: [
            {
                texto: "Intento resolverlo todo al mismo tiempo, pero termino necesitando un minuto para respirar.",
                personaje: "nancy"
            },
            {
                texto: "Me pongo en marcha y voy resolviendo una cosa a la vez, ¡algo tengo que hacer!",
                personaje: "mariana"
            },
            {
                texto: "Organizo mis pendientes, establezco prioridades y procuro que todo salga bien.",
                personaje: "isabela"
            },
            {
                texto: "Busco una manera diferente de organizarme; seguro se me ocurre alguna idea.",
                personaje: "isa"
            }
        ]
    },
    {
        pregunta: "Si te proponen un reto que nunca has intentado, ¿cómo reaccionas?",
        respuestas: [
            {
                texto: "Me emociono y acepto. Ya encontraré la manera de hacerlo.",
                personaje: "mariana"
            },
            {
                texto: "Primero quiero entender bien de qué se trata para no cometer errores.",
                personaje: "isabela"
            },
            {
                texto: "Me da un poquito de nervios, pero lo intento con toda la disposición.",
                personaje: "nancy"
            },
            {
                texto: "Me imagino todas las posibilidades y pienso cómo podría hacerlo a mi manera.",
                personaje: "isa"
            }
        ]
    },
    {
        pregunta: "Imagina que organizaste algo con mucho cuidado, pero a última hora todo cambia. ¿Qué haces?",
        respuestas: [
            {
                texto: "Me cuesta un poquito procesarlo porque ya tenía todo organizado.",
                personaje: "isabela"
            },
            {
                texto: "Improviso y convierto el cambio en una oportunidad para probar algo nuevo.",
                personaje: "isa"
            },
            {
                texto: "Me preocupo por un momento, pero intento encontrar una solución sin perder la calma.",
                personaje: "nancy"
            },
            {
                texto: "Lo tomo como un desafío y busco la forma de sacar adelante el plan.",
                personaje: "mariana"
            }
        ]
    },
    {
        pregunta: "Cuando estás aprendiendo algo nuevo, ¿qué es lo que más te identifica?",
        respuestas: [
            {
                texto: "Me lanzo a practicar; prefiero aprender mientras lo intento.",
                personaje: "mariana"
            },
            {
                texto: "Me fijo en los detalles y quiero entender cada paso antes de continuar.",
                personaje: "isabela"
            },
            {
                texto: "Tengo muchas ideas y me gusta experimentar hasta encontrar mi propio estilo.",
                personaje: "isa"
            },
            {
                texto: "Al principio puedo sentirme un poco perdida, pero con paciencia voy tomando confianza.",
                personaje: "nancy"
            }
        ]
    },
    {
        pregunta: "Cuando algo te apasiona de verdad, ¿cómo lo demuestras?",
        respuestas: [
            {
                texto: "Me involucro tanto que termino pensando en nuevas ideas incluso cuando estoy haciendo otra cosa.",
                personaje: "isa"
            },
            {
                texto: "Me esfuerzo por hacerlo lo mejor posible y cuido hasta el último detalle.",
                personaje: "isabela"
            },
            {
                texto: "Le pongo toda mi energía, busco superarme y no me rindo fácilmente.",
                personaje: "mariana"
            },
            {
                texto: "Me emociono tanto que quiero hacerlo todo, aunque a veces termine con más cosas de las que puedo manejar.",
                personaje: "nancy"
            }
        ]
    }
];


// Información de los cuatro personajes
const RESULTADOS_PERSONALIDAD = {

    nancy: {
        nombre: "Nancy",
        imagen: "Img/nancy.jpg",
        titulo: "¡Respira, Nancy!",
        descripcion: "Eres de las personas que quieren hacer todo bien, pero cuando te ponen mil cosas encima al mismo tiempo, tu cerebro decide tomarse un descanso. Tienes un corazón enorme, mucha disposición y un talento inexplicable para protagonizar situaciones inesperadas",
        frase: "Yo tenía todo bajo control… ¿o no?"
    },

    mariana: {
        nombre: "Mariana Samacá",
        imagen: "Img/mariana.png",
        titulo: "¡A toda velocidad, Mariana!",
        descripcion: "Tú no naciste para quedarte mirando desde la línea de salida. Si hay un reto, quieres intentarlo; si hay un obstáculo, buscas cómo saltarlo. A veces vas tan rápido que se te olvida mirar por dónde vas, ¡pero rendirse definitivamente no está en tus planes!",
        frase: "¿Y si lo intentamos? ¡Qué puede salir mal!"
    },

    isabela: {
        nombre: "Isabela Madrigal",
        imagen: "Img/isabela.jpg",
        titulo: "¡Todo en su lugar, Isabela!",
        descripcion: "Tienes un talento especial para hacer que todo parezca perfecto. Te gusta cuidar los detalles, organizar las cosas y que cada pieza encaje en su lugar. Eso sí, a veces necesitas recordar que no pasa absolutamente nada si algo sale diferente a lo planeado.",
        frase: "No estaba en mis planes, pero quedó bonito."
    },

    isa: {
        nombre: "Isa Garcés",
        imagen: "Img/isa.png",
        titulo: "¡Una idea tras otra!",
        descripcion: "Tienes un talento especial para hacer que todo parezca perfecto. Te gusta cuidar los detalles, organizar las cosas y que cada pieza encaje en su lugar. Eso sí, a veces necesitas recordar que no pasa absolutamente nada si algo sale diferente a lo planeado.",
        frase: "Tengo una idea… ¡y otra, y otra!"
    }

};



const PREGUNTAS_QUIZ_ISA = [
    {
        pregunta: "¿Cómo se llama el personaje de Isa en la serie Pálpito?",
        respuestas: [
            { texto: "Oriana", correcta: true },
            { texto: "Mariana", correcta: false },
            { texto: "Isabela", correcta: false },
            { texto: "Camila", correcta: false }
        ]
    },
    {
        pregunta: "¿En qué año se estrenó Nick en el punto de control?",
        respuestas: [
            { texto: "2022", correcta: false },
            { texto: "2023", correcta: true },
            { texto: "2024", correcta: false },
            { texto: "2021", correcta: false }
        ]
    },
    {
        pregunta: "¿A qué personaje de Disney le dio voz Isa?",
        respuestas: [
            { texto: "Mirabel Madrigal", correcta: false },
            { texto: "Dolores Madrigal", correcta: false },
            { texto: "Isabela Madrigal", correcta: true },
            { texto: "Luisa Madrigal", correcta: false }
        ]
    },
    {
        pregunta: "¿Cuál es la primera frase que dice Isabela Madrigal?",
        respuestas: [
            { texto: "¿Quién quiere más rosado?", correcta: true },
            { texto: "¿Quién quiere más flores?", correcta: false },
            { texto: "¿Quién quiere más colores?", correcta: false },
            { texto: "¿Quién quiere más morado?", correcta: false }
        ]
    },
    {
        pregunta: "¿Cómo se llama el personaje al que Isa le da voz en El Team?",
        respuestas: [
            { texto: "Oriana", correcta: false },
            { texto: "Mariana", correcta: true },
            { texto: "Isabela", correcta: false },
            { texto: "Juliana", correcta: false }
        ]
    },
    {
        pregunta: "¿Cuándo salió el álbum completo de Isa?",
        respuestas: [
            { texto: "28/02/2024", correcta: false },
            { texto: "28/03/2025", correcta: false },
            { texto: "28/02/2025", correcta: true },
            { texto: "28/01/2025", correcta: false }
        ]
    },
    {
        pregunta: "Completa la frase: «Un destino diferente, otra palma de la mano…»",
        respuestas: [
            { texto: "Habrían hecho de esta loca un coco menos enredado", correcta: true },
            { texto: "Habrían hecho de esta vida un camino menos complicado", correcta: false },
            { texto: "Habrían hecho de esta historia un destino inesperado", correcta: false },
            { texto: "Habrían hecho de esta loca un mundo más complicado", correcta: false }
        ]
    },
    {
        pregunta: "¿A qué edad formó Isa su primera banda y cómo se llamaba?",
        respuestas: [
            { texto: "A los 8 años, Color of Resistance", correcta: false },
            { texto: "A los 9 años, Color of Resistance", correcta: true },
            { texto: "A los 9 años, Colors of Resistance", correcta: false },
            { texto: "A los 10 años, Color of Resistance", correcta: false }
        ]
    },
    {
        pregunta: "¿Cómo se llama la primera canción que lanzó Isa?",
        respuestas: [
            { texto: "Lo intento", correcta: true },
            { texto: "Lo consigo", correcta: false },
            { texto: "Lo que siento", correcta: false },
            { texto: "Lo recuerdo", correcta: false }
        ]
    },
    {
        pregunta: "¿De qué carrera se graduó Isa?",
        respuestas: [
            { texto: "Comunicación Social", correcta: false },
            { texto: "Relaciones Internacionales", correcta: false },
            { texto: "Ciencia Política", correcta: true },
            { texto: "Psicología", correcta: false }
        ]
    }
];




    // Array de símbolos y emojis que se utilizarán como decoración en las puertas y las ventanas emergentes.
    // La posición de cada símbolo corresponde al número del día menos uno.
    const symbols = ["🎀","🎁","✨","📖","🌸","🗓️","🎨","💗","❄️","✦","🎄","📱","💌","🧩","🎁","✿","⭐","🎀","❄️","✦","💗","🌸","🏅","✨"];

    // Crea automáticamente 24 objetos, uno por cada día del calendario.
    // Array.from genera un array de 24 posiciones.
    // length:24 establece la cantidad de elementos.
    // (_,i) representa cada posición del array; i comienza en cero.
    // El objeto generado contiene los datos iniciales de cada día.
    const defaults = Array.from({length:24},(_,i)=>({
      day:i+1, // Número del día. Se suma uno porque las posiciones del array empiezan en cero.
      title:titles[i] || (i===22?"Certificado de fan":i===23?"Lanzamiento de IsaFlowers Universe":"Actividad por definir"), // Usa el título correspondiente; si no existe, asigna un título alternativo según el día.
      message:"", // Campo inicial para el mensaje de presentación.
      instructions:"", // Campo inicial para las instrucciones de la actividad.
      image_url:"", // Campo inicial para la URL de la imagen.
      file_url:"", // Campo inicial para la URL de un archivo descargable o consultable.
      activity_url:"", // Campo inicial para la URL de la actividad.
      external_url:"" // Campo inicial para un enlace externo adicional.
    }));

   
    // Función auxiliar abreviada para localizar elementos HTML mediante su ID.
    // Recibe un identificador y devuelve el elemento correspondiente del documento.
    const $=id=>document.getElementById(id);

    // Carga bajo demanda la librería que convierte el certificado en una imagen PNG.
    // Se conserva la promesa para evitar insertar el mismo script varias veces.
    let htmlToImageLoader;
    function cargarHtmlToImage() {
      if (window.htmlToImage?.toPng) {
        return Promise.resolve(window.htmlToImage);
      }

      if (!htmlToImageLoader) {
        htmlToImageLoader = new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.min.js";
          script.onload = () => {
            if (window.htmlToImage?.toPng) {
              resolve(window.htmlToImage);
            } else {
              reject(new Error("La librería de imágenes se cargó sin exponer htmlToImage."));
            }
          };
          script.onerror = () => reject(new Error("No se pudo cargar html-to-image desde jsDelivr."));
          document.head.appendChild(script);
        });
      }

      return htmlToImageLoader;
    }

    // Variables que mantienen el estado actual de la aplicación.
    let records=[], ready=false, mode="visitor", currentDay=1, previousFocus=null;
    // records: almacena los registros recibidos desde la fuente de datos.
    // ready: indica si la conexión con la fuente de datos está lista.
    // mode: guarda la vista activa; inicialmente es la del visitante.
    // currentDay: guarda el número del día que se está consultando.
    // previousFocus: conserva el elemento que tenía el foco antes de abrir el modal.

    // Obtiene y guarda referencias a dos elementos principales del HTML.
    const grid=$("calendar-grid"),backdrop=$("modal-backdrop");
    // grid: contenedor donde se generan las 24 puertas.
    // backdrop: fondo que contiene la ventana emergente.

    // Busca un registro dentro del array records usando su clave identificadora.
    // find devuelve el primer registro que cumple la condición o undefined si no encuentra ninguno.
    function recordFor(key){return records.find(r=>r.record_key===key)}

    // Obtiene los datos de un día específico.
    // Combina los valores predeterminados con los datos guardados para ese día.
    // Si existen datos guardados, estos reemplazan los valores iniciales correspondientes.
    function dayData(day){return {...defaults[day-1],...(recordFor("day-"+day)||{})}}

    // Comprueba si una dirección web es válida y utiliza el protocolo HTTPS.
    // Intenta crear un objeto URL a partir del valor recibido.
    // Si la dirección no puede procesarse, o no utiliza HTTPS, la función devuelve false.
    function validUrl(value){try{return new URL(value).protocol==="https:"}catch{return false}}

    // Comprueba que todas las direcciones URL del objeto sean válidas.
    // every verifica que cada una de las cuatro propiedades cumpla la condición.
    // Los campos vacíos también se consideran válidos.
    function linksValid(data){return ["image_url","file_url","activity_url","external_url"].every(k=>!data[k]||validUrl(data[k]))}

    // Función para agregar un enlace a la lista de enlaces del modal.
    // Recibe el texto que verá el usuario y la dirección web correspondiente.
    function addLink(label,url){
      // Si la dirección no es HTTPS válida, no se crea el enlace.
      if(!validUrl(url))return;

      // Crea dinámicamente un elemento HTML de tipo enlace.
      const a=document.createElement("a");

      // Define la dirección a la que llevará el enlace.
      a.href=url;

      // Abre el enlace en una pestaña nueva.
      a.target="_blank";

      // Aplica medidas de seguridad y privacidad al abrir una pestaña nueva.
      a.rel="noopener noreferrer";

      // Establece el texto visible del enlace.
      a.textContent=label;

      // Asigna la clase CSS canva-link.
      a.className="canva-link";

      // Agrega el enlace creado al contenedor de enlaces del modal.
      $("modal-links").appendChild(a);
    }

    // Función encargada de mostrar las fotografías de la portada y del calendario.
    function renderPhotos(){

      // Busca el registro que contiene la información de las fotografías.
      const photo=recordFor("photos");

      // Recorre los dos espacios de fotografía: portada y sección del calendario.
      // place identifica el espacio visual y key identifica la propiedad que contiene su URL.
      [["hero","hero_photo"],["calendar","calendar_photo"]].forEach(([place,key])=>{

        // Obtiene la URL guardada para la fotografía correspondiente.
        // Si no existe, utiliza una cadena vacía.
        const url=photo?.[key]||"";

        // Obtiene el elemento de imagen y el espacio provisional de ese lugar.
        const image=$(place+"-photo"),placeholder=$(place+"-photo-placeholder");

        // Comprueba si la URL es válida.
        if(validUrl(url)){

          // Asigna la dirección a la imagen.
          image.src=url;

          // Muestra la imagen.
          image.hidden=false;

          // Oculta el espacio provisional.
          placeholder.hidden=true
        }

        // Si la dirección no es válida o está vacía:
        else{

          // Elimina el atributo src de la imagen.
          image.removeAttribute("src");

          // Oculta la imagen.
          image.hidden=true;

          // Muestra el espacio provisional.
          placeholder.hidden=false
        }

        // Coloca la URL correspondiente dentro del campo de edición de fotografías.
        $(place+"-photo-url").value=url;
      });
    }


    //==========================Parte 2. Creación de puertas y contenido de las sorpresas=================///


    // Función que construye visualmente las 24 puertas del calendario.
  function renderCalendar() {
    // Elimina todos los elementos que existan actualmente dentro de la cuadrícula.
    // Esto permite volver a generar las puertas con los datos actualizados.
    grid.replaceChildren();

    // Recorre los 24 objetos predeterminados, uno por cada día.
    defaults.forEach(defaultItem => {
      // Obtiene la información actualizada del día.
      const item = dayData(defaultItem.day), button = document.createElement("button");

      // Configura el botón que representa la puerta.
      // type="button" evita que se comporte como botón de envío de un formulario.
      // La clase door aplica el diseño de las puertas.
      // La clase canva-button añade otra clase de estilo.
      // Los días 24 (o mayores) reciben también la clase special.
      button.type = "button";
      button.className = "door canva-button" + (item.day >= 24 ? " special" : "");

      // Establece una descripción accesible para cada puerta.
      // El contenido cambia dependiendo de si se está en modo administrador o visitante.
      button.setAttribute("aria-label", `Día ${item.day}: ${item.title}. ${mode === "admin" ? "Editar y probar" : "Abrir sorpresa"}`);

      // Crea el elemento que contiene el lazo decorativo.
      const bow = document.createElement("span");
      bow.className = "bow";
      bow.setAttribute("aria-hidden", "true");
      bow.textContent = "🎀";

      // Crea el elemento que muestra el número del día.
      const number = document.createElement("span");
      number.className = "door-number";
      number.textContent = item.day;

      // Crea el elemento decorativo de la estrella.
      const star = document.createElement("span");
      star.className = "door-star";
      star.setAttribute("aria-hidden", "true");
      star.textContent = "✦";

      // Crea el elemento que indica la acción disponible en la puerta.
      // El texto cambia según el modo activo.
      const status = document.createElement("span");
      status.className = "door-status";
      status.textContent = mode === "admin" ? "Editar sorpresa" : "Abrir sorpresa";

      // Inserta los elementos restantes dentro del botón de la puerta.
      button.append(bow, number, star, status);

      // Asigna un evento de clic a la puerta.
      // Cuando se pulsa, ejecuta openDay y le pasa el número del día correspondiente.
      button.addEventListener("click", () => openDay(item.day));

      // Agrega el botón terminado a la cuadrícula del calendario.
      grid.appendChild(button);
    });
  }

    // Función que actualiza el contenido de la ventana emergente según el día seleccionado.
    function renderPreview(item){

      // Coloca el símbolo correspondiente al día en el icono del modal.
      $("modal-icon").textContent=symbols[item.day-1];

      // Establece el texto pequeño que aparece sobre el título.
      // Incluye el número del día y una descripción que cambia según el modo activo.
      $("modal-kicker").textContent=`Sorpresa del día ${item.day} `;

      // Coloca el título de la actividad en el modal.
      // Si no existe, muestra "Actividad por definir".
      $("modal-title").textContent=item.title||"Actividad por definir";

      // Construye el mensaje que se mostrará en el modal.
      // Combina el mensaje y las instrucciones, separándolos mediante dos saltos de línea.
      // filter(Boolean) elimina los valores vacíos.
      // Si ambos campos están vacíos, muestra un mensaje alternativo.
      // Para los días 16 al 22 utiliza un mensaje específico.
      $("modal-message").textContent=[item.message,item.instructions].filter(Boolean).join("\n\n") ||
        (item.day>=16&&item.day<=22?"Una propuesta visual para este día. Su contenido definitivo todavía está por definir. ♡":"Una sorpresa preparada para este día. Su contenido se agregará aquí muy pronto. ♡");

      // Comprueba si existe una URL válida para la imagen de la actividad.
      // También obtiene el elemento HTML que mostrará esa imagen.
      const hasImage=validUrl(item.image_url),image=$("day-image");

      // Oculta el contenedor de imagen cuando no hay una dirección válida.
      // Si hay una dirección válida, muestra el contenedor.
      $("modal-image-wrap").hidden=!hasImage;

      // Si la imagen es válida:
      if(hasImage){

        // Asigna la dirección de la imagen.
        image.src=item.image_url;

        // Establece un texto alternativo que identifica el día de la actividad.
        image.alt=`Diseño de la sorpresa del día ${item.day}`
      }

      // Si no hay una imagen válida:
      else

        // Elimina el atributo src de la imagen.
        image.removeAttribute("src");

      // Muestra la vista previa decorativa únicamente cuando no existe una imagen válida.
      $("preview-art").hidden=hasImage;

      // Coloca el símbolo correspondiente al día dentro de la vista previa.
      $("preview-symbol").textContent=symbols[item.day-1];

      // Establece el texto descriptivo de la vista previa.
      // Los días 16 al 22 muestran una descripción específica.
      $("preview-caption").textContent=item.day>=16&&item.day<=22?"Propuesta visual editable":"Vista previa de la sorpresa";

      // Elimina los enlaces que estuvieran previamente dentro del modal.
$("fondos-galeria").replaceChildren();
$("fondos-galeria").hidden = true;
      // Intenta agregar el enlace para consultar o descargar el archivo.
      // Solo se agrega si la dirección HTTPS es válida.
      addLink("Ver o descargar archivo ↗",item.file_url);

      // Intenta agregar el enlace para abrir la actividad.
      addLink("Abrir actividad ↗",item.activity_url);

      // Intenta agregar un enlace externo adicional.
      addLink("Visitar enlace ↗",item.external_url);

      // Controla la visibilidad del mensaje alternativo del modal.
      // Se oculta cuando no se está en modo administrador,
      // cuando hay una imagen válida o cuando existen enlaces disponibles.
      $("modal-empty").hidden=mode!=="admin"||hasImage||$("modal-links").children.length>0;
    }

    // Función que recopila los datos introducidos en el formulario de edición.


    // Función que abre la ventana emergente de un día específico.

    //==========================Validador de fechas==========================//

    // Obtiene la fecha actual según la zona horaria oficial.
    // Durante las pruebas utiliza la fecha configurada manualmente.
    function getColombiaDate(){

      // Comprueba si el modo de prueba está activado.
      if(FUTURE_PUBLICATION.testMode){

        // Recupera la fecha manual configurada.
        const testDate=FUTURE_PUBLICATION.testDate;

        // Comprueba el formato de la fecha.
        if(/^\d{4}-\d{2}-\d{2}$/.test(testDate)){

          // Separa el año, mes y día.
          const [year,month,day]=testDate.split("-").map(Number);

          // Comprueba que la fecha exista realmente.
          const date=new Date(Date.UTC(year,month-1,day));

          if(
            date.getUTCFullYear()===year &&
            date.getUTCMonth()===month-1 &&
            date.getUTCDate()===day
          ){
            return testDate;
          }
        }

        // Si la fecha manual es incorrecta, muestra un error.
        throw new Error("La fecha de prueba no es válida.");
      }

      // Obtiene la fecha real utilizando la zona horaria de Colombia.
      const parts=new Intl.DateTimeFormat("en-CA",{
        timeZone:FUTURE_PUBLICATION.timeZone,
        year:"numeric",
        month:"2-digit",
        day:"2-digit"
      }).formatToParts(new Date());

      // Organiza los componentes de la fecha.
      const dateParts={};

      parts.forEach(part=>{
        dateParts[part.type]=part.value;
      });

      // Devuelve la fecha en formato año-mes-día.
      return `${dateParts.year}-${dateParts.month}-${dateParts.day}`;
    }


    // Comprueba si una puerta ya está habilitada.
    function isDoorAvailable(day){

      // Si la publicación progresiva está desactivada,
      // permite el funcionamiento habitual del calendario.
      if(!FUTURE_PUBLICATION.enabled)return true;

      // Convierte el número recibido en un valor numérico.
      const dayNumber=Number(day);

      // Comprueba que el número corresponda a una puerta válida.
      if(!Number.isInteger(dayNumber)||dayNumber<1||dayNumber>24){
        return false;
      }

      // Obtiene la fecha oficial o simulada.
      const currentDate=getColombiaDate();

      // Construye la fecha de apertura de la puerta.
      const releaseDate=
        `${FUTURE_PUBLICATION.seasonYear}-12-${String(dayNumber).padStart(2,"0")}`;

      // Si la disponibilidad no es acumulativa,
      // solamente permite abrir la puerta durante su fecha.
      if(!FUTURE_PUBLICATION.cumulativeAvailability){
        return currentDate===releaseDate;
      }

      // Permite abrir las puertas cuya fecha ya llegó.
      return currentDate>=releaseDate;
    }




  // ==========================================
  // CERTIFICADO PERSONALIZADO - PUERTA 23
  // ==========================================

  // Construye el formulario y el certificado dentro del modal existente.
  function renderCertificate() {

      $("modal-icon").textContent = "🏅";
      $("modal-kicker").textContent = "UNA SORPRESA ESPECIAL · ISA FLOWERS ♡";
      $("modal-title").textContent = "¡Tu certificado de fan!";

      $("modal-message").textContent =
          "Escribe tu nombre y recibe un reconocimiento por formar parte de este universo. 🎀";

      // Ocultar los elementos de la vista normal.
$("modal-image-wrap").hidden = true;
$("preview-art").hidden = true;
$("modal-empty").hidden = true;

// Limpiar y ocultar la galería de fondos de pantalla.
$("fondos-galeria").replaceChildren();
$("fondos-galeria").hidden = true;

      const contenido = $("modal-links");
      contenido.replaceChildren();

      // Formulario.
      const formulario = document.createElement("form");
      formulario.id = "formularioCertificado";
      formulario.style.cssText =
          "display:flex;flex-direction:column;gap:12px;width:100%;";

      const etiqueta = document.createElement("label");
      etiqueta.textContent = "¿Cómo quieres que aparezca tu nombre?";
      etiqueta.htmlFor = "nombreCertificadoInput";

      const campo = document.createElement("input");
      campo.id = "nombreCertificadoInput";
      campo.type = "text";
      campo.placeholder = "Escribe tu nombre...";
      campo.maxLength = 50;
      campo.required = true;
      campo.style.cssText =
          "width:100%;padding:13px;border:1px solid #d9a8c5;border-radius:12px;font:inherit;box-sizing:border-box;";

      const generar = document.createElement("button");
      generar.type = "submit";
      generar.textContent = "Generar mi certificado ♡";
      generar.className = "canva-button";
      generar.style.cssText =
          "padding:12px 20px;border:0;border-radius:12px;cursor:pointer;font:inherit;";

      formulario.append(etiqueta, campo, generar);

      // Área donde aparecerá el certificado.
      const resultado = document.createElement("div");
      resultado.id = "resultadoCertificado";
      resultado.hidden = true;
      resultado.style.cssText =
          "width:100%;display:none;flex-direction:column;align-items:center;gap:14px;";

      const certificado = document.createElement("div");
      certificado.id = "certificadoFinal";
      certificado.style.cssText =
          "position:relative;width:100%;max-width:650px;margin:auto;";

      const imagen = document.createElement("img");
      imagen.src = "Img/certificado.jpg";
      imagen.alt = "Certificado FUN";
      imagen.style.cssText = "width:100%;display:block;";

      const nombre = document.createElement("div");
      nombre.id = "nombreCertificado";
      nombre.style.cssText =
          "position:absolute;top:53.5%;left:50%;transform:translate(-50%,-50%);width:85%;text-align:center;font-family:Georgia,serif;font-size:35px;color:#75405e;overflow-wrap:anywhere;";

      certificado.append(imagen, nombre);

      const mensaje = document.createElement("p");
      mensaje.textContent = "¡Tu certificado está listo! Ya puedes guardarlo. ♡";

      const descargar = document.createElement("button");
      descargar.type = "button";
      descargar.textContent = "Descargar certificado ♡";
      descargar.className = "canva-button";
      descargar.style.cssText =
          "padding:12px 20px;border:0;border-radius:12px;cursor:pointer;font:inherit;";

      const volver = document.createElement("button");
      volver.type = "button";
      volver.textContent = "Volver";
      volver.className = "canva-button";
      volver.style.cssText =
          "padding:10px 20px;border:0;border-radius:12px;cursor:pointer;font:inherit;";

      resultado.append(certificado, mensaje, descargar, volver);

      contenido.append(formulario, resultado);

      // Generar certificado.
      formulario.addEventListener("submit", function(event) {
          event.preventDefault();

          const texto = campo.value.trim();

          if (!texto) {
              Swal.fire({
                  title: "¡Un momentito! 🎀",
                  text: "Por favor, escribe tu nombre.",
                  confirmButtonText: "Entendido ♡",
                  buttonsStyling: false,
                  customClass: { popup: "modal-certificado-coquette" }
              });
              return;
          }

          if (!imagen.complete || imagen.naturalWidth === 0) {
              Swal.fire({
                  title: "¡Ups! ♡",
                  text: "No se pudo cargar Img/certificado.jpg. Revisa la ubicación de la imagen.",
                  confirmButtonText: "Entendido ♡",
                  buttonsStyling: false,
                  customClass: { popup: "modal-certificado-coquette" }
              });
              return;
          }

          nombre.textContent = texto;
          formulario.style.display = "none";
          resultado.hidden = false;
          resultado.style.display = "flex";
      });

      // Descargar certificado.
      descargar.addEventListener("click", async function() {
          try {
              const imageExporter = await cargarHtmlToImage();
              await document.fonts.ready;

              const imagenPNG = await imageExporter.toPng(certificado, {
                  pixelRatio: 2,
                  cacheBust: true
              });

              const enlace = document.createElement("a");
              enlace.download = "Mi-certificado-FUN.png";
              enlace.href = imagenPNG;
              enlace.click();

          } catch (error) {
              console.error("Error al generar el certificado:", error);

              Swal.fire({
                  title: "¡Ups! ♡",
                  text: "No se pudo generar el certificado. Revisa la consola.",
                  confirmButtonText: "Entendido ♡",
                  buttonsStyling: false,
                  customClass: { popup: "modal-certificado-coquette" }
              });
          }
      });

      // Volver al formulario.
      volver.addEventListener("click", function() {
          resultado.hidden = true;
          resultado.style.display = "none";
          formulario.style.display = "flex";
          campo.focus();
      });

      // Comprobar la carga de la imagen.
      imagen.addEventListener("error", function() {
          console.error("No se encontró Img/certificado.jpg");
      });

      campo.focus();
  }

function renderFondosPantalla() {
  const contenedor = $("fondos-galeria");

  // Limpiar los enlaces y la galería anterior.
  $("modal-links").replaceChildren();
  contenedor.replaceChildren();

  // Mostrar la galería.
  contenedor.hidden = false;
  // Restablecer los textos generales del modal.
$("modal-kicker").textContent = `SORPRESA DEL DÍA ${currentDay}`;
$("modal-title").textContent = "Fondos navideños para tu celular";
$("modal-message").textContent = "Elige el fondo que más te guste y llena tu celular de Navidad. ♡";

  // Ocultar elementos que no necesitamos en esta actividad.
  $("modal-image-wrap").hidden = true;
  $("preview-art").hidden = true;
  $("modal-empty").hidden = true;

  // Crear las tarjetas.
  fondosPantalla.forEach(fondo => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "fondo-card";

    const imagen = document.createElement("img");
    imagen.src = fondo.archivo;
    imagen.alt = fondo.nombre;
    imagen.loading = "lazy";

    const nombre = document.createElement("p");
    nombre.textContent = fondo.nombre;

    const descargar = document.createElement("button");
    descargar.textContent = "Descargar";
    descargar.className = "canva-button";
    descargar.type = "button";

    descargar.addEventListener("click", async () => {
      try {
        const respuesta = await fetch(fondo.archivo);

        if (!respuesta.ok) {
          throw new Error("No se pudo obtener la imagen");
        }

        const blob = await respuesta.blob();
        const url = URL.createObjectURL(blob);

        const enlace = document.createElement("a");
        enlace.href = url;
        enlace.download = fondo.nombre + ".jpg";

        document.body.appendChild(enlace);
        enlace.click();
        enlace.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

      } catch (error) {
        console.error("Error al descargar:", error);
        alert("No se pudo descargar la imagen.");
      }
    });

    tarjeta.append(imagen, nombre, descargar);
    contenedor.appendChild(tarjeta);
  });
}


function renderSeparadores() {
  const contenedor = $("fondos-galeria");

  // Limpiar los enlaces y la galería anterior.
  $("modal-links").replaceChildren();
  contenedor.replaceChildren();

  // Mostrar la galería.
  contenedor.hidden = false;
  // Restablecer los textos generales del modal.
$("modal-kicker").textContent = `SORPRESA DEL DÍA ${currentDay}`;
$("modal-title").textContent = "Separadores navideños para tus libros";
$("modal-message").textContent = "Elige tus separadores navideños favoritos y descárgalos para tus lecturas. ♡";

  // Ocultar elementos que no necesitamos en esta actividad.
  $("modal-image-wrap").hidden = true;
  $("preview-art").hidden = true;
  $("modal-empty").hidden = true;

  // Crear las tarjetas.
  separadores.forEach(fondo => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "fondo-card";

    const imagen = document.createElement("img");
    imagen.src = fondo.archivo;
    imagen.alt = fondo.nombre;
    imagen.loading = "lazy";

    const nombre = document.createElement("p");
    nombre.textContent = fondo.nombre;

    const descargar = document.createElement("button");
    descargar.textContent = "Descargar";
    descargar.className = "canva-button";
    descargar.type = "button";

    descargar.addEventListener("click", async () => {
      try {
        const respuesta = await fetch(fondo.archivo);

        if (!respuesta.ok) {
          throw new Error("No se pudo obtener la imagen");
        }

        const blob = await respuesta.blob();
        const url = URL.createObjectURL(blob);

        const enlace = document.createElement("a");
        enlace.href = url;
        enlace.download = fondo.nombre + ".jpg";

        document.body.appendChild(enlace);
        enlace.click();
        enlace.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

      } catch (error) {
        console.error("Error al descargar:", error);
        alert("No se pudo descargar la imagen.");
      }
    });

    tarjeta.append(imagen, nombre, descargar);
    contenedor.appendChild(tarjeta);
  });
}




function rendertargetasD() {
  const contenedor = $("tarjetas-galeria");

  // Limpiar los enlaces y la galería anterior.
  $("modal-links").replaceChildren();
  contenedor.replaceChildren();

  // Mostrar la galería.
  contenedor.hidden = false;
  // Restablecer los textos generales del modal.
$("modal-kicker").textContent = `SORPRESA DEL DÍA ${currentDay}`;
$("modal-title").textContent = "Tarjetas navideñas para regalo";
$("modal-message").textContent = "Elige tus tarjetas navideñas favoritas y pégalas en todos tus regalos. ♡";

  // Ocultar elementos que no necesitamos en esta actividad.
  $("modal-image-wrap").hidden = true;
  $("preview-art").hidden = true;
  $("modal-empty").hidden = true;

  // Crear las tarjetas.
  targetasD.forEach(fondo => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "fondo-card";

    const imagen = document.createElement("img");
    imagen.src = fondo.archivo;
    imagen.alt = fondo.nombre;
    imagen.loading = "lazy";

    const nombre = document.createElement("p");
    nombre.textContent = fondo.nombre;

    const descargar = document.createElement("button");
    descargar.textContent = "Descargar";
    descargar.className = "canva-button";
    descargar.type = "button";

    descargar.addEventListener("click", async () => {
      try {
        const respuesta = await fetch(fondo.archivo);

        if (!respuesta.ok) {
          throw new Error("No se pudo obtener la imagen");
        }

        const blob = await respuesta.blob();
        const url = URL.createObjectURL(blob);

        const enlace = document.createElement("a");
        enlace.href = url;
        enlace.download = fondo.nombre + ".jpg";

        document.body.appendChild(enlace);
        enlace.click();
        enlace.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

      } catch (error) {
        console.error("Error al descargar:", error);
        alert("No se pudo descargar la imagen.");
      }
    });

    tarjeta.append(imagen, nombre, descargar);
    contenedor.appendChild(tarjeta);
  });
}



function renderPoster() {
  const contenedor = $("tarjetas-galeria");

  // Limpiar los enlaces y la galería anterior.
  $("modal-links").replaceChildren();
  contenedor.replaceChildren();

  // Mostrar la galería.
  contenedor.hidden = false;
  // Restablecer los textos generales del modal.
$("modal-kicker").textContent = `SORPRESA DEL DÍA ${currentDay}`;
$("modal-title").textContent = "Póster navideño";
$("modal-message").textContent = "Descarga tu póster para esta Navidad. ♡";

  // Ocultar elementos que no necesitamos en esta actividad.
  $("modal-image-wrap").hidden = true;
  $("preview-art").hidden = true;
  $("modal-empty").hidden = true;

  // Crear las tarjetas.
  posterdeIsa.forEach(fondo => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "fondo-card";

    const imagen = document.createElement("img");
    imagen.src = fondo.archivo;
    imagen.alt = fondo.nombre;
    imagen.loading = "lazy";

    const nombre = document.createElement("p");
    nombre.textContent = fondo.nombre;

    const descargar = document.createElement("button");
    descargar.textContent = "Descargar";
    descargar.className = "canva-button";
    descargar.type = "button";

    descargar.addEventListener("click", async () => {
      try {
        const respuesta = await fetch(fondo.archivo);

        if (!respuesta.ok) {
          throw new Error("No se pudo obtener la imagen");
        }

        const blob = await respuesta.blob();
        const url = URL.createObjectURL(blob);

        const enlace = document.createElement("a");
        enlace.href = url;
        enlace.download = fondo.nombre + ".jpg";

        document.body.appendChild(enlace);
        enlace.click();
        enlace.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

      } catch (error) {
        console.error("Error al descargar:", error);
        alert("No se pudo descargar la imagen.");
      }
    });

    tarjeta.append(imagen, nombre, descargar);
    contenedor.appendChild(tarjeta);
  });
}



function renderCajaR() {
  const contenedor = $("tarjetas-galeria");

  // Limpiar los enlaces y la galería anterior.
  $("modal-links").replaceChildren();
  contenedor.replaceChildren();

  // Mostrar la galería.
  contenedor.hidden = false;
  // Restablecer los textos generales del modal.
$("modal-kicker").textContent = `SORPRESA DEL DÍA ${currentDay}`;
$("modal-title").textContent = "Cajita de regalo navideña";
$("modal-message").textContent = "Descarga tu plantilla navideña y ármala. ♡";

  // Ocultar elementos que no necesitamos en esta actividad.
  $("modal-image-wrap").hidden = true;
  $("preview-art").hidden = true;
  $("modal-empty").hidden = true;

  // Crear las tarjetas.
 cajar.forEach(fondo => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "fondo-card";

    const imagen = document.createElement("img");
    imagen.src = fondo.archivo;
    imagen.alt = fondo.nombre;
    imagen.loading = "lazy";

    const nombre = document.createElement("p");
    nombre.textContent = fondo.nombre;

    const descargar = document.createElement("button");
    descargar.textContent = "Descargar";
    descargar.className = "canva-button";
    descargar.type = "button";

    descargar.addEventListener("click", async () => {
      try {
        const respuesta = await fetch(fondo.archivo);

        if (!respuesta.ok) {
          throw new Error("No se pudo obtener la imagen");
        }

        const blob = await respuesta.blob();
        const url = URL.createObjectURL(blob);

        const enlace = document.createElement("a");
        enlace.href = url;
        enlace.download = fondo.nombre + ".jpg";

        document.body.appendChild(enlace);
        enlace.click();
        enlace.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

      } catch (error) {
        console.error("Error al descargar:", error);
        alert("No se pudo descargar la imagen.");
      }
    });

    tarjeta.append(imagen, nombre, descargar);
    contenedor.appendChild(tarjeta);
  });
}


function rendercolor() {
  const contenedor = $("fondos-galeria");

  // Limpiar los enlaces y la galería anterior.
  $("modal-links").replaceChildren();
  contenedor.replaceChildren();

  // Mostrar la galería.
  contenedor.hidden = false;
  // Restablecer los textos generales del modal.
$("modal-kicker").textContent = `SORPRESA DEL DÍA ${currentDay}`;
$("modal-title").textContent = "Colorea la Navidad";
$("modal-message").textContent = "Elige tus dibujos navideños favoritos, descárgalos y colórealos. ♡";

  // Ocultar elementos que no necesitamos en esta actividad.
  $("modal-image-wrap").hidden = true;
  $("preview-art").hidden = true;
  $("modal-empty").hidden = true;

  // Crear las tarjetas.
  colorear.forEach(fondo => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "fondo-card";

    const imagen = document.createElement("img");
    imagen.src = fondo.archivo;
    imagen.alt = fondo.nombre;
    imagen.loading = "lazy";

    const nombre = document.createElement("p");
    nombre.textContent = fondo.nombre;

    const descargar = document.createElement("button");
    descargar.textContent = "Descargar";
    descargar.className = "canva-button";
    descargar.type = "button";

    descargar.addEventListener("click", async () => {
      try {
        const respuesta = await fetch(fondo.archivo);

        if (!respuesta.ok) {
          throw new Error("No se pudo obtener la imagen");
        }

        const blob = await respuesta.blob();
        const url = URL.createObjectURL(blob);

        const enlace = document.createElement("a");
        enlace.href = url;
        enlace.download = fondo.nombre + ".jpg";

        document.body.appendChild(enlace);
        enlace.click();
        enlace.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

      } catch (error) {
        console.error("Error al descargar:", error);
        alert("No se pudo descargar la imagen.");
      }
    });

    tarjeta.append(imagen, nombre, descargar);
    contenedor.appendChild(tarjeta);
  });
}

function renderRompecabeza() {
  const contenedor = $("tarjetas-galeria");

  // Limpiar los enlaces y la galería anterior.
  $("modal-links").replaceChildren();
  contenedor.replaceChildren();

  // Mostrar la galería.
  contenedor.hidden = false;
  // Restablecer los textos generales del modal.
$("modal-kicker").textContent = `SORPRESA DEL DÍA ${currentDay}`;
$("modal-title").textContent = "Rompecabezas";
$("modal-message").textContent = "Descarga, imprime, recorta y arma tu sorpresa navideña. ♡";

  // Ocultar elementos que no necesitamos en esta actividad.
  $("modal-image-wrap").hidden = true;
  $("preview-art").hidden = true;
  $("modal-empty").hidden = true;

  // Crear las tarjetas.
  rompecabezas.forEach(fondo => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "fondo-card";

    const imagen = document.createElement("p");
imagen.textContent = "🧩 ";

    const nombre = document.createElement("p");
    nombre.textContent = fondo.nombre;

    const descargar = document.createElement("button");
    descargar.textContent = "Descargar";
    descargar.className = "canva-button";
    descargar.type = "button";

    descargar.addEventListener("click", async () => {
      try {
        const respuesta = await fetch(fondo.archivo);

        if (!respuesta.ok) {
          throw new Error("No se pudo obtener el PDF");
        }

        const blob = await respuesta.blob();
        const url = URL.createObjectURL(blob);

        const enlace = document.createElement("a");
        enlace.href = url;
       enlace.download = fondo.nombre + ".pdf";

        document.body.appendChild(enlace);
        enlace.click();
        enlace.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

      } catch (error) {
        console.error("Error al descargar:", error);
      alert("No se pudo descargar el PDF.");
      }
    });

    tarjeta.append(imagen, nombre, descargar);
    contenedor.appendChild(tarjeta);
  });
}


function renderesfera() {
  const contenedor = $("tarjetas-galeria");

  // Limpiar los enlaces y la galería anterior.
  $("modal-links").replaceChildren();
  contenedor.replaceChildren();

  // Mostrar la galería.
  contenedor.hidden = false;
  // Restablecer los textos generales del modal.
$("modal-kicker").textContent = `SORPRESA DEL DÍA ${currentDay}`;
$("modal-title").textContent = "Esferas navideñas para imprimir";
$("modal-message").textContent = "Descarga tus adornos navideños y llena tu árbol de magia. ♡";

  // Ocultar elementos que no necesitamos en esta actividad.
  $("modal-image-wrap").hidden = true;
  $("preview-art").hidden = true;
  $("modal-empty").hidden = true;

  // Crear las tarjetas.
  esferas.forEach(fondo => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "fondo-card";

    const imagen = document.createElement("img");
    imagen.src = fondo.archivo;
    imagen.alt = fondo.nombre;
    imagen.loading = "lazy";

    const nombre = document.createElement("p");
    nombre.textContent = fondo.nombre;

    const descargar = document.createElement("button");
    descargar.textContent = "Descargar";
    descargar.className = "canva-button";
    descargar.type = "button";

    descargar.addEventListener("click", async () => {
      try {
        const respuesta = await fetch(fondo.archivo);

        if (!respuesta.ok) {
          throw new Error("No se pudo obtener la imagen");
        }

        const blob = await respuesta.blob();
        const url = URL.createObjectURL(blob);

        const enlace = document.createElement("a");
        enlace.href = url;
        enlace.download = fondo.nombre + ".jpg";

        document.body.appendChild(enlace);
        enlace.click();
        enlace.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

      } catch (error) {
        console.error("Error al descargar:", error);
        alert("No se pudo descargar la imagen.");
      }
    });

    tarjeta.append(imagen, nombre, descargar);
    contenedor.appendChild(tarjeta);
  });
}


function renderIntagram() {
  const contenedor = $("tarjetas-galeria");

  // Limpiar los enlaces y la galería anterior.
  $("modal-links").replaceChildren();
  contenedor.replaceChildren();

  // Mostrar la galería.
  contenedor.hidden = false;
  // Restablecer los textos generales del modal.
$("modal-kicker").textContent = `SORPRESA DEL DÍA ${currentDay}`;
$("modal-title").textContent = "Checklist navideño IsaFlower";
$("modal-message").textContent = "Descarga la plantilla, marca lo que has hecho y compártela en Instagram mencionando a @isagarces__ y @isaflowersfc. ♡";

  // Ocultar elementos que no necesitamos en esta actividad.
  $("modal-image-wrap").hidden = true;
  $("preview-art").hidden = true;
  $("modal-empty").hidden = true;

  // Crear las tarjetas.
  insta.forEach(fondo => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "fondo-card";

    const imagen = document.createElement("img");
    imagen.src = fondo.archivo;
    imagen.alt = fondo.nombre;
    imagen.loading = "lazy";

    const nombre = document.createElement("p");
    nombre.textContent = fondo.nombre;

    const descargar = document.createElement("button");
    descargar.textContent = "Descargar";
    descargar.className = "canva-button";
    descargar.type = "button";

    descargar.addEventListener("click", async () => {
      try {
        const respuesta = await fetch(fondo.archivo);

        if (!respuesta.ok) {
          throw new Error("No se pudo obtener la imagen");
        }

        const blob = await respuesta.blob();
        const url = URL.createObjectURL(blob);

        const enlace = document.createElement("a");
        enlace.href = url;
        enlace.download = fondo.nombre + ".jpg";

        document.body.appendChild(enlace);
        enlace.click();
        enlace.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

      } catch (error) {
        console.error("Error al descargar:", error);
        alert("No se pudo descargar la imagen.");
      }
    });

    tarjeta.append(imagen, nombre, descargar);
    contenedor.appendChild(tarjeta);
  });
}




function iniciarTestPersonalidad() {

    const contenedor = $("tarjetas-galeria");

    // Mostrar el espacio donde se desarrollará el test.
    contenedor.hidden = false;

    // Ocultar los elementos de la vista previa normal.
    $("modal-image-wrap").hidden = true;
    $("preview-art").hidden = true;
    $("modal-empty").hidden = true;

    // Limpiar los enlaces anteriores.
    $("modal-links").replaceChildren();

    // Actualizar los textos del modal.
    $("modal-kicker").textContent = `Sorpresa del día ${currentDay}`;
    $("modal-title").textContent = "¿A qué personaje de Isa te pareces?";
    $("modal-message").textContent = "Responde estas cinco preguntas y descubre tu personaje. ♡";

    let preguntaActual = 0;

    let puntajes = {
        nancy: 0,
        mariana: 0,
        isabela: 0,
        isa: 0
    };

    // Mostrar la pregunta correspondiente.
    function mostrarPreguntaPersonalidad() {

        const pregunta = PREGUNTAS_PERSONALIDAD[preguntaActual];

if (!pregunta) {
    console.error("No se encontró la pregunta:", preguntaActual);
    console.error("Cantidad de preguntas:", PREGUNTAS_PERSONALIDAD.length);
    return;
}

        contenedor.innerHTML = `
            <div class="test-personalidad">

                <p class="progreso-personalidad">
                    Pregunta ${preguntaActual + 1} de ${PREGUNTAS_PERSONALIDAD.length}
                </p>

                <div class="barra-progreso-personalidad">
                    <div style="width: ${((preguntaActual + 1) / PREGUNTAS_PERSONALIDAD.length) * 100}%"></div>
                </div>

                <h2>${pregunta.pregunta}</h2>

                <div class="respuestas-personalidad">
                    ${pregunta.respuestas.map((respuesta, indice) => `
                        <button
                            type="button"
                            class="respuesta-personalidad"
                            data-respuesta="${indice}">
                            ${respuesta.texto}
                        </button>
                    `).join("")}
                </div>

            </div>
        `;

        // Escuchar la respuesta seleccionada.
        contenedor.querySelectorAll(".respuesta-personalidad").forEach(boton => {

            boton.addEventListener("click", () => {

                const indice = Number(boton.dataset.respuesta);

                seleccionarRespuestaPersonalidad(indice);

            });

        });
    }


    // Registrar respuesta y sumar el punto.
    function seleccionarRespuestaPersonalidad(indice) {

        const respuesta = PREGUNTAS_PERSONALIDAD[preguntaActual].respuestas[indice];

        puntajes[respuesta.personaje]++;

        preguntaActual++;

        if (preguntaActual < PREGUNTAS_PERSONALIDAD.length) {

            mostrarPreguntaPersonalidad();

        } else {

            mostrarResultadoPersonalidad();

        }
    }


    // Calcular y mostrar un único personaje ganador.
    function mostrarResultadoPersonalidad() {

        const puntajeMayor = Math.max(...Object.values(puntajes));

        const personajesEmpatados = Object.keys(puntajes).filter(
            personaje => puntajes[personaje] === puntajeMayor
        );

        // Si hay empate, elegir uno aleatoriamente.
        const ganador = personajesEmpatados[
            Math.floor(Math.random() * personajesEmpatados.length)
        ];

        // Obtener los datos y la fotografía del ganador.
        const resultado = RESULTADOS_PERSONALIDAD[ganador];

        contenedor.innerHTML = `
            <div class="resultado-personalidad">

                <p class="etiqueta-resultado-personalidad">
                    ¡Este es tu personaje!
                </p>

                <img
                    src="${resultado.imagen}"
                    alt="${resultado.nombre}"
                    class="imagen-resultado-personalidad"
                >

                <h2>${resultado.titulo}</h2>

                <h3>${resultado.nombre}</h3>

                <p>${resultado.descripcion}</p>

                <blockquote>
                    "${resultado.frase}"
                </blockquote>

                <button
                    type="button"
                    class="reiniciar-personalidad">
                    Volver a jugar
                </button>

            </div>
        `;

        contenedor.querySelector(".reiniciar-personalidad")
            .addEventListener("click", reiniciarTestPersonalidad);
    }


    // Reiniciar todos los puntajes y comenzar de nuevo.
    function reiniciarTestPersonalidad() {

        preguntaActual = 0;

        puntajes = {
            nancy: 0,
            mariana: 0,
            isabela: 0,
            isa: 0
        };

        mostrarPreguntaPersonalidad();
    }


    // Iniciar mostrando la primera pregunta.
    mostrarPreguntaPersonalidad();
}





function mostrarPreguntaQuizIsa() {
    const pregunta = PREGUNTAS_QUIZ_ISA[preguntaActualQuizIsa];

    const contenedor = document.getElementById("tarjetas-galeria");
        console.log("Contenedor del quiz:", contenedor);
console.log("Elemento tarjetas-galeria:", document.getElementById("tarjetas-galeria"));

contenedor.innerHTML = `
    <div class="test-personalidad quiz-isa">

        <p class="progreso-personalidad">
            Pregunta ${preguntaActualQuizIsa + 1} de ${PREGUNTAS_QUIZ_ISA.length}
        </p>

        <div class="barra-progreso-personalidad">
            <div style="width: ${((preguntaActualQuizIsa + 1) / PREGUNTAS_QUIZ_ISA.length) * 100}%"></div>
        </div>

        <h2>${pregunta.pregunta}</h2>

        <div class="respuestas-personalidad">
            ${pregunta.respuestas.map((respuesta, indice) => `
                <button
                    type="button"
                    class="respuesta-personalidad"
                    onclick="seleccionarRespuestaQuizIsa(${indice})">
                    ${respuesta.texto}
                </button>
            `).join("")}
        </div>

    </div>
`;
}

function seleccionarRespuestaQuizIsa(indice) {
    if (respuestaSeleccionadaQuizIsa) return;

    respuestaSeleccionadaQuizIsa = true;

    const pregunta = PREGUNTAS_QUIZ_ISA[preguntaActualQuizIsa];
    const respuestaElegida = pregunta.respuestas[indice];
    const botones = document.querySelectorAll(".respuesta-quiz-isa");

    botones.forEach((boton, i) => {
        boton.disabled = true;

        if (pregunta.respuestas[i].correcta) {
            boton.classList.add("respuesta-correcta-quiz-isa");
        }

        if (i === indice && !respuestaElegida.correcta) {
            boton.classList.add("respuesta-incorrecta-quiz-isa");
        }
    });

    if (respuestaElegida.correcta) {
        puntajeQuizIsa++;
    }

    const contenedor = document.querySelector(".quiz-isa");

    contenedor.insertAdjacentHTML("beforeend", `
        <div class="feedback-quiz-isa">
            <h3>${respuestaElegida.correcta ? "¡Respuesta correcta! 🎉" : "¡Ups, esa no era! 💗"}</h3>

            <p>
                ${respuestaElegida.correcta
                    ? "¡Muy bien! Se nota que conoces a Isa."
                    : `La respuesta correcta era: ${pregunta.respuestas.find(r => r.correcta).texto}`}
            </p>

            <button type="button" onclick="siguientePreguntaQuizIsa()">
                Siguiente pregunta
            </button>
        </div>
    `);
}

function siguientePreguntaQuizIsa() {
    preguntaActualQuizIsa++;

    if (preguntaActualQuizIsa < PREGUNTAS_QUIZ_ISA.length) {
        respuestaSeleccionadaQuizIsa = false;
        mostrarPreguntaQuizIsa();
    } else {
        mostrarResultadoQuizIsa();
    }
}

function mostrarResultadoQuizIsa() {
    const contenedor = $("tarjetas-galeria");

    let mensaje = "";

    if (puntajeQuizIsa === 10) {
        mensaje = "¡INCREÍBLE! Eres una verdadera experta en Isa. 💗";
    } else if (puntajeQuizIsa >= 8) {
        mensaje = "¡Wow! Conoces muchísimo sobre Isa. 🌸";
    } else if (puntajeQuizIsa >= 5) {
        mensaje = "¡Muy bien! Pero todavía hay cositas por descubrir. ✨";
    } else {
        mensaje = "¡Hay que seguir explorando el universo de Isa! 💕";
    }

contenedor.innerHTML = `
    <div class="resultado-personalidad resultado-quiz-isa">

        <h2>¡Terminaste el quiz! 🎉</h2>

        <p class="puntaje-quiz-isa">
            ${puntajeQuizIsa} / ${PREGUNTAS_QUIZ_ISA.length}
        </p>

        <h3>${mensaje}</h3>

        <button
            type="button"
            class="reiniciar-personalidad"
            onclick="reiniciarQuizIsa()">
            Volver a jugar 💗
        </button>

    </div>
`;
}

function reiniciarQuizIsa() {
    preguntaActualQuizIsa = 0;
    puntajeQuizIsa = 0;
    respuestaSeleccionadaQuizIsa = false;

    mostrarPreguntaQuizIsa();
}

function iniciarQuizIsa() {
    const contenedor = document.getElementById("tarjetas-galeria");

    contenedor.hidden = false;

    $("modal-image-wrap").hidden = true;
    $("preview-art").hidden = true;
    $("modal-empty").hidden = true;
    $("modal-links").replaceChildren();

    $("modal-kicker").textContent = `Sorpresa del día ${currentDay}`;
    $("modal-title").textContent = "¿Cuánto sabes de Isa?";
    $("modal-message").textContent = "Responde estas diez preguntas y demuestra cuánto conoces a Isa. ♡";

    preguntaActualQuizIsa = 0;
    puntajeQuizIsa = 0;
    respuestaSeleccionadaQuizIsa = false;

    mostrarPreguntaQuizIsa();
}




/* ==========================================
   SOPA DE LETRAS ISAFLOWERS
========================================== */

// Configuración del juego.
const CONFIG_SOPA_ISA = {
    filas: 8,
    columnas:8,

    palabras: [
        "ISABELA",
        "ORIANA", 
        "MARIANA",
        "ENCANTO",
        "PALPITO",
       "BELEN",
        "POLITICA",
        "CANTANTE",
        "ACTRIZ"
    ]
};

// Estado de la partida.
let matrizSopaIsa = [];
let palabrasEncontradasIsa = [];
let seleccionInicialIsa = null;
let seleccionFinalIsa = null;

// Direcciones permitidas.
const DIRECCIONES_SOPA_ISA = [
    [0, 1],
    [0, -1],
    [1, 0],
    [-1, 0],
    [1, 1],
    [-1, -1],
    [1, -1],
    [-1, 1]
];

/* ==========================================
   GENERACIÓN DEL TABLERO
========================================== */

// Crea una matriz vacía.
function crearMatrizSopaIsa() {
    return Array.from(
        { length: CONFIG_SOPA_ISA.filas },
        () => Array(CONFIG_SOPA_ISA.columnas).fill("")
    );
}

// Comprueba si una palabra cabe en una dirección.
function puedeColocarPalabraIsa(
    matriz, palabra, fila, columna, df, dc
) {
    for (let i = 0; i < palabra.length; i++) {
        const nuevaFila = fila + i * df;
        const nuevaColumna = columna + i * dc;

        if (
            nuevaFila < 0 ||
            nuevaFila >= CONFIG_SOPA_ISA.filas ||
            nuevaColumna < 0 ||
            nuevaColumna >= CONFIG_SOPA_ISA.columnas
        ) {
            return false;
        }

        const letra = matriz[nuevaFila][nuevaColumna];

        if (letra !== "" && letra !== palabra[i]) {
            return false;
        }
    }

    return true;
}

// Coloca una palabra en el tablero.
function colocarPalabraIsa(matriz, palabra) {
    const direcciones = [...DIRECCIONES_SOPA_ISA]
        .sort(() => Math.random() - 0.5);

    for (const [df, dc] of direcciones) {
        for (let intento = 0; intento < 150; intento++) {
            const fila = Math.floor(
                Math.random() * CONFIG_SOPA_ISA.filas
            );

            const columna = Math.floor(
                Math.random() * CONFIG_SOPA_ISA.columnas
            );

            if (
                puedeColocarPalabraIsa(
                    matriz, palabra, fila, columna, df, dc
                )
            ) {
                for (let i = 0; i < palabra.length; i++) {
                    matriz[fila + i * df][columna + i * dc] =
                        palabra[i];
                }

                return true;
            }
        }
    }

    return false;
}

// Rellena los espacios vacíos con letras aleatorias.
function rellenarMatrizSopaIsa(matriz) {
    const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    for (let fila = 0; fila < CONFIG_SOPA_ISA.filas; fila++) {
        for (
            let columna = 0;
            columna < CONFIG_SOPA_ISA.columnas;
            columna++
        ) {
            if (matriz[fila][columna] === "") {
                matriz[fila][columna] =
                    letras[Math.floor(Math.random() * letras.length)];
            }
        }
    }

    return matriz;
}

// Genera el tablero completo.
function generarSopaIsa() {
    for (let intento = 0; intento < 30; intento++) {
        const matriz = crearMatrizSopaIsa();

        const palabras = [...CONFIG_SOPA_ISA.palabras]
            .sort((a, b) => b.length - a.length);

        let todasColocadas = true;

        for (const palabra of palabras) {
            if (!colocarPalabraIsa(matriz, palabra)) {
                todasColocadas = false;
                break;
            }
        }

        if (todasColocadas) {
            return rellenarMatrizSopaIsa(matriz);
        }
    }

    console.error("No se pudo generar la sopa de letras.");
    return null;
}

/* ==========================================
   CONTROL DE LA PARTIDA
========================================== */

// Reinicia el estado del juego.
function reiniciarSopaIsa() {
    matrizSopaIsa = generarSopaIsa();
    palabrasEncontradasIsa = [];
    seleccionInicialIsa = null;
    seleccionFinalIsa = null;
}

// Obtiene las letras entre dos casillas.
function obtenerLetrasSeleccionadasIsa(inicio, fin) {
    const df = fin.fila - inicio.fila;
    const dc = fin.columna - inicio.columna;

    // Solo permite líneas horizontales, verticales y diagonales.
    if (
        df !== 0 &&
        dc !== 0 &&
        Math.abs(df) !== Math.abs(dc)
    ) {
        return null;
    }

    const pasos = Math.max(Math.abs(df), Math.abs(dc));

    if (pasos === 0) {
        return null;
    }

    const pasoFila = df === 0 ? 0 : df / pasos;
    const pasoColumna = dc === 0 ? 0 : dc / pasos;

    const letras = [];

    for (let i = 0; i <= pasos; i++) {
        const fila = inicio.fila + i * pasoFila;
        const columna = inicio.columna + i * pasoColumna;

        letras.push({
            fila,
            columna,
            letra: matrizSopaIsa[fila][columna]
        });
    }

    return letras;
}

// Comprueba si las letras forman una palabra.
function comprobarPalabraIsa(letrasSeleccionadas) {
    if (!letrasSeleccionadas) return false;

    const palabra = letrasSeleccionadas
        .map(casilla => casilla.letra)
        .join("");

    const palabraInversa = palabra.split("").reverse().join("");

    const encontrada = CONFIG_SOPA_ISA.palabras.find(p =>
        p === palabra || p === palabraInversa
    );

    if (
        !encontrada ||
        palabrasEncontradasIsa.includes(encontrada)
    ) {
        return false;
    }

    palabrasEncontradasIsa.push(encontrada);

    console.log("¡Palabra encontrada!", encontrada);

    return true;
}

/* ==========================================
   DIBUJAR TABLERO Y LISTA
========================================== */

// Dibuja las 225 casillas.
function mostrarTableroSopaIsa() {
    const contenedor = document.getElementById("sopa-letras-isa");

    if (!contenedor || !matrizSopaIsa) {
        console.error("No se pudo mostrar el tablero.");
        return;
    }

    contenedor.innerHTML = "";

    matrizSopaIsa.forEach((fila, indiceFila) => {
        fila.forEach((letra, indiceColumna) => {
            const casilla = document.createElement("button");

            casilla.type = "button";
            casilla.className = "casilla-sopa-isa";
            casilla.textContent = letra;

            casilla.dataset.fila = indiceFila;
            casilla.dataset.columna = indiceColumna;

            casilla.addEventListener("click", () => {
                seleccionarCasillaSopaIsa(
                    indiceFila,
                    indiceColumna
                );
            });

            contenedor.appendChild(casilla);
        });
    });
}

// Muestra las palabras que deben encontrarse.
function mostrarListaPalabrasSopaIsa() {
    const contenedor = document.getElementById(
        "lista-palabras-sopa-isa"
    );

    if (!contenedor) {
        console.error("No se encontró la lista de palabras.");
        return;
    }

    contenedor.innerHTML = "";

    CONFIG_SOPA_ISA.palabras.forEach(palabra => {
        const elemento = document.createElement("span");

        elemento.className = "palabra-sopa-isa";
        elemento.textContent = palabra;
        elemento.dataset.palabra = palabra;

        contenedor.appendChild(elemento);
    });
}

/* ==========================================
   SELECCIÓN DE LETRAS
========================================== */

// Selecciona una casilla del tablero.
function seleccionarCasillaSopaIsa(fila, columna) {
    const casillaActual = { fila, columna };

    // Primer toque.
    if (!seleccionInicialIsa) {
        seleccionInicialIsa = casillaActual;

        limpiarSeleccionVisualSopaIsa();

        marcarCasillaSopaIsa(
            fila, columna, "seleccionada"
        );

        return;
    }

    // Segundo toque.
    seleccionFinalIsa = casillaActual;

    const letras = obtenerLetrasSeleccionadasIsa(
        seleccionInicialIsa,
        seleccionFinalIsa
    );

    limpiarSeleccionVisualSopaIsa();

    if (!letras) {
        seleccionInicialIsa = casillaActual;
        seleccionFinalIsa = null;

        marcarCasillaSopaIsa(
            fila, columna, "seleccionada"
        );

        return;
    }

    const encontrada = comprobarPalabraIsa(letras);

    if (encontrada) {
        marcarPalabraEncontradaSopaIsa(letras);
        actualizarListaPalabrasSopaIsa();
        actualizarContadorSopaIsa();
    }

    seleccionInicialIsa = null;
    seleccionFinalIsa = null;
}

// Marca una casilla con una clase visual.
function marcarCasillaSopaIsa(fila, columna, clase) {
    const casilla = document.querySelector(
        `.casilla-sopa-isa[data-fila="${fila}"][data-columna="${columna}"]`
    );

    if (casilla) {
        casilla.classList.add(clase);
    }
}

// Limpia las selecciones temporales.
function limpiarSeleccionVisualSopaIsa() {
    document.querySelectorAll(
        ".casilla-sopa-isa.seleccionada"
    ).forEach(casilla => {
        casilla.classList.remove("seleccionada");
    });
}

// Marca todas las letras de una palabra encontrada.
function marcarPalabraEncontradaSopaIsa(letras) {
    letras.forEach(casilla => {
        marcarCasillaSopaIsa(
            casilla.fila,
            casilla.columna,
            "encontrada"
        );
    });
}

// Tacha las palabras encontradas en la lista.
function actualizarListaPalabrasSopaIsa() {
    palabrasEncontradasIsa.forEach(palabra => {
        const elemento = document.querySelector(
            `.palabra-sopa-isa[data-palabra="${palabra}"]`
        );

        if (elemento) {
            elemento.classList.add("encontrada");
        }
    });
}

// Actualiza el contador.
function actualizarContadorSopaIsa() {
    const contador = document.getElementById(
        "contador-sopa-isa"
    );

    if (contador) {
        contador.textContent =
            `${palabrasEncontradasIsa.length} / ${CONFIG_SOPA_ISA.palabras.length}`;
    }
}

/* ==========================================
   INICIO DE LA ACTIVIDAD
========================================== */

function iniciarSopaIsa() {
    const contenedor = document.getElementById("tarjetas-galeria");

    if (!contenedor) {
        console.error("No se encontró tarjetas-galeria.");
        return;
    }

    contenedor.hidden = false;

    $("modal-image-wrap").hidden = true;
    $("preview-art").hidden = true;
    $("modal-empty").hidden = true;
    $("modal-links").replaceChildren();

    $("modal-kicker").textContent =
        `Sorpresa del día ${currentDay}`;

    $("modal-title").textContent =
        "Sopa de letras IsaFlowers";

    $("modal-message").textContent =
        "¡Encuentra todas las palabras escondidas! Toca la primera y la última letra de cada palabra. ♡ ";
         
        "";

    contenedor.innerHTML = `
        <div class="sopa-isa">

            <div class="sopa-progreso">
                <span>Palabras encontradas</span>

                <strong id="contador-sopa-isa">
                    0 / ${CONFIG_SOPA_ISA.palabras.length}
                </strong>
            </div>

           <!-- TÍTULO DE LAS PALABRAS -->
<h3 class="titulo-lista-sopa">
    Palabras por encontrar
</h3>

<!-- LISTA DE PALABRAS -->
<div
    id="lista-palabras-sopa-isa"
    class="lista-palabras-sopa-isa"
></div>

<!-- TABLERO DE LA SOPA DE LETRAS -->
<div
    id="sopa-letras-isa"
    class="tablero-sopa-isa"
></div>
<!-- CONSEJO PARA DISPOSITIVOS MÓVILES -->
<p class="nota-sopa-isa">
    💡 Si la sopa de letras no se visualiza correctamente,
    prueba girando tu celular a posición horizontal.
</p>
        </div>


    `;

    reiniciarSopaIsa();

    if (!matrizSopaIsa) {
        contenedor.innerHTML =
            "<p>No se pudo generar el tablero. Inténtalo de nuevo.</p>";
        return;
    }

    mostrarTableroSopaIsa();
    mostrarListaPalabrasSopaIsa();
}




/* ==========================================
   ROMPECABEZAS DESLIZANTE ISAFLOWERS
========================================== */

/* CONFIGURACIÓN DEL JUEGO */

const CONFIG_ROMPECABEZAS_ISA = {
    filas: 3,
    columnas: 3,
    totalPiezas: 8,
    movimientosMezcla: 120
};

/* ESTADOS DEL JUEGO */

let estadoRompecabezasIsa = [];
let estadoInicialRompecabezasIsa = [];
let rompecabezasTerminadoIsa = false;


/* ==========================================
   INICIAR ROMPECABEZAS
========================================== */

function iniciarRompecabezasIsa() {

    const contenedor = document.getElementById("tarjetas-galeria");
    const plantilla = document.getElementById("plantilla-rompecabezas-isa");

    if (!contenedor || !plantilla) {
        console.error("No se encontró el contenedor o la plantilla del rompecabezas.");
        return;
    }

    contenedor.hidden = false;

    // Ocultar otros contenidos del modal.
    const elementosOcultar = [
        "modal-image-wrap",
        "preview-art",
        "modal-empty"
    ];

    elementosOcultar.forEach(id => {
        const elemento = document.getElementById(id);

        if (elemento) {
            elemento.hidden = true;
        }
    });

    const enlaces = document.getElementById("modal-links");

    if (enlaces) {
        enlaces.replaceChildren();
    }

    // Actualizar información del modal.
    const kicker = document.getElementById("modal-kicker");
    const titulo = document.getElementById("modal-title");
    const mensaje = document.getElementById("modal-message");

    if (kicker) {
        kicker.textContent = `Sorpresa del día ${currentDay}`;
    }

    if (titulo) {
        titulo.textContent = " ";
    }

    if (mensaje) {
        mensaje.textContent = "";
    }

    // Insertar la plantilla HTML.
    contenedor.replaceChildren(
        plantilla.content.cloneNode(true)
    );

    // Preparar el juego.
    rompecabezasTerminadoIsa = false;

    mezclarRompecabezasIsa();
}


/* ==========================================
   CREAR TABLERO ORDENADO
========================================== */

function obtenerTableroOrdenadoIsa() {

    const total = CONFIG_ROMPECABEZAS_ISA.totalPiezas;

    return Array.from(
        { length: total + 1 },
        (_, indice) => indice + 1
    ).map(valor => valor === total + 1 ? 0 : valor);
}


/* ==========================================
   OBTENER MOVIMIENTOS VÁLIDOS
========================================== */

function obtenerMovimientosValidosIsa(estado) {

    const columnas = CONFIG_ROMPECABEZAS_ISA.columnas;
    const espacio = estado.indexOf(0);

    const fila = Math.floor(espacio / columnas);
    const columna = espacio % columnas;

    const movimientos = [];

    if (fila > 0) {
        movimientos.push(espacio - columnas);
    }

    if (fila < CONFIG_ROMPECABEZAS_ISA.filas - 1) {
        movimientos.push(espacio + columnas);
    }

    if (columna > 0) {
        movimientos.push(espacio - 1);
    }

    if (columna < columnas - 1) {
        movimientos.push(espacio + 1);
    }

    return movimientos;
}


/* ==========================================
   MEZCLAR EL ROMPECABEZAS
========================================== */

function mezclarRompecabezasIsa() {

    estadoRompecabezasIsa = obtenerTableroOrdenadoIsa();

    let posicionAnterior = -1;

    for (
        let movimiento = 0;
        movimiento < CONFIG_ROMPECABEZAS_ISA.movimientosMezcla;
        movimiento++
    ) {

        const movimientosValidos =
            obtenerMovimientosValidosIsa(estadoRompecabezasIsa);

        // Evitar deshacer inmediatamente el movimiento anterior.
        const opciones = movimientosValidos.filter(
            posicion => posicion !== posicionAnterior
        );

        const opcionesFinales = opciones.length
            ? opciones
            : movimientosValidos;

        const elegido =
            opcionesFinales[
                Math.floor(Math.random() * opcionesFinales.length)
            ];

        const espacio = estadoRompecabezasIsa.indexOf(0);

        estadoRompecabezasIsa[espacio] =
            estadoRompecabezasIsa[elegido];

        estadoRompecabezasIsa[elegido] = 0;

        posicionAnterior = espacio;
    }

    // Guardar la distribución inicial para reiniciar.
    estadoInicialRompecabezasIsa = [
        ...estadoRompecabezasIsa
    ];

    rompecabezasTerminadoIsa = false;

    mostrarTableroRompecabezasIsa();

    actualizarEstadoRompecabezasIsa(
        "¡Desliza las piezas para completar la imagen! ♡"
    );
}


/* ==========================================
   MOSTRAR TABLERO
========================================== */

function mostrarTableroRompecabezasIsa() {

    const tablero = document.getElementById(
        "tablero-rompecabezas-isa"
    );

    if (!tablero) return;

    tablero.replaceChildren();

    estadoRompecabezasIsa.forEach((valor, indice) => {

        // Crear espacio vacío.
        if (valor === 0) {

            const espacio = document.createElement("div");

            espacio.className = "espacio-vacio-rompecabezas";
            espacio.setAttribute("aria-label", "Espacio vacío");

            tablero.appendChild(espacio);

            return;
        }

        // Crear pieza.
        const pieza = document.createElement("div");
pieza.className = "pieza-rompecabezas-isa";
pieza.setAttribute("role", "button");
pieza.tabIndex = 0;

pieza.dataset.indice = indice;
pieza.dataset.valor = valor;

pieza.setAttribute(
  "aria-label",
  `Pieza ${valor} del rompecabezas`
);

        // Calcular la posición de la imagen.
        const fila = Math.floor(
            (valor - 1) / CONFIG_ROMPECABEZAS_ISA.columnas
        );

        const columna =
            (valor - 1) % CONFIG_ROMPECABEZAS_ISA.columnas;

        pieza.style.backgroundImage = 'url("Img/sl1.jpeg")';
pieza.style.backgroundSize = "300% 300%";

pieza.style.backgroundPosition =
    `${columna * 50}% ${fila * 50}%`;

        // Preparar arrastre.
        configurarArrastreRompecabezasIsa(pieza);

        tablero.appendChild(pieza);
    });

    // Controles.
    const botonMezclar = document.getElementById(
        "mezclar-rompecabezas-isa"
    );

    const botonReiniciar = document.getElementById(
        "reiniciar-rompecabezas-isa"
    );

    if (botonMezclar) {
        botonMezclar.onclick = mezclarRompecabezasIsa;
    }

    if (botonReiniciar) {
        botonReiniciar.onclick = reiniciarRompecabezasIsa;
    }
}


/* ==========================================
   CONFIGURAR ARRASTRE TÁCTIL Y CON MOUSE
========================================== */

function configurarArrastreRompecabezasIsa(pieza) {

    let inicioX = 0;
    let inicioY = 0;

    let direccionX = 0;
    let direccionY = 0;

    let desplazamiento = 0;
    let dimensionPieza = 0;

    let posicionPieza = -1;
    let movimientoPermitido = false;

    /* AL PRESIONAR LA PIEZA */

    pieza.addEventListener("pointerdown", evento => {

        if (rompecabezasTerminadoIsa) return;

        if (evento.pointerType === "mouse" && evento.button !== 0) {
            return;
        }

        posicionPieza = Number(pieza.dataset.indice);

        const espacio = estadoRompecabezasIsa.indexOf(0);

        const filaPieza = Math.floor(
            posicionPieza / CONFIG_ROMPECABEZAS_ISA.columnas
        );

        const columnaPieza =
            posicionPieza % CONFIG_ROMPECABEZAS_ISA.columnas;

        const filaEspacio = Math.floor(
            espacio / CONFIG_ROMPECABEZAS_ISA.columnas
        );

        const columnaEspacio =
            espacio % CONFIG_ROMPECABEZAS_ISA.columnas;

        // Determinar si el espacio está junto a la pieza.
        const diferenciaFila = filaEspacio - filaPieza;
        const diferenciaColumna = columnaEspacio - columnaPieza;

        movimientoPermitido =
            Math.abs(diferenciaFila) +
            Math.abs(diferenciaColumna) === 1;

        if (!movimientoPermitido) return;

        inicioX = evento.clientX;
        inicioY = evento.clientY;

        desplazamiento = 0;

        dimensionPieza = pieza.getBoundingClientRect().width;

        direccionX = diferenciaColumna;
        direccionY = diferenciaFila;

        pieza.classList.add("arrastrando");

        pieza.setPointerCapture(evento.pointerId);

        evento.preventDefault();
    });


    /* MIENTRAS SE ARRASTRA */

    pieza.addEventListener("pointermove", evento => {

        if (!movimientoPermitido) return;

        const diferenciaX = evento.clientX - inicioX;
        const diferenciaY = evento.clientY - inicioY;

        let moverX = 0;
        let moverY = 0;

        if (direccionX !== 0) {

            moverX = Math.max(
                0,
                Math.min(
                    dimensionPieza,
                    diferenciaX * direccionX
                )
            );

            moverX *= direccionX;

            desplazamiento = moverX * direccionX;

        } else {

            moverY = Math.max(
                0,
                Math.min(
                    dimensionPieza,
                    diferenciaY * direccionY
                )
            );

            moverY *= direccionY;

            desplazamiento = moverY * direccionY;
        }

        pieza.style.transform =
            `translate3d(${moverX}px, ${moverY}px, 0)`;

        evento.preventDefault();
    });


    /* AL SOLTAR LA PIEZA */

    pieza.addEventListener("pointerup", () => {

        if (!movimientoPermitido) return;

        pieza.classList.remove("arrastrando");

        pieza.style.transform = "";

        const movimientoMinimo = dimensionPieza * 0.25;

        if (desplazamiento >= movimientoMinimo) {

            moverPiezaRompecabezasIsa(posicionPieza);

        }

        movimientoPermitido = false;
        desplazamiento = 0;
    });


    /* SI SE CANCELA EL ARRASTRE */

    pieza.addEventListener("pointercancel", () => {

        pieza.classList.remove("arrastrando");

        pieza.style.transform = "";

        movimientoPermitido = false;
        desplazamiento = 0;
    });
}


/* ==========================================
   MOVER PIEZA
========================================== */

function moverPiezaRompecabezasIsa(posicion) {

    if (rompecabezasTerminadoIsa) return;

    const espacio = estadoRompecabezasIsa.indexOf(0);

    const movimientosValidos =
        obtenerMovimientosValidosIsa(estadoRompecabezasIsa);

    // Comprobar que la pieza pueda ocupar el espacio.
    if (!movimientosValidos.includes(posicion)) {
        mostrarTableroRompecabezasIsa();
        return;
    }

    // Intercambiar pieza y espacio vacío.
    estadoRompecabezasIsa[espacio] =
        estadoRompecabezasIsa[posicion];

    estadoRompecabezasIsa[posicion] = 0;

    mostrarTableroRompecabezasIsa();

    comprobarVictoriaRompecabezasIsa();
}


/* ==========================================
   COMPROBAR SI EL JUEGO TERMINÓ
========================================== */

function comprobarVictoriaRompecabezasIsa() {

    const tableroCorrecto = obtenerTableroOrdenadoIsa();

    const victoria = estadoRompecabezasIsa.every(
        (valor, indice) => valor === tableroCorrecto[indice]
    );

    if (!victoria) return;

    rompecabezasTerminadoIsa = true;

    actualizarEstadoRompecabezasIsa(
        "¡Lo lograste! ¡Imagen completada! 🎉💗"
    );

    // Celebración con SweetAlert2 si está disponible.
    if (window.Swal && typeof window.Swal.fire === "function") {

   window.Swal.fire({
    title: "¡Lo lograste! ✨",
    html: `
        <div class="puzzle-celebracion">
            <div class="puzzle-decoracion">❄️ ✦ 🎄 ✦ ❄️</div>
            <p class="puzzle-mensaje">
                ¡Has completado el rompecabezas!
            </p>
            <div class="puzzle-estrellas">✧ ⋆ ✧</div>
            <p class="puzzle-detalle">
                ¡Un regalo navideño desbloqueado! 🎁
            </p>
        </div>
    `,
 
    confirmButtonText: "¡Qué bonito! 💜",
    background: "var(--puzzle-fondo)",
    color: "var(--puzzle-texto)",
    customClass: {
        popup: "puzzle-modal-navidad",
        title: "puzzle-titulo-navidad",
        icon: "puzzle-icono-navidad",
        confirmButton: "puzzle-boton-navidad"
    },
    buttonsStyling: false
});



    }




}



/* ==========================================
   REINICIAR ROMPECABEZAS
========================================== */

function reiniciarRompecabezasIsa() {

    if (!estadoInicialRompecabezasIsa.length) return;

    estadoRompecabezasIsa = [
        ...estadoInicialRompecabezasIsa
    ];

    rompecabezasTerminadoIsa = false;

    mostrarTableroRompecabezasIsa();

    actualizarEstadoRompecabezasIsa(
        "¡Vamos de nuevo! Tú puedes completar la imagen. ♡"
    );
}


/* ==========================================
   ACTUALIZAR MENSAJE DEL JUEGO
========================================== */

function actualizarEstadoRompecabezasIsa(mensaje) {

    const estado = document.getElementById(
        "estado-rompecabezas-isa"
    );

    if (estado) {
        estado.textContent = mensaje;
    }
}





    

/* ==========================================
   DESCUBRE EL MENSAJE
========================================== */


/* FRASE ÚNICA */

const fraseDescubre =
    "Quizás en otra Navidad todo habría sido diferente, pero esta también tiene su magia";


/* CLAVE DE SÍMBOLOS */

const simbolosDescubre = [
    "✿", "✦", "☾", "♡", "♢", "♧",
    "☼", "♫", "❀", "☆", "☁", "♠",
    "♣", "♦", "♥", "⚝", "✧", "❖",
    "☘", "☂", "♛", "♜", "⚘", "❋",
    "✺", "✹"
];

const letrasDescubre = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const claveDescubre = {};

for (let i = 0; i < letrasDescubre.length; i++) {
    claveDescubre[letrasDescubre[i]] = simbolosDescubre[i];
}


/* ELEMENTOS HTML */

/* ELEMENTOS HTML */

let dmInicio;
let dmJuego;
let dmComenzar;
let dmComprobar;
let dmTablaClave;
let dmPalabras;
let dmFeedback;


/* RESPUESTAS */

let respuestasDescubre = {};


/* NORMALIZAR LETRAS */

function normalizarLetraDescubre(letra) {
    return letra
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toUpperCase();
}


/* CREAR TABLA DE CLAVE */

function crearTablaClaveDescubre() {

    dmTablaClave.innerHTML = "";

    letrasDescubre.split("").forEach(letra => {

        const item = document.createElement("div");
        item.className = "dm-clave-item";

        item.innerHTML = `
            <span class="dm-simbolo-clave">
                ${claveDescubre[letra]}
            </span>

            <span class="dm-letra-clave">
                ${letra}
            </span>
        `;

        dmTablaClave.appendChild(item);
    });
}


/* CREAR MENSAJE CIFRADO */

function crearMensajeDescubre() {

    dmPalabras.innerHTML = "";

    const palabras = fraseDescubre.split(" ");

    palabras.forEach(palabra => {

        const contenedorPalabra = document.createElement("div");
        contenedorPalabra.className = "dm-palabra";

        Array.from(palabra).forEach(caracter => {

            const letra = normalizarLetraDescubre(caracter);

            if (claveDescubre[letra]) {

                const casilla = document.createElement("div");
                casilla.className = "dm-casilla";

                const simbolo = document.createElement("span");
                simbolo.className = "dm-casilla-simbolo";
                simbolo.textContent = claveDescubre[letra];

                const input = document.createElement("input");
                input.type = "text";
                input.maxLength = 1;
                input.autocomplete = "off";
                input.setAttribute("aria-label", "Letra del mensaje");

                input.dataset.letra = letra;

                input.addEventListener("input", function () {

                    const valor = normalizarLetraDescubre(
                        this.value
                    ).replace(/[^A-Z]/g, "").slice(0, 1);

                    this.value = valor;

                    completarLetrasDescubre(letra, valor);
                });

                casilla.appendChild(simbolo);
                casilla.appendChild(input);

                contenedorPalabra.appendChild(casilla);

            } else {

                const puntuacion = document.createElement("span");
                puntuacion.className = "dm-puntuacion";
                puntuacion.textContent = caracter;

                contenedorPalabra.appendChild(puntuacion);
            }
        });

        dmPalabras.appendChild(contenedorPalabra);
    });
}


/* COMPLETAR LETRAS REPETIDAS */

function completarLetrasDescubre(letra, valor) {

    respuestasDescubre[letra] = valor;

    const casillas = dmPalabras.querySelectorAll("input");

    casillas.forEach(input => {

        if (input.dataset.letra === letra) {
            input.value = valor;
        }
    });
}


/* MOSTRAR JUEGO */

function mostrarJuegoDescubre() {

    dmInicio.hidden = true;
    dmJuego.hidden = false;

    dmFeedback.textContent = "";
    dmComprobar.hidden = false;

    respuestasDescubre = {};

    crearTablaClaveDescubre();
    crearMensajeDescubre();
}


/* COMPROBAR RESPUESTA */

function comprobarMensajeDescubre() {

    const casillas = dmPalabras.querySelectorAll("input");

    let correcto = true;

    casillas.forEach(input => {

        const respuesta = normalizarLetraDescubre(input.value);

        if (respuesta !== input.dataset.letra) {
            correcto = false;
        }
    });

    if (correcto) {

        dmFeedback.textContent =
            "¡Lo lograste! Descubriste el mensaje secreto. 🎉💗";

        dmComprobar.hidden = true;

    } else {

        dmFeedback.textContent =
            "¡Casi lo tienes! Revisa algunas letras e inténtalo nuevamente. 💗";
    }
}


/* INICIAR ACTIVIDAD */


/* INICIAR DESCUBRE EL MENSAJE */

function iniciarDescubreMensaje() {

    const contenedor = document.getElementById("tarjetas-galeria");

    if (!contenedor) {
        console.error("No se encontró tarjetas-galeria.");
        return;
    }

    // Mostrar el contenedor de la actividad.
    contenedor.hidden = false;

    // Ocultar los elementos de la vista previa.
    $("modal-image-wrap").hidden = true;
    $("preview-art").hidden = true;
    $("modal-empty").hidden = true;
    $("modal-links").replaceChildren();

    // Configurar encabezado del modal.
    $("modal-kicker").textContent =
        `Actividad del día ${currentDay}`;

    $("modal-title").textContent =
        "Descubre el mensaje";

    $("modal-message").textContent =
        "Cada símbolo representa una letra. ¡Descubre la frase secreta! 💗";

    // Insertar la plantilla dentro del modal.
    const plantilla = document.getElementById(
        "plantilla-descubre-mensaje"
    );

    if (!plantilla) {
        console.error("No se encontró la plantilla Descubre el mensaje.");
        return;
    }

    contenedor.innerHTML = plantilla.innerHTML;

    // Buscar los elementos después de insertar el HTML.
    dmInicio = contenedor.querySelector("#dm-inicio");
    dmJuego = contenedor.querySelector("#dm-juego");

    dmComenzar = contenedor.querySelector("#dm-comenzar");
    dmComprobar = contenedor.querySelector("#dm-comprobar");

    dmTablaClave = contenedor.querySelector("#dm-tabla-clave");
    dmPalabras = contenedor.querySelector("#dm-palabras");
    dmFeedback = contenedor.querySelector("#dm-feedback");

    // Conectar los botones.
    dmComenzar.addEventListener("click", mostrarJuegoDescubre);

    dmComprobar.addEventListener(
        "click",
        comprobarMensajeDescubre
    );

    // Mostrar la pantalla inicial.
    dmInicio.hidden = false;
    dmJuego.hidden = true;
}



/* ==========================================
   SORPRESA DE LOS DUENDES
========================================== */

function mostrarSorpresaDuendes() {

    Swal.fire({

        imageUrl: "Img/rg1.jpg",
        imageAlt: "¡Ups! Los duendes se robaron el regalo",

        showConfirmButton: false,
        showCloseButton: true,

        background: "#26152f",

        width: "min(90%, 500px)",

        padding: "12px",

        imageWidth: "100%",

        customClass: {
            popup: "modal-duendes",
            image: "imagen-duendes"
        }

    });

}



/* ==========================================
   AGRADECIMIENTO FINAL - DÍA 24
========================================== */

function renderAgradecimiento() {

    Swal.fire({

        title: "¡Gracias por estos 24 días! 🎄",

        imageUrl: "Img/fn1.jpg",
        imageAlt: "Gracias por acompañarnos en IsaFlowers",

        imageWidth: "100%",

        html: `
            <div class="agradecimiento-contenido">

                <p>
                    ¡Llegamos al final de nuestro calendario de Adviento!
                </p>

                <p>
                    Gracias por acompañarnos durante estos 24 días,
                    por jugar, descubrir cada sorpresa y compartir
                    con nosotros un poquito de la magia de IsaFlowers.
                </p>

                <p>
                    Esperamos que hayas disfrutado cada actividad
                    tanto como nosotros disfrutamos preparándola
                    para todo el fandom.
                </p>

                <p>
                    ¡Te deseamos unas felices fiestas,
                    llenas de amor, alegría y momentos especiales! ✨
                </p>

                <p class="agradecimiento-destacado">
                    Pero recuerda algo: ¡la magia todavía no termina!
                </p>

                <p>
                    Esta aventura es apenas el comienzo de algo
                    mucho más grande.
                </p>

                <p>
                    Te damos la bienvenida a
                    <strong>IsaFlowers Universe</strong>,
                    un espacio creado por fans y para fans,
                    donde todavía quedan muchas historias,
                    sorpresas y momentos por compartir.
                </p>

                <p class="agradecimiento-final">
                    ¡Nos vemos en el universo! 💗
                </p>

            </div>
        `,

        background: "#26152f",

        width: "min(90%, 560px)",

        padding: "20px",

        showCloseButton: true,
        showConfirmButton: true,

        confirmButtonText: "¡Ingresar a IsaFlowers Universe! ✨",

        confirmButtonColor: "#dc478d",

        allowOutsideClick: true,
        allowEscapeKey: true,

        heightAuto: false,

        customClass: {
            popup: "modal-agradecimiento",
            title: "titulo-agradecimiento",
            htmlContainer: "texto-agradecimiento",
            confirmButton: "boton-universe"
        },

        preConfirm: () => {

            window.open(
                "https://isaflowers.github.io/",
                "_blank",
                "noopener,noreferrer"
            );

        }

    });

}




      
      // Función que abre la ventana emergente de cada día.
      
    function openDay(day){

        // Comprueba si la puerta está disponible.
        if(mode !== "admin" && !isDoorAvailable(day)){
            Swal.fire({
                title: "Guarda la emoción, falta poquito. ♡ ♡",
                html: `
                    <div class="calendar-alert-kicker">A LITTLE CHRISTMAS MAGIC</div>
                    <div class="calendar-alert-gift" aria-hidden="true">🎁</div>
                    <div class="calendar-alert-message">
                        ${FUTURE_PUBLICATION.lockedMessage}<br><br>
                        Las puertas se habilitan a partir de las
                        <strong>12:00 a. m. (medianoche)</strong>,
                        hora de Colombia (UTC-5).
                    </div>
                    <div class="calendar-alert-divider"></div>
                    <div class="calendar-alert-footer">
                        Un poquito más de paciencia, por favor ✧
                    </div>
                `,
                confirmButtonText: "¡Entendido! ♡",
                buttonsStyling: false,
                customClass: {
                    popup: "calendar-alert",
                    confirmButton: "calendar-alert-button"
                }
            });

            return;
        }

        // Guarda el día seleccionado.
        currentDay = day;

        // Guarda el elemento que tenía el foco.
        previousFocus = document.activeElement;

        // Obtiene los datos del día.
        const item = dayData(day);
        // Limpia y oculta las galerías de actividades anteriores.
$("fondos-galeria").replaceChildren();
$("fondos-galeria").hidden = true;

$("tarjetas-galeria").replaceChildren();
$("tarjetas-galeria").hidden = true;

       // Decide qué contenido mostrar.
       if (mode !== "admin" && item.title === "Fondos de pantalla para celular") {
           renderFondosPantalla();

       } else if (mode !== "admin" && item.title === "Separadores de libros") {
           renderSeparadores();

       } else if (mode !== "admin" && item.title === "Tarjetas navideñas") {
           rendertargetasD();

     } else if (mode !== "admin" && item.title === "póster de Isa") {
         renderPoster();

     } else if (mode !== "admin" && item.title === "Caja de regalo") { //13
         renderCajaR();

     } else if (mode !== "admin" && item.title === "Colorear") { //14
          rendercolor();

     } else if (mode !== "admin" && item.title === "rompecabezas") {
         renderRompecabeza();

     } else if (mode !== "admin" && item.title === "Adornos navideños") {
         renderesfera();

     } else if (mode !== "admin" && item.title === "Istagram") {
         renderIntagram();

     }else if (mode !== "admin" && item.title === "personalidad") {
    iniciarTestPersonalidad();

     } else if (mode !== "admin" && item.title === "test Isa") {
         iniciarQuizIsa();

     } else if (mode !== "admin" && item.title === "sopaDeLetras") {
         iniciarSopaIsa();

     } else if (mode !== "admin" && item.title === "Sliders") {
         iniciarRompecabezasIsa();

     } else if (mode !== "admin" && item.title === "Descubre el mensaje") {
         iniciarDescubreMensaje();

    
     } else if (mode !== "admin" && [3, 5, 8, 11, 13, 16, 19 ,21].includes(day)) {
    mostrarSorpresaDuendes();
    return;

     } else if (day === 23 && mode !== "admin") {
         renderCertificate();

     } else if (day === 24 && mode !== "admin") {
         renderAgradecimiento();
             return;


     } else {
         renderPreview(item);
     }

      // Controla el editor administrativo, si existe.
      const editor = $("day-editor");

      if(editor){
          editor.hidden = mode !== "admin";

          if(mode === "admin"){
              fields.forEach(k => {
                  editor.elements.namedItem(k).value = item[k] || "";
              });

              $("editor-status").textContent = "";
          }
      }

      // Abre el modal.
      backdrop.classList.add("open");
      backdrop.setAttribute("aria-hidden", "false");

      // Coloca el foco en el botón de cerrar.
      $("modal-close").focus();
  }


// ==========================================
// CIERRE DEL MODAL
// ==========================================

function closeModal() {

    // Cierra visualmente el modal.
    backdrop.classList.remove("open");

    // Actualiza el estado de accesibilidad.
    backdrop.setAttribute("aria-hidden", "true");

    // Devuelve el foco al elemento que abrió el modal.
    if (previousFocus && typeof previousFocus.focus === "function") {
        previousFocus.focus();
    }

    // Limpia la referencia del foco anterior.
    previousFocus = null;
}

// Cerrar mediante el botón de la X.
$("modal-close").addEventListener("click", closeModal);

// Cerrar al pulsar fuera del contenido del modal.
backdrop.addEventListener("click", function(event) {
    if (event.target === backdrop) {
        closeModal();
    }
});

// Cerrar mediante la tecla Escape.
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && backdrop.classList.contains("open")) {
        closeModal();
    }
});


     

    

     

     




    // Genera inicialmente las 24 puertas del calendario utilizando la información disponible.
    renderCalendar();

   if (window.lucide) {
    window.lucide.createIcons();
}


