// base de datos
const ARTICULOS_DATA = {
    1: {
        id: 1,
        categoria: "MODELO OSI",
        titulo: "El Modelo de Referencia OSI",
        teoria: "El Modelo OSI es un mapa conceptual de 7 capas que nos explica cómo viajan los datos de una computadora a otra en cualquier parte del mundo. En lugar de ver la red como un sistema misterioso, este modelo la divide en pasos ordenados. Las capas de abajo se encargan del hardware puro (como los cables y la electricidad en la Capa 1), las capas medias empaquetan y dirigen los datos (como las rutas lógicas de la Capa 3), y las capas de arriba controlan lo que el usuario ve en su pantalla (como las aplicaciones web en la Capa 7).",
        tablaHTML: `
            <table class="modern-table">
                <thead>
                    <tr><th>Capa</th><th>Unidad de Medida</th><th>Función Explicada Sencillo</th></tr>
                </thead>
                <tbody>
                    <tr><td>7. Aplicación</td><td>Datos</td><td>La pantalla que usas (ej. el navegador web o WhatsApp).</td></tr>
                    <tr><td>4. Transporte</td><td>Segmentos</td><td>Asegura que los datos lleguen completos y sin errores (TCP).</td></tr>
                    <tr><td>3. Red</td><td>Paquetes</td><td>Decide qué camino tomará la información en internet (Protocolo IP).</td></tr>
                    <tr><td>1. Física</td><td>Bits</td><td>Los cables, conectores y pulsos eléctricos que tocas con las manos.</td></tr>
                </tbody>
            </table>`,
        aplicacion: "Imagina que estás en los laboratorios de la universidad y una computadora no tiene internet. Como ingeniero, no adivinas: usas el Modelo OSI. Primero revisas la Capa 1 (¿está bien conectado el cable físico?). Si el cable tiene luz, pasas a revisar la Capa 3 (¿la computadora tiene una dirección lógica asignada?). Te permite encontrar errores de forma rápida y lógica de abajo hacia arriba.",
        reflexion: "Elegí este tema porque me asombró cómo un proceso que parece instantáneo, como mandar un mensaje de texto, en realidad pasa por siete filtros lógicos tan bien estructurados. Es el abecedario obligatorio para cualquiera que estudie sistemas.",
        mediaTipo: "imagen",
        mediaUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200",
        mediaCaption: "Infraestructura de red dividida lógicamente bajo los estándares globales del Modelo OSI."
    },
    2: {
        id: 2,
        categoria: "DIRECCIONAMIENTO IP",
        titulo: "Direccionamiento IP y Subneteo",
        teoria: "Una dirección IP es la 'dirección de casa' de tu computadora en internet. Ningún dispositivo puede navegar sin una. En el estándar IPv4, son números como 192.168.1.10. El subneteo es una técnica matemática que usamos en ingeniería para agarrar una red grande y dividirla en pedazos pequeños (subredes). Esto se hace por orden y seguridad: evita que los datos de un departamento se mezclen con otros y optimiza el rendimiento del tráfico de red.",
        tablaHTML: `
            <table class="modern-table">
                <thead>
                    <tr><th>Clase de IP</th><th>Rango de Inicio</th><th>¿Para quién está pensada?</th></tr>
                </thead>
                <tbody>
                    <tr><td>Clase A</td><td>1.0.0.0 a 127.255.255.255</td><td>Grandes corporaciones mundiales o proveedores de internet.</td></tr>
                    <tr><td>Clase B</td><td>128.0.0.0 a 191.255.255.255</td><td>Empresas medianas o campus universitarios extensos.</td></tr>
                    <tr><td>Clase C</td><td>192.0.0.0 a 223.255.255.255</td><td>Redes pequeñas, locales, oficinas o el Wi-Fi de tu casa.</td></tr>
                </tbody>
            </table>`,
        aplicacion: "Si tuvieras que diseñar la red para una empresa que tiene un edificio de tres pisos, no pones a todos en la misma red porque se volvería lenta. Usas subneteo: creas una subred para Administración en el primer piso, otra para Ventas en el segundo, y otra para Soporte Técnico en el tercero, manteniendo el control de quién se comunica con quién.",
        reflexion: "Me gusta mucho este tema porque es pura lógica matemática aplicada a la conectividad. Entender cómo los octetos y los bits de una máscara de red definen el alcance de los dispositivos te hace ver la infraestructura de internet con ojos de administrador.",
        mediaTipo: "imagen",
        mediaUrl: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=1200",
        mediaCaption: "Mapeo lógico de direcciones IP y administración de segmentos de red locales."
    },
    3: {
        id: 3,
        categoria: "DISPOSITIVOS DE RED",
        titulo: "Dispositivos de Conectividad",
        teoria: "Para que el internet funcione necesitamos aparatos físicos que muevan los datos. Los tres reyes del hardware de red son: El Switch, que funciona como un tomacorriente inteligente que interconecta todos los equipos dentro de una misma habitación (red local) usando sus direcciones físicas MAC; El Router, que es el encargado de unir redes distintas y decidir cómo mandar los datos hacia el mundo exterior (internet); y el Access Point, que simplemente toma el internet del cable y lo convierte en señal inalámbrica Wi-Fi.",
        tablaHTML: `
            <table class="modern-table">
                <thead>
                    <tr><th>Aparato</th><th>¿Qué hace exactamente?</th><th>Identificador que usa</th></tr>
                </thead>
                <tbody>
                    <tr><td>Switch</td><td>Une computadoras localmente en una oficina o laboratorio.</td><td>Dirección MAC (Física)</td></tr>
                    <tr><td>Router</td><td>Conecta tu red local con el internet del mundo exterior.</td><td>Dirección IP (Lógica)</td></tr>
                    <tr><td>Access Point</td><td>Lanza la señal inalámbrica para que te conectes sin cables.</td><td>Ondas de Radio / Frecuencias</td></tr>
                </tbody>
            </table>`,
        aplicacion: "Esto lo vemos montando laboratorios interactivos en herramientas como Cisco Packet Tracer. Colocas un switch para juntar 10 computadoras en una simulación, y luego lo amarras a un router para configurar la salida hacia la nube de manera que simule un entorno empresarial real.",
        reflexion: "Elegí este tema porque es hardware real y tangible. En nuestra carrera no solo programamos código abstracto, también debemos entender las cajas físicas que permiten que ese código viaje de un servidor a un cliente.",
        mediaTipo: "imagen",
        mediaUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200",
        mediaCaption: "Consola de administración utilizada para la configuración física de routers y switches empresariales."
    },
    4: {
        id: 4,
        categoria: "COMPUTACIÓN",
        titulo: "Sincronización Hardware y Software",
        teoria: "Una computadora es solo un montón de plástico y metal muerto si no tiene un sistema lógico que le diga qué hacer. Esta unión ocurre bajo la famosa Arquitectura Von Neumann: cuando das doble clic a un programa, este código (software) sale del almacenamiento del disco duro y se carga en la memoria RAM para tener un acceso veloz; desde ahí, el procesador (CPU) va leyendo esas instrucciones en binario una por una para procesar los cálculos a la velocidad de su reloj interno.",
        tablaHTML: `
            <table class="modern-table">
                <thead>
                    <tr><th>Componente</th><th>Rol en la Sincronización</th><th>Analogía del Mundo Real</th></tr>
                </thead>
                <tbody>
                    <tr><td>Disco Duro / SSD</td><td>Guarda las aplicaciones de forma permanente.</td><td>El libro cerrado en el estante.</td></tr>
                    <tr><td>Memoria RAM</td><td>Espacio temporal de trabajo para los programas abiertos.</td><td>La mesa de estudio donde tienes el libro abierto.</td></tr>
                    <tr><td>Procesador (CPU)</td><td>El cerebro electrónico que ejecuta las acciones en binario.</td><td>Tus ojos y mente leyendo el libro.</td></tr>
                </tbody>
            </table>`,
        aplicacion: "Esta sincronización la vives en carne propia cada vez que programas una aplicación en editores como VS Code usando Node.js. Si haces un código ineficiente o un bucle infinito que sature la memoria RAM, la CPU se sobrecargará al intentar procesar tantas líneas por segundo, ralentizando todo el sistema físico.",
        reflexion: "Me fascina este tema porque representa la unión perfecta de las dos caras de la Ingeniería en Sistemas: la electrónica física (hardware) y las líneas de código lógicas (software) trabajando juntas en perfecta armonía.",
        mediaTipo: "video",
        mediaUrl: "https://www.youtube.com/embed/3F-kuNGlNco?si=EKjohyE0Z2H27Z0V",
        mediaCaption: "Recurso Académico: Video explicativo sobre los ciclos de procesamiento internos de la CPU."
    },
    5: {
        id: 5,
        categoria: "ESTÁNDARES ETHERNET",
        titulo: "Redes Ethernet y Medios Guiados",
        teoria: "El Estándar Ethernet (IEEE 802.3) es el reglamento oficial que nos dice cómo construir y ponchar cables para que las redes locales no tengan pérdidas de señal ni interferencias. El medio físico guiado más usado es el cable de par trenzado UTP con conectores plásticos RJ45. Adentro lleva 8 hilos de cobre trenzados en parejas siguiendo las normas internacionales T568A o T568B; este trenzado no es de adorno, sirve para cancelar el ruido electromagnético del ambiente.",
        tablaHTML: `
            <table class="modern-table">
                <thead>
                    <tr><th>Tipo de Cableado</th><th>Velocidad de Datos</th><th>Límite de Distancia Física</th></tr>
                </thead>
                <tbody>
                    <tr><td>Cable UTP Cat 6</td><td>Hasta 1 Gbps (Giga)</td><td>100 metros máximos sin perder señal.</td></tr>
                    <tr><td>Fibra Óptica</td><td>Más de 10 Gbps (Luz)</td><td>Kilómetros enteros sin necesidad de repetidores.</td></tr>
                </tbody>
            </table>`,
        aplicacion: "Este conocimiento es el que aplicas al hacer el ponchado físico de cables de red con una crimpadora en laboratorios prácticos o al estructurar el orden de los cables dentro de un rack en el cuarto de servidores de cualquier empresa o negocio, asegurando que la conexión física no falle nunca.",
        reflexion: "Decidí cerrar con este tema porque nos recuerda que, aunque hablemos mucho de redes inalámbricas, Wi-Fi o 'la nube', el internet del planeta Tierra sigue dependiendo por completo de cables de cobre y filamentos de vidrio subterráneos y submarinos.",
        mediaTipo: "imagen",
        mediaUrl: "https://images.unsplash.com/photo-1601524909162-be87252be298?q=80&w=1200",
        mediaCaption: "Medios guiados y cableado estructurado bajo el estándar internacional de Ethernet."
    }
};


const dynamicWordElement = document.getElementById('dynamic-word');
const wordsArray = ["Cómputo", "Ingeniería", "TechCore Blog"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function handleWordRotation() {
    const currentFullWord = wordsArray[wordIndex];
    
    if (isDeleting) {
        dynamicWordElement.textContent = currentFullWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        dynamicWordElement.textContent = currentFullWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentFullWord.length) {
        typingSpeed = 1800; // Pausa al completar la palabra
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % wordsArray.length;
        typingSpeed = 300; // Breve pausa antes de reescribir
    }

    setTimeout(handleWordRotation, typingSpeed);
}

// 2. temas oscuro y claro 
const themeToggleBtn = document.getElementById('theme-toggle');
themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const targetTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', targetTheme);
    themeToggleBtn.innerHTML = targetTheme === 'light' ? '<i data-lucide="moon"></i>' : '<i data-lucide="sun"></i>';
    
    playClickSound();
    lucide.createIcons();
});

// 3. seguimiento del cursor
const customPointer = document.getElementById('custom-cursor');
document.addEventListener('mousemove', (e) => {
    customPointer.style.left = e.clientX + 'px';
    customPointer.style.top = e.clientY + 'px';
});

function bindCursorEffects() {
    document.querySelectorAll('button, a, .glow-card, .tab-btn').forEach(el => {
        el.addEventListener('mouseenter', () => { customPointer.style.transform = 'translate(-50%, -50%) scale(1.6)'; });
        el.addEventListener('mouseleave', () => { customPointer.style.transform = 'translate(-50%, -50%) scale(1)'; });
    });
}

// 4. reloj de portada 
let secondsCounter = 0;
setInterval(() => {
    secondsCounter++;
    const hrs = String(Math.floor(secondsCounter / 3600)).padStart(2, '0');
    const mins = String(Math.floor((secondsCounter % 3600) / 60)).padStart(2, '0');
    const secs = String(secondsCounter % 60).padStart(2, '0');
    
    const clockElement = document.getElementById('uptime-clock');
    if (clockElement) clockElement.textContent = `${hrs}:${mins}:${secs}`;
}, 1000);

// 5. animaciones del dezplazamiento
const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            if (entry.target.querySelector('.counter')) {
                animateCounters(entry.target);
            }
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal-scroll').forEach(sec => scrollObserver.observe(sec));

function animateCounters(parent) {
    const counters = parent.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        let current = 0;
        const inc = target / 40;

        function update() {
            current += inc;
            if (current < target) {
                counter.innerText = Math.ceil(current);
                setTimeout(update, 25);
            } else {
                counter.innerText = target;
            }
        }
        update();
    });
}

// 6. motor de despliegue de módulos
function openModule(id) {
    playClickSound();
    const article = ARTICULOS_DATA[id];
    const target = document.getElementById('module-content-target');
    
    let mediaHTML = article.mediaTipo === 'imagen' 
        ? `<div class="image-wrapper"><img src="${article.mediaUrl}" alt="Ilustración"></div>`
        : `<div class="video-wrapper"><iframe src="${article.mediaUrl}" allowfullscreen></iframe></div>`;

    target.innerHTML = `
        <button class="btn-main" style="background:var(--bg-soft); color:var(--text); border:1px solid var(--border); margin-bottom:35px; box-shadow:none;" onclick="irAInicio(event)">
            <i data-lucide="arrow-left"></i> Volver al Panel General
        </button>
        
        <div class="article-header">
            <span class="code-tag">// CATEGORÍA: ${article.categoria}</span>
            <h2>${article.titulo}</h2>
        </div>

        <div class="tabs-nav">
            <button class="tab-btn active" onclick="switchTab(event, 't-teoria')">1. Concepto Claro</button>
            <button class="tab-btn" onclick="switchTab(event, 't-practica')">2. Dónde se Aplica</button>
            <button class="tab-btn" onclick="switchTab(event, 't-reflexion')">3. Mi Criterio Propio</button>
        </div>

        <div id="t-teoria" class="tab-pane">
            <p>${article.teoria}</p>
            ${article.tablaHTML}
        </div>

        <div id="t-practica" class="tab-pane hidden">
            <p>${article.aplicacion}</p>
            <div class="notion-callout">
                <i data-lucide="help-circle" style="color:var(--primary)"></i>
                <div class="callout-content">
                    <h4>Contexto Operativo</h4>
                    <p>Dominar este pilar permite aislar variables de error de software de manera lógica y veloz.</p>
                </div>
            </div>
        </div>

        <div id="t-reflexion" class="tab-pane hidden">
            <p style="font-style: italic; border-left: 3px solid var(--primary); padding-left: 16px; background: rgba(255,255,255,0.01); padding-top: 10px; padding-bottom: 10px;">"${article.reflexion}"</p>
            <div class="media-container">
                ${mediaHTML}
                <div class="media-caption">
                    <i data-lucide="paperclip" style="width:14px;"></i> <span>${article.mediaCaption}</span>
                </div>
            </div>
        </div>
    `;

    document.getElementById('main-blog-view').classList.add('hidden');
    document.getElementById('module-viewer').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    lucide.createIcons();
    bindCursorEffects();
}

// 7. interruptor de cambio de poestañas hijos
function switchTab(event, tabId) {
    playClickSound();
    const container = event.currentTarget.parentElement.parentElement;
    
    container.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    container.querySelectorAll('.tab-pane').forEach(pane => pane.classList.add('hidden'));
    
    event.currentTarget.classList.add('active');
    document.getElementById(tabId).classList.remove('hidden');
    lucide.createIcons();
}

// 8. navegacion
function irAInicio(e) {
    if (e) e.preventDefault();
    playClickSound();
    document.getElementById('module-viewer').classList.add('hidden');
    document.getElementById('main-blog-view').classList.remove('hidden');
    lucide.createIcons();
    bindCursorEffects();
}

function smoothScroll(e, id) {
    e.preventDefault();
    irAInicio(null);
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function playClickSound() {
    const snd = document.getElementById('click-sound');
    if (snd) { snd.currentTime = 0; snd.play().catch(() => {}); }
}

// inicializacion
document.addEventListener('DOMContentLoaded', () => {
    handleWordRotation();
    lucide.createIcons();
    bindCursorEffects();
});