export const NUTRITION_PROMPT = (data: any) => `
Genera recomendaciones alimentarias generales basadas en:
Objetivo: ${data.goal}
Tipo de dieta: ${data.diet || 'normal'}
Restricciones: ${data.restrictions || 'ninguna'}

Incluye:
- Consejos generales
- Ejemplos de comidas
- Alimentos a evitar
No incluyas cantidades médicas exactas.
`;
