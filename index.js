const { Client, GatewayIntentBits } = require('discord.js');
require('dotenv').config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// 📌 Tabla de comandos y sus respuestas
const comandos = {
  ".pag": `
💳 **Pagina Web**

https://tengofe.co/products/coins 
  `,

  ".nodm": `
⚠️ **NO ENVIAR DINERO POR DM**
Rey, Recuerda Que ningún trabajador te puede contactar por dm! Si te contactan por DM bloquéalos inmediatamente y repórtalos en los tickets Evitemos estafas!
  `,

  ".transferencia": `
🏦 **Transferencia SPEI**
638180000197109423
Banco nu
Francisco Javier Ramírez Reynoso
solo transferencias
  `,

".oxxo": `
    🏦 **OXXO**
    4217470091542437
    Francisco Javier Ramírez Reynoso
    Banco spin
    solo oxxo
  `,

  ".yape": `
🟧 **Pago en Yape**
PERU
997418486
Jefferson Gonzales E
  `,

  ".arg": `
🏦 **Argentina**
ARGENTINA
LucianokUtz.lemon2
  `,

  ".venta": `

⚠ Rey, recuerda que debes de escribir tu nombre de discord en tu ticket de pago, en caso de ser transferencia ponlo como concepto de pago!!! De otra forma se tomará como donación el pago!
  `,

  ".remitly": `

REMITLY 
012180015649991211
Banco: BBVA BANCOMER
Nombre: Sergio Rodrigo
Apellido: Caram 
Segundo apellido: Ramírez 
Ciudad: Veracruz 
‪‪+52 271 125 8998
  `,


    ".binance": `


BINANCE
BINANCE ID: 423710875
  `,

    ".entregas": `

⚠️ **ENTREGAS**
  `,
  // 👉 Aquí puedes agregar más:
  // "!comando": "texto..."
};

// CUANDO EL BOT SE CONECTA
client.once("ready", () => {
  console.log(`Bot conectado como ${client.user.tag}`);
});

// MANEJO DE MENSAJES
client.on("messageCreate", (msg) => {
  if (msg.author.bot) return;

  const contenido = msg.content.trim();

  if (comandos[contenido]) {
    msg.channel.send(comandos[contenido]);
  }
});

client.login(process.env.TOKEN);
