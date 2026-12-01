export interface Winner {
  rank: 1 | 2 | 3;
  name: string;
  store: string;
  reward: string;
  photo: string;
  transactions: number;
}

export interface RegionWinners {
  region: string;
  winners: Winner[];
}

export const regionsData: RegionWinners[] = [
  {
    region: 'BJM',
    winners: [
      {
        rank: 1,
        name: 'Hendra Wijaya',
        store: 'Toko Maju Jaya',
        reward: 'Motor Honda Beat + Rp 10.000.000',
        photo: '/images/bjm-1.jpg',
        transactions: 1250,
      },
      {
        rank: 2,
        name: 'Lestari Putri',
        store: 'Warung Bahagia',
        reward: 'Motor Honda Vario + Rp 5.000.000',
        photo: '/images/bjm-2.jpg',
        transactions: 890,
      },
      {
        rank: 3,
        name: 'Agus Setiawan',
        store: 'Toko Makmur Jaya',
        reward: 'Smartphone Samsung A55 + Rp 2.500.000',
        photo: '/images/bjm-3.jpg',
        transactions: 567,
      },
    ],
  },
  {
    region: 'BJB',
    winners: [
      {
        rank: 1,
        name: 'Fitri Handayani',
        store: 'Toko Sukses Bersama',
        reward: 'Motor Honda Beat + Rp 10.000.000',
        photo: '/images/bjb-1.jpg',
        transactions: 1180,
      },
      {
        rank: 2,
        name: 'Eko Prasetyo',
        store: 'Berkah Usaha',
        reward: 'Motor Honda Vario + Rp 5.000.000',
        photo: '/images/bjb-2.jpg',
        transactions: 820,
      },
      {
        rank: 3,
        name: 'Nurlina Sari',
        store: 'Toko Gemilang',
        reward: 'Smartphone Samsung A55 + Rp 2.500.000',
        photo: '/images/bjb-3.jpg',
        transactions: 510,
      },
    ],
  },
  {
    region: 'BDL',
    winners: [
      {
        rank: 1,
        name: 'Dewi Sartika',
        store: 'Toko Jaya Abadi',
        reward: 'Motor Honda Beat + Rp 10.000.000',
        photo: '/images/bdl-1.jpg',
        transactions: 1090,
      },
      {
        rank: 2,
        name: 'Rizki Pratama',
        store: 'Berkah Tani',
        reward: 'Motor Honda Vario + Rp 5.000.000',
        photo: '/images/bdl-2.jpg',
        transactions: 750,
      },
      {
        rank: 3,
        name: 'Maya Indah',
        store: 'Toko Sejahtera',
        reward: 'Smartphone Samsung A55 + Rp 2.500.000',
        photo: '/images/bdl-3.jpg',
        transactions: 480,
      },
    ],
  },
  {
    region: 'BANUA',
    winners: [
      {
        rank: 1,
        name: 'Ahmad Fauzi',
        store: 'Toko Berkah Jaya',
        reward: 'Motor Honda Beat + Rp 10.000.000',
        photo: '/images/banua-1.jpg',
        transactions: 1020,
      },
      {
        rank: 2,
        name: 'Siti Rahmawati',
        store: 'Warung Makmur',
        reward: 'Motor Honda Vario + Rp 5.000.000',
        photo: '/images/banua-2.jpg',
        transactions: 690,
      },
      {
        rank: 3,
        name: 'Budi Santoso',
        store: 'Toko Sumber Rezeki',
        reward: 'Smartphone Samsung A55 + Rp 2.500.000',
        photo: '/images/banua-3.jpg',
        transactions: 430,
      },
    ],
  },
];

export const eventInfo = {
  name: 'PODIUM AVANTO',
  subtitle: 'BULAN NOVEMBER',
  location: 'BANJARMASIN BIG',
  year: '2026',
};
