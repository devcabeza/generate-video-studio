import React from "react";
import { Img, staticFile } from "remotion";
import {
  CEMOC_COLORS,
  CEMOC_FONTS,
  CemocLogoMark,
  MapPinIcon,
  PhoneIcon,
  PulseIcon,
  SearchIcon,
  ShieldIcon,
  StarRow,
} from "./theme";

const SPECIALISTS = [
  {
    initials: "VM",
    name: "Dra. Valeria Mendoza",
    specialty: "Medicina Interna",
    schedule: "Lun–Vie · 8:00 a.m. – 12:30 p.m.",
    office: "Consultorio 201",
    color: "#1D6F63",
  },
  {
    initials: "AR",
    name: "Dr. Alejandro Rincón",
    specialty: "Cardiología",
    schedule: "Lun, Mié, Vie · 2:00 p.m. – 6:00 p.m.",
    office: "Consultorio 304",
    color: "#114B42",
  },
  {
    initials: "CO",
    name: "Dra. Camila Osorio",
    specialty: "Pediatría",
    schedule: "Lun–Sáb · 8:30 a.m. – 1:00 p.m.",
    office: "Consultorio 105",
    color: "#0F766E",
  },
  {
    initials: "SZ",
    name: "Dra. Sofía Zambrano",
    specialty: "Ginecología",
    schedule: "Mar y Jue · 9:00 a.m. – 4:00 p.m.",
    office: "Consultorio 208",
    color: "#155E75",
  },
  {
    initials: "AV",
    name: "Dr. Andrés Villamizar",
    specialty: "Dermatología",
    schedule: "Lun–Jue · 1:00 p.m. – 5:30 p.m.",
    office: "Consultorio 302",
    color: "#1E6B5C",
  },
  {
    initials: "RC",
    name: "Dr. Ricardo Chacón",
    specialty: "Traumatología",
    schedule: "Mar–Vie · 8:00 a.m. – 1:00 p.m.",
    office: "Consultorio 110",
    color: "#134E4A",
  },
] as const;

const FILTER_PILLS = [
  "Todos",
  "Medicina Interna",
  "Cardiología",
  "Pediatría",
  "Ginecología",
  "Dermatología",
  "Traumatología",
] as const;

const RATE_ROWS = [
  {
    service: "Consulta de Especialidad (Medicina Interna / Pediatría)",
    sub: "Evaluación clínica integral y plan terapéutico",
    duration: "30 a 40 min aprox.",
    price: "$30",
  },
  {
    service: "Consulta de Cardiología con Electrocardiograma",
    sub: "Evaluación cardiovascular completa y lectura inmediata",
    duration: "40 a 45 min aprox.",
    price: "$45",
  },
  {
    service: "Consulta de Ginecología",
    sub: "Control anual, orientación preventiva y seguimiento",
    duration: "30 a 40 min aprox.",
    price: "$40",
  },
  {
    service: "Consulta de Dermatología / Traumatología",
    sub: "Diagnóstico clínico especializado y seguimiento",
    duration: "30 min aprox.",
    price: "$35",
  },
] as const;

const FAQS = [
  {
    q: "¿Cómo puedo agendar una cita en línea o por teléfono?",
    a: "Selecciona la especialidad, el tipo de servicio y tu turno preferido en el formulario superior. Confirmamos tu horario de inmediato vía WhatsApp o llamada.",
    open: true,
  },
  {
    q: "¿Aceptan seguros médicos o pagos en divisas y bolívares?",
    open: false,
  },
  {
    q: "¿Qué estudios de diagnóstico por imágenes se realizan sin cita previa?",
    open: false,
  },
  {
    q: "¿Cuál es el horario del laboratorio clínico para toma de muestras?",
    open: false,
  },
  {
    q: "¿Atienden emergencias pediátricas y de adultos durante fines de semana?",
    open: false,
  },
] as const;

export type CemocFullWebPageProps = {
  /** Animates specialty selection in the booking form */
  readonly bookingSpecialty?: string;
  /** Highlights the booking CTA button as clicked */
  readonly bookingHighlighted?: boolean;
  /** Active specialist filter index (0 = Todos, 2 = Cardiología) */
  readonly activeSpecialtyFilter?: number;
  /** Highlighted pricing row index (-1 = none) */
  readonly highlightedRateRow?: number;
};

/**
 * Full-height high-resolution replica of the CEMOC landing page matching the
 * user's reference screenshot (920px canonical width, ~3220px tall).
 */
export const CemocFullWebPage: React.FC<CemocFullWebPageProps> = ({
  bookingSpecialty = "Medicina Interna",
  bookingHighlighted = false,
  activeSpecialtyFilter = 0,
  highlightedRateRow = -1,
}) => {
  return (
    <div
      style={{
        width: 920,
        backgroundColor: CEMOC_COLORS.white,
        fontFamily: CEMOC_FONTS.body,
        color: CEMOC_COLORS.inkPrimary,
      }}
    >
      {/* 1. Top Utility Bar (height: 36px) */}
      <div
        style={{
          height: 36,
          backgroundColor: CEMOC_COLORS.forestDeep,
          padding: "0 36px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "rgba(255,255,255,0.92)",
          fontSize: 12,
          fontWeight: 600,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                backgroundColor: CEMOC_COLORS.coralEmergency,
              }}
            />
            Emergencias 24 horas
          </span>
          <span style={{ opacity: 0.7 }}>|</span>
          <span>+58 276-3430000</span>
        </div>
        <span style={{ opacity: 0.85 }}>
          Av. Principal, C.C. Paseo La Villa · San Cristóbal, Edo. Táchira
        </span>
      </div>

      {/* 2. Navbar (height: 68px) */}
      <div
        style={{
          height: 68,
          padding: "0 36px",
          backgroundColor: CEMOC_COLORS.white,
          borderBottom: `1px solid ${CEMOC_COLORS.borderLight}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <CemocLogoMark size={32} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontFamily: CEMOC_FONTS.display,
                fontWeight: 800,
                fontSize: 18,
                lineHeight: 1,
                letterSpacing: 0.5,
              }}
            >
              CEMOC
            </span>
            <span style={{ fontSize: 10, color: CEMOC_COLORS.inkMuted, marginTop: 2 }}>
              Centro de Especialidades Médicas
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            fontSize: 13,
            fontWeight: 600,
            color: CEMOC_COLORS.inkSecondary,
          }}
        >
          <span>Especialistas</span>
          <span>Servicios y tarifas</span>
          <span>Diagnóstico</span>
          <span>Ubicación</span>
        </div>

        <div
          style={{
            backgroundColor: CEMOC_COLORS.tealPrimary,
            color: CEMOC_COLORS.white,
            padding: "9px 18px",
            borderRadius: 9,
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          Agendar cita
        </div>
      </div>

      {/* 3. Hero + Booking Widget (y ~ 104..560) */}
      <div
        style={{
          backgroundColor: CEMOC_COLORS.bgLight,
          padding: "46px 36px 50px 36px",
          display: "flex",
          gap: 32,
          alignItems: "center",
          borderBottom: `1px solid ${CEMOC_COLORS.borderLight}`,
        }}
      >
        {/* Hero Left Column */}
        <div style={{ flex: 1.15, display: "flex", flexDirection: "column", gap: 18 }}>
          <h1
            style={{
              margin: 0,
              fontFamily: CEMOC_FONTS.display,
              fontSize: 38,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: -0.9,
              color: CEMOC_COLORS.inkPrimary,
            }}
          >
            Especialistas médicos en San Cristóbal, con horarios y citas 24/7
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: 14.5,
              lineHeight: 1.5,
              color: CEMOC_COLORS.inkSecondary,
            }}
          >
            Consulta disponibilidad actualizada, revisa tarifas de referencia y
            reserva tu cita en línea en menos de un minuto.
          </p>

          {/* Rating strip */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "10px 0",
              borderTop: `1px solid ${CEMOC_COLORS.borderLight}`,
              borderBottom: `1px solid ${CEMOC_COLORS.borderLight}`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ scale: "0.78", transformOrigin: "left center" }}>
                <StarRow />
              </div>
              <span style={{ fontSize: 12.5, fontWeight: 700 }}>4.9 en Google</span>
            </div>
            <span style={{ fontSize: 12, color: CEMOC_COLORS.inkMuted }}>
              +200 reseñas verificadas de pacientes
            </span>
          </div>

          {/* 3 Mini Trust Cards */}
          <div style={{ display: "flex", gap: 10 }}>
            {[
              { title: "Especialidades", sub: "Atención médica integral" },
              { title: "24 horas", sub: "Emergencias y hospitalización" },
              { title: "En un solo lugar", sub: "Laboratorio, imágenes y farmacia" },
            ].map((stat) => (
              <div
                key={stat.title}
                style={{
                  flex: 1,
                  backgroundColor: CEMOC_COLORS.white,
                  border: `1px solid ${CEMOC_COLORS.borderLight}`,
                  borderRadius: 12,
                  padding: "12px 12px",
                }}
              >
                <div
                  style={{
                    fontFamily: CEMOC_FONTS.display,
                    fontSize: 14,
                    fontWeight: 800,
                    color: CEMOC_COLORS.inkPrimary,
                  }}
                >
                  {stat.title}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: CEMOC_COLORS.inkMuted,
                    marginTop: 4,
                    lineHeight: 1.3,
                  }}
                >
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Right Column: Booking Form Card */}
        <div
          style={{
            flex: 0.92,
            backgroundColor: CEMOC_COLORS.white,
            borderRadius: 20,
            padding: "24px 24px",
            border: `1.5px solid ${
              bookingHighlighted ? CEMOC_COLORS.tealPrimary : CEMOC_COLORS.borderLight
            }`,
            boxShadow: bookingHighlighted
              ? "0 20px 44px rgba(29, 111, 99, 0.2)"
              : "0 14px 36px rgba(15, 36, 32, 0.07)",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: CEMOC_FONTS.display,
                fontSize: 19,
                fontWeight: 800,
              }}
            >
              Agenda tu cita en línea
            </div>
            <div style={{ fontSize: 11.5, color: CEMOC_COLORS.inkMuted, marginTop: 2 }}>
              Indica la especialidad y consulta horarios disponibles.
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: CEMOC_COLORS.inkSecondary }}>
              Especialidad
            </span>
            <div
              style={{
                height: 38,
                borderRadius: 9,
                border: `1.5px solid ${
                  bookingSpecialty === "Cardiología"
                    ? CEMOC_COLORS.tealPrimary
                    : CEMOC_COLORS.borderLight
                }`,
                backgroundColor:
                  bookingSpecialty === "Cardiología"
                    ? CEMOC_COLORS.mintSoft
                    : CEMOC_COLORS.bgLight,
                padding: "0 12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              <span>{bookingSpecialty}</span>
              <span style={{ color: CEMOC_COLORS.tealPrimary }}>▾</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: CEMOC_COLORS.inkSecondary }}>
              Tipo de servicio
            </span>
            <div style={{ display: "flex", gap: 8 }}>
              {["Consulta", "Laboratorio", "Imágenes"].map((t, i) => (
                <div
                  key={t}
                  style={{
                    flex: 1,
                    height: 34,
                    borderRadius: 8,
                    border: `1.5px solid ${
                      i === 0 ? CEMOC_COLORS.tealPrimary : CEMOC_COLORS.borderLight
                    }`,
                    backgroundColor: i === 0 ? CEMOC_COLORS.mintSoft : CEMOC_COLORS.white,
                    color: i === 0 ? CEMOC_COLORS.tealPrimary : CEMOC_COLORS.inkSecondary,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 12,
                    fontWeight: i === 0 ? 700 : 500,
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: CEMOC_COLORS.inkSecondary, marginBottom: 4 }}>
                Fecha preferida
              </div>
              <div
                style={{
                  height: 36,
                  borderRadius: 8,
                  border: `1px solid ${CEMOC_COLORS.borderLight}`,
                  padding: "0 10px",
                  display: "flex",
                  alignItems: "center",
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                11 / 12 / 2026
              </div>
            </div>
            <div style={{ flex: 1.25 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: CEMOC_COLORS.inkSecondary, marginBottom: 4 }}>
                Turno
              </div>
              <div
                style={{
                  height: 36,
                  borderRadius: 8,
                  border: `1px solid ${CEMOC_COLORS.borderLight}`,
                  padding: "0 10px",
                  display: "flex",
                  alignItems: "center",
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                Mañana (7:00 a.m. – 12m)
              </div>
            </div>
          </div>

          <div
            style={{
              height: 42,
              borderRadius: 10,
              backgroundColor: bookingHighlighted
                ? CEMOC_COLORS.forest
                : CEMOC_COLORS.tealPrimary,
              color: CEMOC_COLORS.white,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 13.5,
              fontWeight: 700,
              boxShadow: bookingHighlighted
                ? "0 0 0 4px rgba(29, 111, 99, 0.25)"
                : "none",
            }}
          >
            {bookingHighlighted ? "✓ 4 horarios disponibles hoy" : "Ver disponibilidad"}
          </div>

          <div
            style={{
              textAlign: "center",
              fontSize: 11,
              color: CEMOC_COLORS.inkMuted,
            }}
          >
            Atención inmediata por WhatsApp o teléfono
          </div>
        </div>
      </div>

      {/* 4. Directorio de especialistas (y ~ 560..1180) */}
      <div
        style={{
          padding: "52px 36px",
          backgroundColor: CEMOC_COLORS.white,
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20 }}>
          <div>
            <h2
              style={{
                margin: 0,
                fontFamily: CEMOC_FONTS.display,
                fontSize: 27,
                fontWeight: 800,
                letterSpacing: -0.5,
              }}
            >
              Directorio de especialistas
            </h2>
            <p style={{ margin: "6px 0 0 0", fontSize: 13, color: CEMOC_COLORS.inkSecondary }}>
              Consulta horarios de atención presencial y agenda directamente con el médico de tu preferencia.
            </p>
          </div>

          <div
            style={{
              width: 260,
              height: 38,
              borderRadius: 10,
              border: `1px solid ${CEMOC_COLORS.borderLight}`,
              backgroundColor: CEMOC_COLORS.bgLight,
              padding: "0 12px",
              display: "flex",
              alignItems: "center",
              gap: 8,
              flexShrink: 0,
            }}
          >
            <SearchIcon size={15} />
            <span style={{ fontSize: 12, color: CEMOC_COLORS.inkMuted }}>
              Buscar médico o especialidad...
            </span>
          </div>
        </div>

        {/* Filter Pills */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {FILTER_PILLS.map((pill, idx) => {
            const active = idx === activeSpecialtyFilter;
            return (
              <div
                key={pill}
                style={{
                  padding: "7px 14px",
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: active ? 700 : 500,
                  backgroundColor: active ? CEMOC_COLORS.mintSoft : CEMOC_COLORS.white,
                  border: `1px solid ${
                    active ? CEMOC_COLORS.tealPrimary : CEMOC_COLORS.borderLight
                  }`,
                  color: active ? CEMOC_COLORS.tealPrimary : CEMOC_COLORS.inkSecondary,
                }}
              >
                {pill}
              </div>
            );
          })}
        </div>

        {/* 3x2 Specialist Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 16,
          }}
        >
          {SPECIALISTS.map((doc, idx) => {
            const spotlight = activeSpecialtyFilter === 2 && idx === 1;
            return (
              <div
                key={doc.name}
                style={{
                  backgroundColor: spotlight ? CEMOC_COLORS.mintSoft : CEMOC_COLORS.white,
                  borderRadius: 16,
                  padding: 18,
                  border: `1.5px solid ${
                    spotlight ? CEMOC_COLORS.tealPrimary : CEMOC_COLORS.borderLight
                  }`,
                  boxShadow: spotlight
                    ? "0 14px 30px rgba(29, 111, 99, 0.16)"
                    : "0 4px 12px rgba(15, 36, 32, 0.03)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      backgroundColor: doc.color,
                      color: CEMOC_COLORS.white,
                      fontFamily: CEMOC_FONTS.display,
                      fontSize: 15,
                      fontWeight: 800,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {doc.initials}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 800, color: CEMOC_COLORS.inkPrimary }}>
                      {doc.name}
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: CEMOC_COLORS.tealPrimary }}>
                      {doc.specialty}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    borderTop: `1px solid ${CEMOC_COLORS.borderLight}`,
                    paddingTop: 10,
                    fontSize: 11.5,
                    color: CEMOC_COLORS.inkSecondary,
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                  }}
                >
                  <span>{doc.schedule}</span>
                  <span style={{ fontWeight: 700, color: CEMOC_COLORS.inkPrimary }}>
                    {doc.office}
                  </span>
                </div>

                <div
                  style={{
                    height: 36,
                    borderRadius: 9,
                    backgroundColor: CEMOC_COLORS.tealPrimary,
                    color: CEMOC_COLORS.white,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 12.5,
                    fontWeight: 700,
                  }}
                >
                  Agendar cita
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Servicios y tarifas de referencia (y ~ 1180..1670) */}
      <div
        style={{
          padding: "50px 36px",
          backgroundColor: CEMOC_COLORS.bgLight,
          borderTop: `1px solid ${CEMOC_COLORS.borderLight}`,
          borderBottom: `1px solid ${CEMOC_COLORS.borderLight}`,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <div>
          <h2
            style={{
              margin: 0,
              fontFamily: CEMOC_FONTS.display,
              fontSize: 27,
              fontWeight: 800,
              letterSpacing: -0.5,
            }}
          >
            Servicios y tarifas de referencia
          </h2>
          <p style={{ margin: "6px 0 0 0", fontSize: 13, color: CEMOC_COLORS.inkSecondary }}>
            Conoce nuestras tarifas orientativas para consultas, exámenes y estudios especializados.
          </p>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          {[
            "Consultas",
            "Laboratorio clínico",
            "Diagnóstico por imágenes",
            "Cirugía ambulatoria",
          ].map((tab, i) => (
            <div
              key={tab}
              style={{
                padding: "8px 16px",
                borderRadius: 999,
                fontSize: 12,
                fontWeight: i === 0 ? 700 : 500,
                backgroundColor: i === 0 ? CEMOC_COLORS.mintSoft : CEMOC_COLORS.white,
                border: `1px solid ${
                  i === 0 ? CEMOC_COLORS.tealPrimary : CEMOC_COLORS.borderLight
                }`,
                color: i === 0 ? CEMOC_COLORS.tealPrimary : CEMOC_COLORS.inkSecondary,
              }}
            >
              {tab}
            </div>
          ))}
        </div>

        <div
          style={{
            backgroundColor: CEMOC_COLORS.white,
            borderRadius: 16,
            border: `1px solid ${CEMOC_COLORS.borderLight}`,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              backgroundColor: CEMOC_COLORS.surfaceMuted,
              padding: "12px 20px",
              display: "grid",
              gridTemplateColumns: "2.4fr 1.1fr 0.7fr 0.9fr",
              fontSize: 11,
              fontWeight: 700,
              color: CEMOC_COLORS.inkMuted,
              textTransform: "uppercase",
              letterSpacing: 0.6,
            }}
          >
            <span>Servicio</span>
            <span>Duración aprox.</span>
            <span>Tarifa ref.</span>
            <span style={{ textAlign: "right" }}>Acción</span>
          </div>

          {RATE_ROWS.map((row, idx) => {
            const active = idx === highlightedRateRow;
            return (
              <div
                key={row.service}
                style={{
                  padding: "16px 20px",
                  borderTop: `1px solid ${CEMOC_COLORS.borderLight}`,
                  backgroundColor: active ? CEMOC_COLORS.mintSoft : CEMOC_COLORS.white,
                  display: "grid",
                  gridTemplateColumns: "2.4fr 1.1fr 0.7fr 0.9fr",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: CEMOC_COLORS.inkPrimary }}>
                    {row.service}
                  </div>
                  <div style={{ fontSize: 11.5, color: CEMOC_COLORS.inkMuted, marginTop: 2 }}>
                    {row.sub}
                  </div>
                </div>
                <span style={{ fontSize: 12, color: CEMOC_COLORS.inkSecondary }}>
                  {row.duration}
                </span>
                <span
                  style={{
                    fontFamily: CEMOC_FONTS.display,
                    fontSize: 17,
                    fontWeight: 800,
                    color: CEMOC_COLORS.inkPrimary,
                  }}
                >
                  {row.price}
                </span>
                <span
                  style={{
                    textAlign: "right",
                    fontSize: 12,
                    fontWeight: 700,
                    color: CEMOC_COLORS.tealPrimary,
                  }}
                >
                  Solicitar cita →
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 6. Infraestructura clínica integrada y emergencias 24h (y ~ 1670..2150) */}
      <div
        style={{
          padding: "56px 36px",
          backgroundColor: CEMOC_COLORS.white,
          display: "flex",
          gap: 32,
          alignItems: "center",
        }}
      >
        {/* Left: Clinic interior photo */}
        <div
          style={{
            flex: 0.95,
            height: 340,
            borderRadius: 20,
            overflow: "hidden",
            boxShadow: "0 18px 40px rgba(15, 36, 32, 0.14)",
          }}
        >
          <Img
            src={staticFile("cemoc_clinic_interior.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>

        {/* Right: Heading + 2x2 capability cards + Emergency CTA */}
        <div style={{ flex: 1.05, display: "flex", flexDirection: "column", gap: 16 }}>
          <h2
            style={{
              margin: 0,
              fontFamily: CEMOC_FONTS.display,
              fontSize: 26,
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: -0.4,
            }}
          >
            Infraestructura clínica integrada y emergencias 24 horas
          </h2>
          <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.45, color: CEMOC_COLORS.inkSecondary }}>
            Contamos con instalaciones modernas, personal de guardia permanente y
            respaldo hospitalario en el corazón de San Cristóbal.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
            }}
          >
            {[
              {
                title: "Emergencias 24h",
                desc: "Triaje inmediato y atención continua adultos y pediatría.",
                coral: true,
              },
              {
                title: "Hospitalización",
                desc: "Habitaciones cómodas con monitoreo de enfermería.",
                coral: false,
              },
              {
                title: "Cuidados Intensivos",
                desc: "Soporte crítico equipado con tecnología de precisión.",
                coral: false,
              },
              {
                title: "Farmacia interna",
                desc: "Suministro oportuno de medicamentos en la misma sede.",
                coral: false,
              },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  backgroundColor: item.coral ? CEMOC_COLORS.coralSoft : CEMOC_COLORS.bgLight,
                  border: `1px solid ${
                    item.coral ? "rgba(217,75,56,0.28)" : CEMOC_COLORS.borderLight
                  }`,
                  borderRadius: 12,
                  padding: "12px 12px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  {item.coral ? (
                    <PulseIcon size={15} color={CEMOC_COLORS.coralEmergency} />
                  ) : (
                    <ShieldIcon size={15} color={CEMOC_COLORS.tealPrimary} />
                  )}
                  <span style={{ fontSize: 12.5, fontWeight: 800 }}>{item.title}</span>
                </div>
                <div
                  style={{
                    fontSize: 10.5,
                    color: CEMOC_COLORS.inkSecondary,
                    marginTop: 4,
                    lineHeight: 1.35,
                  }}
                >
                  {item.desc}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              alignSelf: "flex-start",
              padding: "11px 20px",
              borderRadius: 10,
              backgroundColor: CEMOC_COLORS.coralEmergency,
              color: CEMOC_COLORS.white,
              fontSize: 12.5,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <PhoneIcon size={14} color={CEMOC_COLORS.white} />
            <span>Llamar a Emergencias · +58 276-3430000</span>
          </div>
        </div>
      </div>

      {/* 7. Preguntas frecuentes (y ~ 2150..2600) */}
      <div
        style={{
          padding: "50px 120px",
          backgroundColor: CEMOC_COLORS.bgLight,
          borderTop: `1px solid ${CEMOC_COLORS.borderLight}`,
          borderBottom: `1px solid ${CEMOC_COLORS.borderLight}`,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div>
          <h2
            style={{
              margin: 0,
              fontFamily: CEMOC_FONTS.display,
              fontSize: 25,
              fontWeight: 800,
            }}
          >
            Preguntas frecuentes
          </h2>
          <p style={{ margin: "5px 0 0 0", fontSize: 12.5, color: CEMOC_COLORS.inkSecondary }}>
            Resolvemos las dudas más comunes antes de tu consulta o estudio en CEMOC.
          </p>
        </div>

        <div
          style={{
            backgroundColor: CEMOC_COLORS.white,
            borderRadius: 16,
            border: `1px solid ${CEMOC_COLORS.borderLight}`,
            overflow: "hidden",
          }}
        >
          {FAQS.map((faq, idx) => (
            <div
              key={faq.q}
              style={{
                padding: "15px 20px",
                borderTop: idx > 0 ? `1px solid ${CEMOC_COLORS.borderLight}` : "none",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                <span>{faq.q}</span>
                <span style={{ color: CEMOC_COLORS.tealPrimary }}>
                  {faq.open ? "▴" : "▾"}
                </span>
              </div>
              {"a" in faq && faq.a ? (
                <p
                  style={{
                    margin: "8px 0 0 0",
                    fontSize: 12,
                    lineHeight: 1.45,
                    color: CEMOC_COLORS.inkSecondary,
                  }}
                >
                  {faq.a}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      {/* 8. Mapa de acceso + Ubicación y contacto (y ~ 2600..3020) */}
      <div
        style={{
          padding: "50px 36px",
          backgroundColor: CEMOC_COLORS.white,
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: 22,
        }}
      >
        {/* Map card */}
        <div
          style={{
            backgroundColor: CEMOC_COLORS.bgLight,
            borderRadius: 18,
            padding: 20,
            border: `1px solid ${CEMOC_COLORS.borderLight}`,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 800, fontSize: 14 }}>
              <MapPinIcon size={16} />
              <span>Mapa de acceso · San Cristóbal</span>
            </div>
            <span style={{ fontSize: 11, color: CEMOC_COLORS.inkMuted }}>Estado Táchira</span>
          </div>

          <div
            style={{
              position: "relative",
              height: 170,
              borderRadius: 12,
              backgroundColor: "#E5EFEA",
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: `1px solid ${CEMOC_COLORS.borderLight}`,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 66,
                left: -10,
                right: -10,
                height: 14,
                backgroundColor: CEMOC_COLORS.white,
                rotate: "-3deg",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: -10,
                bottom: -10,
                left: 140,
                width: 14,
                backgroundColor: CEMOC_COLORS.white,
                rotate: "6deg",
              }}
            />
            <div
              style={{
                position: "relative",
                backgroundColor: CEMOC_COLORS.mintSoft,
                border: `1.5px solid ${CEMOC_COLORS.tealPrimary}`,
                borderRadius: 10,
                padding: "8px 14px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 800, color: CEMOC_COLORS.forestDeep }}>
                CEMOC · Centro Médico
              </div>
              <div style={{ fontSize: 10, color: CEMOC_COLORS.tealPrimary }}>
                Estacionamiento y acceso directo
              </div>
            </div>
          </div>

          <div
            style={{
              alignSelf: "flex-start",
              padding: "7px 14px",
              borderRadius: 8,
              border: `1px solid ${CEMOC_COLORS.borderLight}`,
              backgroundColor: CEMOC_COLORS.white,
              fontSize: 11.5,
              fontWeight: 700,
              color: CEMOC_COLORS.inkPrimary,
            }}
          >
            Abrir en Google Maps
          </div>
        </div>

        {/* Contact card */}
        <div
          style={{
            backgroundColor: CEMOC_COLORS.bgLight,
            borderRadius: 18,
            padding: 22,
            border: `1px solid ${CEMOC_COLORS.borderLight}`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontFamily: CEMOC_FONTS.display, fontSize: 18, fontWeight: 800 }}>
              Ubicación y contacto
            </div>
            <div style={{ fontSize: 12, lineHeight: 1.5, color: CEMOC_COLORS.inkSecondary }}>
              Av. Principal, C.C. Paseo La Villa, Edificio Médico CEMOC, Piso 1,
              San Cristóbal, Estado Táchira.
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 12.5, fontWeight: 700, color: CEMOC_COLORS.tealPrimary }}>
              <span>📞 +58 276-3430000 (Central)</span>
              <span>📞 +58 414-7000000 (WhatsApp Citas)</span>
            </div>
          </div>

          <div
            style={{
              height: 40,
              borderRadius: 10,
              backgroundColor: CEMOC_COLORS.tealPrimary,
              color: CEMOC_COLORS.white,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 13,
              fontWeight: 700,
              marginTop: 18,
            }}
          >
            Agendar cita ahora
          </div>
        </div>
      </div>

      {/* 9. Footer (height: 92px) */}
      <div
        style={{
          height: 92,
          backgroundColor: CEMOC_COLORS.forestDeep,
          padding: "0 36px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: CEMOC_COLORS.white,
        }}
      >
        <div>
          <div style={{ fontFamily: CEMOC_FONTS.display, fontSize: 14, fontWeight: 800 }}>
            CEMOC — Centro de Especialidades Médicas
          </div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.68)", marginTop: 3 }}>
            San Cristóbal · Estado Táchira, Venezuela · Emergencias 24 horas
          </div>
        </div>
        <div style={{ display: "flex", gap: 18, fontSize: 11, color: "rgba(255,255,255,0.75)" }}>
          <span>Especialistas</span>
          <span>Tarifas</span>
          <span>Diagnóstico</span>
          <span>Ubicación</span>
        </div>
      </div>
    </div>
  );
};
