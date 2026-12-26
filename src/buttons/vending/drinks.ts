export type Drink = {
  name: string;
  /** 容器に書く1文字 */
  mark: string;
  color: string;
  shape: 'can' | 'bottle';
  price: number;
  /** 春・秋に、温かいほうで売るか */
  hot: boolean;
  soldOut?: boolean;
};

/** 上の段の4本、下の段の4本の順 */
export const DRINKS: readonly Drink[] = [
  { name: '緑茶', mark: '茶', color: '#3f9d4b', shape: 'bottle', price: 160, hot: false },
  { name: '天然水', mark: '水', color: '#4aa8e8', shape: 'bottle', price: 110, hot: false },
  { name: 'コーラ', mark: 'コ', color: '#b3261e', shape: 'can', price: 130, hot: false },
  { name: 'オレンジ', mark: 'オ', color: '#f08a00', shape: 'can', price: 130, hot: false },
  { name: '缶コーヒー', mark: '珈', color: '#6b4226', shape: 'can', price: 130, hot: true },
  {
    name: 'スポーツドリンク',
    mark: 'ス',
    color: '#2f6fd0',
    shape: 'bottle',
    price: 160,
    hot: false,
    soldOut: true,
  },
  { name: 'コーンスープ', mark: 'ス', color: '#e0b100', shape: 'can', price: 130, hot: true },
  { name: 'ミルクティー', mark: '紅', color: '#b98a5a', shape: 'bottle', price: 150, hot: true },
];
