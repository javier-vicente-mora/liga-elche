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
        nombre: "Elche Team",
        logo: "img/equipos/elcheTeam.png",
        jugadores: ["Javier Vicente \"Icy\"", "Josan Pérez", "Antonio Meseguer", "Carlos Berna","Joserra", "Borja Quiles"]
    },
    {
        id: "equipo2",
        nombre: "Murcia Team",
        logo: "img/equipos/murciaTeam.png",
        jugadores: ["Patricio Bernabeú","Carlos Garrido", "Jose Carlos López", "Alberto Moreno", "Pesteavino"]
    },

        {
        id: "equipo3",
        nombre: "Santa Pola Team",
        logo: "img/equipos/santapolaTeam.png",
        jugadores: ["Cache", "Kone"]
    }
    ,
        {
        id: "equipo4",
        nombre: "Alicante Team",
        logo: "img/equipos/alicanteTeam.png",
        jugadores: ["Tomás Lillo"]
    }
    ,
        {
        id: "equipo5",
        nombre: "Cartagena Team",
        logo: "img/equipos/cartagenaTeam.png",
        jugadores: ["Tomás Mateo", "Jorge Clares"]
    } 
    ,
        {
        id: "equipo6",
        nombre: "Guardamar Team",
        logo: "img/equipos/guardamarTeam.png",
        jugadores: ["Efren", "Marcos Gonzalez"]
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
