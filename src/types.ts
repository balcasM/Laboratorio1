export interface Character {
    id: number;
    name: string;
    status: 'Alive' | 'Dead' | 'unknown';
    species: string;
    image: string;
    gender: string;
    origin: {
        name: string;
    };
}

export interface ApiResponse {
    info: {
        count: number;
        pages: number;
    };
    results?: Character[]; // El signo de interrogación indica que puede no venir si no hay resultados
}