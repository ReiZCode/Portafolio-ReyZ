export type StackItem = { key: string; icon: string };

export type Project = {
    id: string;          // 👈 slug único
    title: string;
    desc: string;
    image: string;
    demo?: string;
    github?: string;
    video?: string;      // url embed o mp4
    gallery?: string[];  // más imágenes
    stack: StackItem[];
};

export const projects: Project[] = [
    {
        id: "gigmap-mobile",
        title: "Gigmap - App mobile",
        desc: "GigMap es una plataforma que conecta a fans con conciertos y eventos musicales, permitiendo descubrir gigs, artistas y experiencias en vivo de forma sencilla e intuitiva.",
        image: "/gigmap-app.png",
        demo: "https://example.com",
        github: "https://github.com/example",
        video: "https://www.youtube.com/embed/4ypL066T7xk",
        gallery: ["/gigmap-app.png", "/gigmap-image.png"],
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
        gallery: ["/gigmap-image.png"],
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
        demo: "https://example.com",
        github: "https://github.com/example",
        gallery: ["/colmena-image.png"],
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
        demo: "https://example.com",
        github: "https://github.com/example",
        gallery: ["/Prodik.png"],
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
