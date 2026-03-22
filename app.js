const appState = {
  current: null,
  saved: JSON.parse(localStorage.getItem('veyCharacters') || '[]'),
  uploadedPhotoData: ''
};

const palettes = {
  skin: ['Pele oliva', 'Bronze dourado', 'Élfico pálido lunar', 'Âmbar dracônico escamoso', 'Azul etéreo translúcido', 'Vermelho infernal fissurado', 'Cinza vulcânico', 'Marfim celestial'],
  hair: ['Preto ônix', 'Castanho mogno', 'Loiro cinza', 'Prata astral', 'Roxo bruxesco', 'Verde musgo arcano', 'Branco neve', 'Azul noite'],
  eye: ['Castanho escuro', 'Verde esmeralda', 'Azul gelo', 'Dourado líquido', 'Violeta profético', 'Rubi demoníaco', 'Prata fosforescente', 'Negro estrelado']
};

const weighted = {
  surnameTier: [
    { item: 'comum', weight: 65 },
    { item: 'incomum', weight: 20 },
    { item: 'nobre', weight: 10 },
    { item: 'raro', weight: 5 }
  ],
  warTier: [{ item: 'comum', weight: 70 }, { item: 'epico', weight: 25 }, { item: 'mitico', weight: 5 }],
  titleCount: [
    { item: 0, weight: 42 }, { item: 1, weight: 35 }, { item: 2, weight: 15 }, { item: 3, weight: 6 }, { item: 4, weight: 2 }
  ],
  titleRarity: [
    { item: 'comum', weight: 55 }, { item: 'incomum', weight: 25 }, { item: 'raro', weight: 12 }, { item: 'epico', weight: 6 }, { item: 'mitico', weight: 2 }
  ],
  classMain: [
    { item: 'Guerreiro', weight: 22 }, { item: 'Mago/Arcanista', weight: 18 }, { item: 'Ladino', weight: 15 }, { item: 'Clérigo/Paladino', weight: 12 },
    { item: 'Bardo', weight: 8 }, { item: 'Druida', weight: 7 }, { item: 'Bruxo/Feiticeiro', weight: 6 }, { item: 'Artífice/Inventor', weight: 5 }, { item: 'Bárbaro', weight: 4 }, { item: 'Ranger/Caçador', weight: 3 }
  ],
  subclass: [
    { item: 'comum', weight: 50 }, { item: 'incomum', weight: 30 }, { item: 'raro', weight: 15 }, { item: 'epico', weight: 5 }
  ],
  itemRarity: [
    { item: 'Comum', weight: 40 }, { item: 'Incomum', weight: 30 }, { item: 'Raro', weight: 15 }, { item: 'Épico', weight: 10 }, { item: 'Lendário', weight: 4 }, { item: 'Mítico', weight: 1 }
  ],
  itemType: [
    { item: 'Melee', weight: 60 }, { item: 'Distância', weight: 25 }, { item: 'Mágica', weight: 15 }
  ],
  style: [
    { item: 'Fantasia medieval clássica', weight: 35 }, { item: 'Élfico etéreo', weight: 18 }, { item: 'Dracônico escamoso', weight: 12 }, { item: 'Gótico vitoriano decadente', weight: 10 },
    { item: 'Steampunk arcano', weight: 8 }, { item: 'Tribal ancestral', weight: 7 }, { item: 'Nobre imperial', weight: 5 }, { item: 'Sombrio moderno', weight: 5 }
  ],
  race: [
    { item: 'Humano', weight: 55 }, { item: 'Elfo', weight: 12 }, { item: 'Anão', weight: 8 }, { item: 'Meio-orc', weight: 6 }, { item: 'Tiefling', weight: 5 },
    { item: 'Draconato', weight: 4 }, { item: 'Meio-elfo', weight: 3 }, { item: 'Gnomo', weight: 2 }, { item: 'Halfling', weight: 2 }, { item: 'Raça híbrida procedural', weight: 3 }
  ],
  moral: [{ item: 'Bom', weight: 30 }, { item: 'Neutro', weight: 40 }, { item: 'Mau', weight: 30 }],
  magicSchool: [
    { item: 'Fogo', weight: 20 }, { item: 'Sombra', weight: 18 }, { item: 'Cura', weight: 15 }, { item: 'Gelo', weight: 12 }, { item: 'Ilusão', weight: 10 },
    { item: 'Temporal', weight: 9 }, { item: 'Natureza', weight: 8 }, { item: 'Necromancia', weight: 8 }
  ]
};

const lib = {
  surnames: {
    comum: ['Silva', 'Santos', 'Oliveira', 'Souza', 'Rodrigues', 'Ferreira', 'Pereira', 'Costa', 'Almeida', 'Carvalho', 'Mendes', 'Lima', 'Sousa', 'Rocha', 'Martins'],
    incomum: ['Medici', 'Visconti', 'Borgonha', 'Windsor', 'Romanov', 'Habsburgo', 'Bourbon', 'Montfort', 'Lancaster', 'Tudor'],
    nobre: ['Rothschild', 'Plantageneta', 'Capetiano', 'Júlio-Claudiana', 'Zhu', 'Ptolomeu', 'Nehru-Gandhi', 'Walton', 'Arnault', 'Mars', 'Koch', 'Slim', 'Ambani', 'Hermès', 'Rockefeller'],
    raro: ['FitzRoy', 'Blackwood', 'Dracul', 'Von Schatten', 'Caesaris', 'Borgia', 'Valois', 'Stuart']
  },
  war: {
    comum: ['A Lâmina que Chora', 'O Vigia do Crepúsculo', 'A Voz da Tempestade', 'A Sombra do Vale', 'Martelo de Ferro Velho'],
    epico: ['O Que Queima Estrelas', 'A Coroa do Eclipse Rubro', 'Guardião do Fim do Norte', 'A Dama da Queda Infinita'],
    mitico: ['Devorador de Deuses', 'O Primeiro Nome do Vazio', 'A Última Chama do Mundo']
  },
  titleCore: {
    comum: ['Senhor(a) de', 'Cavaleiro(a) de', 'Mercador influente de'],
    incomum: ['Barão/Baronesa de', 'Conde/Condessa de', 'Mestre das Sombras de', 'Guardião das Ruínas de'],
    raro: ['Duque/Duquesa de', 'Arquimago de', 'Herdeiro Legítimo do Trono Perdido de'],
    epico: ['Portador da Chama Eterna de', 'Último Guardião Ancestral de'],
    mitico: ['O Imortal de', 'O Último dos', 'Escolhido da Profecia de', 'Devorador de Deuses de']
  },
  titlePrefix: ['Arqui', 'Supremo', 'Velado', 'Eterno', 'Grande', 'Sacro', 'Profano', 'Sussurrante'],
  titleSuffix: ['das Sombras Esquecidas', 'do Pacto Rubro', 'da Aurora Quebrada', 'dos Tronos Afogados', 'de Vey', 'do Norte Exilado'],
  subclasses: {
    comum: ['Guerreiro de Escudo', 'Mago de Fogo', 'Ladino Urbano', 'Clérigo da Aurora'],
    incomum: ['Guerreiro das Sombras Etéreas', 'Mago do Fogo Primordial e Necromancia', 'Bardo do Éter', 'Caçador de Ecos'],
    raro: ['Paladino Necromante', 'Druida Tecnomante', 'Ladino das Mil Faces', 'Artífice do Sangue Rúnico'],
    epico: ['Cavaleiro do Vazio', 'Arquimago das Estrelas Mortas', 'Arauto do Inominável', 'Executor da Queda Solar']
  },
  itemParts: {
    prefix: ['Espada', 'Arco', 'Adaga', 'Machado', 'Cajado', 'Lança', 'Manopla', 'Besta', 'Chicote', 'Martelo'],
    root: ['Silêncio', 'Juramento', 'Eclipse', 'Lamento', 'Tormenta', 'Aurora', 'Ruína', 'Abismo', 'Cinzas', 'Oráculo'],
    suffix: ['de Almas', 'dos Ancestrais', 'de Vey', 'da Noite Partida', 'do Juramento Cego', 'da Última Muralha'],
    weakness: ['drena 10% da vida do usuário por golpe', 'perde poder sob luz solar total', 'atrai espíritos hostis ao portador', 'enfraquece quando o usuário mente', 'requer um tributo de memória por dia']
  },
  looks: {
    colors: ['preto obsidiana', 'vinho profundo', 'dourado antigo', 'prata lunar', 'esmeralda escura', 'azul petróleo', 'marfim gasto', 'cobre queimado'],
    materials: ['veludo encantado', 'aço negro', 'couro dracônico', 'linho rúnico', 'escamas lapidadas', 'seda arcana', 'malha de prata'],
    symbols: ['sigilo do eclipse', 'brasão da casa ancestral', 'runas de contenção', 'olho da profecia', 'marca do pacto estelar'],
    accessories: ['capa de gola alta', 'manto com forro astral', 'luvas com runas', 'botas de salto reforçado', 'joias de âmbar', 'broche imperial', 'cinto de poções']
  },
  traits: ['leal', 'vingativo', 'ambicioso', 'sarcástico', 'resiliente', 'obsessivo', 'diplomático', 'impulsivo', 'estoico', 'carismático', 'frio', 'devoto'],
  skills: ['esgrima avançada', 'alquimia', 'furtividade', 'oratória', 'sobrevivência', 'engenharia arcana', 'rastreamento', 'medicina de campanha', 'diplomacia de corte', 'invocação rúnica'],
  locations: ['Valfenda Sombria', 'Citadela de Oríon', 'Ruínas de Khar-Mor', 'Névoa de Astell', 'Reino de Veyr', 'Arquipélago Cinéreo', 'Coroa de Vidro', 'Bastião de Cindral'],
  classesTone: ['disciplina marcial', 'metodologia arcana', 'astúcia urbana', 'fé militante', 'performance ritual', 'simbiose natural'],
  storyBits: {
    childhoodTrauma: ['presenciou o incêndio da vila natal', 'foi traído por um mentor', 'perdeu um irmão em um ritual fracassado', 'foi marcado por uma entidade antiga'],
    conquest: ['selou uma ruptura planar', 'venceu o torneio dos Sete Tronos', 'expulsou uma legião de espectros', 'negociou paz entre clãs rivais'],
    motivation: ['buscar redenção', 'reconstruir a linhagem', 'quebrar uma maldição hereditária', 'descobrir a verdade sobre o próprio destino'],
    secrets: ['esconde um pacto de sangue', 'mantém um herdeiro oculto', 'forjou parte da própria origem', 'carrega uma relíquia proibida'],
    prophecy: ['quando a terceira lua sangrar, seu nome decidirá o fim de um império', 'no dia em que negar sua sombra, abrirá a Porta Cega', 'somente seu sacrifício pode fechar o Abismo de Vidro']
  }
};

const q = (id) => document.getElementById(id);

function weightedPick(entries) {
  const roll = Math.random() * 100;
  let sum = 0;
  for (const e of entries) {
    sum += e.weight;
    if (roll < sum) return e.item;
  }
  return entries[entries.length - 1].item;
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickMany(arr, min, max) {
  const target = min + Math.floor(Math.random() * (max - min + 1));
  const clone = [...arr];
  const out = [];
  while (out.length < target && clone.length) {
    const i = Math.floor(Math.random() * clone.length);
    out.push(clone.splice(i, 1)[0]);
  }
  return out;
}

function proceduralSurname() {
  const prefix = ['Aether', 'Nyx', 'Vor', 'Kel', 'Thae', 'Mor', 'Zyr', 'Vey'];
  const root = ['ion', 'thar', 'khal', 'dris', 'vorn', 'syl', 'rax'];
  const suffix = ['or', 'ael', 'eth', 'ius', 'ar', 'on'];
  return `${pick(prefix)}${pick(root)}${pick(suffix)}`;
}

function getGender() {
  const gender = q('gender').value;
  if (gender === 'Outro') {
    return q('genderCustom').value.trim() || 'Outro';
  }
  return gender;
}

function generateNamesAndTitles(firstName) {
  const tier = weightedPick(weighted.surnameTier);
  let lastName = tier === 'raro' && Math.random() < 0.45
    ? proceduralSurname()
    : pick(lib.surnames[tier]);

  if (Math.random() < 0.32) {
    const tier2 = weightedPick(weighted.surnameTier);
    const second = tier2 === 'raro' && Math.random() < 0.4 ? proceduralSurname() : pick(lib.surnames[tier2]);
    lastName = `${lastName} ${second}`;
  }

  const warTier = weightedPick(weighted.warTier);
  const warName = pick(lib.war[warTier]);

  const count = weightedPick(weighted.titleCount);
  const titles = [];
  for (let i = 0; i < count; i += 1) {
    const rarity = weightedPick(weighted.titleRarity);
    const base = pick(lib.titleCore[rarity]);
    const place = pick(lib.locations);
    const prefix = Math.random() < 0.4 ? `${pick(lib.titlePrefix)} ` : '';
    const suffix = Math.random() < 0.6 ? ` ${pick(lib.titleSuffix)}` : '';
    titles.push(`${prefix}${base} ${base.includes('Último dos') ? lastName : place}${suffix}`.replace(/\s+/g, ' '));
  }

  return {
    firstName,
    lastName,
    fullName: `${firstName} ${lastName}`,
    surnameRarity: tier,
    warName,
    warTier,
    titles
  };
}

function generateClassAndAbilities() {
  const main = weightedPick(weighted.classMain);
  const sub = pick(lib.subclasses[weightedPick(weighted.subclass)]);
  const race = weightedPick(weighted.race);
  const moral = weightedPick(weighted.moral);
  const axis = Math.random() < 0.5 ? 'Leal' : 'Caótico';
  const alignment = `${axis} ${moral}`;
  const traits = pickMany(lib.traits, 6, 9);
  const skills = pickMany(lib.skills, 4, 8);
  const spellCount = Math.floor(Math.random() * 7);
  const spells = [];
  for (let i = 0; i < spellCount; i += 1) spells.push(weightedPick(weighted.magicSchool));
  const weaknesses = pickMany(['arrogância tática', 'fobia de água profunda', 'obsessão por controle', 'compaixão excessiva por inocentes', 'vulnerável a magia de silêncio', 'dependência de artefato'], 2, 4);

  return { main, sub, race, alignment, traits, skills, spells, weaknesses };
}

function generateItems() {
  const total = 3 + Math.floor(Math.random() * 4);
  const items = [];
  for (let i = 0; i < total; i += 1) {
    const type = weightedPick(weighted.itemType);
    const rarity = weightedPick(weighted.itemRarity);
    const name = `${pick(lib.itemParts.prefix)} "${pick(lib.itemParts.root)} ${pick(lib.itemParts.suffix)}"`;
    items.push({
      type,
      rarity,
      name,
      description: `${name} é uma ${type.toLowerCase()} forjada em ${pick(lib.looks.materials)} para canalizar ${pick(lib.classesTone)}.`,
      weakness: pick(lib.itemParts.weakness)
    });
  }
  return items;
}

function generateVisual(classData, titles) {
  const mainStyle = weightedPick(weighted.style);
  const looks = [];
  const looksCount = 2 + Math.floor(Math.random() * 2);
  for (let i = 0; i < looksCount; i += 1) {
    looks.push({
      colors: pickMany(lib.looks.colors, 2, 3),
      materials: pickMany(lib.looks.materials, 2, 3),
      symbol: pick(lib.looks.symbols),
      accessories: pickMany(lib.looks.accessories, 2, 4)
    });
  }
  return {
    mainStyle,
    classSynergy: classData.main,
    titleSynergy: titles[0] || 'Sem título formal',
    looks
  };
}

function buildBackstory(character) {
  const targetWords = 450 + Math.floor(Math.random() * 651);
  const darkTone = (character.names.surnameRarity === 'raro' || character.names.surnameRarity === 'nobre' || character.names.titles.some(t => t.includes('Imortal') || t.includes('Deuses'))) ? (Math.random() < 0.4) : false;
  const introTone = darkTone ? 'sombrio e trágico' : 'épico e determinado';
  const traumaEnabled = Math.random() < 0.7;

  const blocks = [];
  const traumaText = traumaEnabled ? `Na infância, ${character.names.firstName} ${pick(lib.storyBits.childhoodTrauma)}, fato que moldou seu temperamento e instaurou uma disciplina quase ritual.` : `A infância foi incomum, porém estável, com treinamento rigoroso e observação constante dos antigos da família.`;

  blocks.push(`Nascid${getGender().startsWith('F') ? 'a' : 'o'} na linhagem ${character.names.lastName}, ${character.names.fullName} cresceu entre relatos de glória e dívidas antigas. O sobrenome carregava influência política em ${pick(lib.locations)}, mas também juramentos quebrados. Seu nome de guerra, "${character.names.warName}", surgiu quando uma batalha menor virou lenda local. Desde cedo, sua presença era descrita como ${introTone}, alternando carisma público e silêncio calculado.`);
  blocks.push(`${traumaText} Ao alcançar juventude adulta, encontrou mentores ligados à ${character.classData.main}, desenvolvendo a subclasse ${character.classData.sub} com técnica rara. Essa formação combinou estudo, dor e estratégia social.`);
  blocks.push(`A grande conquista veio quando ${character.names.firstName} ${pick(lib.storyBits.conquest)}. O feito consolidou alianças e garantiu acesso a artefatos antigos, inclusive ${character.items[0].name}. O ato também atraiu inimigos que passaram a mapear cada movimento da linhagem.`);
  blocks.push(`Hoje, sua motivação central é ${pick(lib.storyBits.motivation)}. Entre os corredores de poder, mantém reputação de ${character.classData.traits.slice(0, 3).join(', ')}. Apesar da força, convive com fraquezas reais: ${character.classData.weaknesses.join(', ')}.`);

  const secret1 = pick(lib.storyBits.secrets);
  let secret2 = pick(lib.storyBits.secrets);
  if (secret2 === secret1) secret2 = pick(lib.storyBits.secrets.filter(s => s !== secret1));
  blocks.push(`Dois segredos permanecem ocultos até dos aliados mais próximos: primeiro, ${secret1}; segundo, ${secret2}. Esses segredos explicam por que certas decisões parecem cruéis e por que seu círculo íntimo muda com frequência.`);
  blocks.push(`Profecias recentes repetem que ${pick(lib.storyBits.prophecy)}. Por isso, ${character.names.firstName} segue acumulando títulos e recursos, preparando-se para um conflito que pode redefinir o equilíbrio entre reinos humanos, cortes élficas e domínios dracônicos.`);

  while (blocks.join(' ').split(/\s+/).length < targetWords) {
    blocks.push(`${character.names.firstName} revisita mapas antigos, negocia com ordens rivais e testa limites de suas habilidades (${character.classData.skills.slice(0, 3).join(', ')}). Em cada cidade, deixa uma versão de si: heroína/o para uns, ameaça para outros. Seu visual ${character.visual.mainStyle.toLowerCase()} e suas insígnias reforçam o mito, enquanto a verdade permanece fragmentada entre testemunhas contraditórias.`);
  }

  return blocks.join('\n\n');
}

function readFixedFields() {
  return {
    firstName: q('firstName').value.trim() || 'SemNome',
    nickname: q('nickname').value,
    gender: getGender(),
    skinColor: q('skinColor').value,
    hairColor: q('hairColor').value,
    eyeColor: q('eyeColor').value,
    apparentAge: q('apparentAge').value,
    photo: q('photoUrl').value.trim() || appState.uploadedPhotoData || 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=1100&q=80'
  };
}

function generateCharacter({ regenPart = 'all', base = null } = {}) {
  const fixed = readFixedFields();
  const character = base ? structuredClone(base) : { fixed };
  character.fixed = fixed;

  if (regenPart === 'all' || regenPart === 'names') character.names = generateNamesAndTitles(fixed.firstName);
  if (regenPart === 'all' || regenPart === 'class') character.classData = generateClassAndAbilities();
  if (regenPart === 'all' || regenPart === 'items') character.items = generateItems();
  if (regenPart === 'all' || regenPart === 'visual') character.visual = generateVisual(character.classData, character.names.titles);
  if (regenPart === 'all' || regenPart === 'story') character.story = buildBackstory(character);

  appState.current = character;
  renderCharacter(character);
}

function renderCharacter(c) {
  q('displayName').textContent = `${c.names.fullName}${c.fixed.nickname ? ` (${c.fixed.nickname})` : ''}`;
  q('displayMeta').textContent = `${c.fixed.gender} · ${c.classData.race} · ${c.classData.main}/${c.classData.sub} · ${c.fixed.apparentAge || 'idade não informada'}`;
  q('displayWarName').textContent = `Nome de guerra (${c.names.warTier}): ${c.names.warName}`;
  q('profileImage').src = c.fixed.photo;

  q('namesBlock').textContent = `Sobrenome (${c.names.surnameRarity}): ${c.names.lastName}. Títulos (${c.names.titles.length}): ${c.names.titles.join(' | ') || 'Nenhum título no momento'}.`;
  q('classBlock').textContent = `Raça: ${c.classData.race}. Classe: ${c.classData.main}. Subclasse: ${c.classData.sub}. Alinhamento: ${c.classData.alignment}.`;

  q('itemsBlock').innerHTML = c.items.map(it => `<li><b>${it.name}</b> — ${it.rarity}. ${it.description} Fraqueza: ${it.weakness}.</li>`).join('');

  q('visualBlock').textContent = `Estilo principal: ${c.visual.mainStyle}. Look(s): ${c.visual.looks.map((l, idx) => `#${idx + 1} cores ${l.colors.join(', ')}, materiais ${l.materials.join(', ')}, símbolo ${l.symbol}, acessórios ${l.accessories.join(', ')}`).join(' | ')}.`;
  q('personalityBlock').textContent = `Traços: ${c.classData.traits.join(', ')}. Habilidades: ${c.classData.skills.join(', ')}. Magias (${c.classData.spells.length}): ${c.classData.spells.join(', ') || 'Nenhuma'}. Fraquezas: ${c.classData.weaknesses.join(', ')}.`;
  q('storyBlock').textContent = c.story;
}

function renderSaved() {
  q('savedList').innerHTML = appState.saved.map((s, i) => `<li>${s.names.fullName} <button data-load="${i}">Carregar</button><button data-del="${i}">Excluir</button></li>`).join('');
}

function exportJSON() {
  if (!appState.current) return;
  const blob = new Blob([JSON.stringify(appState.current, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `vey-${appState.current.names.fullName.replace(/\s+/g, '_')}.json`;
  a.click();
}

function exportPDF() {
  if (!appState.current) return;
  const win = window.open('', '_blank');
  win.document.write(`<html><head><title>${appState.current.names.fullName}</title><style>body{font-family:serif;padding:24px} h1{margin:0 0 8px;} p{white-space:pre-wrap;line-height:1.4}</style></head><body>`);
  win.document.write(`<h1>${appState.current.names.fullName}</h1><p>${appState.current.story}</p><p>${JSON.stringify(appState.current, null, 2)}</p></body></html>`);
  win.document.close();
  win.focus();
  win.print();
}

function infiniteMode() {
  const out = [];
  for (let i = 0; i < 10; i += 1) {
    const fixed = readFixedFields();
    const temp = { fixed };
    temp.names = generateNamesAndTitles(fixed.firstName || `Viajante${i + 1}`);
    temp.classData = generateClassAndAbilities();
    temp.items = generateItems();
    temp.visual = generateVisual(temp.classData, temp.names.titles);
    temp.story = buildBackstory(temp);
    out.push(temp);
  }

  q('infiniteContainer').innerHTML = out.map((c, i) => `<article class="mini-card"><b>#${i + 1} ${c.names.fullName}</b><br>${c.classData.race} · ${c.classData.main}<br>${c.names.warName}<br><small>Títulos: ${c.names.titles.length}</small></article>`).join('');
}

function setupEvents() {
  q('gender').addEventListener('change', () => {
    q('genderCustomWrap').classList.toggle('hidden', q('gender').value !== 'Outro');
  });

  q('photoUpload').addEventListener('change', (e) => {
    const [file] = e.target.files;
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      appState.uploadedPhotoData = reader.result;
      if (!q('photoUrl').value.trim() && appState.current) {
        appState.current.fixed.photo = appState.uploadedPhotoData;
        q('profileImage').src = appState.uploadedPhotoData;
      }
    };
    reader.readAsDataURL(file);
  });

  q('generateAllBtn').addEventListener('click', () => generateCharacter({ regenPart: 'all' }));
  q('regenStoryBtn').addEventListener('click', () => appState.current && generateCharacter({ regenPart: 'story', base: appState.current }));
  q('regenItemsBtn').addEventListener('click', () => appState.current && generateCharacter({ regenPart: 'items', base: appState.current }));
  q('regenVisualBtn').addEventListener('click', () => appState.current && generateCharacter({ regenPart: 'visual', base: appState.current }));
  q('regenNamesBtn').addEventListener('click', () => appState.current && generateCharacter({ regenPart: 'names', base: appState.current }));
  q('regenClassBtn').addEventListener('click', () => appState.current && generateCharacter({ regenPart: 'class', base: appState.current }));
  q('infiniteBtn').addEventListener('click', infiniteMode);

  q('saveBtn').addEventListener('click', () => {
    if (!appState.current) return;
    appState.saved.push(structuredClone(appState.current));
    localStorage.setItem('veyCharacters', JSON.stringify(appState.saved));
    renderSaved();
  });

  q('exportJsonBtn').addEventListener('click', exportJSON);
  q('exportPdfBtn').addEventListener('click', exportPDF);

  q('savedList').addEventListener('click', (e) => {
    const load = e.target.getAttribute('data-load');
    const del = e.target.getAttribute('data-del');
    if (load !== null) {
      appState.current = structuredClone(appState.saved[Number(load)]);
      renderCharacter(appState.current);
    }
    if (del !== null) {
      appState.saved.splice(Number(del), 1);
      localStorage.setItem('veyCharacters', JSON.stringify(appState.saved));
      renderSaved();
    }
  });
}

function fillPaletteDatalist() {
  for (const [key, values] of Object.entries(palettes)) {
    const dataList = q(`${key}Palette`);
    dataList.innerHTML = values.map(v => `<option value="${v}">`).join('');
  }
}

fillPaletteDatalist();
setupEvents();
renderSaved();
generateCharacter({ regenPart: 'all' });
