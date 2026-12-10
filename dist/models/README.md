# Ativos 3D (.glb) — Sítio Vale do Café

Salve aqui os modelos aprovados vindos do Blender organizados por categoria (`public/models/<categoria>/<nome>.glb`).

## Contrato de exportação (Blender → Three.js)

- **Formato**: `.glb` com compressão **Draco 11-bit** (decodificador local em `public/draco/`).
- **Eixos e pivô**: `+Y Up`, pivô centralizado na base (`Y = 0`), escala real `1:1` em metros.
- **Estilo**: materiais convertidos automaticamente para *cel-shading* (3 faixas) + contorno invertido pelo carregador (`src/world/assetLoader.js`).
- **Orçamento mobile**: teto global de **650.000 triângulos** visíveis e **230 draw calls**; todo ativo repetido usa `THREE.InstancedMesh`.
