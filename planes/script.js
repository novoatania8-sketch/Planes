function elegirPlan() {
    const planes = [
        "🍦 Ir por helado",
        "🎬 Ver una película juntos",
        "🍝 Cocinar algo rico",
        "🌳 Caminata romántica",
        "🎮 Noche de videojuegos",
        "🧺 Picnic en el parque",
        "☕ Ir por café",
        "🎤 Karaoke en casa",
        "📸 Tomarse fotos juntos",
        "💃 Bailar una canción"
    ];

    let aleatorio = Math.floor(Math.random() * planes.length);

    document.getElementById("resultado").innerHTML = planes[aleatorio];
}