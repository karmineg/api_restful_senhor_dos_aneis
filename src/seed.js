// ============================================================
// Script de seed: popula o banco com dados do Senhor dos Anéis
// Execução: npm run seed
// ============================================================

require('dotenv').config();
const mongoose   = require('mongoose');
const Raca       = require('./models/Raca');
const Personagem = require('./models/Personagem');

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log(' Conectado ao banco. Populando dados...\n');

  // Limpa coleções
  await Personagem.deleteMany();
  await Raca.deleteMany();

  // ── Raças ───────────────────────────────────────────────────
  const racas = await Raca.insertMany([
    {
      nome: 'Humano',
      descricao: 'Raça mortal e versátil da Terra-média. Capazes de grandes feitos de coragem e lealdade, os Humanos são a espinha dorsal da Sociedade do Anel.',
      aliancas: 'Sociedade do Anel'
    },
    {
      nome: 'Elfo',
      descricao: 'Seres imortais de intelecto e graça incomparáveis. Os Elfos são mestres arqueiros e guardiões da sabedoria ancestral da Terra-média.',
      aliancas: 'Sociedade do Anel'
    },
    {
      nome: 'Anão',
      descricao: 'Raça robusta e teimosa das montanhas. Os Anões são guerreiros formidáveis, forjadores insuperáveis e leais companheiros de batalha.',
      aliancas: 'Sociedade do Anel'
    },
    {
      nome: 'Maia',
      descricao: 'Seres espirituais de imenso poder mágico enviados para guiar as raças da Terra-média. Podem ser aliados ou inimigos, dependendo de sua escolha.',
      aliancas: 'Neutra'
    },
    {
      nome: 'Orc',
      descricao: 'Criaturas corrompidas a serviço de Sauron. Guerreiros brutais e selvagens que formam o grosso do exército das trevas.',
      aliancas: 'Sauron'
    },
    {
      nome: 'Goblin',
      descricao: 'Criaturas ágeis e ardilosas que habitam as cavernas das Montanhas Sombrias. Preferem atacar à distância e em números esmagadores.',
      aliancas: 'Sauron'
    }
  ]);

  const [humano, elfo, anao, maia, orc, goblin] = racas;

  // ── Personagens ─────────────────────────────────────────────
  await Personagem.insertMany([

    // ── Sociedade do Anel ────────────────────────────────────
    {
      nome: 'Aragorn',
      classe: 'Guerreiro',
      forca: 10,
      agilidade: 7,
      inteligencia: 6,
      constituicao: 60,
      frase: 'A day may come when the courage of men fails… but it is not THIS day.',
      sociedadeDoAnel: true,
      racaId: humano._id
    },
    {
      nome: 'Boromir',
      classe: 'Guerreiro',
      forca: 7,
      agilidade: 6,
      inteligencia: 3,
      constituicao: 40,
      frase: 'One does not simply walk into Mordor.',
      sociedadeDoAnel: true,
      racaId: humano._id
    },
    {
      nome: 'Legolas',
      classe: 'Arqueiro',
      forca: 5,
      agilidade: 10,
      inteligencia: 6,
      constituicao: 80,
      frase: "They're taking the Hobbits to Isengard!",
      sociedadeDoAnel: true,
      racaId: elfo._id
    },
    {
      nome: 'Gimli',
      classe: 'Guerreiro',
      forca: 9,
      agilidade: 2,
      inteligencia: 4,
      constituicao: 60,
      frase: 'Let them come. There is one Dwarf yet in Moria who still draws breath.',
      sociedadeDoAnel: true,
      racaId: anao._id
    },
    {
      nome: 'Gandalf',
      classe: 'Mago',
      forca: 2,
      agilidade: 3,
      inteligencia: 10,
      constituicao: 80,
      frase: 'A Wizard is never late, nor is he early. He arrives precisely when he means to.',
      sociedadeDoAnel: true,
      racaId: maia._id
    },

    // ── Inimigos / Sauron ────────────────────────────────────
    {
      nome: 'Saruman',
      classe: 'Mago',
      forca: 2,
      agilidade: 2,
      inteligencia: 9,
      constituicao: 70,
      frase: 'Against the power of Mordor there can be no victory.',
      sociedadeDoAnel: false,
      racaId: maia._id
    },
    {
      nome: 'Orc Guerreiro',
      classe: 'Guerreiro',
      forca: 7,
      agilidade: 4,
      inteligencia: 1,
      constituicao: 30,
      frase: 'Arrrggghhh',
      sociedadeDoAnel: false,
      racaId: orc._id
    },
    {
      nome: 'Uruk-hai',
      classe: 'Guerreiro',
      forca: 8,
      agilidade: 6,
      inteligencia: 3,
      constituicao: 45,
      frase: "Looks like meat's back on the menu boys!",
      sociedadeDoAnel: false,
      racaId: orc._id
    },
    {
      nome: 'Goblin Arqueiro',
      classe: 'Arqueiro',
      forca: 3,
      agilidade: 6,
      inteligencia: 1,
      constituicao: 20,
      frase: 'Iiisshhhh',
      sociedadeDoAnel: false,
      racaId: goblin._id
    }
  ]);

  const totalPersonagens = await Personagem.countDocuments();
  console.log(` ${racas.length} raças inseridas`);
  console.log(` ${totalPersonagens} personagens inseridos`);
  console.log('\nCredenciais de acesso: username=admin | password=123');
  console.log('Documentação: http://localhost:3000/api-docs\n');

  await mongoose.disconnect();
  process.exit(0);
}

run().catch(err => {
  console.error('Erro no seed:', err.message);
  process.exit(1);
});
