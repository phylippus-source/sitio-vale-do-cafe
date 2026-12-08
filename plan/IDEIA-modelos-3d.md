# Ideia: objetos modelados em 3D no diorama (resumo do Mestre, 08/12/2026)

**Status:** ideia registrada, NADA decidido. Só entra no Bloco B (depois do bunker) e com o OK do Mestre.
**Aviso:** todos os números abaixo são estimativas dele/de outra conversa, não medidas por mim neste repositório. Só o piloto confirma.

## Pergunta e resposta
Modelar em 3D deixaria o diorama mais pesado ou mais leve? Depende do cuidado: sem otimização fica mais pesado; com orçamento rígido por peça pode até ficar mais leve.

## Folga atual (estimativa)
Hoje: 345 mil triângulos, 168 chamadas de desenho, 742 KB. Metas: 450 mil, 220, 900 KB. Sobram ~105 mil triângulos, 52 chamadas, 150 KB.

## Escopo proposto
- **Ficam no código:** construções, terreno e lavouras (hash da cena e testes dependem deles).
- **Valem modelar:** animais, veículos, máquinas do engenho, móveis e ferramentas legíveis (hoje tudo é forma básica).

## Prioridades
1. Animais: 300–800 triângulos cada, em instâncias.
2. Veículos e máquinas do engenho: 1,5–5 mil.
3. Móveis: 200–600, instanciados.
4. Ferramentas pequenas: só as legíveis, agrupadas numa malha.

## Regras de orçamento
Sem textura (cor de vértice com a paleta do projeto); 1 material por modelo; instâncias para o que repete; escala em metros; se usar `.glb`, comprimido e ~150 KB no total.

## Blender ou código?
Sem integração com Blender nesta sessão, e o MCP não é garantido. Proposta: fazer **em código**, no estilo do diorama (não pesa em KB, testes continuam valendo, contagem de triângulos medida).

## Animais por curvas de Bézier
O ganho vem de poucos segmentos, não da curva. Dá forma orgânica com poucos dados, botão de qualidade e variações (gordo, magro, filhote). Estimativa: cabra ou porco 300–500 triângulos, galinha 150–250.

## Piloto proposto (4 peças)
Cabra e galinha por Bézier; trator e cama como peças duras. Depois decide-se o resto, inclusive Blender.
