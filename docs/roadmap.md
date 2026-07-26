# Roadmap de Desarrollo — AGrored

## Fase 1: MVP (Mes 1) ✅

**Objetivo:** Plataforma funcional que demuestre el flujo completo.

### Funcionalidades entregadas
- [x] Landing page con propuesta de valor
- [x] Registro de productores y compradores
- [x] Publicación de ofertas (productores)
- [x] Publicación de necesidades (compradores)
- [x] Buscador con filtros por producto y región
- [x] Contacto directo por WhatsApp con mensaje pre-llenado
- [x] Sistema de calificaciones (1-5 estrellas en 4 categorías)
- [x] Índice de Confiabilidad calculado automáticamente
- [x] Dashboard del usuario (ofertas, calificaciones, índice)
- [x] Catálogo de 50 cultivos chilenos
- [x] Autenticación con Supabase

### Stack
- Next.js 15 + Tailwind CSS 4
- Supabase (PostgreSQL + Auth + Storage)
- Vercel

---

## Fase 2: Mejoras y Tracción (Mes 2-3)

**Objetivo:** Mejorar la experiencia y generar retención.

### Funcionalidades planificadas
- [ ] **Alertas automáticas:** Notificar a compradores cuando se publica una oferta de su interés
- [ ] **Alertas para productores:** Notificar cuando un comprador busca su producto
- [ ] **Subida de fotos de productos** en ofertas
- [ ] **Verificación de identidad:** Flujo para subir y validar documentos (RUT, rol de predio)
- [ ] **Geolocalización:** Mostrar mapa con ubicación aproximada de productores
- [ ] **Agrupación de pedidos:** Permitir que varios productores se unan para cumplir un pedido grande
- [ ] **Perfil público del usuario** con historial de calificaciones
- [ ] **Mejoras de SEO** para posicionamiento orgánico
- [ ] **PWA (Progressive Web App)** para uso desde el celular sin instalar
- [ ] **Sistema de favoritos:** Guardar ofertas/productores de interés

### Métricas objetivo
- 500 productores registrados
- 150 compradores registrados
- 250 negocios facilitados
- NPS > 40

---

## Fase 3: Inteligencia y Datos (Mes 4-6)

**Objetivo:** Agregar valor con datos e inteligencia artificial.

### Funcionalidades planificadas
- [ ] **Recomendaciones IA:** Sugerir ofertas a compradores basado en historial
- [ ] **Matching automático:** Cruzar ofertas con necesidades compatibles
- [ ] **Reportes de mercado:** Dashboard público con precios promedio por producto/región
- [ ] **Tendencias de precios:** Gráficos de evolución de precios por temporada
- [ ] **Predicción de demanda:** Alertar a productores sobre productos con demanda creciente
- [ ] **Dashboard analítico** para el equipo AGrored
- [ ] **Multi-idioma** (español + inglés para exportadoras)
- [ ] **API pública** para integración con ERPs de compradores

### Métricas objetivo
- 1.500 productores registrados
- 400 compradores registrados
- 1.000 negocios facilitados
- Primer ingreso por membresía premium

---

## Fase 4: Monetización y Escala (Mes 6+)

**Objetivo:** Generar ingresos sostenibles y escalar.

### Funcionalidades planificadas
- [ ] **Membresía Premium para compradores:**
  - Alertas prioritarias
  - Acceso a reportes de mercado
  - Contacto ilimitado
  - Badge de comprador verificado
- [ ] **Pagos integrados:** Pagos seguros dentro de la plataforma (MercadoPago/Transbank)
- [ ] **Contratos digitales:** Generación y firma electrónica de acuerdos de compra-venta
- [ ] **Logística:** Coordinación de transporte (alianza con empresas de carga)
- [ ] **Financiamiento:** Factoring para productores (alianza con fintech)
- [ ] **Seguros:** Seguro de cosecha integrado (alianza con aseguradoras)
- [ ] **App nativa** iOS/Android
- [ ] **Expansión regional** a otros países (Perú, Colombia, Argentina)

### Métricas objetivo (Mes 12)
- 2.000+ productores
- 500+ compradores
- $1.500.000 CLP/mes en ingresos
- Equipo de 5-8 personas

---

## Stack Técnico Evolutivo

| Fase | Infraestructura |
|------|-----------------|
| MVP | Next.js + Supabase + Vercel |
| Fase 2 | + Resend (emails), Mapbox (mapas), Service Workers (PWA) |
| Fase 3 | + OpenAI API (recomendaciones), Analytics dashboard |
| Fase 4 | + Transbank/MercadoPago, DocuSign, app React Native |

---

## Dependencias Externas

| Dependencia | Fase | Acción requerida |
|-------------|------|-----------------|
| INDAP | 2 | Firmar convenio de colaboración |
| Transbank/MercadoPago | 4 | Integración de pagos |
| Firma electrónica (ej. Acepta.com) | 4 | Contrato de servicio |
| Empresa logística | 4 | Alianza comercial |
| Fintech para factoring | 4 | Alianza comercial |
