import { Merchant, User, Order, Review, Coupon, Notification } from '../types';

export const mockUser: User = {
  id: 'u1',
  avatar: 'https://picsum.photos/seed/user1/200/200',
  nickname: '美食探险家',
  phone: '138****8888',
  balance: 128.5,
  points: 850,
};

export const mockMerchants: Merchant[] = [
  {
    id: 'm1',
    name: '老张家手工水饺 (咸宁路店)',
    coverImage: 'https://picsum.photos/seed/dumplings-shop/800/450',
    logo: 'https://picsum.photos/seed/dumplings-logo/100/100',
    rating: 4.8,
    monthlySales: 1200,
    distance: 450,
    verified: true,
    location: { lat: 34.248, lng: 108.984 },
    address: '西安市碑林区咸宁西路28号 (交大北门附近)',
    phone: '010-88888888',
    openTime: '10:00',
    closeTime: '21:00',
    isOpen: true,
    avgPrice: 25,
    announcement: '今日特惠：猪肉大葱水饺余量充足，欢迎下单！',
    category: '中餐',
    meals: [
      {
        id: 'meal1',
        name: '猪肉大葱水饺 (15只)',
        image: 'https://picsum.photos/seed/pork-dumplings/400/300',
        description: '手工现包，皮薄馅大',
        currentPrice: 12.9,
        originalPrice: 25.0,
        stock: 3,
        sales: 450,
      },
      {
        id: 'meal2',
        name: '三鲜水饺 (15只)',
        image: 'https://picsum.photos/seed/shrimp-dumplings/400/300',
        description: '鲜虾仁+鸡蛋+韭菜',
        currentPrice: 15.9,
        originalPrice: 30.0,
        stock: 8,
        sales: 320,
      }
    ]
  },
  {
    id: 'm2',
    name: '绿野仙踪轻食 (兴庆路店)',
    coverImage: 'https://picsum.photos/seed/salad-shop/800/450',
    logo: 'https://picsum.photos/seed/salad-logo/100/100',
    rating: 4.6,
    monthlySales: 850,
    distance: 1200,
    verified: true,
    location: { lat: 34.252, lng: 108.988 },
    address: '西安市碑林区兴庆路中段 (兴庆公园东门)',
    phone: '010-66666666',
    openTime: '09:00',
    closeTime: '20:00',
    isOpen: true,
    avgPrice: 35,
    category: '轻食',
    meals: [
      {
        id: 'meal3',
        name: '鸡胸肉能量碗',
        image: 'https://picsum.photos/seed/chicken-salad/400/300',
        description: '低脂高蛋白，健身首选',
        currentPrice: 19.9,
        originalPrice: 45.0,
        stock: 2,
        sales: 150,
      }
    ]
  },
  {
    id: 'm3',
    name: '晨曦烘焙坊 (友谊路店)',
    coverImage: 'https://picsum.photos/seed/bakery-shop/800/450',
    logo: 'https://picsum.photos/seed/bakery-logo/100/100',
    rating: 4.9,
    monthlySales: 2100,
    distance: 300,
    verified: true,
    location: { lat: 34.245, lng: 108.982 },
    address: '西安市碑林区友谊东路 (交大南门对面)',
    phone: '010-12345678',
    openTime: '08:00',
    closeTime: '22:00',
    isOpen: true,
    avgPrice: 20,
    category: '烘焙',
    meals: [
      {
        id: 'meal4',
        name: '法式牛角包 (2个)',
        image: 'https://picsum.photos/seed/croissant/400/300',
        description: '外酥里嫩，奶香浓郁',
        currentPrice: 9.9,
        originalPrice: 22.0,
        stock: 5,
        sales: 800,
      }
    ]
  },
  {
    id: 'm4',
    name: '川味小馆 (经九路店)',
    coverImage: 'https://picsum.photos/seed/sichuan-food/800/450',
    logo: 'https://picsum.photos/seed/sichuan-logo/100/100',
    rating: 4.5,
    monthlySales: 1500,
    distance: 800,
    verified: true,
    location: { lat: 34.250, lng: 108.990 },
    address: '西安市碑林区经九路 (交大东门附近)',
    phone: '010-87654321',
    openTime: '11:00',
    closeTime: '21:30',
    isOpen: true,
    avgPrice: 40,
    category: '中餐',
    meals: [
      {
        id: 'meal5',
        name: '麻婆豆腐便当',
        image: 'https://picsum.photos/seed/mapo-tofu/400/300',
        description: '经典川味，麻辣鲜香',
        currentPrice: 15.0,
        originalPrice: 28.0,
        stock: 4,
        sales: 600,
      }
    ]
  },
  {
    id: 'm5',
    name: '和风寿司屋 (互助路店)',
    coverImage: 'https://picsum.photos/seed/sushi-shop/800/450',
    logo: 'https://picsum.photos/seed/sushi-logo/100/100',
    rating: 4.7,
    monthlySales: 900,
    distance: 1500,
    verified: true,
    location: { lat: 34.255, lng: 108.985 },
    address: '西安市碑林区互助路2号',
    phone: '010-11223344',
    openTime: '11:30',
    closeTime: '22:00',
    isOpen: true,
    avgPrice: 60,
    category: '日料',
    meals: [
      {
        id: 'meal6',
        name: '三文鱼手握 (6贯)',
        image: 'https://picsum.photos/seed/salmon-sushi/400/300',
        description: '新鲜食材，口感细腻',
        currentPrice: 29.9,
        originalPrice: 68.0,
        stock: 2,
        sales: 200,
      }
    ]
  },
  {
    id: 'm6',
    name: '秦韵面馆 (兴庆公园店)',
    coverImage: 'https://picsum.photos/seed/noodles-shop/800/450',
    logo: 'https://picsum.photos/seed/noodles-logo/100/100',
    rating: 4.4,
    monthlySales: 1800,
    distance: 600,
    verified: true,
    location: { lat: 34.258, lng: 108.980 },
    address: '西安市碑林区柿园路 (兴庆公园北门)',
    phone: '010-44332211',
    openTime: '07:00',
    closeTime: '21:00',
    isOpen: true,
    avgPrice: 18,
    category: '中餐',
    meals: [
      {
        id: 'meal7',
        name: '油泼扯面',
        image: 'https://picsum.photos/seed/chinese-noodles/400/300',
        description: '地道陕西味，劲道爽口',
        currentPrice: 9.9,
        originalPrice: 18.0,
        stock: 10,
        sales: 950,
      }
    ]
  },
  {
    id: 'm7',
    name: '泰式风情 (东关店)',
    coverImage: 'https://picsum.photos/seed/thai-food/800/450',
    logo: 'https://picsum.photos/seed/thai-logo/100/100',
    rating: 4.3,
    monthlySales: 700,
    distance: 2000,
    verified: true,
    location: { lat: 34.260, lng: 108.995 },
    address: '西安市碑林区东关正街世贸大厦',
    phone: '010-55667788',
    openTime: '11:00',
    closeTime: '22:00',
    isOpen: true,
    avgPrice: 55,
    category: '东南亚菜',
    meals: [
      {
        id: 'meal8',
        name: '冬阴功汤粉',
        image: 'https://picsum.photos/seed/tom-yum/400/300',
        description: '酸辣开胃，异域风情',
        currentPrice: 22.0,
        originalPrice: 48.0,
        stock: 3,
        sales: 180,
      }
    ]
  },
  {
    id: 'm8',
    name: '汉堡王 (立丰国际店)',
    coverImage: 'https://picsum.photos/seed/burger-shop/800/450',
    logo: 'https://picsum.photos/seed/burger-logo/100/100',
    rating: 4.2,
    monthlySales: 3000,
    distance: 500,
    verified: true,
    location: { lat: 34.240, lng: 109.005 },
    address: '西安市碑林区立丰国际购物广场1层',
    phone: '010-99887766',
    openTime: '00:00',
    closeTime: '23:59',
    isOpen: true,
    avgPrice: 30,
    category: '西餐',
    meals: [
      {
        id: 'meal9',
        name: '皇堡套餐',
        image: 'https://picsum.photos/seed/burger-meal/400/300',
        description: '火烤牛肉，分量十足',
        currentPrice: 19.9,
        originalPrice: 42.0,
        stock: 6,
        sales: 1200,
      }
    ]
  },
  {
    id: 'm9',
    name: '瑞幸咖啡 (国贸店)',
    coverImage: 'https://picsum.photos/seed/coffee-shop/800/450',
    logo: 'https://picsum.photos/seed/coffee-logo/100/100',
    rating: 4.8,
    monthlySales: 5000,
    distance: 300,
    verified: true,
    location: { lat: 34.247, lng: 108.986 },
    address: '西安市碑林区交大商场街',
    phone: '4000-100-100',
    openTime: '07:30',
    closeTime: '20:00',
    isOpen: true,
    avgPrice: 15,
    category: '咖啡',
    meals: [
      {
        id: 'meal10',
        name: '拿铁+甜点盲盒',
        image: 'https://picsum.photos/seed/latte-cake/400/300',
        description: '随机咖啡与当日新鲜甜点',
        currentPrice: 12.9,
        originalPrice: 35.0,
        stock: 12,
        sales: 2500,
      }
    ]
  },
  {
    id: 'm10',
    name: '好利来 (兴庆公园店)',
    coverImage: 'https://picsum.photos/seed/cake-shop/800/450',
    logo: 'https://picsum.photos/seed/cake-logo/100/100',
    rating: 4.9,
    monthlySales: 4000,
    distance: 450,
    verified: true,
    location: { lat: 34.251, lng: 108.983 },
    address: '西安市碑林区兴庆公园西门附近',
    phone: '010-12345678',
    openTime: '09:00',
    closeTime: '22:30',
    isOpen: true,
    avgPrice: 40,
    category: '烘焙',
    meals: [
      {
        id: 'meal11',
        name: '半熟芝士盲盒',
        image: 'https://picsum.photos/seed/cheesecake/400/300',
        description: '包含多种口味的半熟芝士',
        currentPrice: 25.0,
        originalPrice: 58.0,
        stock: 5,
        sales: 1800,
      }
    ]
  },
  {
    id: 'm11',
    name: '眉州东坡 (凯德广场店)',
    coverImage: 'https://picsum.photos/seed/chinese-restaurant/800/450',
    logo: 'https://picsum.photos/seed/chinese-logo/100/100',
    rating: 4.6,
    monthlySales: 2200,
    distance: 1200,
    verified: true,
    location: { lat: 34.235, lng: 108.990 },
    address: '西安市碑林区南二环东段凯德广场',
    phone: '010-88889999',
    openTime: '11:00',
    closeTime: '21:30',
    isOpen: true,
    avgPrice: 80,
    category: '中餐',
    meals: [
      {
        id: 'meal12',
        name: '东坡肉双人餐',
        image: 'https://picsum.photos/seed/dongpo-pork/400/300',
        description: '经典川菜，肥而不腻',
        currentPrice: 49.0,
        originalPrice: 128.0,
        stock: 3,
        sales: 600,
      }
    ]
  },
  {
    id: 'm12',
    name: '赛百味 (和平路店)',
    coverImage: 'https://picsum.photos/seed/sandwich-shop/800/450',
    logo: 'https://picsum.photos/seed/sandwich-logo/100/100',
    rating: 4.3,
    monthlySales: 1500,
    distance: 2500,
    verified: true,
    location: { lat: 34.265, lng: 108.975 },
    address: '西安市碑林区和平路118号',
    phone: '010-77776666',
    openTime: '08:00',
    closeTime: '22:00',
    isOpen: true,
    avgPrice: 35,
    category: '轻食',
    meals: [
      {
        id: 'meal13',
        name: '6英寸三明治盲盒',
        image: 'https://picsum.photos/seed/sandwich/400/300',
        description: '随机口味，新鲜健康',
        currentPrice: 15.0,
        originalPrice: 32.0,
        stock: 8,
        sales: 900,
      }
    ]
  }
];

export const mockOrders: Order[] = [
  {
    id: 'o1',
    status: 'ready_for_pickup',
    merchant: mockMerchants[0],
    meals: [{ meal: mockMerchants[0].meals[0], quantity: 1 }],
    totalAmount: 12.9,
    discountAmount: 12.1,
    createTime: '2026-04-08 18:30',
    pickupTime: '2026-04-08 20:00',
    voucherCode: '8866',
  },
  {
    id: 'o2',
    status: 'completed',
    merchant: mockMerchants[1],
    meals: [{ meal: mockMerchants[1].meals[0], quantity: 1 }],
    totalAmount: 19.9,
    discountAmount: 25.1,
    createTime: '2026-04-07 12:00',
  }
];

const generateReviews = (merchantId: string) => {
  const reviews: Review[] = [];
  const contents = [
    '味道真的很棒，性价比极高！',
    '包装很用心，封签完好，吃着放心。',
    '分量很足，下次还会再来。',
    '取餐很方便，店员态度也很好。',
    '余量餐品也能保持这种品质，点赞！',
    '价格太实惠了，简直是打工人的福音。'
  ];
  const names = ['小王', '李雷', '韩梅梅', '张三', '李四', '王五'];
  
  for (let i = 0; i < 6; i++) {
    reviews.push({
      id: `r-${merchantId}-${i}`,
      userId: `u${i}`,
      userAvatar: `https://picsum.photos/seed/user${i}/100/100`,
      userName: names[i],
      merchantId: merchantId,
      orderId: `o-${merchantId}-${i}`,
      rating: 4 + Math.random(),
      tags: ['味道好', '分量足', '包装精美'].slice(0, 1 + Math.floor(Math.random() * 2)),
      content: contents[i % contents.length],
      time: '2026-04-07 13:00',
      likes: Math.floor(Math.random() * 50),
      isLiked: false,
    });
  }
  return reviews;
};

export const mockReviews: Review[] = mockMerchants.flatMap(m => generateReviews(m.id));

export const mockCoupons: Coupon[] = [
  {
    id: 'c1',
    name: '新人专享券',
    type: 'amount',
    value: 5,
    minOrder: 20,
    startDate: '2026-04-01',
    endDate: '2026-05-01',
    status: 'available',
  }
];

export const mockNotifications: Notification[] = [
  {
    id: 'n1',
    type: 'order',
    title: '支付成功',
    content: '您已成功支付¥12.9，取餐码：8866',
    time: '18:31',
    status: 'unread',
  }
];
