# Semillero Académico

Aplicación de escritorio desarrollada con **Electron** para la gestión integral de un semillero académico, inicialmente creada para el **Semillero de Economía Regional** de la Universidad de los Llanos.

Este software facilita la organización, seguimiento y documentación de los proyectos, tareas, eventos y miembros que conforman un semillero, optimizando la planificación académica y asegurando la persistencia de la información.

---

## Funcionalidades principales

### Inicio
- Muestra el logo del semillero junto con una descripción detallada de su misión, visión y objetivos.

### Proyectos
- Permite crear, visualizar, editar y eliminar proyectos académicos.
- Registra nombre, descripción, fecha de inicio y fecha de finalización.
- Visualización en tabla para una gestión sencilla.

### Tareas
- Asigna tareas a proyectos específicos, con campos para:
  - Título
  - Proyecto asociado
  - Responsable
  - Fecha límite
  - Estado
  - Prioridad
- Las tareas se muestran en tablas dinámicas y son editables o eliminables.

### Eventos
- Registra eventos académicos del semillero como:
  - Congresos
  - Talleres
  - Seminarios
  - Presentaciones de póster
  - Visitas técnicas
  - Capacitaciones
- Incluye campos para tipo, fecha y estado (por confirmar, confirmado).

### Calendario
- Presenta un calendario mensual que muestra los eventos programados.

### Miembros
- Administra los integrantes del semillero, almacenando sus roles y utilizando esa información para asignación de tareas.

### Progreso
- Visualiza el porcentaje de avance de los proyectos mediante barras, calculadas con base en las tareas completadas.

### Configuración
- Permite realizar copias de seguridad exportando todos los datos, garantizando que la información no se pierda.

---

## Tecnologías utilizadas

- **Electron:** creación de aplicaciones de escritorio multiplataforma.
- **HTML, CSS, JavaScript:** para la estructura y estilos de la interfaz.
- **Node.js:** para la lógica del backend y manejo del sistema de archivos (backups, persistencia de datos).

---

## Instalación local

1. Clonar el repositorio:

```bash
git clone https://github.com/Dorcas-Mosquera/organizador-semillero-academico.git
