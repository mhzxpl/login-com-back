const CONFIG = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: 1200,
  height: 720,
  physics: { default: 'arcade', arcade: { gravity: { y: 0 }, debug: false } },
  scene: { preload, create, update }
};
const game = new Phaser.Game(CONFIG);

let phaseIndex = 0;
const phases = [
  { name: "Cidade", tiles: "tiles/city.png" },
  { name: "Floresta", tiles: "tiles/forest.png" },
  { name: "Fábrica", tiles: "tiles/factory.png" }
];

function preload() {
  this.load.image('city', 'assets/tiles/city.png');
  this.load.image('forest', 'assets/tiles/forest.png');
  this.load.image('factory', 'assets/tiles/factory.png');
  this.load.image('water', 'assets/tiles/water.png');
  this.load.image('npc', 'assets/npc.png');
  this.load.image('fish', 'assets/fish.png');
  this.load.spritesheet('player', 'assets/player/walk.png', { frameWidth: 48, frameHeight: 48 });
}

function create() {
  const s = this;
  createPhase(s);

  s.anims.create({
    key: 'walk',
    frames: s.anims.generateFrameNumbers('player', { start: 0, end: 3 }),
    frameRate: 10,
    repeat: -1
  });

  s.cursors = s.input.keyboard.createCursorKeys();
  s.keyE = s.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);

  document.getElementById('btnNext').onclick = () => {
    phaseIndex = (phaseIndex + 1) % phases.length;
    s.scene.restart();
  };
}

function createPhase(s) {
  const current = phases[phaseIndex];
  document.getElementById('phaseName').innerText = current.name;

  s.bg = s.add.tileSprite(0, 0, CONFIG.width, CONFIG.height, current.name.toLowerCase()).setOrigin(0);
  s.fishGroup = s.physics.add.group();
  s.npcGroup = s.physics.add.group();

  for (let i = 0; i < 8; i++) {
    const fish = s.physics.add.image(Phaser.Math.Between(100, 1100), Phaser.Math.Between(100, 600), 'fish');
    s.fishGroup.add(fish);
  }

  for (let i = 0; i < 4; i++) {
    const npc = s.physics.add.image(Phaser.Math.Between(150, 1100), Phaser.Math.Between(150, 600), 'npc');
    s.npcGroup.add(npc);
  }

  s.player = s.physics.add.sprite(600, 360, 'player');
  s.player.play('walk');
  s.player.fishCount = 0;

  s.physics.add.overlap(s.player, s.fishGroup, (p, f) => {
    f.destroy();
    p.fishCount++;
    document.getElementById('fishCount').innerText = p.fishCount;
    if (p.fishCount >= 5)
      document.getElementById('mission').innerText = "Missão: Concluída!";
  });

  s.physics.add.overlap(s.player, s.npcGroup, (p, n) => {
    if (Phaser.Input.Keyboard.JustDown(s.keyE)) {
      showDialog("Olá, Catnana! Vá para a próxima fase!");
    }
  });
}

function update() {
  const s = this;
  if (!s.player) return;
  let vx = 0, vy = 0;
  if (s.cursors.left.isDown) vx = -1;
  if (s.cursors.right.isDown) vx = 1;
  if (s.cursors.up.isDown) vy = -1;
  if (s.cursors.down.isDown) vy = 1;
  if (vx !== 0 && vy !== 0) { vx *= 0.707; vy *= 0.707; }
  s.player.x += vx * 200 * s.game.loop.delta / 1000;
  s.player.y += vy * 200 * s.game.loop.delta / 1000;
}

function showDialog(text) {
  const d = document.getElementById('dialog');
  document.getElementById('dialogText').innerText = text;
  d.classList.remove('hidden');
  document.getElementById('dialogOk').onclick = () => d.classList.add('hidden');
}
 this.lights.enable();
this.player.setPipeline('Light2D');
const light = this.lights.addLight(600, 360, 300).setColor(0x00eaff).setIntensity(1.5);
this.lights.addLight(this.player.x, this.player.y, 200).setColor(0x00ffcc).setIntensity(2);
