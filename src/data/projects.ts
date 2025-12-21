export type StackItem = { key: string; icon: string };

export type Project = {
    id: string;
    title: string;
    desc: string;
    image: string;
    demo?: string;
    github?: string;
    video?: string;
    gallery?: string[];
    stack: StackItem[];
};

export const projects: Project[] = [
    {
        id: "gigmap-mobile",
        title: "Gigmap - App mobile (Android)",
        desc: "GigMap es una plataforma que conecta a fans con conciertos y eventos musicales, permitiendo descubrir gigs, artistas y experiencias en vivo de forma sencilla e intuitiva.",
        image: "/gigmap-app.png",
        demo: "https://github.com/Gigmap-Project/Gigmap-mobile-flutter/releases/download/v0.1.0/app-release.apk",
        github: "https://github.com/Gigmap-Project/Gigmap-mobile-flutter",
        video: "https://www.youtube.com/embed/4ypL066T7xk",
        gallery: ["/gigmap-app.png", "/gigmap-image.png","/gigmap-app2.png","/gigmap-app3.png","/gigmap-app4.png"],
        stack: [
            { key: "FLUTTER", icon: "/flutter.png" },
            { key: "DART", icon: "/dart.png" },
            { key: "SPRINGBOOT", icon: "/spring.png" },
            { key: "JAVA", icon: "/java.png" },
        ],
    },
    {
        id: "gigmap-landing",
        title: "Gigmap - Landing Page",
        desc: "GigMap es una aplicación que conecta a fans con conciertos y eventos musicales. Esta landing muestra el concepto y funcionalidades principales.",
        image: "/gigmap-image.png",
        demo: "https://gigmap-project.github.io/Gigmap-LandingPage/",
        github: "https://github.com/Gigmap-Project/Gigmap-LandingPage",
        gallery: ["/gigmap-image.png", "/landing-gigmap1.png","/landing-gigmap2.png","/landing-gigmap3.png","/landing-gigmap4.png", ],
        stack: [
            { key: "ASTRO", icon: "/astro.png" },
            { key: "HTML", icon: "/html.png" },
            { key: "CSS", icon: "/css3.png" },
        ],
    },
    {
        id: "colmena",
        title: "Colmena - App web",
        desc: "Colmena es un simulador web de créditos hipotecarios, enfocado en programas de vivienda como MiVivienda y Bono Techo.",
        image: "/colmena-image.png",
        demo: "https://colmena-front.vercel.app/",
        github: "https://github.com/Colmerna/Colmena-Back",
        gallery: ["/colmena-image.png","/colmena-app1.png","/colmena-app2.png","/colmena-app3.png","/colmena-app4.png","/colmena-app5.png",],
        stack: [
            { key: "ANGULAR", icon: "/angular.png" },
            { key: "HTML", icon: "/html.png" },
            { key: "CSS", icon: "/css3.png" },
            { key: "SPRINGBOOT", icon: "/spring.png" },
            { key: "JAVA", icon: "/java.png" },
        ],
    },
    {
        id: "prodik",
        title: "Prodik - App web",
        desc: "App web de recomendación de productos que, a partir del historial de compras, utiliza el algoritmo de Dijkstra para sugerir productos.",
        image: "/Prodik.png",
        demo: "https://comple-front.onrender.com",
        github: "https://github.com/ReiZCode/Backend-Prodik",
        gallery: ["/Prodik.png","/Prodik-1.png","/Prodik-2.png","/Prodik-3.png",],
        stack: [
            { key: "VUE", icon: "/vue.png" },
            { key: "HTML", icon: "/html.png" },
            { key: "CSS", icon: "/css3.png" },
            { key: "JS", icon: "/js.png" },
            { key: "FASTAPI", icon: "/fast.png" },
            { key: "PYTHON", icon: "/python.png" },
        ],
    },
];
