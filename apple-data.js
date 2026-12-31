/* Apple 数据
   1) packs   ：源自「新套餐26新品12.11更新xlsx(1).xlsx」工作表「12.10更新版」
                total=零售总价，price=套餐价/活动价，items[].retail=零售价，items[].rec=录单价
   2) devices ：源自 Apple 中国官网 apple.com.cn 在售机型（2026-12-31 核对）
                opts[].cap=存储容量/表壳规格，opts[].mem=运行内存/统一内存，opts[].price=官网价（元）
*/
var PRICE_DATE = '2026-12-31';
var APPLE_SITE = 'https://www.apple.com.cn/shop';

var APPLE_CATS = [
  {
    id: 'iphone', name: 'iPhone',
    site: 'https://www.apple.com.cn/shop/buy-iphone',
    devices: [
      { name: 'iPhone 18 Pro · 6.3英寸', url: 'https://www.apple.com.cn/shop/buy-iphone/iphone-18-pro', opts: [
        { cap: '256GB', price: 9999 }, { cap: '512GB', price: 11999 }, { cap: '1TB', price: 15499 }, { cap: '2TB', price: 20499 }
      ]},
      { name: 'iPhone 18 Pro Max · 6.9英寸', url: 'https://www.apple.com.cn/shop/buy-iphone/iphone-18-pro', opts: [
        { cap: '256GB', price: 10999 }, { cap: '512GB', price: 12999 }, { cap: '1TB', price: 16499 }, { cap: '2TB', price: 21499 }
      ]},
      { name: 'iPhone Duo · 折叠 7.6英寸', url: 'https://www.apple.com.cn/shop/buy-iphone/iphone-duo', opts: [
        { cap: '256GB', price: 15999 }, { cap: '512GB', price: 17999 }, { cap: '1TB', price: 21499 }, { cap: '2TB', price: 26499 }
      ]},
      { name: 'iPhone Air · 6.5英寸', url: 'https://www.apple.com.cn/shop/buy-iphone/iphone-air', opts: [
        { cap: '256GB', price: 8799 }, { cap: '512GB', price: 10799 }, { cap: '1TB', price: 14299 }
      ]},
      { name: 'iPhone 17 · 6.3英寸', url: 'https://www.apple.com.cn/shop/buy-iphone/iphone-17', opts: [
        { cap: '256GB', price: 6799 }, { cap: '512GB', price: 8799 }
      ]},
      { name: 'iPhone 17e · 6.1英寸', url: 'https://www.apple.com.cn/shop/buy-iphone/iphone-17e', opts: [
        { cap: '256GB', price: 5299 }, { cap: '512GB', price: 7299 }
      ]},
      { name: 'iPhone 16 · 6.1英寸', url: 'https://www.apple.com.cn/shop/buy-iphone/iphone-16', opts: [
        { cap: '128GB', price: 5999 }
      ]}
    ],
    packs: [
      {
        id: 'ip1', name: 'iPhone 套餐一 · 四件套', total: 796, price: 596, note: '单品上手动修改',
        items: [
          { n: '贝尔金45W充电器', retail: 199, rec: 149 },
          { n: '全品牌保护壳', retail: 199, rec: 149 },
          { n: '全品牌屏幕膜', retail: 199, rec: 149 },
          { n: '全品牌镜头膜', retail: 199, rec: 149 }
        ]
      },
      {
        id: 'ip2', name: 'iPhone 套餐二 · 折叠屏四件套', total: 896, price: 696, note: '单品上手动修改',
        items: [
          { n: '贝尔金45W充电器', retail: 199, rec: 149 },
          { n: '全品牌保护壳', retail: 299, rec: 249 },
          { n: '全品牌屏幕膜（外屏）', retail: 199, rec: 149 },
          { n: '全品牌屏幕膜（内屏）', retail: 199, rec: 149 }
        ]
      },
      {
        id: 'ip3', name: 'iPhone 套餐三 · 移动电源四件套', total: 996, price: 746, note: '单品上手动修改',
        items: [
          { n: '全品牌移动电源', retail: 399, rec: 299 },
          { n: '贝尔金45W充电器', retail: 199, rec: 149 },
          { n: '全品牌保护壳', retail: 199, rec: 149 },
          { n: '全品牌屏幕膜', retail: 199, rec: 149 }
        ]
      }
    ]
  },
  {
    id: 'ipad', name: 'iPad',
    site: 'https://www.apple.com.cn/shop/buy-ipad',
    devices: [
      { name: 'iPad Pro 11英寸 · 无线局域网', url: 'https://www.apple.com.cn/shop/buy-ipad/ipad-pro', opts: [
        { cap: '256GB', mem: '12GB', price: 10799 }, { cap: '512GB', mem: '12GB', price: 12499 },
        { cap: '1TB', mem: '16GB', price: 15899 }, { cap: '2TB', mem: '16GB', price: 20099 }
      ]},
      { name: 'iPad Pro 13英寸 · 无线局域网', url: 'https://www.apple.com.cn/shop/buy-ipad/ipad-pro', opts: [
        { cap: '256GB', mem: '12GB', price: 13299 }, { cap: '512GB', mem: '12GB', price: 14999 },
        { cap: '1TB', mem: '16GB', price: 18399 }, { cap: '2TB', mem: '16GB', price: 22599 }
      ]},
      { name: 'iPad Pro 11英寸 · 蜂窝网络', url: 'https://www.apple.com.cn/shop/buy-ipad/ipad-pro', opts: [
        { cap: '256GB', mem: '12GB', price: 12499 }, { cap: '512GB', mem: '12GB', price: 14199 },
        { cap: '1TB', mem: '16GB', price: 17599 }, { cap: '2TB', mem: '16GB', price: 21799 }
      ]},
      { name: 'iPad Pro 13英寸 · 蜂窝网络', url: 'https://www.apple.com.cn/shop/buy-ipad/ipad-pro', opts: [
        { cap: '256GB', mem: '12GB', price: 14999 }, { cap: '512GB', mem: '12GB', price: 16699 },
        { cap: '1TB', mem: '16GB', price: 20099 }, { cap: '2TB', mem: '16GB', price: 24299 }
      ]},
      { name: 'iPad Air 11英寸 · 无线局域网', url: 'https://www.apple.com.cn/shop/buy-ipad/ipad-air', opts: [
        { cap: '128GB', price: 5999 }, { cap: '256GB', price: 6499 }, { cap: '512GB', price: 8199 }, { cap: '1TB', price: 10699 }
      ]},
      { name: 'iPad Air 13英寸 · 无线局域网', url: 'https://www.apple.com.cn/shop/buy-ipad/ipad-air', opts: [
        { cap: '128GB', price: 7699 }, { cap: '256GB', price: 8199 }, { cap: '512GB', price: 9899 }, { cap: '1TB', price: 12399 }
      ]},
      { name: 'iPad (A16) 11英寸 · 无线局域网', url: 'https://www.apple.com.cn/shop/buy-ipad/ipad', opts: [
        { cap: '128GB', price: 3799 }, { cap: '256GB', price: 4299 }, { cap: '512GB', price: 5999 }
      ]},
      { name: 'iPad mini 8.5英寸 · 无线局域网', url: 'https://www.apple.com.cn/shop/buy-ipad/ipad-mini', opts: [
        { cap: '128GB', price: 5499 }, { cap: '256GB', price: 6299 }, { cap: '512GB', price: 7999 }
      ]},
      { name: 'iPad mini 8.5英寸 · 蜂窝网络', url: 'https://www.apple.com.cn/shop/buy-ipad/ipad-mini', opts: [
        { cap: '128GB', price: 6799 }, { cap: '256GB', price: 7599 }, { cap: '512GB', price: 9299 }
      ]}
    ],
    packs: [
      {
        id: 'pd1', name: 'iPad 套餐一 · 两件套', total: 398, price: 298, note: '备注：全系列',
        items: [
          { n: '全品牌保护壳', retail: 199, rec: 149 },
          { n: '全品牌屏幕膜', retail: 199, rec: 149 }
        ]
      },
      {
        id: 'pd2', name: 'iPad 套餐二 · 三件套', total: 697, price: 497, note: '备注：全系列',
        items: [
          { n: '全品牌保护壳', retail: 199, rec: 149 },
          { n: '全品牌屏幕膜', retail: 199, rec: 149 },
          { n: '全品牌触控笔', retail: 299, rec: 199 }
        ]
      }
    ]
  },
  {
    id: 'watch', name: 'Watch',
    site: 'https://www.apple.com.cn/shop/buy-watch',
    devices: [
      { name: 'Apple Watch Series 12 · 42毫米铝金属 GPS', url: 'https://www.apple.com.cn/shop/buy-watch/apple-watch', opts: [
        { cap: '42mm 铝金属 GPS', price: 2999 }
      ]},
      { name: 'Apple Watch Series 12 · 46毫米铝金属 GPS', url: 'https://www.apple.com.cn/shop/buy-watch/apple-watch', opts: [
        { cap: '46mm 铝金属 GPS', price: 3399 }
      ]},
      { name: 'Apple Watch Series 12 · 铝金属 GPS+蜂窝', url: 'https://www.apple.com.cn/shop/buy-watch/apple-watch', opts: [
        { cap: '42mm 起', price: 3799 }
      ]},
      { name: 'Apple Watch Series 12 · 钛金属 GPS+蜂窝', url: 'https://www.apple.com.cn/shop/buy-watch/apple-watch', opts: [
        { cap: '起售价', price: 5799 }
      ]},
      { name: 'Apple Watch Series 12 · 陶瓷 GPS+蜂窝', url: 'https://www.apple.com.cn/shop/buy-watch/apple-watch', opts: [
        { cap: '起售价', price: 7499 }
      ]},
      { name: 'Apple Watch Ultra 4 · 49毫米钛金属', url: 'https://www.apple.com.cn/shop/buy-watch/apple-watch-ultra', opts: [
        { cap: '49mm 蜂窝', price: 6499 }
      ]},
      { name: 'Apple Watch SE 3 · 铝金属 GPS', url: 'https://www.apple.com.cn/shop/buy-watch/apple-watch-se', opts: [
        { cap: '40/44mm 起', price: 1999 }
      ]}
    ],
    packs: [
      {
        id: 'wt1', name: 'Apple Watch 套餐一 · 两件套', total: 298, price: 198, note: '备注：全系列',
        items: [
          { n: '全品牌表带', retail: 149, rec: 99 },
          { n: '全品牌屏幕膜', retail: 149, rec: 99 }
        ]
      }
    ]
  },
  {
    id: 'mac', name: 'Mac',
    site: 'https://www.apple.com.cn/shop/buy-mac',
    devices: [
      { name: 'MacBook Neo', url: 'https://www.apple.com.cn/shop/buy-mac/macbook-neo', opts: [
        { cap: '256GB 妙控键盘', price: 5499 }, { cap: '512GB 触控ID', price: 6299 }
      ]},
      { name: 'MacBook Air 13英寸 · M5', url: 'https://www.apple.com.cn/shop/buy-mac/macbook-air', opts: [
        { cap: '512GB / 16GB 起', price: 9999 }, { cap: '10核GPU 起', price: 10749 }
      ]},
      { name: 'MacBook Air 15英寸 · M5', url: 'https://www.apple.com.cn/shop/buy-mac/macbook-air', opts: [
        { cap: '起售价', price: 11999 }
      ]},
      { name: 'MacBook Pro 14英寸 · M6', url: 'https://www.apple.com.cn/shop/buy-mac/macbook-pro', opts: [
        { cap: '起售价 / 1TB起', price: 15999 }
      ]},
      { name: 'MacBook Pro 14英寸 · M5 Pro', url: 'https://www.apple.com.cn/shop/buy-mac/macbook-pro', opts: [
        { cap: '起售价', price: 19999 }
      ]},
      { name: 'MacBook Pro 16英寸 · M5 Pro/Max', url: 'https://www.apple.com.cn/shop/buy-mac/macbook-pro', opts: [
        { cap: '起售价', price: 24999 }
      ]},
      { name: 'MacBook Pro PROLED XDR 显示屏', url: 'https://www.apple.com.cn/shop/buy-mac/macbook-pro-proled-xdr', opts: [
        { cap: '起售价', price: 22999 }
      ]},
      { name: 'iMac · M6', url: 'https://www.apple.com.cn/shop/buy-mac/imac', opts: [
        { cap: '两雷雳口 起', price: 12499 }, { cap: '四雷雳口 起', price: 13999 }
      ]},
      { name: 'Mac mini', url: 'https://www.apple.com.cn/shop/buy-mac/mac-mini', opts: [
        { cap: '起售价', price: 6999 }
      ]},
      { name: 'Mac Studio', url: 'https://www.apple.com.cn/shop/buy-mac/mac-studio', opts: [
        { cap: '起售价', price: 19999 }
      ]}
    ],
    packs: [
      {
        id: 'mc1', name: 'Mac 套餐一 · 三件套', total: 747, price: 497, note: '备注：全系列',
        items: [
          { n: '全品牌电脑包', retail: 299, rec: 199 },
          { n: '全品牌5合1屏幕膜', retail: 299, rec: 199 },
          { n: '全品牌键盘膜', retail: 149, rec: 99 }
        ]
      },
      {
        id: 'mc2', name: 'Mac 套餐二 · 五件套', total: 1195, price: 795, note: '备注：全系列',
        items: [
          { n: '全品牌电脑包', retail: 299, rec: 199 },
          { n: '全品牌拓展坞', retail: 299, rec: 199 },
          { n: '全品牌鼠标', retail: 149, rec: 99 },
          { n: '全品牌5合1屏幕膜', retail: 299, rec: 199 },
          { n: '全品牌键盘膜', retail: 149, rec: 99 }
        ]
      }
    ]
  }
];

/* 自动生成设备与容量选项的稳定 id，便于本地保存选择 */
APPLE_CATS.forEach(function(c){
  c.devices.forEach(function(d,i){
    d.id = c.id + '_d' + i;
    d.opts.forEach(function(o,j){ o.id = d.id + '_o' + j; });
  });
});
