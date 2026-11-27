function normalizarNombreJugador(texto) {
    return (texto || '')
        .trim()
        .toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/["'“”]/g, "")
        .replace(/\s+/g, " ");
}

const EQUIPOS = [
    {
        id: "equipo1",
        nombre: "Illice Team",
        logo: "img/equipos/illiceTeam.png",
        jugadores: ["Javier Vicente \"Icy\"", "Josan Pérez"]
    },
    {
        id: "equipo2",
        nombre: "Murcia Team",
        logo: "img/equipos/murciaTeam.png",
        jugadores: ["Patricio Bernabeú", "Jose Carlos López"]
    },
        {
        id: "equipo3",
        nombre: "Prepo's Team",
        logo: "img/equipos/prepoTeam.png",
        jugadores: ["Antonio Meseguer", "Carlos Berna", "Borja Quiles"]
    }
];

function obtenerEquipoJugador(nombreJugador) {
    if (!nombreJugador) return null;
    const nombreNormalizado = normalizarNombreJugador(nombreJugador);
    for (const eq of EQUIPOS) {
        if (eq.jugadores && eq.jugadores.some(j => normalizarNombreJugador(j) === nombreNormalizado)) {
            return eq;
        }
    }
    return null;
}
