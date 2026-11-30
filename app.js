const contenedorClima = document.getElementById('contenedor-clima');
const datoClima = document.getElementById('dato-clima');
const mensajeClima = document.getElementById('mensaje-clima');
const btnActualizarClima = document.getElementById('btn-actualizar-clima');

const estadoCuidados = document.getElementById('estado-cuidados');
const listaCuidados = document.getElementById('lista-cuidados');
const btnActualizarConsejos = document.getElementById('btn-actualizar-consejos');

const estadoFeriados = document.getElementById('estado-feriados');
const listaFeriados = document.getElementById('lista-feriados');

const URL_API_CLIMA =
    'https://api.open-meteo.com/v1/forecast?latitude=-34.61&longitude=-58.38&current=temperature_2m,weather_code';
const BASE_URL_FRASES = 'https://dummyjson.com/quotes';
const URL_TRADUCCION = 'https://api.mymemory.translated.net/get';
const URL_API_FERIADOS = 'https://api.argentinadatos.com/v1/feriados/2026';

const CANTIDAD_FRASES = 4;
const MAX_SKIP_FRASES = 30;
const CANTIDAD_FERIADOS = 4;

const CODIGOS_LLUVIA = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99];

function obtenerRecomendacionFloral(temperatura, codigoClima) {
    const estaLloviendo = CODIGOS_LLUVIA.includes(codigoClima);

    if (estaLloviendo) {
        return {
            estado: 'Lluvia / Inestable',
            consejo: 'Día lluvioso: realizamos envíos con protección especial para que tus flores lleguen impecables.',
            claseEstado: 'clima-lluvia'
        };
    }

    if (temperatura >= 28) {
        return {
            estado: 'Caluroso',
            consejo: 'Día caluroso: te recomendamos mantener los ramos en agua fresca y lejos del sol directo.',
            claseEstado: 'clima-calido'
        };
    }

    return {
        estado: 'Agradable / Fresco',
        consejo: 'Clima ideal para ramos duraderos y entregas programadas durante todo el día.',
        claseEstado: ''
    };
}

async function consultarClima() {
    btnActualizarClima.disabled = true;
    contenedorClima.classList.remove('clima-calido', 'clima-lluvia', 'clima-error');
    datoClima.textContent = 'Consultando el clima actual...';
    mensajeClima.textContent = 'Buscando la mejor recomendación para tus flores.';

    try {
        const respuesta = await fetch(URL_API_CLIMA);

        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const datos = await respuesta.json();

        if (!datos.current || typeof datos.current.temperature_2m !== 'number') {
            throw new Error('Formato de respuesta inesperado en clima.');
        }

        const temperatura = Math.round(datos.current.temperature_2m);
        const codigoClima = datos.current.weather_code;
        const resultado = obtenerRecomendacionFloral(temperatura, codigoClima);

        datoClima.textContent = `${temperatura}°C — ${resultado.estado}`;
        mensajeClima.textContent = resultado.consejo;

        if (resultado.claseEstado) {
            contenedorClima.classList.add(resultado.claseEstado);
        }
    } catch (error) {
        console.error('No se pudo obtener el clima:', error);
        contenedorClima.classList.add('clima-error');
        datoClima.textContent = 'Clima no disponible en este momento';
        mensajeClima.textContent =
            'No pudimos conectar con el servicio meteorológico, pero todos nuestros ramos están listos para vos.';
    } finally {
        btnActualizarClima.disabled = false;
    }
}

async function traducirAEs(texto) {
    const textoLimpio = typeof texto === 'string' ? texto.trim() : '';
    if (!textoLimpio) return '';

    try {
        const url = `${URL_TRADUCCION}?q=${encodeURIComponent(textoLimpio)}&langpair=en|es`;
        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error(`Error HTTP traducción: ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        const traducido = datos?.responseData?.translatedText;

        if (typeof traducido === 'string' && traducido.trim()) {
            return traducido.trim();
        }
        return textoLimpio;
    } catch {
        return textoLimpio;
    }
}

function renderizarFrases(frases, skipUsado) {
    listaCuidados.replaceChildren();

    if (!Array.isArray(frases) || frases.length === 0) {
        estadoCuidados.textContent = 'No hay frases disponibles por el momento.';
        return;
    }

    const fragmento = document.createDocumentFragment();

    frases.forEach((item) => {
        const tarjeta = document.createElement('article');
        tarjeta.classList.add('cuidado-card');

        const cita = document.createElement('p');
        cita.textContent = `“${item.frase}”`;

        const autor = document.createElement('span');
        autor.classList.add('autor-frase');
        autor.textContent = `— ${item.autor}`;

        tarjeta.append(cita, autor);
        fragmento.appendChild(tarjeta);
    });

    listaCuidados.appendChild(fragmento);
    estadoCuidados.textContent = `Mostrando ${frases.length} frases.`;
}

async function cargarFrases() {
    btnActualizarConsejos.disabled = true;
    estadoCuidados.textContent = 'Cargando y traduciendo frases al español...';
    listaCuidados.replaceChildren();

    const skip = Math.floor(Math.random() * (MAX_SKIP_FRASES + 1));
    const url = `${BASE_URL_FRASES}?limit=${CANTIDAD_FRASES}&skip=${skip}`;

    try {
        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error(`Error HTTP en frases: ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        const quotes = Array.isArray(datos.quotes) ? datos.quotes : [];

        const frasesTraducidas = await Promise.all(
            quotes.map(async (item, indice) => {
                const fraseOriginal = typeof item.quote === 'string' ? item.quote.trim() : '';
                const autorOriginal = typeof item.author === 'string' && item.author.trim()
                    ? item.author.trim()
                    : `Inspiración #${indice + 1}`;

                const fraseEs = await traducirAEs(fraseOriginal);

                return {
                    frase: fraseEs || 'Cada detalle suma en un buen momento.',
                    autor: autorOriginal
                };
            })
        );

        renderizarFrases(frasesTraducidas, skip);
    } catch (error) {
        console.error('Error al cargar frases:', error);
        estadoCuidados.textContent =
            'No se pudieron cargar las frases ahora mismo. Revisá tu conexión e intentá nuevamente.';
    } finally {
        btnActualizarConsejos.disabled = false;
    }
}

function formatearFechaCorta(fechaIso) {
    if (typeof fechaIso !== 'string' || !fechaIso.includes('-')) return fechaIso || 'Fecha a confirmar';
    const [anio, mes, dia] = fechaIso.split('-');
    return `${dia}/${mes}/${anio}`;
}

function renderizarFeriados(feriados) {
    listaFeriados.replaceChildren();

    if (!Array.isArray(feriados) || feriados.length === 0) {
        estadoFeriados.textContent = 'No hay próximas fechas registradas en el calendario consultado.';
        return;
    }

    const fragmento = document.createDocumentFragment();

    feriados.forEach((feriado) => {
        const tarjeta = document.createElement('article');
        tarjeta.classList.add('feriado-card');

        const fecha = document.createElement('p');
        fecha.classList.add('fecha-feriado');
        fecha.textContent = formatearFechaCorta(feriado.fecha);

        const nombre = document.createElement('h4');
        nombre.textContent = feriado.nombre || 'Fecha especial';

        const detalle = document.createElement('p');
        const tipoTexto = feriado.tipo ? `Tipo: ${feriado.tipo}` : 'Calendario oficial';
        detalle.textContent = `${tipoTexto} — Ideal para anticipar pedidos y envíos.`;

        tarjeta.append(fecha, nombre, detalle);
        fragmento.appendChild(tarjeta);
    });

    listaFeriados.appendChild(fragmento);
    estadoFeriados.textContent = `Próximas ${feriados.length} fechas.`;
}

async function cargarFeriadosArgentina() {
    estadoFeriados.textContent = 'Consultando fechas especiales en Argentina...';
    listaFeriados.replaceChildren();

    try {
        const respuesta = await fetch(URL_API_FERIADOS);

        if (!respuesta.ok) {
            throw new Error(`Error HTTP en feriados: ${respuesta.status}`);
        }

        const feriados = await respuesta.json();
        const hoyIso = new Date().toISOString().slice(0, 10);

        const proximos = Array.isArray(feriados)
            ? feriados.filter((item) => typeof item.fecha === 'string' && item.fecha >= hoyIso).slice(0, CANTIDAD_FERIADOS)
            : [];

        renderizarFeriados(proximos);
    } catch (error) {
        console.error('Error al cargar feriados:', error);
        estadoFeriados.textContent =
            'No se pudieron cargar las fechas de Argentina en este momento.';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    consultarClima();
    cargarFrases();
    cargarFeriadosArgentina();
});

btnActualizarClima.addEventListener('click', consultarClima);
btnActualizarConsejos.addEventListener('click', cargarFrases);