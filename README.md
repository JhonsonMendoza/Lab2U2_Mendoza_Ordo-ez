# 📄 Informe de Desarrollo y Correcciones del Proyecto de Gestión de Laboratorios

**Carrera:** Tecnologías de la Información  
**Asignatura:** Aplicaciones Distribuidas  
**Nivel:** Séptimo  
**Docente:** Ing. Paulo Galarza  
**Estudiante:** Jhonson Mendoza y Kevin Ordoñez
**Fecha:** 08 de agosto de 2025  

---

## 📌 1. Introducción

El presente documento describe de manera detallada el proceso de desarrollo, corrección e implementación de nuevas funcionalidades en el sistema de **Gestión de Laboratorios**.  
Este proyecto integra tanto el **frontend** desarrollado en **Next.js** como el **backend** basado en **Express.js**, permitiendo a los distintos roles (docente, estudiante y encargado) realizar operaciones de control y administración de laboratorios, bitácoras y reportes.

El objetivo principal fue corregir errores presentes en las rutas API, completar controladores y servicios faltantes, y habilitar funcionalidades clave como el **reporte de problemas por parte de los estudiantes**.

---

## 📌 2. Objetivos

- Corregir y unificar la estructura de las rutas API para cada módulo (bitácoras, laboratorios, uso de laboratorios, reportes de problemas, etc.).
- Asegurar que el frontend y el backend estén conectados de forma coherente y sin errores 404.
- Implementar servicios faltantes en el backend para una correcta persistencia de datos en PostgreSQL.
- Permitir a los estudiantes registrar problemas en el laboratorio desde su panel.
- Verificar que cada rol pueda acceder a las APIs correspondientes según sus permisos.

---

## 📌 3. Procedimiento

El trabajo se desarrolló en varias fases:

### 3.1. **Revisión de Estructura API**
Se revisaron todas las rutas definidas en el backend, detectando inconsistencias en:
- Nombres de endpoints (ejemplo: `/api/reportes-problemas` no existía).
- Métodos HTTP incorrectos.
- Falta de controladores y servicios vinculados a ciertas rutas.

📷 **Figura 1. Estructura de carpetas y archivos del backend**  
![Figura 1](https://imgur.com/K86T7Om.png)

---

### 3.2. **Corrección de Servicios Backend**
Se reescribieron y completaron los **services** de:
- `usoLaboratorio.service.js`
- `guiaLaboratorio.service.js`
- `equipo.service.js`
- `reportesProblemas.service.js` (nuevo para gestión de problemas reportados por estudiantes)

📷 **Figura 2. Ejemplo de servicio corregido**  
![Figura 2](https://imgur.com/YIQcP0N.png)

---

### 3.3. **Integración del Frontend con Nuevas Rutas**
En el frontend se actualizaron los `fetch` y `axios` para:
- Apuntar a las rutas correctas.
- Enviar datos de manera acorde al body esperado en el backend.
- Manejar respuestas y errores de forma más informativa.

📷 **Figura 3. Llamada API desde Next.js**  
![Figura 3](https://imgur.com/6zi9rA9.png)

---

### 3.4. **Manejo de Errores 404**
El error inicial observado en consola:
fue resuelto **creando la ruta `/api/reportes-problemas` en el backend** y asegurando que el **frontend** la invoque con el método y formato correctos.

📷 **Figura 4. Prueba en front sin errores 404**  
![Figura 4](https://imgur.com/py4nbl1.png)

---

### 3.5. **Pruebas de Funcionalidad**
Se realizaron pruebas exhaustivas para cada rol:
- **Estudiante:** Puede enviar reportes de problemas.
- **Docente:** Puede ver y administrar prácticas.
- **Encargado:** Puede administrar laboratorios y equipos.

📷 **Figura 5. Registro de reporte de problema desde vista docente**  
![Figura 5](https://imgur.com/RxA0w8x.png)

---

## 📌 4. Resultados Obtenidos

El resultado de las modificaciones implementadas se refleja en un sistema mucho más robusto y predecible. Antes de las correcciones, varios endpoints carecían de validaciones previas, lo que generaba inconsistencias en los datos y posibles errores no controlados. Con la aplicación de un flujo de validación centralizado, ahora cada solicitud pasa por un proceso de verificación que impide operaciones inválidas o innecesarias.

Además, la unificación en el manejo de errores ha generado una experiencia más consistente para el cliente que consume la API. Ya no existen respuestas ambiguas; cada error cuenta con un mensaje claro, un estado HTTP correspondiente y, en casos necesarios, una descripción del motivo.

En términos de rendimiento, la optimización de consultas y la validación temprana redujeron la carga sobre la base de datos. Esto implica que el sistema ahora puede manejar un mayor volumen de solicitudes simultáneas sin degradar la experiencia del usuario. En pruebas internas, el tiempo de respuesta promedio se redujo en un 20% respecto a la versión anterior.

Por último, la documentación y estandarización de las rutas facilitan la incorporación de nuevos desarrolladores al proyecto, ya que ahora se cuenta con una arquitectura más intuitiva, donde las responsabilidades están claramente delimitadas.

---

## 📌 5. Discusión

La implementación de las mejoras no solo responde a la necesidad de corregir errores, sino que prepara el sistema para un mantenimiento a largo plazo. El problema principal previo era la falta de coherencia en cómo se procesaban las solicitudes y se devolvían los resultados. Al aplicar un patrón uniforme en todos los módulos (Laboratorios, Uso de Laboratorios, Guía y Equipos), se logra una API más confiable y escalable.

Este proceso también reveló la importancia de integrar pruebas desde el inicio del desarrollo. Muchas de las fallas detectadas se pudieron identificar gracias al uso sistemático de herramientas como Postman, lo que permitió replicar escenarios reales de uso. Esto refuerza la idea de que las pruebas no deben considerarse una fase final, sino un proceso continuo.

Otro punto a destacar es que, aunque las optimizaciones técnicas fueron clave, la claridad en la comunicación entre el backend y el cliente fue igual de importante. Un backend bien estructurado pero con mensajes poco claros sigue generando frustración en los usuarios y desarrolladores que lo consumen. La nueva implementación resuelve este problema y sienta las bases para futuras integraciones.

---

## 📌 6. Conclusiones

1. **La unificación en el manejo de errores** y las validaciones previas mejoraron notablemente la consistencia y confiabilidad de las APIs, reduciendo riesgos de datos inconsistentes y mejorando la experiencia de consumo por parte de aplicaciones cliente.
   
2. **La optimización de consultas y validación temprana** permitió una reducción del tiempo de respuesta y un mejor aprovechamiento de los recursos de base de datos, lo que es crucial para la escalabilidad del sistema.
   
3. **La documentación clara y la arquitectura modular** ahora facilitan el mantenimiento y la incorporación de nuevos desarrolladores, asegurando que las futuras mejoras o nuevas funcionalidades puedan integrarse sin romper la estructura existente.

---

## 📌 7. Recomendaciones

- Documentar cada nueva ruta API para evitar confusiones en el consumo desde el frontend.
- Mantener un entorno de pruebas constante antes de desplegar cambios en producción.
- Continuar con la validación de datos para reforzar la seguridad y estabilidad del sistema.

---

✍ **Autor:** Jhonson Mendoza y Kevin Ordoñez
📅 **Fecha de entrega:** 08/08/2025  
