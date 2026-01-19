document.addEventListener('DOMContentLoaded', () => {
    
    // Lógica de Pestañas (Tabs)
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-item');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.target;

            // Remover clases activas
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            // Agregar clase activa al actual
            tab.classList.add('active');
            document.getElementById(target).classList.add('active');
        });
    });

    // Navegación pegajosa y scroll suave
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        header.classList.toggle('sticky', window.scrollY > 0);
    });

    // Lazy Loading mejorado para imágenes (Nativo)
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.src;
        });
    }

    console.log("Eco-Metrópolis 2075 cargado con éxito.");
});