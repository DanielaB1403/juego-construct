const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.Platform,
		C3.Plugins.TiledBg,
		C3.Behaviors.solid,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.CreateObject
	];
};
self.C3_JsPropNameTable = [
	{Sprite: 0},
	{Plataforma: 0},
	{Jugador: 0},
	{Sólido: 0},
	{FondoEnMosaico: 0},
	{FondoEnMosaico2: 0},
	{FondoEnMosaico4: 0},
	{Sprite2: 0},
	{Sprite3: 0},
	{Sprite4: 0}
];

self.InstanceType = {
	Sprite: class extends self.ISpriteInstance {},
	Jugador: class extends self.ISpriteInstance {},
	FondoEnMosaico: class extends self.ITiledBackgroundInstance {},
	FondoEnMosaico2: class extends self.ITiledBackgroundInstance {},
	FondoEnMosaico4: class extends self.ITiledBackgroundInstance {},
	Sprite2: class extends self.ISpriteInstance {},
	Sprite3: class extends self.ISpriteInstance {},
	Sprite4: class extends self.ISpriteInstance {}
}