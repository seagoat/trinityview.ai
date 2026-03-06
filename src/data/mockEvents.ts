import { HistoricalEvent } from '@/types/history';

export const mockEvents: HistoricalEvent[] = [
  {
    id: 'tang-dynasty',
    title: '唐朝：盛世疆域',
    description: '盛唐版图，此时杜甫和李白正在书写盛世。',
    startYear: 618,
    endYear: 907,
    locationName: '东亚、中亚',
    geometryType: 'Polygon',
    geometryData: '/data/geo/tang-750.json',
    category: 'Empire'
  },
  {
    id: 'exodus',
    title: '出埃及记',
    description: '经典的迁徙路径。',
    startYear: -1446,
    endYear: -1406,
    locationName: '西奈半岛',
    geometryType: 'LineString',
    geometryData: null,
    category: 'Migration'
  },
  {
    id: 'usa-expansion',
    title: '美利坚领土扩张',
    description: '从十三州到五十个州，点击子项或按播放键观看变迁。',
    startYear: 1776,
    endYear: 2026,
    locationName: '北美洲',
    geometryType: 'Polygon',
    geometryData: null,
    category: 'Empire',
    temporalGeometry: [
      { year: 1776, geometryData: '/data/geo/usa-1776.json' },
      { year: 1803, geometryData: '/data/geo/usa-1803.json' },
      { year: 1845, geometryData: '/data/geo/usa-1845.json' },
      { year: 1848, geometryData: '/data/geo/usa-1848.json' }
    ],
    subEvents: [
      {
        id: 'usa-13-colonies',
        title: '独立战争与十三州',
        description: '北美十三个殖民地宣布脱离英国统治。',
        startYear: 1776,
        endYear: 1783,
        locationName: '东海岸',
        geometryType: 'Polygon',
        geometryData: '/data/geo/usa-1776.json',
        category: 'Empire'
      },
      {
        id: 'usa-louisiana',
        title: '路易斯安那购地',
        description: '美国从拿破仑手中购得法属路易斯安那，版图翻倍。',
        startYear: 1803,
        endYear: 1803,
        locationName: '中部大平原',
        geometryType: 'Polygon',
        geometryData: '/data/geo/usa-1803.json',
        category: 'Discovery'
      },
      {
        id: 'usa-texas',
        title: '德克萨斯并入',
        description: '孤星共和国正式加入联邦。',
        startYear: 1845,
        endYear: 1845,
        locationName: '南部边境',
        geometryType: 'Polygon',
        geometryData: '/data/geo/usa-1845.json',
        category: 'Empire'
      },
      {
        id: 'usa-westward',
        title: '西进运动与西海岸',
        description: '美国版图延伸至太平洋。',
        startYear: 1848,
        endYear: 1848,
        locationName: '西海岸',
        geometryType: 'Polygon',
        geometryData: '/data/geo/usa-1848.json',
        category: 'Empire'
      }
    ]
  }
];
