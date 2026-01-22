export const FITNESS_PROMPT = (data: any) => `
Genera una rutina de ejercicio basada en:
Nivel: ${data.level}
Objetivo: ${data.goal}
Edad: ${data.age}
Lesiones: ${data.injuries || 'ninguna'}

Formato obligatorio:
- Calentamiento
- Ejercicios principales
- Series y repeticiones
- Descanso
- Enfriamiento
`;
