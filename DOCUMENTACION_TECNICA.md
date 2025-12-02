# INFORME TÉCNICO: SISTEMA DE GESTIÓN VETERINARIA

---

## 1. Portada
**(Espacio reservado para la portada. Por favor, completa los siguientes datos en tu documento final)**

*   **Título del Proyecto:** Sistema Integral de Gestión Veterinaria
*   **Materia:** Aplicaciones Web
*   **Alumno:** [TU NOMBRE COMPLETO]
*   **Fecha:** 01 de Diciembre del 2025
*   **Institución:** [NOMBRE DE TU UNIVERSIDAD]

---

## 2. Descripción General del Proyecto
El "Sistema Integral de Gestión Veterinaria" es una aplicación web completa diseñada para optimizar la administración de una clínica veterinaria. El sistema permite gestionar de manera eficiente los procesos clave del negocio, incluyendo el registro de clientes y pacientes, la programación de citas, el control de inventario de medicamentos, la gestión de procesos de adopción y la administración del personal médico.

La aplicación fue desarrollada utilizando el stack MEAN/MERN (adaptado a MySQL), integrando **Angular** para una experiencia de usuario dinámica y responsiva en el frontend, y **Node.js con Express** para una API REST robusta en el backend. La persistencia de datos se maneja a través de **MySQL**, asegurando la integridad y relación de la información.

---

## 3. Diagrama Relacional de la Base de Datos
La base de datos `veterinaria_db` consta de 6 tablas interrelacionadas que soportan la lógica del negocio.

```mermaid
erDiagram
    CLIENTES ||--o{ MASCOTAS : "tiene"
    MASCOTAS ||--o{ CITAS : "asiste a"
    CLIENTES {
        int id PK
        string nombre
        string telefono
        string correo
        string direccion
    }
    MASCOTAS {
        int id PK
        string nombre
        string especie
        int id_cliente FK
    }
    CITAS {
        int id PK
        date fecha
        time hora
        string motivo
        int id_mascota FK
    }
    MEDICAMENTOS {
        int id PK
        string nombre
        decimal precio
        int stock
    }
    ADOPCIONES {
        int id PK
        string nombre_mascota
        string estado
    }
    PERSONAL {
        int id PK
        string nombre
        string cargo
    }
```

*   **Relación 1:N (Clientes -> Mascotas):** Un cliente puede registrar múltiples mascotas.
*   **Relación 1:N (Mascotas -> Citas):** Una mascota puede tener un historial de múltiples citas.

---

## 4. Paleta de Colores Propuesta
Se seleccionó una paleta de colores "Harmonious Medical Theme" para transmitir profesionalismo, higiene y confianza, elementos esenciales en el sector salud.

| Color | Código Hex | Justificación del Uso |
| :--- | :--- | :--- |
| **Sea Green** | `#2E8B57` | **Color Primario.** Evoca naturaleza y salud. Se usa en botones principales y encabezados para dar identidad a la marca. |
| **Light Sea Green** | `#20B2AA` | **Color Secundario.** Un tono más suave y relajante, utilizado en detalles y bordes para mantener la armonía visual sin saturar. |
| **Dark Slate Gray** | `#2F4F4F` | **Color Oscuro.** Transmite seriedad y solidez. Se utiliza en textos importantes y pie de página para facilitar la lectura. |
| **Honeydew** | `#F0FFF0` | **Fondo.** Un blanco con tinte verdoso muy sutil. Menos agresivo a la vista que el blanco puro, aportando frescura a la interfaz. |
| **Coral** | `#FF7F50` | **Acento.** Un color cálido y vibrante para llamadas a la acción (CTAs) o alertas, guiando la atención del usuario a puntos clave. |

---

## 5. Enlaces a Repositorios
*   **Repositorio de la Aplicación (Frontend - Angular):**
    *   [INSERTA AQUÍ TU ENLACE A GITHUB/GITLAB DEL FRONTEND]
*   **Repositorio de la API (Backend - Node.js/Express):**
    *   [INSERTA AQUÍ TU ENLACE A GITHUB/GITLAB DEL BACKEND]

---

## 6. SQL de la Base de Datos
El script completo de creación de la base de datos y población de datos de prueba (`database.sql`) se encuentra incluido en la raíz del repositorio de la API.

---

## 7. Conclusión
El desarrollo de este proyecto permitió integrar de manera práctica los conocimientos adquiridos sobre arquitectura web moderna. La implementación de una arquitectura de componentes en Angular facilitó la modularidad y mantenibilidad del código en el frontend, mientras que el uso de Node.js y Express en el backend proporcionó una base ligera y escalable para la API.

Uno de los mayores desafíos fue la sincronización de datos en tiempo real entre el cliente y el servidor, lo cual se resolvió mediante el uso eficiente de Observables y servicios HTTP. El resultado final es una aplicación funcional, robusta y estéticamente agradable que cumple con los requerimientos de gestión de una clínica veterinaria real, demostrando la viabilidad de las tecnologías web actuales para resolver problemas de negocio complejos.
