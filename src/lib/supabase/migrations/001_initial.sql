-- fastighetsboken.se — initial schema
-- Datakälla: Lantmäteriet OGC API Features (CC BY 4.0)

CREATE EXTENSION IF NOT EXISTS postgis;

-- =====================================================
-- Fastighet
-- =====================================================
CREATE TABLE IF NOT EXISTS fastighet (
  id BIGSERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  beteckning TEXT NOT NULL,
  kommun TEXT NOT NULL,
  kommun_kod TEXT NOT NULL,
  lan TEXT NOT NULL,
  trakt TEXT NOT NULL,
  block INTEGER NOT NULL,
  enhet INTEGER,
  geom GEOMETRY(MULTIPOLYGON, 3006),
  centroid GEOMETRY(POINT, 4326),
  bbox GEOMETRY(POLYGON, 4326),
  areal_m2 NUMERIC,
  areal_kvm INTEGER,
  fastighetstyp TEXT,
  primary_adress_id BIGINT,
  uuid_lm TEXT UNIQUE,
  registrerad_datum DATE,
  senast_andrad DATE,
  meta_title TEXT,
  meta_description TEXT,
  content_mdx TEXT,
  search_vector tsvector,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_fastighet_kommun ON fastighet(kommun);
CREATE INDEX IF NOT EXISTS idx_fastighet_trakt ON fastighet(kommun, trakt);
CREATE INDEX IF NOT EXISTS idx_fastighet_geom ON fastighet USING GIST(geom);
CREATE INDEX IF NOT EXISTS idx_fastighet_centroid ON fastighet USING GIST(centroid);
CREATE INDEX IF NOT EXISTS idx_fastighet_search ON fastighet USING GIN(search_vector);

-- =====================================================
-- Adress
-- =====================================================
CREATE TABLE IF NOT EXISTS adress (
  id BIGSERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  gatuadress TEXT NOT NULL,
  postnr TEXT NOT NULL,
  postort TEXT NOT NULL,
  kommun TEXT NOT NULL,
  lan TEXT NOT NULL,
  centroid GEOMETRY(POINT, 4326),
  fastighet_id BIGINT REFERENCES fastighet(id),
  uuid_lm TEXT UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_adress_fastighet ON adress(fastighet_id);
CREATE INDEX IF NOT EXISTS idx_adress_postnr ON adress(postnr);

-- =====================================================
-- Byggnad
-- =====================================================
CREATE TABLE IF NOT EXISTS byggnad (
  id BIGSERIAL PRIMARY KEY,
  fastighet_id BIGINT REFERENCES fastighet(id),
  geom GEOMETRY(MULTIPOLYGON, 3006),
  andamal TEXT,
  byggnadsnamn TEXT,
  areal_m2 NUMERIC,
  hojd_m NUMERIC,
  vaningar INTEGER,
  uuid_lm TEXT UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_byggnad_fastighet ON byggnad(fastighet_id);

-- =====================================================
-- Kopplingar
-- =====================================================
CREATE TABLE IF NOT EXISTS fastighet_foretag_link (
  fastighet_id BIGINT REFERENCES fastighet(id),
  orgnr TEXT NOT NULL,
  rolltyp TEXT,
  source TEXT,
  PRIMARY KEY (fastighet_id, orgnr)
);

CREATE TABLE IF NOT EXISTS fastighet_brf_link (
  fastighet_id BIGINT REFERENCES fastighet(id),
  brf_orgnr TEXT NOT NULL,
  PRIMARY KEY (fastighet_id, brf_orgnr)
);
