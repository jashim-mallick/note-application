export const BACKGROUNDS: Record<string, string> = {
  "solid-red": "/backgrounds/solidRed.jpg",
  "solid-peach": "/backgrounds/solidPeach.jpg",
  "solid-slate": "/backgrounds/solidSlate.jpg",
  "solid-moss": "/backgrounds/solidMoss.jpg",
  "solid-purple": "/backgrounds/solidPurple.jpg",
  "solid-beige": "/backgrounds/solidBeige.jpg",
  "solid-mint": "/backgrounds/solidMint.jpg",
  "solid-dusk-green": "/backgrounds/solidDuskGreen.jpg",
  "solid-pink": "/backgrounds/solidPink.jpg",
  "solid-gray": "/backgrounds/solidGray.jpg",
  "solid-green": "/backgrounds/solidGreen.jpg",

  aurora: "/backgrounds/aurora.jpg",
  "blue-dot": "/backgrounds/bluedot.jpg",
  "blue-line": "/backgrounds/blueline.jpg",
  "blue-particle": "/backgrounds/blueparticle.jpg",
  "blue-wave": "/backgrounds/bluewave.jpg",
  "mist-green": "/backgrounds/mistgreen.jpg",
  orange: "/backgrounds/orange.jpg",
  pink: "/backgrounds/pink.jpg",
  "pink-blue-art": "/backgrounds/pinkblueart.jpg",
  "pink-sky": "/backgrounds/pinksky.jpg",
  "purple-string": "/backgrounds/purplestring.jpg",
  "purple-wave": "/backgrounds/purplewave.jpg",
  "rainbow-gradient": "/backgrounds/rainbowgradient.jpg",
  "red-line": "/backgrounds/redline.jpg",
  round: "/backgrounds/round.jpg",
  shine: "/backgrounds/shine.jpg",
  sky: "/backgrounds/sky.jpg",
  "white-art": "/backgrounds/whiteart.jpg",
  "white-fold": "/backgrounds/whitefold.jpg",
  "white-paint": "/backgrounds/whitepaint.jpg",
  "white-smoke": "/backgrounds/whitesmoke.jpg",
};

export function getBackgroundImage(id: string | null): string | null {
  if (!id) return null;
  return BACKGROUNDS[id] ?? null;
}
