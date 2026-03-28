# SEDTP
## School Education Development Tracking Platform

SEDTP is a role-based education monitoring and reporting platform built to improve accountability, supervision, and operational visibility across schools and education management levels.

The system is designed for government-scale use and supports structured access for key stakeholders including the Governor, SUBEB Chairman, LGA Education Secretary, School Support Officer (SSO), Principal, and Teacher.

## Problem Statement

Many school monitoring processes are still manual, delayed, and difficult to verify. This creates challenges in tracking teacher attendance, identifying infrastructure issues, and supervising schools effectively across multiple local governments.
SEDTP addresses this by providing a centralized digital platform for attendance reporting, school supervision, infrastructure monitoring, and role-based dashboards.

## Key Features

- JWT-based authentication
- Role-based access control
- Governor dashboard with statewide overview
- Chairman dashboard
- Secretary dashboard with LGA-level filtering
- SSO dashboard for assigned schools
- Principal dashboard for school-level management
- Teacher dashboard
- Teacher attendance tracking
- Infrastructure issue reporting
- School and LGA management
- REST API built with Django REST Framework
- Frontend dashboard built with React and Vite

---

## User Roles

### Governor
- View statewide attendance and reports
- Monitor education performance across all LGAs
- Access high-level analytics and executive summary

### Chairman
- Monitor system-wide school activities
- Review operational data and reports

### Secretary
- Access only records within assigned LGA
- Monitor schools and teachers under local government level

### School Support Officer (SSO)
- Supervise assigned schools
- Submit school monitoring and inspection reports

### Principal
- Manage school-level attendance and records
- Oversee teachers within assigned school

### Teacher
- Access personal records
- Participate in attendance workflow

---

## Tech Stack

### Backend
- Python
- Django
- Django REST Framework
- Simple JWT
- SQLite / PostgreSQL

### Frontend
- React
- Vite
- Axios
- Bootstrap


## Architecture Overview

SEDTP follows a frontend-backend architecture:

- **Frontend:** React dashboard for each role
- **Backend:** Django REST API with JWT authentication
- **Database:** Stores users, schools, attendance, infrastructure, reports, and role relationships

### Main Apps
1 Accounts
2 Schools
3 Attendance
4 Supervision
5 Infrastructure
6 Reports
7 Biometric
8 Audit
9 HR
10 Finance



