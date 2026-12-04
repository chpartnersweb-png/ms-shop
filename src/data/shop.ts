import decoPhoto from '../assets/products/deco.jpg';
import chibiDecoPhoto from '../assets/products/chibi-deco.jpg';
import kumaPhoto from '../assets/products/kuma.jpg';
import charmyPhoto from '../assets/products/charmy-white-catalog.png';
import pouchPhoto from '../assets/products/nathalie-pouch.jpg';

export const shop = {
  name: 'エムズショップ',
  description: '東京・日本橋のソフビ人形と雑貨のお店、エムズショップ。昭和のセルロイド人形を復刻したオリジナルのデコちゃん・クマちゃんをはじめ、チャーミーちゃん、ナタリー・レテの雑貨をご紹介。日本橋駅徒歩4分、東京駅徒歩8分。商品や在庫はLINE・お電話・メールでご相談ください。',
  phone: '03-6225-2383',
  email: 'emzemz.631@gmail.com',
  postcode: '103-0027',
  region: '東京都',
  locality: '中央区',
  street: '日本橋3-8-10',
  building: '島崎ビル5階 ネオトラス内',
  line: 'https://lin.ee/OZYmQyh',
  instagram: 'https://www.instagram.com/emzemz.631/',
  x: 'https://x.com/dekokumaemz',
  hours: {
    schedule: [
      {
        label: '月曜・金曜',
        days: ['Monday', 'Friday'],
        periods: [{ opens: '13:00', closes: '17:00' }],
      },
      {
        label: '木曜',
        days: ['Thursday'],
        periods: [
          { opens: '10:00', closes: '11:30' },
          { opens: '13:00', closes: '17:00' },
        ],
      },
    ],
    irregular: '土日祝は不定期営業',
    closed: '火曜・水曜',
  },
};

export const home = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const phoneLink = `tel:+81${shop.phone.slice(1).replaceAll('-', '')}`;
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${shop.region}${shop.locality}${shop.street} ${shop.building}`)}`;

export const categories = [
  { id: 'sofubi', title: 'ソフビ人形' },
  { id: 'goods', title: '雑貨' },
] as const;

export const products = [
  {
    slug: 'deco',
    name: 'デコちゃん',
    category: 'sofubi',
    price: '6,380円',
    image: decoPhoto,
    alt: '赤い水玉のパンツをはいた定番のデコちゃん',
    description: '昭和のセルロイド人形をソフビで復刻した、エムズショップのオリジナル「デコちゃん」。くるんとした前髪と大きな瞳、両手を広げた姿が愛らしい人形です。',
    original: true,
    introduction: '昭和からつながる、愛らしい表情。',
    details: [
      '昭和のセルロイド人形をソフビで復刻した、エムズショップのオリジナル商品です。くるんとした前髪、大きな瞳、ふっくらした頬。両手を広げた姿には、昔のお人形ならではの親しみやすさが詰まっています。',
      '写真のデコちゃんは、赤い水玉のパンツでおめかし。ひとりで飾って表情を眺めたり、クマちゃんと並べて小さな世界を作ったり。お気に入りの棚に迎えたくなる一体です。',
    ],
  },
  {
    slug: 'chibi-deco',
    name: 'ちびデコちゃん',
    category: 'sofubi',
    price: '4,620円',
    image: chibiDecoPhoto,
    alt: '髪やボディの色が違う4体のちびデコちゃん',
    description: 'デコちゃんの愛らしい表情を小さな姿で楽しめる「ちびデコちゃん」。髪とボディの配色が引き立つ、両手を広げたソフビ人形です。',
    original: false,
    introduction: '小さな姿に、デコちゃんらしさを。',
    details: [
      '大きな瞳と丸い頬、両手を広げたポーズ。デコちゃんの愛らしさを、小さな姿で楽しめるソフビ人形です。ころんとしたおなかや短い手足まで、思わず眺めたくなる表情があります。',
      '髪とボディの配色によって、雰囲気ががらりと変わるのも魅力。写真では青や黄色、ピンクなどの髪色の人形が並んでいます。お気に入りをひとつ飾っても、仲間を並べても楽しめます。',
    ],
  },
  {
    slug: 'kuma',
    name: 'クマちゃん',
    category: 'sofubi',
    price: '5,060円',
    image: kumaPhoto,
    alt: '首に濃い色のリボンをつけたピンクのクマちゃん',
    description: '昭和のセルロイド人形をソフビで復刻した、エムズショップのオリジナル「クマちゃん」。丸い耳と首元のリボンが印象的な、懐かしい佇まいの人形です。',
    original: true,
    introduction: 'リボンを結んだ、懐かしいともだち。',
    details: [
      '昭和のセルロイド人形をソフビで復刻した、エムズショップのオリジナル商品です。丸い耳、ちょこんとした鼻、首元の大きなリボン。素朴な造形のなかに、どこか懐かしい可愛らしさが感じられます。',
      '写真では、鮮やかなピンクのボディに濃い色のリボンを合わせています。正面からはもちろん、少し横から眺めても愛嬌のある姿。デコちゃんと並べて、レトロな人形のある風景を楽しんでみてください。',
    ],
  },
  {
    slug: 'charmy',
    name: 'チャーミーちゃん',
    category: 'sofubi',
    price: '3,850円',
    image: charmyPhoto,
    alt: '白いボディに赤と緑の襟やリボンを合わせた2体のチャーミーちゃん',
    description: '大きな瞳とくるんとした前髪が愛らしいソフビ人形「チャーミーちゃん」。白いボディに赤や緑の襟とリボンが映え、帽子の形の違いも楽しめます。',
    original: false,
    introduction: '白い装いに、赤と緑のアクセント。',
    details: [
      '大きな瞳と長いまつげ、くるんとした前髪、小さな赤い口元が愛らしい「チャーミーちゃん」。白いボディにはニットの編み目を思わせる模様が表現され、胸元のリボンや丸みのある手足まで、細かな造形を楽しめるソフビ人形です。',
      '写真は、赤と緑をそれぞれアクセントにした2体。左の子は頭の上に丸い飾りの付いた帽子、右の子は丸い耳のような形の帽子をかぶっています。帽子の縁や襟、リボンの色の違いが、白い装いにそれぞれの可愛らしさを添えています。',
    ],
  },
  {
    slug: 'nathalie-pouch',
    name: 'ナタリー・レテ　ポーチ',
    category: 'goods',
    price: '1,980円',
    image: pouchPhoto,
    alt: '動物の刺繍が入ったオーガンジーのポーチ',
    description: 'ナタリー・レテの猫のモチーフを楽しめるポーチ。透け感のある生地に表情豊かな猫の刺繍を合わせた、小物の整理にも使いたくなる一品です。',
    original: false,
    introduction: 'バッグのなかにも、猫のいる楽しさを。',
    details: [
      'ナタリー・レテの猫のモチーフが目を引くポーチです。透け感のある生地に、毛並みや瞳まで表情豊かに描いた刺繍を重ねています。猫の顔に添えられた文字や、ファスナーの配色も楽しいアクセントです。',
      '写真には、オレンジや青、緑などの生地に、それぞれ違う表情の猫を合わせたポーチが並んでいます。バッグの中の小物をまとめながら、取り出すたびに絵柄を楽しめる雑貨です。',
    ],
  },
] as const;
