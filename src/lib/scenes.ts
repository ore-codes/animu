/** A well-known scene and the episode it happens in. Check every new one against at least two sources: a wrong answer is worse than none. */
export type Scene = {
  tvmazeId: number;
  slug: string;
  /** Finishes "What episode …", for example "does Ace die". */
  asks: string;
  /** Counted across all seasons, like every episode number in Animu. */
  order: number;
  /** Only for shows people number by season. */
  season?: string;
  /** One sentence that answers the question without giving away anything later. */
  answer: string;
};

const ONE_PIECE = 1505;
const HUNTER_X_HUNTER = 1536;
const SHIPPUDEN = 488;
const DRAGON_BALL_Z = 2103;
const ATTACK_ON_TITAN = 919;
const FULLMETAL_BROTHERHOOD = 2071;
const DEATH_NOTE = 40;
const JUJUTSU_KAISEN = 48450;
const DEMON_SLAYER = 41469;
const MY_HERO_ACADEMIA = 13615;

export const SCENES: Scene[] = [
  { tvmazeId: ONE_PIECE, slug: 'zoro-fights-mihawk', asks: 'does Zoro fight Mihawk', order: 24, answer: 'Zoro challenges Mihawk to a duel at the floating restaurant Baratie and loses.' },
  { tvmazeId: ONE_PIECE, slug: 'nami-asks-luffy-for-help', asks: 'does Nami ask Luffy for help', order: 37, answer: 'Nami finally asks Luffy for help, and he puts his straw hat on her head before walking to Arlong Park.' },
  { tvmazeId: ONE_PIECE, slug: 'chopper-joins', asks: 'does Chopper join the Straw Hats', order: 91, answer: 'Chopper joins the crew as they leave Drum Island.' },
  { tvmazeId: ONE_PIECE, slug: 'robin-i-want-to-live', asks: 'does Robin say “I want to live”', order: 278, answer: 'Robin tells the crew she wants to live, at Enies Lobby.' },
  { tvmazeId: ONE_PIECE, slug: 'luffy-beats-lucci', asks: 'does Luffy beat Lucci', order: 309, answer: 'Luffy ends the fight with Rob Lucci at Enies Lobby with one last barrage of punches.' },
  { tvmazeId: ONE_PIECE, slug: 'going-merry-dies', asks: 'does the Going Merry die', order: 312, answer: 'The crew give the Going Merry a burning farewell at sea.' },
  { tvmazeId: ONE_PIECE, slug: 'zoro-takes-luffys-pain', asks: 'does Zoro take Luffy’s pain', order: 377, answer: 'Zoro takes on all of Luffy’s pain from Kuma at Thriller Bark.' },
  { tvmazeId: ONE_PIECE, slug: 'luffy-punches-celestial-dragon', asks: 'does Luffy punch the Celestial Dragon', order: 396, answer: 'Luffy punches Saint Charlos at the Sabaody auction house.' },
  { tvmazeId: ONE_PIECE, slug: 'ace-dies', asks: 'does Ace die', order: 483, answer: 'Ace dies in Luffy’s arms during the war at Marineford.' },
  { tvmazeId: ONE_PIECE, slug: 'gear-5', asks: 'does Luffy first use Gear 5', order: 1071, answer: 'Luffy first uses Gear 5 in his fight with Kaido. The next episode shows much more of it.' },

  { tvmazeId: HUNTER_X_HUNTER, slug: 'heavens-arena', asks: 'do Gon and Killua get to Heavens Arena', order: 27, answer: 'Gon and Killua arrive at Heavens Arena and meet Zushi.' },
  { tvmazeId: HUNTER_X_HUNTER, slug: 'kurapika-fights-uvogin', asks: 'does Kurapika fight Uvogin', order: 47, answer: 'Kurapika faces Uvogin of the Phantom Troupe.' },
  { tvmazeId: HUNTER_X_HUNTER, slug: 'netero-dies', asks: 'does Netero die', order: 126, answer: 'Netero dies at the end of his fight with Meruem.' },
  { tvmazeId: HUNTER_X_HUNTER, slug: 'gon-transforms', asks: 'does Gon transform', order: 131, answer: 'Gon transforms into his adult form to face Pitou.' },
  { tvmazeId: HUNTER_X_HUNTER, slug: 'meruem-dies', asks: 'does Meruem die', order: 135, answer: 'Meruem spends his last moments playing Gungi with Komugi.' },

  { tvmazeId: SHIPPUDEN, slug: 'jiraiya-dies', asks: 'does Jiraiya die', order: 133, answer: 'Jiraiya dies after his fight with Pain.' },
  { tvmazeId: SHIPPUDEN, slug: 'itachi-dies', asks: 'does Itachi die', order: 138, answer: 'Itachi dies at the end of his fight with Sasuke.' },
  { tvmazeId: SHIPPUDEN, slug: 'hinata-confesses', asks: 'does Hinata confess to Naruto', order: 166, answer: 'Hinata tells Naruto she loves him as she steps in to face Pain.' },
  { tvmazeId: SHIPPUDEN, slug: 'naruto-meets-his-father', asks: 'does Naruto meet his father', order: 168, answer: 'Naruto meets Minato, the Fourth Hokage, inside his own mind during the fight with Pain.' },
  { tvmazeId: SHIPPUDEN, slug: 'tobi-unmasked', asks: 'does Tobi’s mask come off', order: 343, answer: 'Naruto breaks the masked man’s mask, and Kakashi sees who he is.' },
  { tvmazeId: SHIPPUDEN, slug: 'neji-dies', asks: 'does Neji die', order: 364, answer: 'Neji dies protecting Naruto and Hinata during the Fourth Great Ninja War.' },

  { tvmazeId: DRAGON_BALL_Z, slug: 'goku-dies-fighting-raditz', asks: 'does Goku die fighting Raditz', order: 5, answer: 'Goku holds Raditz in place, and Piccolo’s attack goes through them both.' },
  { tvmazeId: DRAGON_BALL_Z, slug: 'goku-first-super-saiyan', asks: 'does Goku first go Super Saiyan', order: 95, answer: 'Goku becomes a Super Saiyan for the first time on Namek, after Frieza kills Krillin.' },
  { tvmazeId: DRAGON_BALL_Z, slug: 'trunks-kills-frieza', asks: 'does Trunks kill Frieza', order: 120, answer: 'Trunks cuts Frieza down soon after he lands on Earth.' },
  { tvmazeId: DRAGON_BALL_Z, slug: 'gohan-super-saiyan-2', asks: 'does Gohan go Super Saiyan 2', order: 184, answer: 'Gohan’s anger boils over at the end of this episode, and episode 185 shows him at full power.' },
  { tvmazeId: DRAGON_BALL_Z, slug: 'vegeta-sacrifices-himself', asks: 'does Vegeta sacrifice himself', order: 237, answer: 'Vegeta gives up his life to try to destroy Majin Buu.' },
  { tvmazeId: DRAGON_BALL_Z, slug: 'goku-super-saiyan-3', asks: 'does Goku first go Super Saiyan 3', order: 245, answer: 'Goku shows Super Saiyan 3 for the first time, facing Majin Buu.' },

  { tvmazeId: ATTACK_ON_TITAN, slug: 'erens-mother-dies', asks: 'does Eren’s mother die', order: 1, season: 'Season 1, episode 1', answer: 'It happens in the very first episode, when the wall at Shiganshina is broken.' },
  { tvmazeId: ATTACK_ON_TITAN, slug: 'levi-fights-beast-titan', asks: 'does Levi fight the Beast Titan', order: 54, season: 'Season 3, episode 17', answer: 'Levi reaches the Beast Titan while Erwin leads the charge in Shiganshina.' },
  { tvmazeId: ATTACK_ON_TITAN, slug: 'erwin-dies', asks: 'does Erwin die', order: 55, season: 'Season 3, episode 18', answer: 'Erwin dies after Levi has to choose who gets the only syringe.' },
  { tvmazeId: ATTACK_ON_TITAN, slug: 'basement', asks: 'do they reach the basement', order: 56, season: 'Season 3, episode 19', answer: 'Eren and the Scouts finally enter the basement of his old home.' },
  { tvmazeId: ATTACK_ON_TITAN, slug: 'sasha-dies', asks: 'does Sasha die', order: 67, season: 'Season 4, episode 8', answer: 'Sasha is shot on the airship as the Scouts leave Liberio.' },

  { tvmazeId: FULLMETAL_BROTHERHOOD, slug: 'nina-tucker', asks: 'does Nina turn into a chimera', order: 4, answer: 'Ed and Al find out what Shou Tucker did to his daughter Nina and her dog.' },
  { tvmazeId: FULLMETAL_BROTHERHOOD, slug: 'hughes-dies', asks: 'does Hughes die', order: 10, answer: 'Maes Hughes is killed after he finds out too much about the military.' },
  { tvmazeId: FULLMETAL_BROTHERHOOD, slug: 'mustang-kills-lust', asks: 'does Mustang kill Lust', order: 19, answer: 'Roy Mustang burns Lust until she can no longer heal.' },
  { tvmazeId: FULLMETAL_BROTHERHOOD, slug: 'envy-dies', asks: 'does Envy die', order: 54, answer: 'Envy dies after Mustang’s revenge, which starts in episode 53.' },

  { tvmazeId: DEATH_NOTE, slug: 'l-dies', asks: 'does L die', order: 25, answer: 'L dies after Light sets a trap for Rem.' },
  { tvmazeId: DEATH_NOTE, slug: 'light-dies', asks: 'does Light die', order: 37, answer: 'Light dies in the final episode.' },

  { tvmazeId: JUJUTSU_KAISEN, slug: 'gojo-sealed', asks: 'does Gojo get sealed', order: 33, season: 'Season 2, episode 9', answer: 'Gojo is caught in the Prison Realm during the Shibuya Incident. The next episode deals with what follows.' },
  { tvmazeId: JUJUTSU_KAISEN, slug: 'nanami-dies', asks: 'does Nanami die', order: 42, season: 'Season 2, episode 18', answer: 'Nanami dies in Shibuya when Mahito finds him.' },

  { tvmazeId: DEMON_SLAYER, slug: 'rengoku-dies', asks: 'does Rengoku die', order: 33, season: 'Season 2, episode 7', answer: 'Rengoku dies after his fight with Akaza, at the end of the Mugen Train story. The film tells the same events.' },

  { tvmazeId: MY_HERO_ACADEMIA, slug: 'deku-fights-todoroki', asks: 'does Deku fight Todoroki', order: 23, season: 'Season 2, episode 10', answer: 'Deku and Todoroki fight at the U.A. Sports Festival.' },
  { tvmazeId: MY_HERO_ACADEMIA, slug: 'all-might-fights-all-for-one', asks: 'does All Might beat All For One', order: 49, season: 'Season 3, episode 11', answer: 'All Might defeats All For One with the last of his power.' },

  { tvmazeId: 4201, slug: 'saitama-beats-boros', asks: 'does Saitama beat Boros', order: 12, answer: 'Saitama finishes the fight with Boros in the last episode of season 1.' },
  { tvmazeId: 6605, slug: 'kaori-dies', asks: 'does Kaori die', order: 22, answer: 'It is the final episode, when Kousei plays his last piece of the series and reads Kaori’s letter.' },
  { tvmazeId: 42155, slug: 'askeladd-dies', asks: 'does Askeladd die', order: 24, answer: 'Askeladd makes his last stand in front of King Sweyn, in the final episode of season 1.' },
  { tvmazeId: 2059, slug: 'kirito-beats-kayaba', asks: 'does Kirito clear Sword Art Online', order: 14, answer: 'Kirito beats Heathcliff, and the game that trapped the players ends.' },
  { tvmazeId: 64632, slug: 'jinwoo-arise', asks: 'does Jinwoo first say “Arise”', order: 12, answer: 'Jinwoo finishes his job change quest and raises his first shadows, in the last episode of season 1.' },
  { tvmazeId: 1440, slug: 'kaneki-white-hair', asks: 'does Kaneki’s hair turn white', order: 12, answer: 'Kaneki changes after being tortured by Yamori, in the last episode of season 1.' },
];

export const scenesOf = (tvmazeId: number): Scene[] => SCENES.filter((s) => s.tvmazeId === tvmazeId);

export const findScene = (tvmazeId: number, slug: string): Scene | undefined => SCENES.find((s) => s.tvmazeId === tvmazeId && s.slug === slug);
