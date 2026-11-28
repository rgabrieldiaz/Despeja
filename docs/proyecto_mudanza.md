# 📦 Proyecto: Sistema Inteligente de Mudanzas Sin Sobrecarga (Move & Declutter)

> **De dolor personal a producto escalable:** Desarrollado primero como solución real y tangible para una mudanza en diciembre (con enfoque neurodivergente / Asperger), y estructurado para evolucionar a una app/plataforma global.

---

## 1. El Problema Real (Validación de Necesidad)

Las apps de mudanzas tradicionales son simples listas de tareas ("To-Do lists") o directorios de camiones de flete. **Ninguna resuelve la raíz del problema:**

1. **Parálisis por sobrecarga ejecutiva:** En una mudanza hay que tomar cientos de microdecisiones seguidas ("¿qué hago con esto?"). El cerebro se satura y se bloquea.
2. **Caos visual y sensorial:** Ver cajas, bolsas y cosas desordenadas dispara la ansiedad, especialmente en personas neurodivergentes (TDAH, Autismo/Asperger) o personas con estrés alto.
3. **La realidad de los "Múltiples Destinos":** Las mudanzas de la vida real no son "de Casa A a Casa B". Cosas van a la pareja, familia, donación, amigos de los hijos, basura o guarda-muebles temporal.
4. **Falta de lugar definitivo:** Muchas veces debes desocupar la casa actual antes de tener la llave de la nueva (o mientras buscas).

---

## 2. Nombres Propuestos para el Producto

| Nombre | Concepto / Eslogan | Por qué funciona |
| :--- | :--- | :--- |
| **MudaCalma** / **MudaZen** | *"Múdate sin perder la cabeza"* | Muy claro en español. Comunica paz mental y control. |
| **Despeja** / **Despejo** | *"Despeja tu espacio, despeja tu mente"* | Corto, memorable, enfocado en el beneficio inmediato (liberar carga). |
| **PasoaPaso** (o **StepMove**) | *"Una sola cosa a la vez"* | El principio fundacional: divide la montaña en granos de arena. |
| **Packd** / **Boki** | *"Smart triage & moving"* | Sonido moderno, internacional, fácil de recordar para marca digital. |
| **Reloca** / **TriageMove** | *"El organizador inteligente de mudanzas"* | Enfoque funcional y profesional. |

---

## 3. Metodología Central: "El Triaje de los 5 Destinos"

Para eliminar la fricción mental, cada objeto sigue un único camino mediante una decisión binaria o guiada:

```mermaid
flowchart TD
    Objeto[Tomo un Objeto o Saco Foto] --> Sirve{¿Está roto o inservible?}
    Sirve -->|Sí| Basura[🔴 1. Basura / Descarte Inmediato]
    Sirve -->|No| RopaCole{¿Es de Ángel / Tiziano / Colegio?}
    RopaCole -->|Sí| Angel[🟡 2. Caja Ángel / Tizi]
    RopaCole -->|No| Destino{¿Tiene destino externo?}
    Destino -->|Gretel| Gretel[🟢 3. Caja Gretel]
    Destino -->|Familia| Familia[🔵 4. Caja Familia]
    Destino -->|No lo quiero más| Donar[⚪ 4b. Donación / Regalo]
    Destino -->|Me lo quedo| Guardar[🟣 5. Guardar / Nueva Casa]
```

---

## 4. Hoja de Ruta (Roadmap)

### Fase 1: MVP Personal (Tu mudanza de Diciembre)
* **Objetivo:** Resolver tu mudanza al 100%, dejando la casa reparada y limpia sin colapsar.
* **Herramientas:**
  - Tablero interactivo (Dashboard) con seguimiento de cajas e inventario.
  - Asistente de visión (fotos) para desglosar rincones y clasificar prendas/objetos.
  - Registro de aprendizajes: qué cosas funcionaron, qué preguntas redujeron la ansiedad y qué dio fricción.

### Fase 2: Prototipo Digital (Web App / PWA)
* **Funcionalidad clave (IA Cámara):** El usuario apunta la cámara a un cajón o perchero y la IA detecta los objetos y propone el destino sugerido.
* **Sistema de Cajas con Códigos / QR:** Imprimir o anotar un número en la caja; escanearlo te dice exactamente qué hay dentro sin abrirla.
* **Modo "Sensory-Safe":** Sin notificaciones rojas alarmistas, interfaz en colores relajantes, modo "Pausa de sobrecarga".

### Fase 3: Producto Escalable (SaaS / B2C & B2B)
* Versión gratuita con hasta 10 cajas.
* Versión Pro: Cajas ilimitadas, generación de inventario para seguros, sincronización en pareja o familia.
* Integración con servicios locales (fletes, puntos de donación, ferreterías para reparaciones).

---

## 5. El Plan de Acción Inmediato (Tu Mudanza)

1. **Rotular las 8 cajas grandes actuales:**
   - 2 Cajas 🟢 GRETEL
   - 2 Cajas 🔵 FAMILIA
   - 2 Cajas 🟡 ÁNGEL / TIZIANO
   - 2 Cajas 🟣 CASA NUEVA (No esenciales)
2. **Bolsas de consorcio negras:** 
   - 1 para Basura / Ropa rota.
   - 1 para Donación sana.
3. **Ronda de fotos:** Empezar por el área más fácil (menos carga emocional).
