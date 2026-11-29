# MonArgent — Trabajo Final Integrador

**Tecnicatura Universitaria en Programación (UTN FRC)**  
**Integrante:** Tamara Soledad Leiva (Legajo 412349)  
**Metodología:** Scrum (7 sprints) · Seguimiento en Jira

## Descripción

MonArgent es una aplicación web progresiva (PWA) de finanzas personales. Permite registrar ingresos y gastos, organizar categorías, definir objetivos de ahorro, controlar límites, gestionar gastos grupales y visualizar información financiera de forma clara.

El proyecto fue desarrollado como Trabajo Final Integrador, con foco en arquitectura full stack, seguridad básica, experiencia de usuario y documentación técnica.

## Funcionalidades principales

- **Autenticación:** registro con aceptación obligatoria de Términos y Condiciones y Política de Privacidad, verificación por email y recuperación de contraseña.
- **Gestión financiera:** ingresos, gastos, categorías, gastos fijos, límites, objetivos de ahorro y calendario.
- **Importación inteligente:** escaneo/importación de tickets con OCR.Space y extracción asistida por Gemini.
- **Recomendaciones:** sugerencias orientativas generadas a partir de la información financiera del usuario.
- **Grupos:** gastos compartidos, liquidaciones, alias de Mercado Pago y comprobantes.
- **PWA:** experiencia instalable y adaptable a dispositivos móviles.
- **Legal:** páginas de [Términos y Condiciones](/terminos) y [Política de Privacidad](/privacidad) dentro de la aplicación.

## Stack tecnológico

| Capa | Tecnologías |
|------|-------------|
| Frontend | React 18, Vite, Tailwind CSS, React Router, Axios, PWA |
| Backend | Java 21, Spring Boot, Spring Security, JWT, JPA/Hibernate |
| Base de datos | MySQL 8 |
| Integraciones | Google Gemini, OCR.Space, Brevo (email transaccional) |
| Infraestructura / despliegue | Vercel (frontend), Render (backend), Enzonic (MySQL gestionado) |
| Herramientas | Maven, Git, Jira |

## Arquitectura

El backend sigue una arquitectura en capas:

```text
Controller → Service → Repository → Entity
                ↕
             Mapper ↔ DTO
```

## Estructura del repositorio

```text
TFI-MonArget/
├── backend/    # API REST Spring Boot
├── frontend/   # Aplicación React + PWA
├── docs/       # Documentación académica, legal y técnica
├── scripts/    # Scripts auxiliares
└── README.md
```

## Ejecución local

### Requisitos

- Java 21+
- Node.js 22.x
- MySQL 8+

### 1. Base de datos

Crear la base de datos:

```sql
CREATE DATABASE monargent CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Backend

1. Copiar `backend/.env.example` a `backend/.env`.
2. Completar las variables necesarias (base de datos, JWT, correo y claves de integraciones).
3. Ejecutar:

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

API local: `http://localhost:8080/api/v1`

### 3. Frontend

```powershell
cd frontend
npm install
npm run dev
```

Aplicación local: `http://localhost:5173`

> En desarrollo, Vite proxya `/api/v1` al backend local.

## Despliegue

El proyecto contempla una arquitectura de despliegue separada por capas:

- **Frontend:** Vercel.
- **Backend:** Render (servicio web Dockerizado).
- **Base de datos:** Enzonic (MySQL gestionado).
- **Email transaccional:** Brevo.

## Documentación

| Documento | Descripción |
|-----------|-------------|
| `docs/uso-de-ia.md` | Registro de uso de IA durante el desarrollo |
| `docs/PROJECT-KICKOFF-2026.pdf` | Kickoff del proyecto |
| `docs/legal/terminos-y-condiciones.md` | Borrador de Términos y Condiciones |
| `docs/legal/politica-de-privacidad.md` | Borrador de Política de Privacidad |

## Estado del proyecto

Proyecto académico desarrollado para defensa de tesis/TFI. La versión actual incluye las funcionalidades principales, documentación legal base y mejoras de seguridad/validación incorporadas durante las auditorías finales.

## Licencia

Uso académico y demostración — UTN FRC.

**Última actualización:** noviembre 2026
