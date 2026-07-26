-- AGrored - Esquema de Base de Datos (referencia)
-- Este esquema ya está aplicado en Supabase (proyecto: iqjawppjghbdelebtbjc)

-- Enums
CREATE TYPE tipo_usuario AS ENUM ('productor', 'comprador');
CREATE TYPE tipo_comprador AS ENUM ('supermercado', 'exportadora', 'agroindustria', 'casino', 'restaurante', 'hotel', 'distribuidor', 'otro');
CREATE TYPE estado_verificacion AS ENUM ('pendiente', 'verificado', 'rechazado');
CREATE TYPE estado_publicacion AS ENUM ('activa', 'cerrada', 'expirada');

-- Perfiles (extiende auth.users)
CREATE TABLE perfiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  tipo tipo_usuario NOT NULL,
  nombre TEXT NOT NULL,
  rut TEXT NOT NULL,
  email TEXT NOT NULL,
  telefono TEXT NOT NULL,
  region TEXT,
  comuna TEXT,
  foto_url TEXT,
  verificacion_identidad estado_verificacion DEFAULT 'pendiente',
  documento_identidad_url TEXT,
  indice_confiabilidad DECIMAL(3,2) DEFAULT 0.00,
  total_calificaciones INTEGER DEFAULT 0,
  is_admin BOOLEAN DEFAULT FALSE,
  es_productor BOOLEAN DEFAULT FALSE,
  es_comprador BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE productores (
  id UUID PRIMARY KEY REFERENCES perfiles(id) ON DELETE CASCADE,
  nombre_predio TEXT NOT NULL,
  verificacion_predio estado_verificacion DEFAULT 'pendiente',
  documento_predio_url TEXT,
  cultivos_principales TEXT[]
);

CREATE TABLE compradores (
  id UUID PRIMARY KEY REFERENCES perfiles(id) ON DELETE CASCADE,
  empresa TEXT NOT NULL,
  tipo tipo_comprador NOT NULL
);

CREATE TABLE cultivos (
  id SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL UNIQUE,
  categoria TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE ofertas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  productor_id UUID NOT NULL REFERENCES perfiles(id) ON DELETE CASCADE,
  cultivo_id INTEGER NOT NULL REFERENCES cultivos(id),
  variedad TEXT,
  cantidad DECIMAL NOT NULL,
  unidad TEXT NOT NULL DEFAULT 'kg',
  precio_por_unidad DECIMAL,
  region TEXT NOT NULL,
  comuna TEXT,
  fecha_disponibilidad DATE NOT NULL,
  descripcion TEXT,
  fotos TEXT[],
  estado estado_publicacion DEFAULT 'activa',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE necesidades (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  comprador_id UUID NOT NULL REFERENCES perfiles(id) ON DELETE CASCADE,
  cultivo_id INTEGER NOT NULL REFERENCES cultivos(id),
  cantidad DECIMAL NOT NULL,
  unidad TEXT NOT NULL DEFAULT 'kg',
  region_preferencia TEXT,
  fecha_limite DATE NOT NULL,
  descripcion TEXT,
  estado estado_publicacion DEFAULT 'activa',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE contactos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  solicitante_id UUID NOT NULL REFERENCES perfiles(id),
  destinatario_id UUID NOT NULL REFERENCES perfiles(id),
  oferta_id UUID REFERENCES ofertas(id),
  necesidad_id UUID REFERENCES necesidades(id),
  mensaje TEXT,
  calificacion_pendiente BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE calificaciones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contacto_id UUID NOT NULL REFERENCES contactos(id),
  calificador_id UUID NOT NULL REFERENCES perfiles(id),
  calificado_id UUID NOT NULL REFERENCES perfiles(id),
  cumplimiento INTEGER NOT NULL CHECK (cumplimiento BETWEEN 1 AND 5),
  calidad INTEGER NOT NULL CHECK (calidad BETWEEN 1 AND 5),
  tiempo_respuesta INTEGER NOT NULL CHECK (tiempo_respuesta BETWEEN 1 AND 5),
  experiencia_general INTEGER NOT NULL CHECK (experiencia_general BETWEEN 1 AND 5),
  comentario TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(contacto_id, calificador_id)
);

-- Índices
CREATE INDEX idx_ofertas_cultivo ON ofertas(cultivo_id);
CREATE INDEX idx_ofertas_region ON ofertas(region);
CREATE INDEX idx_ofertas_estado ON ofertas(estado);
CREATE INDEX idx_ofertas_productor ON ofertas(productor_id);
CREATE INDEX idx_necesidades_cultivo ON necesidades(cultivo_id);
CREATE INDEX idx_necesidades_estado ON necesidades(estado);
CREATE INDEX idx_necesidades_comprador ON necesidades(comprador_id);
CREATE INDEX idx_calificaciones_calificado ON calificaciones(calificado_id);
CREATE INDEX idx_perfiles_tipo ON perfiles(tipo);
CREATE INDEX idx_perfiles_region ON perfiles(region);

-- RLS (Row Level Security)
ALTER TABLE perfiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE productores ENABLE ROW LEVEL SECURITY;
ALTER TABLE compradores ENABLE ROW LEVEL SECURITY;
ALTER TABLE cultivos ENABLE ROW LEVEL SECURITY;
ALTER TABLE ofertas ENABLE ROW LEVEL SECURITY;
ALTER TABLE necesidades ENABLE ROW LEVEL SECURITY;
ALTER TABLE contactos ENABLE ROW LEVEL SECURITY;
ALTER TABLE calificaciones ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Perfiles visibles para todos" ON perfiles FOR SELECT USING (true);
CREATE POLICY "Usuario edita su perfil" ON perfiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Usuario crea su perfil" ON perfiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Productores visibles para todos" ON productores FOR SELECT USING (true);
CREATE POLICY "Productor edita su info" ON productores FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Productor crea su info" ON productores FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Compradores visibles para todos" ON compradores FOR SELECT USING (true);
CREATE POLICY "Comprador edita su info" ON compradores FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Comprador crea su info" ON compradores FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Cultivos visibles para todos" ON cultivos FOR SELECT USING (true);
CREATE POLICY "Ofertas activas visibles" ON ofertas FOR SELECT USING (true);
CREATE POLICY "Productor crea oferta" ON ofertas FOR INSERT WITH CHECK (auth.uid() = productor_id);
CREATE POLICY "Productor edita su oferta" ON ofertas FOR UPDATE USING (auth.uid() = productor_id);
CREATE POLICY "Productor elimina su oferta" ON ofertas FOR DELETE USING (auth.uid() = productor_id);
CREATE POLICY "Necesidades activas visibles" ON necesidades FOR SELECT USING (true);
CREATE POLICY "Comprador crea necesidad" ON necesidades FOR INSERT WITH CHECK (auth.uid() = comprador_id);
CREATE POLICY "Comprador edita su necesidad" ON necesidades FOR UPDATE USING (auth.uid() = comprador_id);
CREATE POLICY "Comprador elimina su necesidad" ON necesidades FOR DELETE USING (auth.uid() = comprador_id);
CREATE POLICY "Ver mis contactos" ON contactos FOR SELECT USING (auth.uid() = solicitante_id OR auth.uid() = destinatario_id);
CREATE POLICY "Crear contacto" ON contactos FOR INSERT WITH CHECK (auth.uid() = solicitante_id);
CREATE POLICY "Calificaciones visibles" ON calificaciones FOR SELECT USING (true);
CREATE POLICY "Crear calificación" ON calificaciones FOR INSERT WITH CHECK (auth.uid() = calificador_id);

-- Función: Índice de Confiabilidad
CREATE OR REPLACE FUNCTION calcular_indice_confiabilidad(usuario_id UUID)
RETURNS DECIMAL AS $$
DECLARE
  promedio DECIMAL;
  total INTEGER;
  verificado BOOLEAN;
  antiguedad_meses INTEGER;
  bonus_verificacion DECIMAL := 0;
  bonus_antiguedad DECIMAL := 0;
  indice DECIMAL;
BEGIN
  SELECT AVG((cumplimiento + calidad + tiempo_respuesta + experiencia_general)::DECIMAL / 4.0), COUNT(*)
  INTO promedio, total FROM calificaciones WHERE calificado_id = usuario_id;
  IF total = 0 THEN RETURN 0.00; END IF;
  SELECT verificacion_identidad = 'verificado' INTO verificado FROM perfiles WHERE id = usuario_id;
  SELECT EXTRACT(MONTH FROM AGE(NOW(), created_at)) INTO antiguedad_meses FROM perfiles WHERE id = usuario_id;
  IF verificado THEN bonus_verificacion := 0.25; END IF;
  IF antiguedad_meses >= 6 THEN bonus_antiguedad := 0.15;
  ELSIF antiguedad_meses >= 3 THEN bonus_antiguedad := 0.10;
  ELSIF antiguedad_meses >= 1 THEN bonus_antiguedad := 0.05; END IF;
  indice := LEAST(5.00, promedio + bonus_verificacion + bonus_antiguedad);
  RETURN ROUND(indice, 2);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger: actualizar índice al recibir calificación
CREATE OR REPLACE FUNCTION actualizar_indice_confiabilidad()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE perfiles SET
    indice_confiabilidad = calcular_indice_confiabilidad(NEW.calificado_id),
    total_calificaciones = (SELECT COUNT(*) FROM calificaciones WHERE calificado_id = NEW.calificado_id),
    updated_at = NOW()
  WHERE id = NEW.calificado_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER trigger_actualizar_indice AFTER INSERT ON calificaciones
  FOR EACH ROW EXECUTE FUNCTION actualizar_indice_confiabilidad();

-- Trigger: crear perfil automáticamente al registrarse
-- IMPORTANTE: SET search_path = public es necesario porque el servicio de auth
-- de Supabase ejecuta triggers con un search_path que no incluye public.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  meta JSONB;
  user_tipo public.tipo_usuario;
BEGIN
  meta := NEW.raw_user_meta_data;
  IF meta IS NULL OR meta->>'tipo' IS NULL THEN RETURN NEW; END IF;
  user_tipo := (meta->>'tipo')::public.tipo_usuario;
  IF EXISTS (SELECT 1 FROM public.perfiles WHERE id = NEW.id) THEN RETURN NEW; END IF;
  INSERT INTO public.perfiles (id, tipo, nombre, rut, email, telefono, region, comuna, es_productor, es_comprador)
  VALUES (NEW.id, user_tipo, COALESCE(meta->>'nombre',''), COALESCE(meta->>'rut',''),
    NEW.email, COALESCE(meta->>'telefono',''), meta->>'region', meta->>'comuna',
    user_tipo = 'productor', user_tipo = 'comprador');
  IF user_tipo = 'productor' THEN
    INSERT INTO public.productores (id, nombre_predio, cultivos_principales)
    VALUES (NEW.id, COALESCE(meta->>'nombre_predio',''),
      CASE WHEN meta->'cultivos_principales' IS NOT NULL
        THEN ARRAY(SELECT jsonb_array_elements_text(meta->'cultivos_principales'))
        ELSE '{}'::TEXT[] END);
  ELSE
    INSERT INTO public.compradores (id, empresa, tipo)
    VALUES (NEW.id, COALESCE(meta->>'empresa',''),
      COALESCE((meta->>'tipo_comprador')::public.tipo_comprador, 'otro'));
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
