import { AppDataSource } from "./data-source";

AppDataSource.initialize()
    .then(() => {
        console.log("🚀 ¡Conexión con MySQL establecida exitosamente!");
        console.log("🔮 Las tablas se han creado basándose en tu diagrama.");
    })
    .catch((error) => {
        console.error("❌ Error durante la inicialización de la Base de Datos:", error);
    });
