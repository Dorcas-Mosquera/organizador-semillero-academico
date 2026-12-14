const fs = require('fs');
const path = require('path');

// ----------------------------
// RUTAS JSON Y BACKUPS
// ----------------------------
const proyectosFile = path.join(__dirname, 'data', 'proyectos.json');
const tareasFile    = path.join(__dirname, 'data', 'tareas.json');
const miembrosFile  = path.join(__dirname, 'data', 'miembros.json');
const eventosFile   = path.join(__dirname, 'data', 'eventos.json');
const backupsDir    = path.join(__dirname, 'backups');

// ----------------------------
// FUNCIONES GENERALES DE BACKUP Y JSON
// ----------------------------
function hacerBackup(archivo, tipo) {
  if (!fs.existsSync(backupsDir)) fs.mkdirSync(backupsDir);
  const stamp = new Date().toISOString().replace(/:/g, "-").replace(/\..+/, "");
  fs.copyFileSync(archivo, path.join(backupsDir, `${tipo}_${stamp}.json`));
}

// ----------------------------
// JSON: PROYECTOS
// ----------------------------
function cargarProyectos() {
  if (!fs.existsSync(proyectosFile)) fs.writeFileSync(proyectosFile, JSON.stringify([]));
  return JSON.parse(fs.readFileSync(proyectosFile));
}
function guardarProyectos(data) {
  fs.writeFileSync(proyectosFile, JSON.stringify(data, null, 2));
  hacerBackup(proyectosFile, "proyectos");
}

// ----------------------------
// JSON: TAREAS
// ----------------------------
function cargarTareas() {
  if (!fs.existsSync(tareasFile)) fs.writeFileSync(tareasFile, JSON.stringify([]));
  return JSON.parse(fs.readFileSync(tareasFile));
}
function guardarTareas(data) {
  fs.writeFileSync(tareasFile, JSON.stringify(data, null, 2));
  hacerBackup(tareasFile, "tareas");
}

// ----------------------------
// JSON: MIEMBROS
// ----------------------------
function cargarMiembros() {
  if (!fs.existsSync(miembrosFile)) fs.writeFileSync(miembrosFile, JSON.stringify([]));
  return JSON.parse(fs.readFileSync(miembrosFile));
}

// ----------------------------
// JSON: EVENTOS
// ----------------------------
function cargarEventos() {
  if (!fs.existsSync(eventosFile)) fs.writeFileSync(eventosFile, JSON.stringify([]));
  return JSON.parse(fs.readFileSync(eventosFile));
}
function guardarEventos(data) {
  fs.writeFileSync(eventosFile, JSON.stringify(data, null, 2));
  hacerBackup(eventosFile, "eventos");
}

// ----------------------------
// MODULO: PROYECTOS
// ----------------------------
let modoEdicion = false;
let proyectoEditando = null;

function renderProyectos() {
  const proyectos = cargarProyectos();
  const content = document.getElementById('content');
  content.innerHTML = `
    <div class="header">
      <h1>Proyectos</h1>
      <button id="nuevoProyectoBtn">Nuevo proyecto</button>
    </div>
    <table class="tabla-proyectos">
      <thead><tr><th>Nombre</th><th>Descripción</th><th>Inicio</th><th>Fin</th><th>Acciones</th></tr></thead>
      <tbody>
        ${proyectos.map((p, i) => `
          <tr>
            <td>${p.nombre}</td>
            <td>${p.descripcion}</td>
            <td>${p.fechaInicio}</td>
            <td>${p.fechaFin}</td>
            <td>
              <button class="editarBtn" data-index="${i}">Editar</button>
              <button class="eliminarBtn" data-index="${i}">Eliminar</button>
            </td>
          </tr>`).join('')}
      </tbody>
    </table>
  `;
  document.getElementById('nuevoProyectoBtn').onclick = () => abrirModal();
  content.querySelectorAll('.editarBtn').forEach(btn =>
    btn.onclick = () => abrirModal(cargarProyectos()[btn.dataset.index], btn.dataset.index)
  );
  content.querySelectorAll('.eliminarBtn').forEach(btn =>
    btn.onclick = () => {
      const proyectos = cargarProyectos();
      proyectos.splice(btn.dataset.index, 1);
      guardarProyectos(proyectos);
      renderProyectos();
    }
  );
}

function abrirModal(proyecto=null, index=null) {
  modoEdicion = proyecto !== null;
  proyectoEditando = index;
  document.getElementById('nombre').value = proyecto?.nombre || "";
  document.getElementById('descripcion').value = proyecto?.descripcion || "";
  document.getElementById('fechaInicio').value = proyecto?.fechaInicio || "";
  document.getElementById('fechaFin').value = proyecto?.fechaFin || "";
  document.getElementById('modal').classList.remove('hidden');
}

document.getElementById('cerrarModal').onclick = () => cerrarModal();
document.getElementById('projectForm').onsubmit = e => {
  e.preventDefault();
  const proyectos = cargarProyectos();
  const nuevo = {
    nombre: document.getElementById('nombre').value,
    descripcion: document.getElementById('descripcion').value,
    fechaInicio: document.getElementById('fechaInicio').value,
    fechaFin: document.getElementById('fechaFin').value
  };
  if (modoEdicion && proyectoEditando !== null) proyectos[proyectoEditando] = nuevo;
  else proyectos.push(nuevo);
  guardarProyectos(proyectos);
  cerrarModal();
  renderProyectos();
};
function cerrarModal() {
  document.getElementById('modal').classList.add('hidden');
  document.getElementById('projectForm').reset();
  modoEdicion = false; proyectoEditando = null;
}

// ----------------------------
// MODULO: TAREAS
// ----------------------------
let modoEdicionTarea = false;
let tareaEditando = null;

function renderTareas() {
  const tareas = cargarTareas();
  const content = document.getElementById('content');
  content.innerHTML = `
    <div class="header">
      <h1>Tareas</h1>
      <button id="nuevaTareaBtn">Nueva tarea</button>
    </div>
    <table class="tabla-proyectos">
      <thead><tr><th>Título</th><th>Proyecto</th><th>Responsable</th><th>Fecha límite</th><th>Estado</th><th>Prioridad</th><th>Acciones</th></tr></thead>
      <tbody>
        ${tareas.map((t, i) => `
          <tr>
            <td>${t.titulo}</td>
            <td>${t.proyecto}</td>
            <td>${t.responsable}</td>
            <td>${t.fecha}</td>
            <td>${t.estado}</td>
            <td>${t.prioridad}</td>
            <td>
              <button class="editarTareaBtn" data-index="${i}">Editar</button>
              <button class="eliminarTareaBtn" data-index="${i}">Eliminar</button>
            </td>
          </tr>`).join('')}
      </tbody>
    </table>
  `;
  document.getElementById('nuevaTareaBtn').onclick = () => abrirModalTarea();
  content.querySelectorAll('.editarTareaBtn').forEach(btn =>
    btn.onclick = () => abrirModalTarea(cargarTareas()[btn.dataset.index], btn.dataset.index)
  );
  content.querySelectorAll('.eliminarTareaBtn').forEach(btn =>
    btn.onclick = () => {
      const tareas = cargarTareas();
      tareas.splice(btn.dataset.index, 1);
      guardarTareas(tareas);
      renderTareas();
    }
  );
}

function abrirModalTarea(tarea=null, index=null) {
  modoEdicionTarea = tarea !== null;
  tareaEditando = index;
  const selectProyecto = document.getElementById('proyectoTarea');
  selectProyecto.innerHTML = cargarProyectos().map(p => `<option value="${p.nombre}">${p.nombre}</option>`).join('');
  const selectResponsable = document.getElementById('responsableTarea');
  selectResponsable.innerHTML = cargarMiembros().map(m => `<option value="${m.nombre}">${m.nombre}</option>`).join('');
  document.getElementById('tituloTarea').value = tarea?.titulo || "";
  selectProyecto.value = tarea?.proyecto || "";
  selectResponsable.value = tarea?.responsable || "";
  document.getElementById('fechaTarea').value = tarea?.fecha || "";
  document.getElementById('estadoTarea').value = tarea?.estado || "pendiente";
  document.getElementById('prioridadTarea').value = tarea?.prioridad || "media";
  document.getElementById('modal-tarea').classList.remove('hidden');
}

document.getElementById('cerrarModalTarea').onclick = () => cerrarModalTarea();
document.getElementById('taskForm').onsubmit = e => {
  e.preventDefault();
  const tareas = cargarTareas();
  const nueva = {
    titulo: document.getElementById('tituloTarea').value,
    proyecto: document.getElementById('proyectoTarea').value,
    responsable: document.getElementById('responsableTarea').value,
    fecha: document.getElementById('fechaTarea').value,
    estado: document.getElementById('estadoTarea').value,
    prioridad: document.getElementById('prioridadTarea').value
  };
  if (modoEdicionTarea && tareaEditando !== null) tareas[tareaEditando] = nueva;
  else tareas.push(nueva);
  guardarTareas(tareas);
  cerrarModalTarea();
  renderTareas();
};
function cerrarModalTarea() {
  document.getElementById('modal-tarea').classList.add('hidden');
  document.getElementById('taskForm').reset();
  modoEdicionTarea = false; tareaEditando = null;
}

// ----------------------------
// MODULO: EVENTOS
// ----------------------------
let modoEdicionEvento = false;
let eventoEditando = null;

function renderEventos() {
  const eventos = cargarEventos();
  const content = document.getElementById('content');
  content.innerHTML = `
    <div class="header">
      <h1>Eventos</h1>
      <button id="nuevoEventoBtn">Nuevo Evento</button>
    </div>
    <table class="tabla-proyectos">
      <thead><tr><th>Nombre</th><th>Tipo</th><th>Fecha</th><th>Estado</th><th>Acciones</th></tr></thead>
      <tbody>
        ${eventos.map((e,i)=>`
          <tr>
            <td>${e.nombre}</td>
            <td>${e.tipo}</td>
            <td>${e.fecha}</td>
            <td>${e.estado}</td>
            <td>
              <button class="editarEventoBtn" data-index="${i}">Editar</button>
              <button class="eliminarEventoBtn" data-index="${i}">Eliminar</button>
            </td>
          </tr>`).join('')}
      </tbody>
    </table>
  `;
  document.getElementById('nuevoEventoBtn').onclick = () => abrirModalEvento();
  content.querySelectorAll('.editarEventoBtn').forEach(btn =>
    btn.onclick = () => abrirModalEvento(cargarEventos()[btn.dataset.index], btn.dataset.index)
  );
  content.querySelectorAll('.eliminarEventoBtn').forEach(btn =>
    btn.onclick = () => {
      const eventos = cargarEventos();
      eventos.splice(btn.dataset.index, 1);
      guardarEventos(eventos);
      renderEventos();
    }
  );
}

function abrirModalEvento(evento=null, index=null) {
  modoEdicionEvento = evento !== null;
  eventoEditando = index;
  document.getElementById('nombreEvento').value = evento?.nombre || "";
  document.getElementById('tipoEvento').value = evento?.tipo || "";
  document.getElementById('fechaEvento').value = evento?.fecha || "";
  document.getElementById('estadoEvento').value = evento?.estado || "confirmado";
  document.getElementById('modal-evento').classList.remove('hidden');
}

document.getElementById('cerrarModalEvento').onclick = () => cerrarModalEvento();
document.getElementById('eventoForm').onsubmit = e => {
  e.preventDefault();
  const eventos = cargarEventos();
  const nuevo = {
    nombre: document.getElementById('nombreEvento').value,
    tipo: document.getElementById('tipoEvento').value,
    fecha: document.getElementById('fechaEvento').value,
    estado: document.getElementById('estadoEvento').value
  };
  if (modoEdicionEvento && eventoEditando !== null) eventos[eventoEditando] = nuevo;
  else eventos.push(nuevo);
  guardarEventos(eventos);
  cerrarModalEvento();
  renderEventos();
};
function cerrarModalEvento() {
  document.getElementById('modal-evento').classList.add('hidden');
  document.getElementById('eventoForm').reset();
  modoEdicionEvento = false; eventoEditando = null;
}

// ----------------------------
// MODULO: PROGRESO
// ----------------------------
function renderProgreso() {
  const proyectos = cargarProyectos();
  const tareas = cargarTareas();
  const data = proyectos.map(p => {
    const t = tareas.filter(t => t.proyecto === p.nombre);
    const total = t.length;
    const completas = t.filter(t => t.estado === "completada").length;
    return { nombre: p.nombre, avance: total ? Math.round((completas/total)*100) : 0 };
  });
  document.getElementById('content').innerHTML = `<h1>Progreso</h1><canvas id="chartProgreso"></canvas>`;
  const script = document.createElement('script');
  script.src = './assets/chart.umd.js';
  script.onload = () => {
    new Chart(document.getElementById('chartProgreso').getContext('2d'), {
      type: 'bar',
      data: { labels: data.map(d => d.nombre), datasets: [{ label: 'Avance (%)', data: data.map(d => d.avance), backgroundColor: '#B20000' }] },
      options: { scales: { y: { beginAtZero: true, max: 100 } } }
    });
  };
  document.body.appendChild(script);
}

// ----------------------------
// MODULO: CALENDARIO
// ----------------------------
function renderCalendario() {
  const eventos = cargarEventos();
  document.getElementById('content').innerHTML = `<h1>Calendario</h1><div id="calendario"></div>`;
  const script = document.createElement('script');
  script.src = "./assets/fullcalendar/index.global.min.js";
  script.onload = () => {
    const calendar = new FullCalendar.Calendar(document.getElementById('calendario'), {
      initialView: 'dayGridMonth',
      locale: 'es',
      height: 650,
      events: eventos.map(e => ({
        title: `${e.nombre} (${e.tipo})`,
        start: e.fecha,
        color: e.estado === "confirmado" ? '#B20000' : '#CCCCCC'
      }))
    });
    calendar.render();
  };
  document.body.appendChild(script);
}
// ----------------------------
// MODULO: MIEMBROS
// ----------------------------
let modoEdicionMiembro = false;
let miembroEditando = null;

function renderMiembros() {
  const miembros = cargarMiembros();
  const content = document.getElementById('content');
  content.innerHTML = `
    <div class="header">
      <h1>Miembros</h1>
      <button id="nuevoMiembroBtn">+ Nuevo Miembro</button>
    </div>
    <table class="tabla-proyectos">
      <thead><tr><th>Nombre</th><th>Rol</th><th>Correo</th><th>Acciones</th></tr></thead>
      <tbody>
        ${miembros.map((m, i) => `
          <tr>
            <td>${m.nombre}</td>
            <td>${m.rol}</td>
            <td>${m.correo}</td>
            <td>
              <button class="editarMiembroBtn" data-index="${i}">Editar</button>
              <button class="eliminarMiembroBtn" data-index="${i}">Eliminar</button>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;

  document.getElementById('nuevoMiembroBtn').onclick = () => abrirModalMiembro();
  content.querySelectorAll('.editarMiembroBtn').forEach(btn =>
    btn.onclick = () => abrirModalMiembro(cargarMiembros()[btn.dataset.index], btn.dataset.index)
  );
  content.querySelectorAll('.eliminarMiembroBtn').forEach(btn =>
    btn.onclick = () => {
      const miembros = cargarMiembros();
      miembros.splice(btn.dataset.index, 1);
      fs.writeFileSync(miembrosFile, JSON.stringify(miembros, null, 2));
      hacerBackup(miembrosFile, "miembros");
      renderMiembros();
    }
  );
}

function abrirModalMiembro(miembro = null, index = null) {
  modoEdicionMiembro = miembro !== null;
  miembroEditando = index;

  // Crea un modal dinámico
  let modalDiv = document.createElement('div');
  modalDiv.className = "modal";
  modalDiv.innerHTML = `
    <div class="modal-content">
      <h2>${miembro ? 'Editar Miembro' : 'Nuevo Miembro'}</h2>
      <form id="miembroForm">
        <input type="text" id="nombreMiembro" placeholder="Nombre completo" value="${miembro ? miembro.nombre : ''}" required><br>
        <input type="text" id="rolMiembro" placeholder="Rol (docente, estudiante, etc.)" value="${miembro ? miembro.rol : ''}" required><br>
        <input type="email" id="correoMiembro" placeholder="Correo institucional" value="${miembro ? miembro.correo : ''}" required><br>
        <button type="submit">Guardar</button>
        <button type="button" id="cerrarModalMiembro">Cancelar</button>
      </form>
    </div>
  `;
  document.body.appendChild(modalDiv);

  // Eventos del modal
  modalDiv.querySelector('#cerrarModalMiembro').onclick = () => modalDiv.remove();
  modalDiv.querySelector('#miembroForm').onsubmit = e => {
    e.preventDefault();
    const miembros = cargarMiembros();
    const nuevo = {
      nombre: modalDiv.querySelector('#nombreMiembro').value,
      rol: modalDiv.querySelector('#rolMiembro').value,
      correo: modalDiv.querySelector('#correoMiembro').value
    };
    if (modoEdicionMiembro && miembroEditando !== null) miembros[miembroEditando] = nuevo;
    else miembros.push(nuevo);
    fs.writeFileSync(miembrosFile, JSON.stringify(miembros, null, 2));
    hacerBackup(miembrosFile, "miembros");
    modalDiv.remove();
    renderMiembros();
  };
}
// ------------------ CONFIGURACIÓN ------------------
function renderConfiguracion() {
  const content = document.getElementById('content');
  content.innerHTML = `
    <div class="header">
      <h1>Configuración</h1>
      <p>Exporta o importa tus datos del semillero para respaldarlos o migrar.</p>
      <button id="exportarDatosBtn">Exportar Datos</button>
      <input type="file" id="importarDatosInput" style="display:none;" />
      <button id="importarDatosBtn">Importar Datos</button>
    </div>
  `;

  document.getElementById('exportarDatosBtn').onclick = exportarDatos;
  document.getElementById('importarDatosBtn').onclick = () => {
    document.getElementById('importarDatosInput').click();
  };
  document.getElementById('importarDatosInput').onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        if (data.proyectos && data.tareas && data.miembros && data.eventos) {
          fs.writeFileSync(proyectosFile, JSON.stringify(data.proyectos, null, 2));
          fs.writeFileSync(tareasFile, JSON.stringify(data.tareas, null, 2));
          fs.writeFileSync(miembrosFile, JSON.stringify(data.miembros, null, 2));
          fs.writeFileSync(eventosFile, JSON.stringify(data.eventos, null, 2));
          alert("Datos importados correctamente.");
          renderProyectos();
        } else {
          alert("Archivo inválido. Debe contener proyectos, tareas, miembros y eventos.");
        }
      } catch {
        alert("Error al leer el archivo.");
      }
    };
    reader.readAsText(file);
  };
}
function renderInicio() {
  const content = document.getElementById('content');
  content.innerHTML = `
    <div class="inicio-fondo-directo">
      <img src="./assets/img/icono.png" alt="Logo" class="logo-fondo">
      <div class="inicio-texto-centrado">
        <h1>Semillero de Economía Regional</h1>
        <p>El semillero está conformado por estudiantes y docentes de la Escuela de Economía y Finanzas de la Facultad de Ciencias Económicas de la Universidad de los Llanos, y tiene como objetivo fortalecer las capacidades investigativas desde etapas tempranas de formación, articulando la formación académica con el análisis de las dinámicas económicas del territorio.</p>
        <p>En el marco de la economía regional, se abordan conceptos como el espacio económico aplicado al territorio, el papel de los polos de crecimiento en el desarrollo desigual y los procesos de retroalimentación que perpetúan las brechas territoriales, con base en los aportes teóricos de Jacques Boudeville, François Perroux y Gunnar Myrdal.</p>
        <p>Desde esta perspectiva, el semillero orienta sus actividades hacia la comprensión crítica de los procesos económicos en los Llanos Orientales, con el propósito de generar conocimiento relevante que contribuya al desarrollo regional sostenible.</p>
      </div>
    </div>
  `;
}



function exportarDatos() {
  const data = {
    proyectos: cargarProyectos(),
    tareas: cargarTareas(),
    miembros: cargarMiembros(),
    eventos: cargarEventos()
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], {type: "application/json"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = "backup_semillero.json";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ----------------------------
// MENÚ
// ----------------------------
// MENÚ
// ----------------------------
document.querySelectorAll('.nav-item').forEach(item => {
  item.onclick = () => {
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    const m = item.dataset.module;
    if (m === 'inicio') renderInicio();
    else if (m === 'proyectos') renderProyectos();
    else if (m === 'tareas') renderTareas();
    else if (m === 'eventos') renderEventos();
    else if (m === 'progreso') renderProgreso();
    else if (m === 'calendario') renderCalendario();
    else if (m === 'miembros') renderMiembros();
    else if (m === 'configuracion') renderConfiguracion(); // <-- AQUI
    else document.getElementById('content').innerHTML = `<h1>Módulo: ${m}</h1><p>Próximamente...</p>`;
  };
});



// ----------------------------
renderInicio();

