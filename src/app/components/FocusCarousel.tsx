
"use client";

import PeopleCarousel, { type Person } from "./PeopleCarousel";

const focusAreas: Person[] = [
    {
        id: 1,
        name: "Francisco Meneses",
        role: "Economía, innovación e inversiones",
        image: "/assets/francisco meneses.jpeg",
        bio: "Economista de la PUC, MPA/ID de Harvard Kennedy School y PhD en Políticas Públicas de Duke University. Ha sido economista del Banco Central de Chile, investigador del Banco Mundial y la UNESCO, gerente de Financiamiento e Inversión (CIO) de Corfo, y director de Estudios del Ministerio de Educación. Especialista en política fiscal, economía de la educación y movilidad social.",
    },
    {
        id: 2,
        name: "Verónica Pardo",
        role: "Turismo",
        image: "/assets/veronica pardo.jpeg",
        bio: "Ingeniera comercial de la USACH y magíster en Gestión Estratégica de RR.HH. de la PUC. Fue Subsecretaria de Turismo de Chile (2023-2025), Senior Manager en Deloitte Chile liderando el área de Tourism, Hospitality & Leisure para América Latina, y directora asociada en The Canvas Group, donde participó en la estrategia de EcoCamp Patagonia. Con amplia trayectoria en gestión pública y consultoría estratégica en turismo.",
    },
    {
        id: 11,
        name: "Iván Morán",
        role: "Energía",
        image: "/assets/ivanmoran.jpeg",
        objectPosition: "center 35%",
    },
    {
        id: 5,
        name: "Rodrigo Rettig",
        role: "Agenda jurídica y seguridad",
        image: "/assets/rodrigo rettig.jpeg",
        bio: "Abogado litigante con sólida formación en derecho penal, compliance y ciencia política. Con más de 15 años de trayectoria profesional, ha conjugado la resolución de conflictos en criminalidad económica y tributaria con la gestión pública y el análisis estratégico. Su mirada cruza el rigor técnico-jurídico con la construcción institucional, aportando una visión cimentada en la filosofía liberal y la responsabilidad civil.",
    },
    {
        id: 7,
        name: "Arantzasu Foppiano",
        role: "Género y agenda mujer",
        image: "/assets/arantzasu-foppiano.jpeg",
        bio: "Abogada con experiencia en asesoría legal y comunicación estratégica. En Fábrica Chile se desempeña como coordinadora del equipo, aportando desde el análisis y la generación de contenido.",
    },
    {
        id: 8,
        name: "Nicolás Freire",
        role: "Política y coyuntura",
        image: "/assets/nicolas freire.jpeg",
        bio: "Cientista político, máster en Instituciones Parlamentarias y doctor en Estudios Americanos. Con más de 15 años de ejercicio profesional, ha conjugado academia, consultoría y función pública. Panelista estable y frecuente invitado a diversos medios de comunicación, destacando como analista de coyuntura y fenómenos sociopolíticos.",
    },
    {
        id: 9,
        name: "Bartolomé Reus",
        role: "Política y entornos digitales",
        image: "/assets/bartolome reus.jpeg",
    },
    {
        id: 10,
        name: "Loreto González",
        role: "Agenda legislativa",
        image: "/assets/loreto gonzalez.jpeg",
        objectPosition: "top",
    },
];

export default function FocusCarousel() {
    return (
        <PeopleCarousel
            sectionId="focus-areas"
            eyebrow="Áreas"
            title="Voceros y columnistas"
            people={focusAreas}
            theme="dark"
        />
    );
}
