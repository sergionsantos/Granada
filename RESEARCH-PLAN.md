# Granada Tourist Chatbot - Research Plan

## Objectivo
Recolher informacao aprofundada sobre Granada (Espanha) para alimentar um chatbot turistico. O research deve cobrir 7 niveis de profundidade e ser executado em 5 iteracoes por 5 workers paralelos.

## Estrutura de 7 Niveis de Profundidade

### Nivel 1 - Visao Geral
- Geografia, clima, demografia
- Porque visitar Granada
- Posicionamento turistico (vs Sevilha, Cordoba, Malaga)
- Melhor epoca para visitar
- Perfil do visitante tipico

### Nivel 2 - Atracoes Principais
- Alhambra (Palacios Nazaries, Generalife, Alcazaba)
- Albaicin (UNESCO World Heritage)
- Catedral e Capilla Real
- Sacromonte (caves, flamenco)
- Mirador de San Nicolas
- Carrera del Darro
- Banos Arabes
- Parque de las Ciencias

### Nivel 3 - Cultura e Tradicoes
- Flamenco (origens, tablaos, artistas)
- Heranca mourisca / Al-Andalus
- Festivais (Corpus Christi, Festival de Musica, Dia de la Cruz)
- Semana Santa
- Universidade de Granada (vida estudantil)
- Federico Garcia Lorca (legado, casa-museu)
- Artesanato (taracea, ceramica)

### Nivel 4 - Gastronomia
- Cultura de tapas GRATIS (unicidade de Granada)
- Pratos tipicos (habas con jamon, tortilla del Sacromonte, pionono, remojón)
- Melhores zonas de tapas (Calle Navas, Plaza Nueva, Realejo)
- Mercados (Mercado San Agustin)
- Teteria (cultura de cha na Calle Caldereria Nueva)
- Vinhos e cervejas locais (Alhambra beer, vinos de la Contraviesa)
- Restaurantes com estrela/reputacao

### Nivel 5 - Informacao Pratica
- Como chegar (aeroporto, comboio AVE, autocarros)
- Transporte interno (bus, a pe, taxi)
- Bairros e onde ficar (Centro, Albaicin, Realejo, Beiro, Zaidin)
- Orcamentos tipicos (budget, mid-range, luxury)
- Seguranca e dicas praticas
- Bilhetes Alhambra (estrategias de compra, antecedencia)
- Passes turisticos (Granada Card, etc.)
- Wi-Fi, horarios, costumes locais

### Nivel 6 - Experiencias Tematicas
- Rotas a pe (walking tours)
- Day trips (Sierra Nevada, Alpujarras, Costa Tropical, Cordoba)
- Sierra Nevada (ski, trekking, verao)
- Hammams e spas
- Compras (artesanato, moda, mercados)
- Vida noturna (Pedro Antonio de Alarcon, bairro estudantil)
- Granada com criancas
- Granada romantica (casais)
- Fotografia (melhores spots, golden hour)

### Nivel 7 - Profundidade e Contexto
- História completa (fenicio -> romano -> visigodo -> mouro -> reconquista -> moderno)
- Lendas e historias (Boabdil, "o suspiro do mouro")
- Personagens historicos (Washington Irving, Lorca, Manuel de Falla)
- Granada literaria (Tales of the Alhambra)
- Comparacao temporal (como era vs como e)
- Impacto do turismo na cidade
- Tendencias actuais (overtourism, sustentabilidade)
- Comunidade expat e digital nomad
- Eventos sazonais detalhados

---

## Distribuicao por Workers (5 iteracoes cada)

### Worker 1: História, Heranca & Monumentos
- Alhambra (deep-dive completo: historia, arquitectura, visita, dicas)
- Albaicin e heranca mourisca
- Catedral, Capilla Real, igrejas
- História de Al-Andalus e Reconquista
- Monumentos menores e sitios arqueologicos
- Lendas, personagens historicos, literatura

### Worker 2: Cultura, Arte & Experiencias
- Flamenco (historia, tablaos, artistas, onde ver)
- Festivais e eventos anuais (calendario completo)
- Federico Garcia Lorca e legado cultural
- Universidade e vida estudantil
- Museus e galerias
- Artesanato e oficinas
- Espectaculos, concertos, teatro

### Worker 3: Gastronomia & Vida Nocturna
- Sistema de tapas gratis (como funciona, etiqueta)
- Pratos tipicos (receitas, origens, onde provar)
- Melhores bares e restaurantes por zona
- Teterias e cultura de cha
- Mercados e lojas gourmet
- Vinhos, cervejas, cocktails
- Vida nocturna (zonas, tipos, horarios)
- Food tours e experiencias gastronomicas

### Worker 4: Informacao Pratica & Bairros
- Transporte (chegar, mover-se, partir)
- Alojamento (por bairro, por orcamento, recomendacoes)
- Guia de bairros (personalidade, pros/cons de cada)
- Orcamentos e custos
- Seguranca e dicas
- Bilhetes e passes turisticos
- Apps e recursos uteis
- Itinerarios sugeridos (1 dia, 2 dias, 3 dias, 1 semana)

### Worker 5: Hidden Gems, Natureza & Day Trips
- Lugares off-the-beaten-path
- Sierra Nevada (ski, trekking, verao)
- Alpujarras (pueblos blancos, rotas)
- Costa Tropical (praias, Almunecar, Salobrena)
- Monachil e Los Cahorros (ponte suspensa)
- Lagos e rios para banho
- Jardins e parques secretos
- Experiencias únicas que so os locais conhecem

---

## Formato de Output Esperado

Cada worker deve produzir ficheiros Markdown estruturados em:
```
research/{pasta-worker}/
  ├── 00-overview.md          # Visao geral do tema
  ├── 01-{subtema}.md         # Subtema detalhado
  ├── 02-{subtema}.md         # ...
  └── sources.md              # Fontes e referencias
```

Cada ficheiro deve incluir:
- Informacao factual e verificada
- Detalhes praticos (horarios, precos, moradas quando aplicavel)
- Dicas de insider
- Contexto historico/cultural quando relevante
- Keywords para o chatbot

## Iteracoes
Cada worker faz 5 iteracoes de aprofundamento:
1. Recolha inicial broad
2. Aprofundamento dos temas principais
3. Detalhes praticos e dicas
4. Cross-referencing e validacao
5. Enriquecimento final (historias, anecdotas, insider tips)
