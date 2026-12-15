import type { Lang } from '@/lib/i18n'

export const slugs = ['ai-built-apps', 'automation', 'custom-development', 'technical-consulting'] as const
export type Slug = typeof slugs[number]

interface Service {
  name: string
  summary: string
  preview: string
  intro: string
  scope: string
  steps: [string, string][]
  contact: string
  work: [string, string][]
  delivery: string
  action: string
}

export const catalog: Record<Lang, Record<Slug, Service>> = {
  es: {
    'ai-built-apps': {
      name: 'Apps hechas con IA',
      summary: 'Reviso lo que armaste con IA y me ocupo de los cambios que faltan para que puedas usarlo con tu equipo.',
      preview: 'Desde publicar un archivo que tenés en tu computadora hasta definir quién puede ver los datos.',
      intro: 'Si ya armaste una app con Claude u otra herramienta de IA, puedo ayudarte a publicarla, agregar un inicio de sesión o conectarla a una base de datos. Primero reviso qué se puede aprovechar de la versión que tenés.',
      scope: 'Problemas frecuentes',
      steps: [
        ['Diagnóstico', 'Reviso el código, los permisos y dónde se guardan los datos. Te dejo un informe con los riesgos y mi recomendación sobre qué mantener, migrar o rehacer.'],
        ['Implementación', 'Acordamos el cambio y una prueba para verificarlo. Te entrego el código, el acceso a las cuentas y las instrucciones para publicar otra versión.'],
        ['Revisión con Sistemas', 'Preparo los lineamientos técnicos y participo en las reuniones. Podés contratar esta parte por separado si tu equipo va a implementar los cambios.'],
      ],
      contact: '¿Qué hace la app y dónde la usás hoy? Con eso podemos empezar. Evitá enviar claves o datos de clientes.',
      work: [
        ['Solo tengo un artifact o un archivo en mi computadora', 'Reviso si se puede exportar y qué necesita para funcionar en otro equipo. Configuro el alojamiento en una cuenta tuya y te muestro cómo actualizarla.'],
        ['Cualquiera con el enlace puede entrar', 'Definimos quién puede entrar y qué puede ver o modificar. Configuro el inicio de sesión y pruebo los permisos con cuentas de distintos perfiles.'],
        ['Para cambiar un dato tengo que editar el código', 'Conecto una planilla o una base de datos. La elección depende de cuántas personas editan a la vez y de si necesitás un historial.'],
        ['Abro la app en otra computadora y faltan mis datos', 'Reviso qué se guarda solo en el navegador. Antes de migrarlo, preparo una copia y compruebo que los registros se puedan recuperar.'],
        ['Tengo que probar los cambios en la versión que usa el equipo', 'Preparo un entorno aparte con datos ficticios, historial de versiones y pruebas automáticas. Dejo documentado cómo publicar y cómo volver atrás.'],
        ['Sistemas me pide documentación técnica', 'Documento qué datos usa, dónde se guardan y quién tiene acceso. Puedo acompañarte en la revisión con Sistemas, Seguridad y Legales, incluso si tu equipo hace los cambios.'],
      ],
      delivery: 'Si ya sabés qué cambio necesitás, puedo presupuestarlo directamente. Si todavía no está claro qué conviene hacer, el diagnóstico tiene un precio fijo y demora entre 3 y 5 días.',
      action: 'Pedir un diagnóstico',
    },
    automation: {
      name: 'Automatización de procesos',
      summary: 'Conecto las herramientas que usás para que no tengas que cargar la misma información en varios lugares.',
      preview: 'También puedo automatizar la preparación de informes y dejar el envío a tu cargo.',
      intro: 'Automatizo tareas que hoy se hacen a mano entre planillas, correos y sistemas de gestión. Podemos empezar por una sola, como preparar el informe de ventas de cada semana y dejarlo listo para que lo revises.',
      scope: 'Tareas que puedo automatizar',
      steps: [
        ['Proceso actual', 'Me mostrás cómo hiciste la tarea la última vez. Revisamos de dónde salen los datos y qué correcciones hacés antes de usarlos.'],
        ['Prueba con una copia', 'Armo la automatización con archivos de ejemplo. Dejamos el envío de correos y los cambios sobre datos reales desactivados mientras comparamos resultados.'],
        ['Puesta en marcha', 'Definimos cuándo se ejecuta, quién recibe los avisos y cómo repetir una carga fallida. Te dejo una guía para revisar el historial y pausar el proceso.'],
      ],
      contact: 'Contame qué tarea querés automatizar, con qué programas la hacés y cada cuánto se repite.',
      work: [
        ['Consolidar planillas', 'Combino archivos con formatos conocidos y separo las filas incompletas o duplicadas para que puedas revisarlas antes de cerrar el informe.'],
        ['Conectar dos sistemas', 'Defino qué sistema tiene el dato original y cuándo se copia al otro. Si una carga falla, queda registrado qué falta procesar para reintentar sin duplicar registros.'],
        ['Preparar informes y avisos', 'Programo la generación de un archivo o el envío de un correo. Si los datos necesitan revisión, el envío queda pendiente hasta que alguien lo apruebe.'],
      ],
      delivery: 'Antes de automatizar una tarea, revisamos las excepciones. Por ejemplo, si falta un archivo, ¿hay que frenar el informe o se puede enviar con una aclaración?',
      action: 'Consultar por una automatización',
    },
    'custom-development': {
      name: 'Desarrollo a medida',
      summary: 'Desarrollo aplicaciones internas, portales para clientes y tableros de gestión.',
      preview: 'El alcance de la primera versión se define con las personas que van a usarla.',
      intro: 'Desarrollo aplicaciones web para uso interno o para tus clientes. Para definir la primera versión, me interesa entender quién va a usarla y qué necesita hacer, desde que empieza una tarea hasta que la termina.',
      scope: 'Tipos de aplicaciones',
      steps: [
        ['Definición', 'Elegimos una tarea y dibujamos las pantallas necesarias para completarla. Antes de programar, revisamos el recorrido con alguien que vaya a usar la herramienta.'],
        ['Primera versión', 'Te comparto una versión de prueba para que puedas cargar datos de ejemplo y revisar qué ve cada usuario.'],
        ['Entrega', 'Publico la aplicación en una cuenta tuya. Te entrego el código y una guía para administrar usuarios y recuperar información.'],
      ],
      contact: 'Contame qué necesitás desarrollar y quién lo va a usar. Si tenés un boceto, también sirve.',
      work: [
        ['Herramientas internas', 'Por ejemplo, una pantalla para cargar solicitudes, asignarlas a un responsable y consultar en qué estado están. Definimos qué puede hacer cada persona en cada paso.'],
        ['Portales para clientes', 'Un espacio donde cada cliente pueda consultar sus datos, enviar documentación o seguir un trámite sin tener que pedir novedades por correo.'],
        ['Tableros de gestión', 'Conecto las fuentes de datos y revisamos juntos cómo se calcula cada indicador. Antes de entregar, contrastamos los resultados con un período conocido.'],
      ],
      delivery: 'Te paso un presupuesto para la primera versión y separo las mejoras que podemos dejar para más adelante. Antes de publicarla, vas a poder probarla con tu equipo.',
      action: 'Consultar por un proyecto',
    },
    'technical-consulting': {
      name: 'Consultoría técnica',
      summary: 'Reviso propuestas de proveedores, costos de infraestructura y aplicaciones existentes.',
      preview: 'Podés pedirme una segunda opinión antes de contratar un desarrollo o cambiar de proveedor.',
      intro: 'Si tenés que elegir entre dos presupuestos, renovar un contrato de software o decidir si conviene rehacer una aplicación, puedo revisar las opciones con vos y darte una recomendación por escrito.',
      scope: 'Consultas habituales',
      steps: [
        ['Pregunta inicial', 'Acordamos qué necesitás decidir y para cuándo. Según el tema, puedo pedirte un presupuesto, una factura o acceso de lectura al código.'],
        ['Revisión', 'Reviso el material y marco los puntos que faltan aclarar. Si interviene un proveedor, preparo las preguntas para que puedas consultarle.'],
        ['Devolución', 'Te explico qué opción elegiría y por qué. Te queda un informe breve para discutirlo con tu equipo.'],
      ],
      contact: '¿Qué decisión tenés pendiente? Si ya manejás alguna alternativa, podés mencionarla en el mensaje.',
      work: [
        ['Comparar presupuestos', 'Reviso qué incluye cada propuesta, qué queda a cargo de tu equipo y qué gastos aparecen después de la entrega. Te dejo preguntas concretas para cada proveedor.'],
        ['Revisar una aplicación existente', 'Examino el código y la documentación disponibles para identificar dependencias, problemas de mantenimiento y cambios que conviene priorizar.'],
        ['Entender una factura de infraestructura', 'Separo cargos fijos y consumo. Estimo cómo cambia el costo si aumenta el uso y qué implicaría cambiar de plan o de proveedor.'],
      ],
      delivery: 'La consulta puede resolverse en una reunión o requerir una revisión previa del sistema. Te confirmo el alcance y el costo una vez que conozco la pregunta y el material disponible.',
      action: 'Coordinar una consulta',
    },
  },
  en: {
    'ai-built-apps': {
      name: 'Apps built with AI',
      summary: 'I review what you built with AI and make the changes needed to share it with your team.',
      preview: 'That can mean hosting a file that only runs on your computer or setting up access for different users.',
      intro: 'If you’ve built an app with Claude or another AI tool, I can help you publish it, add sign-in or connect a database. I start by checking which parts of your current version we can keep.',
      scope: 'Common problems',
      steps: [
        ['Assessment', 'I review the code, permissions and data storage. You get a short report covering risks and what I recommend keeping, migrating or rebuilding.'],
        ['Implementation', 'We agree on a change and a test to verify it. I hand over the code, account access and instructions for releasing the next version.'],
        ['IT review', 'I write technical guidelines and join review meetings. You can book this separately if your team will implement the changes.'],
      ],
      contact: 'What does the app do, and where do you run it today? Please leave out passwords and customer information.',
      work: [
        ['I only have an artifact or a file on my computer', 'I check what can be exported and what the app needs to run on another computer. I set up hosting in an account you own and show you how to publish updates.'],
        ['Anyone with the link can get in', 'We agree on who can sign in and what they can see or edit. I set up sign-in and test permissions with accounts for each role.'],
        ['I have to edit the code to change a value', 'I connect a spreadsheet or a database. The choice depends on how many people edit at once and whether you need a record of changes.'],
        ['My records are missing on another computer', 'I check what’s stored only in your browser. Before moving the data, I make a backup and verify that the records can be restored.'],
        ['I have to test changes on the live app', 'I set up a separate test environment with fictional records, version history and automated checks. I document how to release an update and how to roll it back.'],
        ['IT needs technical documentation', 'I document the data the app uses, where it lives and who has access. I can join meetings with IT, security and legal even if your team implements the changes.'],
      ],
      delivery: 'If you already know what you need, I can quote the change directly. If you’re unsure where to start, I offer a fixed-fee assessment that takes 3 to 5 days.',
      action: 'Request an assessment',
    },
    automation: {
      name: 'Process automation',
      summary: 'I connect the tools you already use so you only have to enter information once.',
      preview: 'I can also automate report preparation and leave the final send to you.',
      intro: 'I automate the manual work between spreadsheets, email and business software. We can start with a single task, like preparing a weekly sales report for you to review.',
      scope: 'Tasks I can automate',
      steps: [
        ['Manual walkthrough', 'We go through a recent run together. I note where the data comes from, what you correct by hand and when you need input from someone else.'],
        ['Test run', 'I build the automation using sample files. Email delivery and live updates stay off while we compare results.'],
        ['Rollout', 'We agree on a schedule, who gets alerts and how to retry a failed import. I leave instructions for checking the history and pausing the process.'],
      ],
      contact: 'Tell me which task you’d like to automate, how often you do it and which tools you use.',
      work: [
        ['Combine spreadsheets', 'I merge files with known formats and flag incomplete or duplicate rows for review before you finalize the report.'],
        ['Connect two systems', 'We identify which system owns each record and when to copy it across. If a transfer fails, you can see what’s left and retry without creating duplicates.'],
        ['Prepare reports and notifications', 'I schedule file generation or email delivery. If the data needs a review, the message waits for approval before going out.'],
      ],
      delivery: 'We start with exceptions. If a file is missing, for example, should the report wait or go out with a note explaining what’s missing?',
      action: 'Discuss a task',
    },
    'custom-development': {
      name: 'Custom software',
      summary: 'I build internal applications, client portals and dashboards.',
      preview: 'I work with the people who’ll use the software to decide what belongs in the first version.',
      intro: 'I build web applications for teams and their customers. To plan the first version, I work with the people who’ll use it and follow a task from start to finish.',
      scope: 'Types of applications',
      steps: [
        ['Scope', 'We choose one task and sketch the screens needed to complete it. Before coding, we walk through them with someone who will use the tool.'],
        ['First version', 'I build that workflow in a test environment. You can enter fictional records, switch roles and see what happens when someone makes a mistake.'],
        ['Handover', 'I set up hosting and account access. We go through how to manage users, recover information and request changes after delivery.'],
      ],
      contact: 'Tell me what you’d like to build and who it’s for. A rough sketch is welcome.',
      work: [
        ['Internal tools', 'For example, a screen to submit a request, assign an owner and check its status. We agree on what each person can do at every step.'],
        ['Client portals', 'A place for clients to view their own records, send documents or follow a request without having to email for updates.'],
        ['Dashboards', 'I connect the data sources and we review how each figure is calculated. Before delivery, we compare the results with a period you already know.'],
      ],
      delivery: 'I quote the first version separately from improvements that can wait. You and your team can try it before it goes live.',
      action: 'Discuss a project',
    },
    'technical-consulting': {
      name: 'Technical consulting',
      summary: 'I review software proposals, hosting costs and existing applications.',
      preview: 'You can ask for a second opinion before commissioning new software or switching vendors.',
      intro: 'If you’re comparing quotes, renewing a software contract or deciding whether to rebuild an application, I can review the options with you and give you a written recommendation.',
      scope: 'Common consulting requests',
      steps: [
        ['The decision', 'We define the decision, your options and the deadline. We agree on what information I need to give you a useful opinion.'],
        ['Review', 'I compare proposals, documentation or code depending on the question. I distinguish what I could verify from assumptions to check with the vendor.'],
        ['Discussion', 'We go over costs, risks and dependencies. I send a written note you can share internally and questions for your next team discussion.'],
      ],
      contact: 'What decision do you need to make? Include any options you’re already considering.',
      work: [
        ['Compare proposals', 'I review what each proposal covers, what your team has to handle and what you’ll pay after delivery. You get specific questions to ask each vendor.'],
        ['Review an existing application', 'I look at the available code and documentation to identify dependencies, maintenance issues and changes worth prioritizing.'],
        ['Understand a hosting bill', 'I separate fixed fees from usage charges, estimate how costs might grow and explain what switching plans or providers would involve.'],
      ],
      delivery: 'Some questions take one meeting. Others call for a closer look at the software first. I confirm the scope and price once I know the question and what’s available to review.',
      action: 'Schedule a consultation',
    },
  },
}
