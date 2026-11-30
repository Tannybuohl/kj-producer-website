export interface SingleTrack {
  id: number;
  title: string;
  plays: number;
  date: string;
  duration: string;
  slug: string;
  coverUuid: string;
  coverUrl: string;
  trackUrl: string;
  pinned?: boolean;
  videoUrl?: string;
}

export interface AlbumTrack {
  title: string;
  plays: number;
  duration: string;
  coverUuid?: string;
  coverUrl?: string;
}

export interface AlbumItem {
  id: number;
  title: string;
  type: 'Album' | 'EP' | 'Mixtape';
  date: string;
  trackCount: number;
  plays: number;
  coverUuid: string;
  coverUrl: string;
  albumId: string;
  description?: string;
  tracks: AlbumTrack[];
}

export interface StreamingItem {
  title: string;
  type: string;
  platform: string;
  url: string;
  note?: string;
}

export const KJ_INFO = {
  name: "Kezvin Johnson",
  handle: "kjonthebeat_ceo",
  tag: "KJ",
  title: "Underground Music Producer & Streamer",
  role: "CEO of KO Records Entertainment",
  location: "Bryan, TX, USA",
  since: "2018",
  avatarUrl: "https://bl-prod-images.azureedge.net/v1.0/users/51a5c322-c25c-4496-8ff7-0a894fa462cb/",
  bioVerbatim: "Underground Music Producer & Streamer | CEO of KO Records Entertainment | Dm for Beats/ Serious Inquires Only | Collab & features are free",
  stats: {
    followers: 1597,
    following: 354,
    plays: 18059,
    verifiedSingles: 233,
    singlesPlays: 8376,
    albumTracksCount: 165,
    albumPlays: 5654,
    albumsCount: 14
  },
  genres: ["Hip Hop", "Trap", "Other"],
  talents: ["Songwriter", "DJ/Beatmaker", "Other"],
  influences: [
    "Chief Keef",
    "Lil Durk",
    "Kevin Gates",
    "nf",
    "Lil Snupe",
    "Meek Mill",
    "Speaker Knockerz",
    "Soulja Boy",
    "50 Cent",
    "Eminem"
  ],
  latestDrops: [
    { title: "Deactivate", date: "23 Nov 2026", type: "Single" },
    { title: "Know What Im Doin", date: "21 Nov 2026", type: "Single" }
  ],
  inProgress: [
    "Life Is A Gamble 3 coming soon",
    "3 tapes in progress",
    "New singles on the way"
  ],
  socials: {
    bandlab: "https://www.bandlab.com/kjonthebeat_ceo",
    youtube: "https://www.youtube.com/@korecords2.0",
    instagram: "https://www.instagram.com/kjonthebeat_ceo",
    tiktok: "https://www.tiktok.com/@kjonthebeat_ceo",
    soundcloud: "https://soundcloud.com/realkjonthebeat",
    linktree: "https://linktr.ee/realkjonthebeat"
  }
};

export const TOP_SINGLES: SingleTrack[] = [
  {
    id: 1,
    title: "Fuck Em Freestyle",
    plays: 707,
    date: "21 Oct 2022",
    duration: "2:22",
    slug: "fuck-em-freestyle-c6cc1119",
    coverUuid: "157c24d7-96fa-4770-a6a3-0ee274442fb8",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/songs/157c24d7-96fa-4770-a6a3-0ee274442fb8/",
    trackUrl: "https://www.bandlab.com/kjonthebeat_ceo/fuck-em-freestyle-c6cc1119"
  },
  {
    id: 2,
    title: "Cyberpunk",
    plays: 517,
    date: "24 Mar 2023",
    duration: "3:30",
    slug: "cyberpunk-39981fe1",
    coverUuid: "d43b6e00-c332-449f-9837-2a76cd4a5caa",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/songs/d43b6e00-c332-449f-9837-2a76cd4a5caa/",
    trackUrl: "https://www.bandlab.com/kjonthebeat_ceo/cyberpunk-39981fe1",
    pinned: true,
    videoUrl: "https://youtu.be/3bl70VcJcM8"
  },
  {
    id: 3,
    title: "Studio (Prod.by YXNGTEE)",
    plays: 261,
    date: "3 Dec 2023",
    duration: "2:07",
    slug: "studio-prodby-yxngtee-5ef26cc6",
    coverUuid: "74e831c3-5591-47b7-89db-10438289bfc0",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/songs/74e831c3-5591-47b7-89db-10438289bfc0/",
    trackUrl: "https://www.bandlab.com/kjonthebeat_ceo/studio-prodby-yxngtee-5ef26cc6"
  },
  {
    id: 4,
    title: "No Hook Freestyle",
    plays: 210,
    date: "4 Jul 2023",
    duration: "1:00",
    slug: "no-hook-freestyle-76bee7e9",
    coverUuid: "065eba65-a91e-4fab-8de4-a985af97f125",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/songs/065eba65-a91e-4fab-8de4-a985af97f125/",
    trackUrl: "https://www.bandlab.com/kjonthebeat_ceo/no-hook-freestyle-76bee7e9"
  },
  {
    id: 5,
    title: "Kryptonite Vs Superman",
    plays: 182,
    date: "1 Aug 2025",
    duration: "1:16",
    slug: "knight-knight-vs-superman-a73d81d0",
    coverUuid: "e93a8703-a95b-4ce6-b472-21bfe7a041e0",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/songs/e93a8703-a95b-4ce6-b472-21bfe7a041e0/",
    trackUrl: "https://www.bandlab.com/kjonthebeat_ceo/knight-knight-vs-superman-a73d81d0"
  },
  {
    id: 6,
    title: "Vent To The Mic",
    plays: 179,
    date: "30 Sep 2025",
    duration: "1:52",
    slug: "vent-to-the-most-high-97412b59",
    coverUuid: "0196d018-7403-49dc-978f-9996a91f0af3",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/songs/0196d018-7403-49dc-978f-9996a91f0af3/",
    trackUrl: "https://www.bandlab.com/kjonthebeat_ceo/vent-to-the-most-high-97412b59"
  },
  {
    id: 7,
    title: "Feel Amazing",
    plays: 140,
    date: "12 Nov 2022",
    duration: "2:29",
    slug: "feel-amazing-3edf2397",
    coverUuid: "90f604ab-26c6-45f4-b870-eb999999dfb3",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/songs/90f604ab-26c6-45f4-b870-eb999999dfb3/",
    trackUrl: "https://www.bandlab.com/kjonthebeat_ceo/feel-amazing-3edf2397"
  },
  {
    id: 8,
    title: "4 In All Black (Prod.by SANTANA V)",
    plays: 111,
    date: "9 Jun 2024",
    duration: "1:44",
    slug: "4-in-all-dark-prodby-santana-v-bf0aa617",
    coverUuid: "6eaef169-bc95-4eb3-bea2-8200c31097d7",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/songs/6eaef169-bc95-4eb3-bea2-8200c31097d7/",
    trackUrl: "https://www.bandlab.com/kjonthebeat_ceo/4-in-all-dark-prodby-santana-v-bf0aa617"
  },
  {
    id: 9,
    title: "Autobots",
    plays: 105,
    date: "4 Jan 2026",
    duration: "1:20",
    slug: "autobots-8c3e5cc7",
    coverUuid: "9faab351-07cb-4a9f-bd47-21356245b7d3",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/songs/9faab351-07cb-4a9f-bd47-21356245b7d3/",
    trackUrl: "https://www.bandlab.com/kjonthebeat_ceo/autobots-8c3e5cc7"
  },
  {
    id: 10,
    title: "Cuphead (Funny Verse)",
    plays: 102,
    date: "15 Jul 2022",
    duration: "1:27",
    slug: "cuphead-verse-772eef90",
    coverUuid: "1d2ad121-31c6-474a-a763-1cdae2641380",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/songs/1d2ad121-31c6-474a-a763-1cdae2641380/",
    trackUrl: "https://www.bandlab.com/kjonthebeat_ceo/cuphead-verse-772eef90"
  },
  {
    id: 11,
    title: "The Terminator",
    plays: 93,
    date: "11 Jun 2023",
    duration: "1:56",
    slug: "the-terminator-c3f668c6",
    coverUuid: "ddbde24c-578c-4d7d-9ad2-b94f8923ff51",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/songs/ddbde24c-578c-4d7d-9ad2-b94f8923ff51/",
    trackUrl: "https://www.bandlab.com/kjonthebeat_ceo/the-terminator-c3f668c6"
  },
  {
    id: 12,
    title: "Switch Lanes",
    plays: 83,
    date: "12 Oct 2022",
    duration: "3:11",
    slug: "switch-lanes-featuring-ars-e596e591",
    coverUuid: "494df375-f1ee-4401-ba65-dfe54d2e04c5",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/songs/494df375-f1ee-4401-ba65-dfe54d2e04c5/",
    trackUrl: "https://www.bandlab.com/kjonthebeat_ceo/switch-lanes-featuring-ars-e596e591"
  },
  {
    id: 13,
    title: "Monitoring Spirits",
    plays: 80,
    date: "12 Oct 2025",
    duration: "2:31",
    slug: "monitoring-spirits-cc3890d5",
    coverUuid: "8c1c8bbd-702d-4005-80cc-970dae5a2979",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/songs/8c1c8bbd-702d-4005-80cc-970dae5a2979/",
    trackUrl: "https://www.bandlab.com/kjonthebeat_ceo/monitoring-spirits-cc3890d5",
    videoUrl: "https://youtu.be/mVY9Vj-IX00"
  },
  {
    id: 14,
    title: "Make Something (iPhone Quality)",
    plays: 79,
    date: "7 Mar 2026",
    duration: "1:23",
    slug: "make-something-iphone-freestyle-e1a2eb26",
    coverUuid: "4ca91466-287e-460e-81c9-6b613b69bcbc",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/songs/4ca91466-287e-460e-81c9-6b613b69bcbc/",
    trackUrl: "https://www.bandlab.com/kjonthebeat_ceo/make-something-iphone-freestyle-e1a2eb26"
  },
  {
    id: 15,
    title: "Cant Wait",
    plays: 74,
    date: "2 Dec 2022",
    duration: "2:31",
    slug: "cant-wait-879a7d0e",
    coverUuid: "75747bb7-17d5-4349-a661-05537cad97f0",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/songs/75747bb7-17d5-4349-a661-05537cad97f0/",
    trackUrl: "https://www.bandlab.com/kjonthebeat_ceo/cant-wait-879a7d0e"
  },
  {
    id: 16,
    title: "Said N Done (Prod.By Mikeytussin)",
    plays: 74,
    date: "16 Mar 2023",
    duration: "2:20",
    slug: "said-n-done-e6c33c17",
    coverUuid: "74135526-434a-49bc-915a-ba7e55354a4e",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/songs/74135526-434a-49bc-915a-ba7e55354a4e/",
    trackUrl: "https://www.bandlab.com/kjonthebeat_ceo/said-n-done-e6c33c17"
  },
  {
    id: 17,
    title: "Mad",
    plays: 70,
    date: "30 Nov 2022",
    duration: "2:00",
    slug: "mad-b78013e9",
    coverUuid: "05873e26-b265-48d9-b246-d651afa1bf97",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/songs/05873e26-b265-48d9-b246-d651afa1bf97/",
    trackUrl: "https://www.bandlab.com/kjonthebeat_ceo/mad-b78013e9"
  },
  {
    id: 18,
    title: "Window Shopper Freestyle",
    plays: 67,
    date: "19 Jun 2023",
    duration: "2:04",
    slug: "window-shopper-freestyle-9fbb8056",
    coverUuid: "266ac5da-0731-45d4-b96d-864672409738",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/songs/266ac5da-0731-45d4-b96d-864672409738/",
    trackUrl: "https://www.bandlab.com/kjonthebeat_ceo/window-shopper-freestyle-9fbb8056"
  },
  {
    id: 19,
    title: "Death Jam Fight For Texas",
    plays: 67,
    date: "17 Sep 2025",
    duration: "1:45",
    slug: "death-jam-fight-for-texas-76c12827",
    coverUuid: "44d57fd2-585d-4297-9ec9-f938d16b68c2",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/songs/44d57fd2-585d-4297-9ec9-f938d16b68c2/",
    trackUrl: "https://www.bandlab.com/kjonthebeat_ceo/death-jam-fight-for-texas-76c12827"
  },
  {
    id: 20,
    title: "Antisocial",
    plays: 66,
    date: "15 Apr 2023",
    duration: "2:31",
    slug: "anti-social-feec5b51",
    coverUuid: "acbe7378-c53d-4627-9672-93a796937811",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/songs/acbe7378-c53d-4627-9672-93a796937811/",
    trackUrl: "https://www.bandlab.com/kjonthebeat_ceo/anti-social-feec5b51"
  }
];

export const ALBUMS: AlbumItem[] = [
  {
    id: 1,
    title: "The Great Reset",
    type: "Album",
    date: "12 Nov 2025",
    trackCount: 10,
    plays: 370,
    coverUuid: "3d319f2a-7f3a-4769-8ebd-8c13a11d521b",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/albums/3d319f2a-7f3a-4769-8ebd-8c13a11d521b/",
    albumId: "9e4c266f-16bf-f011-8195-6045bd30a4b0",
    tracks: [
      { title: "Knock Out (Intro)", plays: 70, duration: "2:09", coverUuid: "b666665e-eb0b-498f-aff6-78595fa51cb7", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/b666665e-eb0b-498f-aff6-78595fa51cb7/" },
      { title: "Texas A&M", plays: 29, duration: "2:25", coverUuid: "9607e4f8-3dc8-41f5-aae3-0b48ec927d70", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/9607e4f8-3dc8-41f5-aae3-0b48ec927d70/" },
      { title: "Show Me How To Cook", plays: 23, duration: "1:26", coverUuid: "76f72a0e-a84e-4ac5-ba9d-c91378b541b6", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/76f72a0e-a84e-4ac5-ba9d-c91378b541b6/" },
      { title: "Did With No Help", plays: 34, duration: "1:29", coverUuid: "0807b65d-2547-453a-a97b-ab9a4c749633", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/0807b65d-2547-453a-a97b-ab9a4c749633/" },
      { title: "Praying On My Downfall", plays: 47, duration: "1:35", coverUuid: "4e01a9f4-c42b-4ca6-810a-7c4a47f453e7", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/4e01a9f4-c42b-4ca6-810a-7c4a47f453e7/" },
      { title: "Let Me Cook", plays: 24, duration: "2:14", coverUuid: "c3eec9d0-fb73-4c33-9a0b-538852565c35", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/c3eec9d0-fb73-4c33-9a0b-538852565c35/" },
      { title: "The Avengers", plays: 24, duration: "1:41", coverUuid: "3bf974c9-2827-49db-9600-1a0911b85b2c", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/3bf974c9-2827-49db-9600-1a0911b85b2c/" },
      { title: "Rambo", plays: 44, duration: "1:35", coverUuid: "03ab532c-69ad-4ce4-95af-6e6f4afafa16", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/03ab532c-69ad-4ce4-95af-6e6f4afafa16/" },
      { title: "1UP", plays: 57, duration: "1:08", coverUuid: "69dc639d-6a80-4695-8334-245a60e0ffbf", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/69dc639d-6a80-4695-8334-245a60e0ffbf/" },
      { title: "Thank God", plays: 18, duration: "1:54", coverUuid: "2c330fdf-4e92-41c9-ae55-3af0ec32b552", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/2c330fdf-4e92-41c9-ae55-3af0ec32b552/" }
    ]
  },
  {
    id: 2,
    title: "Virgo Season",
    type: "EP",
    date: "31 Aug 2025",
    trackCount: 5,
    plays: 502,
    coverUuid: "9d71180c-ddda-45a4-abfe-66844c7f577e",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/albums/9d71180c-ddda-45a4-abfe-66844c7f577e/",
    albumId: "b45764ba-dc83-f011-b482-000d3a97c7d6",
    tracks: [
      { title: "Pay No Mind (Feat. XP)", plays: 169, duration: "1:16", coverUuid: "a3656607-144f-4868-bdf6-0d5a761315be", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/a3656607-144f-4868-bdf6-0d5a761315be/" },
      { title: "Lap Dance (Feat. XP)", plays: 45, duration: "2:23", coverUuid: "5213bee2-b8cb-49f3-a0b0-738687cec4ee", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/5213bee2-b8cb-49f3-a0b0-738687cec4ee/" },
      { title: "Virgo Season (Feat. XP)", plays: 92, duration: "2:07", coverUuid: "850b2843-36c7-4872-af4b-34c008b18841", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/850b2843-36c7-4872-af4b-34c008b18841/" },
      { title: "Love Being At Peace (Feat. XP)", plays: 61, duration: "3:09", coverUuid: "3d544230-3d1c-4e5d-8087-531b535ae405", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/3d544230-3d1c-4e5d-8087-531b535ae405/" },
      { title: "C.I.A", plays: 135, duration: "1:31", coverUuid: "c47a965d-a9d7-47d1-ad36-5d155c91ff1b", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/c47a965d-a9d7-47d1-ad36-5d155c91ff1b/" }
    ]
  },
  {
    id: 3,
    title: "Lost Files",
    type: "EP",
    date: "7 Jun 2025",
    trackCount: 5,
    plays: 47,
    coverUuid: "2e948f5c-0912-475b-8a47-3af2c284ec15",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/albums/2e948f5c-0912-475b-8a47-3af2c284ec15/",
    albumId: "d6228642-7343-f011-a5f1-000d3a930a05",
    tracks: [
      { title: "Last Response", plays: 10, duration: "1:13", coverUuid: "ed59bf18-4ce7-4ab6-910d-982a5cd4114d", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/ed59bf18-4ce7-4ab6-910d-982a5cd4114d/" },
      { title: "FWM", plays: 16, duration: "1:13", coverUuid: "8a30cc87-fdd6-492e-8fa9-47097bfd4d37", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/8a30cc87-fdd6-492e-8fa9-47097bfd4d37/" },
      { title: "They Mad At Me", plays: 8, duration: "1:07", coverUuid: "9e1ab70a-179d-4a1a-9fd2-73bd0fb267e8", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/9e1ab70a-179d-4a1a-9fd2-73bd0fb267e8/" },
      { title: "Leave Us Alone (Feat. XP)", plays: 8, duration: "2:40", coverUuid: "9d9cf6be-4df2-4ab2-b6a3-5fbe922d5c1c", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/9d9cf6be-4df2-4ab2-b6a3-5fbe922d5c1c/" },
      { title: "End It All", plays: 5, duration: "1:13", coverUuid: "805e9420-76ff-48e2-b88c-766a83b7b29f", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/805e9420-76ff-48e2-b88c-766a83b7b29f/" }
    ]
  },
  {
    id: 4,
    title: "Apply Pressure 2: Finale",
    type: "EP",
    date: "21 Apr 2025",
    trackCount: 6,
    plays: 272,
    coverUuid: "35f9e0b5-eabb-41b9-bc5c-35ca1c992796",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/albums/35f9e0b5-eabb-41b9-bc5c-35ca1c992796/",
    albumId: "513a6f94-1b1e-f011-8b3d-000d3a930a0a",
    tracks: [
      { title: "Watching Me", plays: 30, duration: "1:59", coverUuid: "c726c238-8b47-4695-8a52-0eded1ace918", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/c726c238-8b47-4695-8a52-0eded1ace918/" },
      { title: "One Life (Feat. Money Mitch)", plays: 32, duration: "2:04", coverUuid: "175f8943-2552-439c-9699-aae7b053807a", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/175f8943-2552-439c-9699-aae7b053807a/" },
      { title: "Super Powers (Feat. Money Mitch & StayAliveBlu)", plays: 28, duration: "2:30", coverUuid: "6d7278db-0747-4752-ae1c-96276eaeb6a0", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/6d7278db-0747-4752-ae1c-96276eaeb6a0/" },
      { title: "Terminate (Feat. Money Mitch & Sakkwayagainsttheworld)", plays: 31, duration: "2:07", coverUuid: "0b4e4dd3-e36b-4da0-a49a-df932a804c7a", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/0b4e4dd3-e36b-4da0-a49a-df932a804c7a/" },
      { title: "Agent 47 (Feat. XP)", plays: 117, duration: "1:25", coverUuid: "ff3e24e0-c01f-4947-b409-3b155b7ab045", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/ff3e24e0-c01f-4947-b409-3b155b7ab045/" },
      { title: "What Im Here For", plays: 34, duration: "1:23", coverUuid: "46a1d217-24b1-4cd8-9337-7013c3b2b7de", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/46a1d217-24b1-4cd8-9337-7013c3b2b7de/" }
    ]
  },
  {
    id: 5,
    title: "6 Year Anniversary",
    type: "Album",
    date: "~1 Apr 2025",
    trackCount: 27,
    plays: 898,
    coverUuid: "b1866a14-9a73-4b16-a396-8eab0bb31e12",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/albums/b1866a14-9a73-4b16-a396-8eab0bb31e12/",
    albumId: "af2a72ee-fe0b-f011-aaa7-000d3a930a05",
    tracks: [
      { title: "Out Of Control", plays: 26, duration: "2:26", coverUuid: "840d5d26-9778-4df0-a47a-58bea771f262", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/840d5d26-9778-4df0-a47a-58bea771f262/" },
      { title: "Mad", plays: 42, duration: "1:59", coverUuid: "0345319e-735a-4e38-9c2b-ff364351ea3f", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/0345319e-735a-4e38-9c2b-ff364351ea3f/" },
      { title: "Dat Aint Funny", plays: 31, duration: "4:01", coverUuid: "58beb434-8ebe-468f-be5a-420262dc6161", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/58beb434-8ebe-468f-be5a-420262dc6161/" },
      { title: "No Role Model (feat. Stayaliveblu)", plays: 25, duration: "3:20", coverUuid: "83efd225-22bb-4cf8-b72d-01c1c8982cc3", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/83efd225-22bb-4cf8-b72d-01c1c8982cc3/" },
      { title: "Halloween Aftermath", plays: 14, duration: "1:14", coverUuid: "d40a7cbd-f7df-4cc3-8652-959398ce6898", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/d40a7cbd-f7df-4cc3-8652-959398ce6898/" },
      { title: "Small Circle", plays: 18, duration: "1:26", coverUuid: "46b110db-542a-47a4-99dc-5171cc2e7e2e", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/46b110db-542a-47a4-99dc-5171cc2e7e2e/" },
      { title: "Wit My Rider", plays: 11, duration: "1:58", coverUuid: "d805240d-e94e-4f9e-9c6e-4a78a7ff06e6", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/d805240d-e94e-4f9e-9c6e-4a78a7ff06e6/" },
      { title: "Tic For Tac (feat. Stayaliveblu)", plays: 7, duration: "2:02", coverUuid: "5e000169-4f38-4b84-be26-c029c722cbb2", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/5e000169-4f38-4b84-be26-c029c722cbb2/" },
      { title: "Superman (Feat. Money Mitch)", plays: 7, duration: "1:12", coverUuid: "787c340a-13ad-48a1-9780-d51e0743e55b", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/787c340a-13ad-48a1-9780-d51e0743e55b/" },
      { title: "In My Bag (feat. Mitch Money)", plays: 24, duration: "2:03", coverUuid: "3d34e287-48af-4e1e-b518-5b929a51aee9", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/3d34e287-48af-4e1e-b518-5b929a51aee9/" },
      { title: "No Flexin (Feat. Money Mitch)", plays: 31, duration: "1:33", coverUuid: "f6c84bff-3e9a-42cb-838e-32d0926863f1", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/f6c84bff-3e9a-42cb-838e-32d0926863f1/" },
      { title: "Careless", plays: 33, duration: "-" }
    ]
  },
  {
    id: 6,
    title: "The Originator",
    type: "Album",
    date: "28 Jan 2025",
    trackCount: 9,
    plays: 8,
    coverUuid: "6c61fb89-55b8-4f45-b528-37101506aadb",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/albums/6c61fb89-55b8-4f45-b528-37101506aadb/",
    albumId: "39d5fda1-5cdc-ef11-88f8-000d3a930f45",
    tracks: [
      { title: "Maintains Message (Intro)", plays: 2, duration: "1:38", coverUuid: "1f2a6531-e630-4a43-a084-4a2c203be947", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/1f2a6531-e630-4a43-a084-4a2c203be947/" },
      { title: "13 Years Old", plays: 3, duration: "1:44", coverUuid: "c27c9d61-2f41-4a4f-996f-327779ce3fd5", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/c27c9d61-2f41-4a4f-996f-327779ce3fd5/" },
      { title: "Undefeated (Feat. 223Fatt Morgiano)", plays: 2, duration: "1:17", coverUuid: "f2badb98-8219-4ae2-b7f8-506bed9d6c38", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/f2badb98-8219-4ae2-b7f8-506bed9d6c38/" },
      { title: "Inevitable (Feat. Lolo)", plays: 1, duration: "2:07", coverUuid: "3ef995aa-6f81-42b6-a76c-58d7156fbc50", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/3ef995aa-6f81-42b6-a76c-58d7156fbc50/" },
      { title: "Big Dog Not A Rookie (Feat. Money Mitch)", plays: 0, duration: "1:30", coverUuid: "b7b60a98-9d71-4c6f-81c2-9bc45be416d7", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/b7b60a98-9d71-4c6f-81c2-9bc45be416d7/" },
      { title: "Bruce Lee & IP Man (Feat. StayAliveBlu)", plays: 0, duration: "1:54", coverUuid: "983ce29a-9324-4698-ac43-cc3ecf729fff", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/983ce29a-9324-4698-ac43-cc3ecf729fff/" },
      { title: "Cant Be Like Us (Feat. Money Mitch)", plays: 0, duration: "1:58", coverUuid: "dde1dff7-707e-4ee8-918a-f213c1a2b031", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/dde1dff7-707e-4ee8-918a-f213c1a2b031/" },
      { title: "No Point To Prove (Feat. StayAliveBlu)", plays: 0, duration: "1:56", coverUuid: "c76b5dc7-ba98-4ae9-ba51-a0ebe8c4da18", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/c76b5dc7-ba98-4ae9-ba51-a0ebe8c4da18/" },
      { title: "Maintains Message (Outro)", plays: 0, duration: "2:01", coverUuid: "0e4b37d9-c2f3-4a50-8ddf182667f3ac16", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/0e4b37d9-c2f3-4a50-8ddf182667f3ac16/" }
    ]
  },
  {
    id: 7,
    title: "Life Is A Gamble 2: New Redemption",
    type: "EP",
    date: "1 Nov 2024",
    trackCount: 6,
    plays: 252,
    coverUuid: "a8836a9d-7711-459a-ae99-2e98eb223d17",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/albums/a8836a9d-7711-459a-ae99-2e98eb223d17/",
    albumId: "c766e5dc-aa92-ef11-8474-000d3a930a0a",
    tracks: [
      { title: "Rich Or Die Broke", plays: 61, duration: "1:25", coverUuid: "b55c0fc8-1aef-41da-8c24-d79708217f67", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/b55c0fc8-1aef-41da-8c24-d79708217f67/" },
      { title: "Uh Oh", plays: 24, duration: "1:30", coverUuid: "4ed43d8b-a868-449a-8bdc-8ec5b1ed057d", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/4ed43d8b-a868-449a-8bdc-8ec5b1ed057d/" },
      { title: "Turn The Club Up", plays: 43, duration: "1:17", coverUuid: "93996f16-2920-4c4e-81c1-efa92cb3528b", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/93996f16-2920-4c4e-81c1-efa92cb3528b/" },
      { title: "Fuck The Competition", plays: 52, duration: "1:32", coverUuid: "0a75e61d-a54e-4969-9ec2-ff3d3989664a", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/0a75e61d-a54e-4969-9ec2-ff3d3989664a/" },
      { title: "The Best To Ever Do It", plays: 44, duration: "1:25", coverUuid: "2e407788-da28-4c61-a5de-a50396547b98", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/2e407788-da28-4c61-a5de-a50396547b98/" },
      { title: "Im A Good Spirit Not A Bad Guy", plays: 28, duration: "1:33", coverUuid: "16f69215-8a88-4386-a704-0252e20f16fa", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/16f69215-8a88-4386-a704-0252e20f16fa/" }
    ]
  },
  {
    id: 8,
    title: "Fuck The American Dream",
    type: "Mixtape",
    date: "12 Aug 2024",
    trackCount: 8,
    plays: 531,
    coverUuid: "6290249a-7031-4bda-bb33-9d6fa163162a",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/albums/6290249a-7031-4bda-bb33-9d6fa163162a/",
    albumId: "ff2e5c66-c255-ef11-991a-002248449fa4",
    tracks: [
      { title: "Turn Me Up", plays: 123, duration: "1:44", coverUuid: "a5073348-f8ba-4d6d-942f-520c29b10c89", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/a5073348-f8ba-4d6d-942f-520c29b10c89/" },
      { title: "Stronger Than Ever (Feat. Stayaliveblu)", plays: 76, duration: "4:08", coverUuid: "52aa8d68-1720-4af0-b28a-2fdb6124fca2", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/52aa8d68-1720-4af0-b28a-2fdb6124fca2/" },
      { title: "Not Lookin For Love", plays: 46, duration: "4:00" },
      { title: "Fuck School", plays: 46, duration: "2:34", coverUuid: "bb1176e4-edcd-4897-ad77-5286734a74cf", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/bb1176e4-edcd-4897-ad77-5286734a74cf/" },
      { title: "Hood Famous", plays: 54, duration: "2:32", coverUuid: "68d67e3d-b9dc-44eb-b1e5-80fa9138165d", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/68d67e3d-b9dc-44eb-b1e5-80fa9138165d/" },
      { title: "13", plays: 52, duration: "3:21", coverUuid: "d22656c5-a283-431b-8287-7ae78c75ad90", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/d22656c5-a283-431b-8287-7ae78c75ad90/" },
      { title: "Oh God", plays: 70, duration: "2:18", coverUuid: "23adefdb-95da-487f-99b4-5197c1df4aea", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/23adefdb-95da-487f-99b4-5197c1df4aea/" },
      { title: "Fuck The American Dream", plays: 64, duration: "2:35", coverUuid: "5b45de6a-210d-451e-b202-a8a185e74b58", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/5b45de6a-210d-451e-b202-a8a185e74b58/" }
    ]
  },
  {
    id: 9,
    title: "Bryaghanistan",
    type: "Album",
    date: "~30 May 2024",
    trackCount: 21,
    plays: 688,
    coverUuid: "cc1cfc66-5cf1-4710-94e9-eced79ec115a",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/albums/cc1cfc66-5cf1-4710-94e9-eced79ec115a/",
    albumId: "2f779e07-431b-ef11-96f5-00224844fb63",
    description: "First drill mixtape, featuring Kasinatra, Tarzan, XP, Lil Dan, Cap6ix.",
    tracks: [
      { title: "First Day Out", plays: 52, duration: "2:00", coverUuid: "0cbe1edc-9f92-4297-984f-8d94123f46a7", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/0cbe1edc-9f92-4297-984f-8d94123f46a7/" },
      { title: "Top Class", plays: 21, duration: "1:21", coverUuid: "7e87a114-35f4-4428-bfe6-20b22a39581b", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/7e87a114-35f4-4428-bfe6-20b22a39581b/" },
      { title: "Stomp On Dat Nigga", plays: 69, duration: "1:01", coverUuid: "0c80fd1a-805b-4342-9af8-c33fddc7d57a", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/0c80fd1a-805b-4342-9af8-c33fddc7d57a/" },
      { title: "Delusional", plays: 30, duration: "0:59", coverUuid: "06a4b840-4ab4-4840-a3f6-b5a252b1fdd1", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/06a4b840-4ab4-4840-a3f6-b5a252b1fdd1/" },
      { title: "Get With It", plays: 35, duration: "2:45", coverUuid: "fb6acf11-679c-4c31-8305-722effa9e365", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/fb6acf11-679c-4c31-8305-722effa9e365/" },
      { title: "Survival Mode", plays: 38, duration: "0:59", coverUuid: "ed582195-f6f9-458a-baa0-6ee04cd9c51a", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/ed582195-f6f9-458a-baa0-6ee04cd9c51a/" },
      { title: "Jack Boyz", plays: 30, duration: "2:37", coverUuid: "be798dbb-a8ae-4b6b-9b1f-cd17850add95", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/be798dbb-a8ae-4b6b-9b1f-cd17850add95/" },
      { title: "Steppin On They Necks", plays: 23, duration: "2:09", coverUuid: "4377c25f-befd-406e-bede-4e79f0664499", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/4377c25f-befd-406e-bede-4e79f0664499/" },
      { title: "Swiping No Swiper", plays: 31, duration: "2:13", coverUuid: "c357105c-d6ad-4ae5-ad99-ef9339624217", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/c357105c-d6ad-4ae5-ad99-ef9339624217/" },
      { title: "We Get Paid", plays: 46, duration: "1:52", coverUuid: "2ad2654a-3bb3-4c1e-bca2-1e1dc6a27595", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/2ad2654a-3bb3-4c1e-bca2-1e1dc6a27595/" }
    ]
  },
  {
    id: 10,
    title: "Life Is A Gamble",
    type: "Album",
    date: "~26 Feb 2024",
    trackCount: 20,
    plays: 1171,
    coverUuid: "4bf29b25-3ba5-454a-b32e-d7b8280c5912",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/albums/4bf29b25-3ba5-454a-b32e-d7b8280c5912/",
    albumId: "92b8a20c-50d2-ee11-85f9-00224845a8e0",
    tracks: [
      { title: "Lost My Phone (Intro)", plays: 46, duration: "1:19", coverUuid: "76311d17-8eca-44d9-990b-b38b27cb84a4", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/76311d17-8eca-44d9-990b-b38b27cb84a4/" },
      { title: "What Im Doing", plays: 75, duration: "2:00", coverUuid: "601b1ee0-74ab-4997-bfbf-48728492708b", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/601b1ee0-74ab-4997-bfbf-48728492708b/" },
      { title: "Boyz N Da Hood Featuring ccg5ive", plays: 43, duration: "1:46", coverUuid: "61de4be1-9be4-423c-96db-0bab9f53e854", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/61de4be1-9be4-423c-96db-0bab9f53e854/" },
      { title: "Playstation 5", plays: 29, duration: "2:19", coverUuid: "a82b4aa3-d466-4014-b249-97e015f0ab16", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/a82b4aa3-d466-4014-b249-97e015f0ab16/" },
      { title: "Fuck U Mean Featuring 223kizzy", plays: 32, duration: "2:43", coverUuid: "c063713e-792e-413f-a819-2cab446077b7", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/c063713e-792e-413f-a819-2cab446077b7/" },
      { title: "Wish I Can Say", plays: 172, duration: "2:08", coverUuid: "f67b9856-e96f-4b95-b5d6-b6d99e3d2790", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/f67b9856-e96f-4b95-b5d6-b6d99e3d2790/" },
      { title: "Star Wars", plays: 30, duration: "1:05", coverUuid: "3c4d0773f-6da2-46c4-8b65-e3f7e5c1f143", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/3c4d0773f-6da2-46c4-8b65-e3f7e5c1f143/" },
      { title: "I Aint Done Yet", plays: 74, duration: "1:25" },
      { title: "Wont Stop Featuring Que Hefner & H2K Yungin", plays: 44, duration: "1:24", coverUuid: "cc467095-cfa9-4330-82b5-9fd5cb9a0ec6", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/cc467095-cfa9-4330-82b5-9fd5cb9a0ec6/" },
      { title: "Do It Big Featuring StayAliveBlu", plays: 39, duration: "2:22", coverUuid: "da7b5f5b-c93a-413d-8471-495dadbb6c62", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/da7b5f5b-c93a-413d-8471-495dadbb6c62/" }
    ]
  },
  {
    id: 11,
    title: "Grind Season",
    type: "Mixtape",
    date: "~8 Aug 2023",
    trackCount: 21,
    plays: 163,
    coverUuid: "3bbce879-9f48-4f50-96cf-d24d0f2b0c25",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/albums/3bbce879-9f48-4f50-96cf-d24d0f2b0c25/",
    albumId: "2ea9cccf-8933-ee11-b8f0-00224844c719",
    description: "\"Ain't playing it safe with the music anymore. For a year I been waiting to drop this project after 10 years of progressing my sound and creativity I owe it to myself.\"",
    tracks: [
      { title: "Real Steel", plays: 17, duration: "2:31", coverUuid: "d2c0bcd2-e76d-45fc-8a24-4f4fe2a1be43", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/d2c0bcd2-e76d-45fc-8a24-4f4fe2a1be43/" },
      { title: "Call Of Duty", plays: 7, duration: "2:48", coverUuid: "5f2c89bc-3db6-4e47-9861-b584ed89ffd4", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/5f2c89bc-3db6-4e47-9861-b584ed89ffd4/" },
      { title: "Keep It Solid Featuring Yrinkz", plays: 4, duration: "3:06", coverUuid: "eb984876-8e99-403c-b005-863fff1ed5a2", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/eb984876-8e99-403c-b005-863fff1ed5a2/" },
      { title: "Believe It Or Not Featuring K3N", plays: 3, duration: "2:58", coverUuid: "3c48d664-c99e-4475-9745-18fdf1c7e816", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/3c48d664-c99e-4475-9745-18fdf1c7e816/" },
      { title: "No Favors", plays: 3, duration: "1:40", coverUuid: "4bb202bb-b412-47eb-ac2e-7ad2600e0d7e", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/4bb202bb-b412-47eb-ac2e-7ad2600e0d7e/" },
      { title: "Its Too Late", plays: 2, duration: "3:26", coverUuid: "acfe358f-4d3d-4759-b3e9-431628511184", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/acfe358f-4d3d-4759-b3e9-431628511184/" },
      { title: "Where My Money", plays: 0, duration: "1:39", coverUuid: "03ac207a-5222-4667-a43b-3491e364294a", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/03ac207a-5222-4667-a43b-3491e364294a/" },
      { title: "Twerk Sum", plays: 27, duration: "3:12", coverUuid: "a60e6ef7-3f6c-4c8f-8385-7bcd00a9ab04", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/a60e6ef7-3f6c-4c8f-8385-7bcd00a9ab04/" },
      { title: "The Terminator", plays: 93, duration: "1:56", coverUuid: "ddbde24c-578c-4d7d-9ad2-b94f8923ff51", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/ddbde24c-578c-4d7d-9ad2-b94f8923ff51/" },
      { title: "No Hero Featuring kiNG JJ", plays: 0, duration: "2:49", coverUuid: "2c490c9f-ed8d-4a7a-bbc7-573ebe5b50d1", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/2c490c9f-ed8d-4a7a-bbc7-573ebe5b50d1/" },
      { title: "I Remember", plays: 1, duration: "2:38", coverUuid: "8a11ca0c-7f57-4d64-9ee1-373876767396", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/8a11ca0c-7f57-4d64-9ee1-373876767396/" }
    ]
  },
  {
    id: 12,
    title: "2023 The Mixtape",
    type: "Mixtape",
    date: "~24 Mar 2023",
    trackCount: 15,
    plays: 698,
    coverUuid: "97b70e8f-8a6d-4b55-bcb1-f32038dae0bb",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/albums/97b70e8f-8a6d-4b55-bcb1-f32038dae0bb/",
    albumId: "26404567-5ac7-ed11-a8e0-00224844f6cb",
    tracks: [
      { title: "We Play To Win ft Lil Aj", plays: 25, duration: "2:25", coverUuid: "b71aa551-22fc-4792-b1b3-4e51a3a18069", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/b71aa551-22fc-4792-b1b3-4e51a3a18069/" },
      { title: "Innerstand", plays: 34, duration: "2:20", coverUuid: "8da6b97d-c8ee-4b03-8f2f-c49fac8eba95", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/8da6b97d-c8ee-4b03-8f2f-c49fac8eba95/" },
      { title: "Feel Great ft Stayaliveblu", plays: 38, duration: "3:50", coverUuid: "6a6ca319-1345-4241-affd-286677840ca4", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/6a6ca319-1345-4241-affd-286677840ca4/" },
      { title: "Aint Got Enough ft 223 Fatt Morgo", plays: 31, duration: "4:20", coverUuid: "7cf5468f-af35-45e3-903a-1fc8b5f0e34", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/7cf5468f-af35-45e3-903a-1fc8b5f0e34/" },
      { title: "Rush Hour ft Stayaliveblu", plays: 26, duration: "2:49" },
      { title: "Complicated ft 223 Fatt Morgo & 223kissyGMF", plays: 24, duration: "3:08", coverUuid: "b6f45620-d9bd-42fa-af6b-541457ee280b", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/b6f45620-d9bd-42fa-af6b-541457ee280b/" },
      { title: "Internet Thugs ft Stayaliveblu & Daigo Day Go", plays: 33, duration: "3:03", coverUuid: "482e9f97-2ce0-4d86-9fb5-6142060d651e", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/482e9f97-2ce0-4d86-9fb5-6142060d651e/" },
      { title: "Spiderman 3 Darkest Hour", plays: 47, duration: "2:03", coverUuid: "de323ebf-81d1-4eca-9d41-149e355ba951", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/de323ebf-81d1-4eca-9d41-149e355ba951/" },
      { title: "Friendly Asf", plays: 65, duration: "2:39", coverUuid: "2db08ed9-ae2e-48c6-8db7-260aec9fa3ad", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/2db08ed9-ae2e-48c6-8db7-260aec9fa3ad/" },
      { title: "Boii", plays: 53, duration: "2:35", coverUuid: "2e034f67-d4f2-47ab-b330-06ba026997d9", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/2e034f67-d4f2-47ab-b330-06ba026997d9/" },
      { title: "23", plays: 29, duration: "3:32", coverUuid: "018e6287-2cb7-4f50-b161-d7c781a59166", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/018e6287-2cb7-4f50-b161-d7c781a59166/" },
      { title: "3 Phones", plays: 52, duration: "-" }
    ]
  },
  {
    id: 13,
    title: "Apply Pressure",
    type: "EP",
    date: "10 Feb 2023",
    trackCount: 6,
    plays: 8,
    coverUuid: "dc64e915-653a-4f14-8a0d-831aa64963fe",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/albums/dc64e915-653a-4f14-8a0d-831aa64963fe/",
    albumId: "ca700797-6fa8-ed11-a8e0-00224844f6cb",
    tracks: [
      { title: "She Crazy", plays: 6, duration: "3:29", coverUuid: "a4eff11a-5ce5-442d-b1c2-a44bf152b609", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/a4eff11a-5ce5-442d-b1c2-a44bf152b609/" },
      { title: "Aint Scarying Me", plays: 1, duration: "2:05", coverUuid: "a759dc50-b253-477d-b8fe-ce0adaa32a78", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/a759dc50-b253-477d-b8fe-ce0adaa32a78/" },
      { title: "Expectations", plays: 0, duration: "1:39", coverUuid: "ed561b3b-a1b9-42ed-9ebb-faea71cf9154", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/ed561b3b-a1b9-42ed-9ebb-faea71cf9154/" },
      { title: "BTX", plays: 0, duration: "3:05", coverUuid: "c325a119-de43-473d-9a3e-307dd19614ac", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/c325a119-de43-473d-9a3e-307dd19614ac/" },
      { title: "Adventure Time", plays: 1, duration: "2:45", coverUuid: "39134d1e-fd32-4972-8950-c3ac81a08251", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/39134d1e-fd32-4972-8950-c3ac81a08251/" },
      { title: "Cant Hang With Us", plays: 0, duration: "2:06", coverUuid: "772a35c3-7984-4e1d-88b7-e4ed16088c41", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/772a35c3-7984-4e1d-88b7-e4ed16088c41/" }
    ]
  },
  {
    id: 14,
    title: "Whats Next",
    type: "EP",
    date: "23 Jan 2023",
    trackCount: 6,
    plays: 46,
    coverUuid: "ea22b794-e639-47fe-a364-f6025f2c016d",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/albums/ea22b794-e639-47fe-a364-f6025f2c016d/",
    albumId: "1c737435-c198-ed11-994c-00224844fe90",
    description: "\"Based on what's next in life where I see myself heading to as time move forward.\"",
    tracks: [
      { title: "Things Money Cant Buy", plays: 16, duration: "1:02", coverUuid: "f6664558-84e4-4498-a48d-c0f41c7dc3d4", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/f6664558-84e4-4498-a48d-c0f41c7dc3d4/" },
      { title: "Dont Cry Feat.StayAliveBlu", plays: 8, duration: "2:57", coverUuid: "aa65fe26-c0d6-470c-b3b3-94a6708a0a08", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/aa65fe26-c0d6-470c-b3b3-94a6708a0a08/" },
      { title: "You A Stranger To Me", plays: 5, duration: "2:10", coverUuid: "3013b332-0e68-4ea7-8fc8-2959ed34fe4f", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/3013b332-0e68-4ea7-8fc8-2959ed34fe4f/" },
      { title: "Yes Or No Feat.StayAliveBlu", plays: 5, duration: "3:12", coverUuid: "fde2edd3-3f3c-4798-ba51-b7d350c31513", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/fde2edd3-3f3c-4798-ba51-b7d350c31513/" },
      { title: "Move Outta Town Soon", plays: 6, duration: "2:15", coverUuid: "8abec7fa-bb85-4d30-9fdd-d3b7a1e9a67d", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/8abec7fa-bb85-4d30-9fdd-d3b7a1e9a67d/" },
      { title: "In This Bitch", plays: 6, duration: "2:34", coverUuid: "617c724a-bacb-4ed4-af67-de74fd89490f", coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/617c724a-bacb-4ed4-af67-de74fd89490f/" }
    ]
  }
];

export const STREAMING_ELSEWHERE: StreamingItem[] = [
  {
    title: "Grind Season 2.0: Out Of Commission",
    type: "Album (20 songs)",
    platform: "Spotify, Apple Music, YouTube Music",
    url: "https://open.spotify.com/album/4nrxPTuMOl0d5kuyT6MqrV",
    note: "Separate release from the 2023 BandLab Grind Season mixtape — do not conflate them."
  },
  {
    title: "Mission Complete",
    type: "Album",
    platform: "YouTube Music",
    url: "https://music.youtube.com/playlist?list=OLAK5uy_kAL2Yox0aJU7nOnfUJytTR3ILA3lKKtUY"
  },
  {
    title: "Okay",
    type: "Single (2025)",
    platform: "Spotify",
    url: "https://open.spotify.com/album/6jGql1pXElsLW70BlixPKm"
  },
  {
    title: "Put On A Show (feat. XP)",
    type: "Single",
    platform: "Apple Music, Spotify, SoundCloud",
    url: "https://music.apple.com/us/album/put-on-a-show-feat-xp-single/1773496073"
  },
  {
    title: "Bangtain Bros (feat. XP)",
    type: "Single",
    platform: "Apple Music",
    url: "https://music.apple.com/us/album/bangtain-bros-single-feat-xp-single/1752530734"
  },
  {
    title: "Stay Out My Way (Feat. Ykn Tarzan)",
    type: "Single",
    platform: "YouTube, SoundCloud",
    url: "https://youtu.be/sUnLUhxXB4s"
  },
  {
    title: "Grand Theft Auto VI",
    type: "Track / Visual",
    platform: "YouTube",
    url: "https://youtu.be/OC47FvrWsQo"
  },
  {
    title: "2030",
    type: "Track / Visual",
    platform: "YouTube",
    url: "https://youtu.be/65iPPblm0vI"
  },
  {
    title: "Halloween (feat. XP)",
    type: "Track / Visual",
    platform: "YouTube",
    url: "https://youtu.be/MIx-9QNRByk"
  },
  {
    title: "Friday The 13th",
    type: "Track / Visual",
    platform: "YouTube",
    url: "https://youtu.be/g2RXT_C4pJw"
  },
  {
    title: "The Glue",
    type: "Single",
    platform: "Apple Music, YouTube",
    url: "https://music.apple.com/us/album/the-glue-single/1710760790"
  },
  {
    title: "Dont Start With Us",
    type: "Single",
    platform: "Spotify, YouTube",
    url: "https://open.spotify.com/album/0VEKH99nBHWJT73kXIqn7X"
  },
  {
    title: "Dont Know Me",
    type: "Single",
    platform: "Spotify, YouTube, Audiomack",
    url: "https://open.spotify.com/album/0Bb9zva9NDgxRpXuOOyAsv"
  }
];
